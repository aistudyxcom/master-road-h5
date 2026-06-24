/**
 * 交易系统
 */

const Store = require('../store.js');
const Config = require('../config.js');
const TaskSystem = require('./task.js');
const AchievementSystem = require('./achievement.js');
const VIPSystem = require('./vip.js');
const { NotificationSystem } = require('../scenes/base.js');

const TradingSystem = {
    // 交易类型
    ORDER_TYPE: {
        MARKET: 'market',    // 市价单
        LIMIT: 'limit',      // 限价单
        STOP_LOSS: 'stop_loss',    // 止损单
        TAKE_PROFIT: 'take_profit' // 止盈单
    },
    
    // 交易方向
    DIRECTION: {
        BUY: 'buy',
        SELL: 'sell'
    },
    
    // 待成交订单
    pendingOrders: [],
    
    // 初始化
    init() {
        this.pendingOrders = Store.temp.pendingOrder || [];
    },
    
    // 买入
    buy(stockId, quantity, price, orderType = this.ORDER_TYPE.MARKET) {
        const stock = Store.stocks[stockId];
        if (!stock) {
            return { success: false, message: '股票不存在' };
        }
        
        // NaN 防护：防止数据损坏导致资金异常
        if (typeof price !== 'number' || isNaN(price) || price <= 0) {
            console.error('[Trading] Invalid buy price:', stockId, price);
            return { success: false, message: '当前价格异常，请稍后重试' };
        }
        if (typeof quantity !== 'number' || isNaN(quantity) || quantity <= 0) {
            return { success: false, message: '买入数量无效' };
        }
        
        // 检查段位限制
        if (orderType === this.ORDER_TYPE.LIMIT && Store.player.level < 2) {
            return { success: false, message: '白银段位解锁限价单' };
        }
        
        const totalCost = price * quantity;
        const commission = totalCost * VIPSystem.getCommissionRate();
        const totalAmount = totalCost + commission;
        
        // 检查资金
        if (totalAmount > Store.player.cash) {
            return { success: false, message: '资金不足' };
        }
        
        // 检查数量
        if (quantity <= 0 || quantity % Config.LOT_SIZE !== 0) {
            return { success: false, message: '买入数量需为100的整数倍' };
        }
        
        // 限价单加入待成交队列
        if (orderType === this.ORDER_TYPE.LIMIT) {
            const order = {
                id: Date.now().toString(),
                stockId,
                stockName: stock.name,
                direction: this.DIRECTION.BUY,
                orderType,
                price,
                quantity,
                totalAmount,
                createTime: Date.now()
            };
            this.pendingOrders.push(order);
            Store.temp.pendingOrder = this.pendingOrders;
            return { success: true, message: '限价单已挂出', order };
        }
        
        // 市价单即时成交
        return this.executeBuy(stockId, quantity, price);
    },
    
    // 执行买入
    executeBuy(stockId, quantity, price) {
        const stock = Store.stocks[stockId];
        const totalCost = price * quantity;
        const commission = totalCost * VIPSystem.getCommissionRate();
        const totalAmount = totalCost + commission;
        
        // 扣款
        Store.player.cash -= totalAmount;
        
        // 添加持仓
        const existingPos = Store.portfolio.find(p => p.stockId === stockId);
        if (existingPos) {
            const totalShares = existingPos.quantity + quantity;
            existingPos.buyPrice = (existingPos.buyPrice * existingPos.quantity + price * quantity) / totalShares;
            existingPos.quantity = totalShares;
            existingPos.totalCost = existingPos.buyPrice * totalShares;
        } else {
            Store.portfolio.push({
                stockId,
                stockName: stock.name,
                sector: stock.sector,
                buyPrice: price,
                quantity,
                totalCost,
                stopLoss: 0,
                takeProfit: 0,
                buyTime: Date.now(),
                lastSellPrice: 0,
                profit: 0
            });
        }
        
        // 记录交易
        this.recordTrade(stockId, this.DIRECTION.BUY, price, quantity, commission);
        
        // 更新统计数据
        Store.player.tradeCount++;
        Store.updateTotalAssets();
        Store.savePlayerData();
        
        // 触发任务进度
        TaskSystem.onTradeComplete(stockId);
        
        return { success: true, message: '买入成功', commission };
    },
    
    // 卖出
    sell(stockId, quantity, price, orderType = this.ORDER_TYPE.MARKET) {
        const pos = Store.portfolio.find(p => p.stockId === stockId);
        if (!pos) {
            return { success: false, message: '持仓不存在' };
        }
        
        // NaN 防护
        if (typeof price !== 'number' || isNaN(price) || price <= 0) {
            console.error('[Trading] Invalid sell price:', stockId, price);
            return { success: false, message: '当前价格异常，请稍后重试' };
        }
        
        // 检查数量
        if (quantity > pos.quantity) {
            return { success: false, message: '持仓不足' };
        }
        
        const stock = Store.stocks[stockId];
        const totalAmount = price * quantity;
        const commission = totalAmount * VIPSystem.getCommissionRate();
        const netAmount = totalAmount - commission;
        
        // 计算盈亏
        const profit = (price - pos.buyPrice) * quantity - commission * 2;
        pos.profit = profit;
        pos.lastSellPrice = price;
        
        // 限价单加入待成交队列
        if (orderType === this.ORDER_TYPE.LIMIT) {
            const order = {
                id: Date.now().toString(),
                stockId,
                stockName: stock.name,
                direction: this.DIRECTION.SELL,
                orderType,
                price,
                quantity,
                totalAmount: netAmount,
                createTime: Date.now()
            };
            this.pendingOrders.push(order);
            Store.temp.pendingOrder = this.pendingOrders;
            return { success: true, message: '限价卖单已挂出', order };
        }
        
        // 市价单即时成交
        return this.executeSell(stockId, quantity, price, profit);
    },
    
    // 执行卖出
    executeSell(stockId, quantity, price, profit) {
        const pos = Store.portfolio.find(p => p.stockId === stockId);
        const stock = Store.stocks[stockId];
        const totalAmount = price * quantity;
        const commission = totalAmount * VIPSystem.getCommissionRate();
        const netAmount = totalAmount - commission;
        
        // 收款
        Store.player.cash += netAmount;
        
        // 更新持仓
        pos.quantity -= quantity;
        if (pos.quantity <= 0) {
            Store.portfolio = Store.portfolio.filter(p => p.stockId !== stockId);
        }
        
        // 记录交易
        this.recordTrade(stockId, this.DIRECTION.SELL, price, quantity, commission);
        
        // 更新统计数据
        Store.player.tradeCount++;
        Store.todayProfit += profit;
        Store.player.totalProfit += profit;
        Store.player.totalProfitRate = Store.player.totalProfit / 100000;
        
        // 计算今日收益率（当日盈亏 / 每日初始总资产）
        if (Store.todayInitialAssets > 0) {
            Store.todayProfitRate = Store.todayProfit / Store.todayInitialAssets;
        }
        
        if (profit > 0) {
            Store.player.winCount++;
            Store.player.consecutiveWins++;
            if (Store.player.consecutiveWins > Store.player.maxConsecutiveWins) {
                Store.player.maxConsecutiveWins = Store.player.consecutiveWins;
            }
            // 检查连续盈利成就
            AchievementSystem.onContinuousProfit(Store.player.consecutiveWins);
        } else {
            Store.player.loseCount++;
            Store.player.consecutiveWins = 0;
        }
        
        Store.updateWinRate();
        Store.updateTotalAssets();
        Store.savePlayerData();
        
        // 触发任务进度
        TaskSystem.onTradeComplete(stockId);
        TaskSystem.onProfitUpdate();
        
        return { success: true, message: '卖出成功', profit, commission };
    },
    
    // 设置止损/止盈
    setStopLoss(stockId, price) {
        if (Store.player.level < 3) {
            return { success: false, message: '黄金段位解锁止损止盈' };
        }
        
        const pos = Store.portfolio.find(p => p.stockId === stockId);
        if (!pos) {
            return { success: false, message: '持仓不存在' };
        }
        
        pos.stopLoss = price;
        Store.savePlayerData();
        return { success: true, message: '止损设置成功' };
    },
    
    setTakeProfit(stockId, price) {
        if (Store.player.level < 3) {
            return { success: false, message: '黄金段位解锁止损止盈' };
        }
        
        const pos = Store.portfolio.find(p => p.stockId === stockId);
        if (!pos) {
            return { success: false, message: '持仓不存在' };
        }
        
        pos.takeProfit = price;
        Store.savePlayerData();
        return { success: true, message: '止盈设置成功' };
    },
    
    // 检查止损止盈触发
    checkStopLossTakeProfit() {
        for (const pos of Store.portfolio) {
            const stock = Store.stocks[pos.stockId];
            if (!stock) continue;
            
            const currentPrice = stock.currentPrice;
            
            // 检查止损
            if (pos.stopLoss > 0 && currentPrice <= pos.stopLoss) {
                this.executeSell(pos.stockId, pos.quantity, pos.stopLoss, -1);
                NotificationSystem.show(`止损触发：${pos.stockName} 以 ${pos.stopLoss} 卖出`);
            }
            
            // 检查止盈
            if (pos.takeProfit > 0 && currentPrice >= pos.takeProfit) {
                this.executeSell(pos.stockId, pos.quantity, pos.takeProfit, 1);
                NotificationSystem.show(`止盈触发：${pos.stockName} 以 ${pos.takeProfit} 卖出`);
            }
        }
        
        // 检查限价单
        this.checkPendingOrders();
    },
    
    // 检查限价单成交
    checkPendingOrders() {
        const toRemove = [];
        
        for (let i = 0; i < this.pendingOrders.length; i++) {
            const order = this.pendingOrders[i];
            const stock = Store.stocks[order.stockId];
            if (!stock) continue;
            
            const currentPrice = stock.currentPrice;
            let shouldExecute = false;
            
            if (order.direction === this.DIRECTION.BUY) {
                // 买单：价格低于等于挂单价时成交
                if (currentPrice <= order.price) {
                    shouldExecute = true;
                }
            } else {
                // 卖单：价格高于等于挂单价时成交
                if (currentPrice >= order.price) {
                    shouldExecute = true;
                }
            }
            
            if (shouldExecute) {
                if (order.direction === this.DIRECTION.BUY) {
                    this.executeBuy(order.stockId, order.quantity, order.price);
                } else {
                    const pos = Store.portfolio.find(p => p.stockId === order.stockId);
                    const profit = pos ? (order.price - pos.buyPrice) * order.quantity : 0;
                    this.executeSell(order.stockId, order.quantity, order.price, profit);
                }
                toRemove.push(i);
            }
        }
        
        // 移除已成交订单
        for (let i = toRemove.length - 1; i >= 0; i--) {
            this.pendingOrders.splice(toRemove[i], 1);
        }
        
        if (toRemove.length > 0) {
            Store.temp.pendingOrder = this.pendingOrders;
        }
    },
    
    // 记录交易历史
    recordTrade(stockId, direction, price, quantity, commission) {
        const trade = {
            id: Date.now().toString(),
            stockId,
            stockName: Store.stocks[stockId]?.name || '',
            direction,
            price,
            quantity,
            commission,
            totalAmount: price * quantity,
            profit: 0,
            time: Date.now()
        };
        
        Store.temp.tradeHistory.push(trade);
        
        // 只保留最近100条
        if (Store.temp.tradeHistory.length > 100) {
            Store.temp.tradeHistory.shift();
        }
    },
    
    // 获取持仓统计
    getPortfolioStats() {
        let totalCost = 0;
        let totalValue = 0;
        let totalProfit = 0;
        
        for (const pos of Store.portfolio) {
            const stock = Store.stocks[pos.stockId];
            if (stock) {
                const value = pos.quantity * stock.currentPrice;
                totalValue += value;
                totalCost += pos.totalCost;
                totalProfit += (stock.currentPrice - pos.buyPrice) * pos.quantity;
            }
        }
        
        return {
            count: Store.portfolio.length,
            totalCost: parseFloat(totalCost.toFixed(2)),
            totalValue: parseFloat(totalValue.toFixed(2)),
            totalProfit: parseFloat(totalProfit.toFixed(2)),
            profitRate: totalCost > 0 ? (totalProfit / totalCost * 100).toFixed(2) : 0
        };
    },
    
    // 取消挂单
    cancelOrder(orderId) {
        const index = this.pendingOrders.findIndex(o => o.id === orderId);
        if (index > -1) {
            this.pendingOrders.splice(index, 1);
            Store.temp.pendingOrder = this.pendingOrders;
            return { success: true, message: '挂单已取消' };
        }
        return { success: false, message: '挂单不存在' };
    },
    
    // 获取交易历史
    getTradeHistory(limit = 20) {
        return Store.temp.tradeHistory.slice(-limit).reverse();
    }
};

module.exports = TradingSystem;
