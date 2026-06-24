/**
 * 行情模拟引擎
 * 负责股票价格的实时模拟
 */

const Config = require('../config.js');

const MathUtils = require('../utils/math.js');

const MarketEngine = {
    // 趋势类型
    TREND_BULL: 'bull',
    TREND_BEAR: 'bear',
    TREND_SIDEWAYS: 'sideways',
    
    // 事件类型
    EVENTS: {
        POSITIVE: [
            { name: '业绩超预期', impact: 0.05, desc: '季度财报业绩超出市场预期' },
            { name: '政策利好', impact: 0.04, desc: '行业迎来政策支持' },
            { name: '订单大增', impact: 0.03, desc: '获得大额订单' },
            { name: '新品发布', impact: 0.035, desc: '新产品市场反响热烈' },
            { name: '机构增持', impact: 0.025, desc: '机构投资者大幅买入' },
            { name: '分红派息', impact: 0.02, desc: '公布高分红方案' },
            { name: '战略合作', impact: 0.03, desc: '签订重大战略合作协议' }
        ],
        NEGATIVE: [
            { name: '业绩不及预期', impact: -0.05, desc: '季度财报未达目标' },
            { name: '政策收紧', impact: -0.04, desc: '行业面临监管压力' },
            { name: '订单减少', impact: -0.03, desc: '重要客户流失' },
            { name: '安全事故', impact: -0.035, desc: '发生生产安全事故' },
            { name: '机构减持', impact: -0.025, desc: '机构投资者减仓' },
            { name: '黑天鹅事件', impact: -0.08, desc: '突发重大利空' },
            { name: '诉讼纠纷', impact: -0.03, desc: '面临法律诉讼' }
        ]
    },
    
    // 初始化引擎
    init(stocks) {
        this.stocks = stocks;
        this.lastUpdate = Date.now();
        this.eventTimers = {};  // 事件冷却计时器
        this.battleStocks = []; // 剧烈波动股票
        this.candleInterval = 1000; // 每1秒生成一根K线蜡烛
        this.lastCandleTime = Date.now();
    },
    
    // 更新行情
    update(dt) {
        const now = Date.now();
        const delta = (now - this.lastUpdate) / 1000; // 秒
        this.lastUpdate = now;
        
        // 判断是否需要记录新蜡烛
        const needNewCandle = (now - this.lastCandleTime) >= this.candleInterval;
        if (needNewCandle) {
            this.lastCandleTime = now;
        }
        
        for (const stockId in this.stocks) {
            const stock = this.stocks[stockId];
            
            // 初始化蜡烛数据数组
            if (!stock.candles) stock.candles = [];
            
            // 更新事件冷却
            if (stock.eventCooldown > 0) {
                stock.eventCooldown -= delta;
            }
            
            // 随机切换趋势
            this.updateTrend(stock);
            
            // 计算价格变动
            const priceChange = this.calculatePriceChange(stock, delta);
            
            // 随机事件
            this.checkRandomEvent(stock);
            
            // 更新价格
            const newPrice = Math.max(0.01, stock.currentPrice * (1 + priceChange));
            stock.lastPrice = stock.currentPrice;
            stock.currentPrice = parseFloat(newPrice.toFixed(2));
            
            // 更新统计数据
            this.updateStats(stock);
            
            // 记录收盘价历史（用于MA等计算）
            if (stock.prices.length >= Config.KLINE_LENGTH) {
                stock.prices.shift();
            }
            stock.prices.push(stock.currentPrice);
            
            // === 蜡烛图(OHLC)数据追踪 ===
            if (!stock._currentCandle) {
                // 开始新蜡烛
                stock._currentCandle = {
                    open: stock.currentPrice,
                    high: stock.currentPrice,
                    low: stock.currentPrice,
                    close: stock.currentPrice,
                    volume: 0
                };
                stock._candleStartPrice = stock.currentPrice;
            }
            
            // 更新当前蜡烛的高低点
            const candle = stock._currentCandle;
            if (stock.currentPrice > candle.high) candle.high = stock.currentPrice;
            if (stock.currentPrice < candle.low) candle.low = stock.currentPrice;
            candle.close = stock.currentPrice;
            candle.volume += Math.floor(Math.abs(priceChange) * stock.currentPrice * 1000 + Math.random() * 500);
            
            // 时间到：记录并开始新蜡烛
            if (needNewCandle) {
                // 保存完成的蜡烛
                candle.open = stock._candleStartPrice;
                if (stock.candles.length >= Config.KLINE_LENGTH) {
                    stock.candles.shift();
                }
                stock.candles.push({
                    open: parseFloat(candle.open.toFixed(2)),
                    high: parseFloat(candle.high.toFixed(2)),
                    low: parseFloat(candle.low.toFixed(2)),
                    close: parseFloat(candle.close.toFixed(2)),
                    volume: candle.volume
                });
                
                // 重置蜡烛
                stock._currentCandle = {
                    open: stock.currentPrice,
                    high: stock.currentPrice,
                    low: stock.currentPrice,
                    close: stock.currentPrice,
                    volume: 0
                };
                stock._candleStartPrice = stock.currentPrice;
            }
        }
    },
    
    // 更新趋势
    updateTrend(stock) {
        // 每隔一定时间随机切换趋势
        if (Math.random() < 0.001) { // 0.1%概率
            const trends = [this.TREND_BULL, this.TREND_BEAR, this.TREND_SIDEWAYS];
            stock.trendPhase = trends[Math.floor(Math.random() * 3)];
        }
        
        // 趋势强度随机波动
        if (Math.random() < 0.01) {
            stock.trendStrength = Math.max(0.1, Math.min(1, stock.trendStrength + (Math.random() - 0.5) * 0.2));
        }
    },
    
    // 计算价格变动
    calculatePriceChange(stock, delta) {
        const sector = Config.SECTORS[stock.sector];
        const baseVolatility = sector.volatility;
        
        // 趋势因子
        let trendFactor = 0;
        if (stock.trendPhase === this.TREND_BULL) {
            trendFactor = baseVolatility * 0.5 * stock.trendStrength;
        } else if (stock.trendPhase === this.TREND_BEAR) {
            trendFactor = -baseVolatility * 0.5 * stock.trendStrength;
        }
        
        // 随机波动 (正态分布)
        const randomFactor = this.normalRandom() * baseVolatility * 0.3;
        
        // 时间归一化 (1 tick ≈ 100ms)
        const timeFactor = delta / 0.1;
        
        return (trendFactor + randomFactor) * timeFactor;
    },
    
    // 生成正态分布随机数 (Box-Muller)
    normalRandom() {
        let u = 0, v = 0;
        while (u === 0) u = Math.random();
        while (v === 0) v = Math.random();
        return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    },
    
    // 检查随机事件
    checkRandomEvent(stock) {
        // 事件冷却中不触发
        if (stock.eventCooldown > 0) return;
        
        // 0.5%概率触发事件
        if (Math.random() < 0.005) {
            const isPositive = Math.random() > 0.4; // 60%正面事件
            const events = isPositive ? this.EVENTS.POSITIVE : this.EVENTS.NEGATIVE;
            const event = events[Math.floor(Math.random() * events.length)];
            
            // 黑天鹅特殊处理
            if (event.name === '黑天鹅事件') {
                this.battleStocks.push(stock.stockId);
                setTimeout(() => {
                    const idx = this.battleStocks.indexOf(stock.stockId);
                    if (idx > -1) this.battleStocks.splice(idx, 1);
                }, 5000);
            }
            
            // 应用事件影响
            stock.currentPrice *= (1 + event.impact);
            stock.eventCooldown = 60; // 冷却60秒
            
            // 触发事件回调 (如果有)
            if (this.onEvent) {
                this.onEvent(stock, event);
            }
            
            return event;
        }
        
        return null;
    },
    
    // 更新统计
    updateStats(stock) {
        const change = stock.currentPrice - stock.previousClose;
        stock.change = parseFloat(change.toFixed(2));
        stock.changeRate = parseFloat((change / stock.previousClose * 100).toFixed(2));
        
        if (stock.currentPrice > stock.highPrice) {
            stock.highPrice = stock.currentPrice;
        }
        if (stock.currentPrice < stock.lowPrice) {
            stock.lowPrice = stock.currentPrice;
        }
        
        // 成交量随机变化
        stock.volume += Math.floor((Math.random() - 0.5) * 50000);
        stock.volume = Math.max(100000, stock.volume);
    },
    
    // 获取股票实时数据
    getStockData(stockId) {
        return this.stocks[stockId];
    },
    
    // 获取所有股票数据
    getAllStocks() {
        return this.stocks;
    },
    
    // 获取涨幅榜
    getGainers(limit = 10) {
        return Object.values(this.stocks)
            .sort((a, b) => b.changeRate - a.changeRate)
            .slice(0, limit);
    },
    
    // 获取跌幅榜
    getLosers(limit = 10) {
        return Object.values(this.stocks)
            .sort((a, b) => a.changeRate - b.changeRate)
            .slice(0, limit);
    },
    
    // 获取成交量榜
    getTopVolume(limit = 10) {
        return Object.values(this.stocks)
            .sort((a, b) => b.volume - a.volume)
            .slice(0, limit);
    },
    
    // 按板块筛选
    getStocksBySector(sector) {
        return Object.values(this.stocks).filter(s => s.sector === sector);
    },
    
    // 计算MA
    calculateMA(prices, period) {
        const result = [];
        for (let i = 0; i < prices.length; i++) {
            if (i < period - 1) {
                result.push(null);
            } else {
                const sum = prices.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
                result.push(parseFloat((sum / period).toFixed(2)));
            }
        }
        return result;
    },
    
    // 获取某只股票的完整K线数据（含OHLC蜡烛 + 技术指标）
    getKlineData(stockId) {
        const stock = this.stocks[stockId];
        if (!stock) return null;
        
        const candles = stock.candles || [];
        const closes = candles.map(c => c.close);
        const volumes = candles.map(c => c.volume);
        
        // 计算指标
        const ma5 = this.calculateMA(closes, 5);
        const ma20 = this.calculateMA(closes, 20);
        const ma60 = this.calculateMA(closes, Math.min(60, closes.length > 0 ? Math.floor(closes.length / 2) : 10));
        const macdData = closes.length >= 26 ? MathUtils.calculateMACD(closes) : null;
        const rsiData = closes.length >= 14 ? MathUtils.calculateRSI(closes, 14) : null;
        
        return {
            candles: candles,
            prices: stock.prices,
            volumes: volumes,
            ma5: ma5,
            ma20: ma20,
            ma60: ma60,
            macd: macdData,
            rsi: rsiData,
            currentPrice: stock.currentPrice,
            highPrice: stock.highPrice,
            lowPrice: stock.lowPrice,
            openPrice: stock.openPrice,
            previousClose: stock.previousClose,
            change: stock.change,
            changeRate: stock.changeRate
        };
    },
    
    // 模拟涨停 (用于演示)
    simulateLimitUp(stockId) {
        const stock = this.stocks[stockId];
        if (stock) {
            stock.currentPrice *= 1.1;
            stock.changeRate = 10;
        }
    },
    
    // 模拟跌停 (用于演示)
    simulateLimitDown(stockId) {
        const stock = this.stocks[stockId];
        if (stock) {
            stock.currentPrice *= 0.9;
            stock.changeRate = -10;
        }
    },
    
    // 事件回调
    onEvent: null
};

module.exports = MarketEngine;
