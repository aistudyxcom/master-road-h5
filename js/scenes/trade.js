/**
 * 交易页面场景
 */
const { BaseScene } = require('./base.js');
const Store = require('../store.js');
const Theme = require('../ui/theme.js');
const Components = require('../ui/components.js');
const Router = require('../router.js');
const Config = require('../config.js');
const Format = require('../utils/format.js');
const MarketEngine = require('../stocks/engine.js');
const TradingSystem = require('../systems/trading.js');

const TradeScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.stock = Store.selectedStock;
        this.klineData = null;
        this.buyAmount = 100;
        this.tradeMode = 'buy'; // buy, sell
        this.orderType = 'market';
        this.limitPrice = 0;
        this.showTradeDisclaimer = !Store.settings.tradeDisclaimerShown; // 首次进入交易页展示声明
        this.tradeDisclaimerBtnRect = null;
        this.setupUI();
        
        if (this.stock) {
            this.klineData = MarketEngine.getKlineData(this.stock.id);
        }
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮
        this.addButton(20, 40, 80, 60, '←', {
            fontSize: 32,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('market')
        });
        
        // TabBar
        this.setupTabBar();
        
        if (!this.stock) {
            this.showToast('请先选择股票');
            // 未选股票时添加"返回行情"大按钮
            this.addButton(w / (2 * s) - 200, h / (2 * s) - 35, 400, 70, '← 返回行情', {
                fontSize: 34,
                bgColor: Theme.colors.primary,
                textColor: '#FFFFFF',
                onTap: () => Router.switchTo('market')
            });
            return;
        }
        
        // 股票信息卡片（加高，分三行放：名称/板块 | 股价/涨跌幅 | K线四指标）
        this.stockInfoHeight = 180 * s;
        
        // K线图区域（含蜡烛图+成交量+MACD三区）
        this.chartHeight = 380 * s;
        
        // 交易操作区域
        this.tradeAreaHeight = 540 * s;
        
        // 数量选择器
        this.amountOptions = [100, 200, 500, 1000, 2000];
        this.selectedAmountIndex = 0;
    }
    
    setupTabBar() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        const tabs = [
            { icon: '🏠', name: '首页' },
            { icon: '📊', name: '行情' },
            { icon: '💹', name: '交易' },
            { icon: '💼', name: '持仓' },
            { icon: '👤', name: '我的' }
        ];
        
        this.tabBar = new Components.TabBar(0, h - 100 * s, w, 100 * s, tabs, {
            defaultIndex: 2,
            onChange: (index) => this.onTabChange(index)
        });
    }
    
    update(dt) {
        // 更新K线数据
        if (this.stock) {
            this.klineData = MarketEngine.getKlineData(this.stock.id);
        }
    }
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        if (!this.stock) {
            // 未选股票时显示提示
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${28 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('请先从行情页选择一支股票', w / 2, h / 2 - 60 * s);
            
            this.tabBar.render(ctx);
            for (const button of this.buttons) {
                button.render(ctx);
            }
            // 声明弹窗覆盖在最上层
            if (this.showTradeDisclaimer) {
                this.renderTradeDisclaimer(ctx, w, h, s);
            }
            return;
        }
        
        // 渲染股票信息
        this.renderStockInfo(ctx, w, s);
        
        // 渲染K线图
        this.renderChart(ctx, w, s);
        
        // 渲染交易区域
        this.renderTradeArea(ctx, w, s);
        
        // 交易页合规声明弹窗（先渲染，TabBar 和按钮覆盖在上面）
        if (this.showTradeDisclaimer) {
            this.renderTradeDisclaimer(ctx, w, h, s);
        }
        
        // TabBar（渲染在声明弹窗之上，保持可操作）
        this.tabBar.render(ctx);
        
        // 渲染按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
    }
    
    /**
     * 渲染交易页合规声明弹窗
     */
    renderTradeDisclaimer(ctx, w, h, s) {
        // 半透明遮罩
        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillRect(0, 0, w, h);
        
        // 弹窗卡片
        const cardW = 600 * s;
        const cardH = 438 * s;
        const cardX = (w - cardW) / 2;
        const cardY = (h - cardH) / 2;
        
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 38 * s);
        ctx.fill();
        
        // 标题
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${34 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('温馨提示', cardX + cardW / 2, cardY + 60 * s);
        
        // 内容
        const lines = [
            '本页面交易均为虚拟模拟，',
            '使用虚拟资金进行操作，',
            '不涉及任何真实资金。',
            '',
            '模拟交易结果不代表真实投资收益。'
        ];
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${34 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        
        let textY = cardY + 110 * s;
        for (const line of lines) {
            ctx.fillText(line, cardX + cardW / 2, textY);
            textY += 54 * s;
        }
        
        // 确认按钮
        const btnW = 400 * s;
        const btnH = 80 * s;
        const btnX = (w - btnW) / 2;
        const btnY = cardY + cardH - 138 * s;
        
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.roundRect(btnX, btnY, btnW, btnH, 54 * s);
        ctx.fill();
        
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${21 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('我知道了', btnX + btnW / 2, btnY + btnH / 2);
        
        this.tradeDisclaimerBtnRect = { x: btnX, y: btnY, width: btnW, height: btnH };
    }
    
    renderStockInfo(ctx, w, s) {
        const y = 80 * s;
        const stock = this.stock;
        
        // 背景卡片
        ctx.fillStyle = Theme.colors.card;
        ctx.fillRect(0, y, w, this.stockInfoHeight + 10 * s);
        
        // ── 第一行：股票名（左）  +  板块标签（右） ──
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${30 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(stock.name, 30 * s, y + 38 * s);
        
        const sectorColor = Theme.getSectorColor(stock.sector);
        ctx.fillStyle = sectorColor;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(Config.SECTORS[stock.sector]?.name || '', w - 30 * s, y + 38 * s);
        
        // ── 第二行：当前价（左）  +  涨跌幅（左，价格旁边） ──
        ctx.fillStyle = Theme.getChangeColor(stock.changeRate);
        ctx.font = `bold ${36 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(Format.price(stock.currentPrice), 30 * s, y + 82 * s);
        
        const changeStr = Format.changeRate(stock.changeRate);
        ctx.font = `${28 * s}px sans-serif`;
        ctx.fillText(changeStr, 30 * s + ctx.measureText(Format.price(stock.currentPrice)).width + 24 * s, y + 82 * s);
        
        // ── 第三行：K线四指标（等宽排列） ──
        const indicators = [
            { label: '今开', value: Format.price(this.klineData?.openPrice || stock.openPrice) },
            { label: '最高', value: Format.price(this.klineData?.highPrice || stock.highPrice) },
            { label: '最低', value: Format.price(this.klineData?.lowPrice || stock.lowPrice) },
            { label: '昨收', value: Format.price(stock.previousClose) }
        ];
        
        const colW = (w - 60 * s) / 4;
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        for (let i = 0; i < indicators.length; i++) {
            const cx = 30 * s + colW * i + colW / 2;
            const ind = indicators[i];
            // 标签小字
            ctx.font = `${22 * s}px sans-serif`;
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.fillText(ind.label, cx, y + 130 * s);
            // 数值大字
            ctx.font = `${25 * s}px sans-serif`;
            ctx.fillStyle = Theme.colors.text;
            ctx.fillText(ind.value, cx, y + 160 * s);
        }
    }
    
    renderChart(ctx, w, s) {
        const y = 100 * s + this.stockInfoHeight + 10 * s;  // 紧接信息区下方
        
        // 初始化或重建K线图组件（三区联动：蜡烛图+成交量+MACD）
        if (!this.klineChart) {
            this.klineChart = new Components.KlineChart(10 * s, y, w - 38 * s, this.chartHeight);
        }
        
        this.klineChart.setData(this.klineData);
        this.klineChart.render(ctx);
    }
    
    renderTradeArea(ctx, w, s) {
        const y = 100 * s + this.stockInfoHeight + 10 * s + this.chartHeight + 10 * s;
        
        // 背景卡片
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(38 * s, y, w - 54 * s, this.tradeAreaHeight - 38 * s, 38 * s);
        ctx.fill();
        
        // ── 买卖切换 tab（居中，留出上方间距） ──
        const tabW = (w - 120 * s) / 2;
        const buyX = 60 * s;
        const sellX = 60 * s + tabW;
        const tabY = y + 30 * s;
        const tabH = 54 * s;
        
        // 买入 tab
        ctx.fillStyle = this.tradeMode === 'buy' ? Theme.colors.up : 'rgba(255, 71, 87, 0.18)';
        ctx.beginPath();
        ctx.roundRect(buyX, tabY, tabW, tabH, 10 * s);
        ctx.fill();
        ctx.fillStyle = this.tradeMode === 'buy' ? '#FFFFFF' : Theme.colors.up;
        ctx.font = `bold ${27 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('买入', buyX + tabW / 2, tabY + tabH / 2);
        
        // 卖出 tab
        ctx.fillStyle = this.tradeMode === 'sell' ? Theme.colors.down : 'rgba(46, 213, 115, 0.18)';
        ctx.beginPath();
        ctx.roundRect(sellX, tabY, tabW, tabH, 10 * s);
        ctx.fill();
        ctx.fillStyle = this.tradeMode === 'sell' ? '#FFFFFF' : Theme.colors.down;
        ctx.fillText('卖出', sellX + tabW / 2, tabY + tabH / 2);
        
        this.buyTab = { x: buyX, y: tabY, width: tabW, height: tabH };
        this.sellTab = { x: sellX, y: tabY, width: tabW, height: tabH };
        
        // ── 数量标签（与 tab 拉开间距） ──
        const amountLabelY = tabY + tabH + 40 * s;
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const modeLabel = this.tradeMode === 'buy' ? '买入数量' : '卖出数量';
        ctx.fillText(modeLabel, 54 * s, amountLabelY);
        
        // ── 数量选项按钮 ──
        this.renderAmountOptions(ctx, w, s, amountLabelY + 38 * s, y);
        
        // ── 可用资金 / 持有数量 ──
        const infoY = amountLabelY + 38 * s + 56 * s + 44 * s;
        
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        
        if (this.tradeMode === 'buy') {
            ctx.fillText('可用资金', 54 * s, infoY);
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `bold ${28 * s}px sans-serif`;
            ctx.textAlign = 'right';
            ctx.fillText(Format.money(Store.player.cash), w - 54 * s, infoY);
        } else {
            const pos = Store.portfolio.find(p => p.stockId === this.stock.id);
            const quantity = pos ? pos.quantity : 0;
            ctx.fillText('持有数量', 54 * s, infoY);
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `bold ${28 * s}px sans-serif`;
            ctx.textAlign = 'right';
            ctx.fillText(`${quantity} 股`, w - 54 * s, infoY);
        }
        
        // ── 分隔线 ──
        const sepY = infoY + 34 * s;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1 * s;
        ctx.beginPath();
        ctx.moveTo(54 * s, sepY);
        ctx.lineTo(w - 54 * s, sepY);
        ctx.stroke();
        
        // ── 预计金额 ──
        const estLabelY = sepY + 24 * s;
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('预计金额', 54 * s, estLabelY);
        
        const estAmount = this.buyAmount * this.stock.currentPrice;
        const commission = estAmount * Config.COMMISSION_RATE;
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${30 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText(Format.money(estAmount), w - 54 * s, estLabelY);
        
        // ── 手续费 ──
        const feeY = estLabelY + 36 * s;
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('手续费', 54 * s, feeY);
        ctx.textAlign = 'right';
        ctx.fillText(Format.money(commission), w - 54 * s, feeY);
        
        // ── 确认按钮 ──
        const btnY = feeY + 50 * s;
        const btnW = w - 80 * s;
        const btnH = 76 * s;
        
        const btnColor = this.tradeMode === 'buy' ? Theme.colors.up : Theme.colors.down;
        ctx.fillStyle = btnColor;
        ctx.beginPath();
        ctx.roundRect(54 * s, btnY, btnW, btnH, 14 * s);
        ctx.fill();
        
        const btnText = this.tradeMode === 'buy' ? '确认买入' : '确认卖出';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${30 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(btnText, w / 2, btnY + btnH / 2);
        
        this.confirmBtn = { x: 54 * s, y: btnY, width: btnW, height: btnH };
    }
    
    renderAmountOptions(ctx, w, s, startY, cardY) {
        const optionW = 110 * s;
        const optionH = 54 * s;
        const gap = 10 * s;
        let x = 54 * s;
        
        this.amountBtnRects = [];
        
        for (let i = 0; i < this.amountOptions.length; i++) {
            const amount = this.amountOptions[i];
            const isSelected = i === this.selectedAmountIndex;
            
            ctx.fillStyle = isSelected ? Theme.colors.primary : 'rgba(255, 255, 255, 0.08)';
            ctx.beginPath();
            ctx.roundRect(x, startY, optionW, optionH, 10 * s);
            ctx.fill();
            
            ctx.fillStyle = isSelected ? Theme.colors.bg : Theme.colors.text;
            ctx.font = `${27 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`${amount}`, x + optionW / 2, startY + optionH / 2);
            
            this.amountBtnRects.push({ x, y: startY, width: optionW, height: optionH, index: i });
            
            x += optionW + gap;
        }
    }
    
    onTouchStart(x, y) {
        // 优先走基类 Button 组件系统（←返回、←返回行情等按钮）
        if (super.onTouchStart(x, y)) return true;
        
        // 检查TabBar（即使弹出声明弹窗，TabBar 也要可用）
        if (this.tabBar && this.tabBar.onTouchStart(x, y)) return true;
        
        // 检查交易页声明弹窗（仅在弹窗按钮上响应）
        if (this.showTradeDisclaimer) {
            if (this.tradeDisclaimerBtnRect) {
                const rect = this.tradeDisclaimerBtnRect;
                if (x >= rect.x && x <= rect.x + rect.width &&
                    y >= rect.y && y <= rect.y + rect.height) {
                    Store.markTradeDisclaimerShown();
                    this.showTradeDisclaimer = false;
                    return true;
                }
            }
            return true; // 弹窗区域外的点击拦截（TabBar 已在上面处理）
        }
        
        // 检查买卖切换
        if (this.buyTab && x >= this.buyTab.x && x <= this.buyTab.x + this.buyTab.width &&
            y >= this.buyTab.y && y <= this.buyTab.y + this.buyTab.height) {
            this.tradeMode = 'buy';
            return true;
        }
        
        if (this.sellTab && x >= this.sellTab.x && x <= this.sellTab.x + this.sellTab.width &&
            y >= this.sellTab.y && y <= this.sellTab.y + this.sellTab.height) {
            this.tradeMode = 'sell';
            return true;
        }
        
        // 检查数量选择
        if (this.amountBtnRects) {
            for (const rect of this.amountBtnRects) {
                if (x >= rect.x && x <= rect.x + rect.width &&
                    y >= rect.y && y <= rect.y + rect.height) {
                    this.selectedAmountIndex = rect.index;
                    this.buyAmount = this.amountOptions[rect.index];
                    return true;
                }
            }
        }
        
        // 检查确认按钮
        if (this.confirmBtn && x >= this.confirmBtn.x && x <= this.confirmBtn.x + this.confirmBtn.width &&
            y >= this.confirmBtn.y && y <= this.confirmBtn.y + this.confirmBtn.height) {
            this.executeTrade();
            return true;
        }
        
        return false;
    }
    
    onTouchEnd(x, y) {
        for (const button of this.buttons) {
            button.onTouchEnd(x, y);
        }
    }
    
    executeTrade() {
        try {
            // === 数据有效性校验 ===
            if (!this.stock) {
                this.showError('交易数据异常：未选择股票');
                return;
            }
            
            const stockId = this.stock.id;
            const stock = Store.stocks[stockId];
            if (!stock) {
                this.showError('交易数据异常：股票信息丢失');
                return;
            }
            
            // 用 Store.stocks 中的实时数据（确保 currentPrice 是最新的）
            const price = stock.currentPrice;
            const quantity = this.buyAmount;
            
            // 校验价格是否有效
            if (typeof price !== 'number' || isNaN(price) || price <= 0) {
                this.showError('交易数据异常：当前价格无效，请返回行情页重新选择股票');
                console.error('[Trade] Invalid stock price:', stockId, price);
                return;
            }
            
            // 校验资金是否有效
            if (typeof Store.player.cash !== 'number' || isNaN(Store.player.cash)) {
                this.showError('账户数据异常，请重启游戏');
                console.error('[Trade] Invalid cash:', Store.player.cash);
                return;
            }
            
            if (this.tradeMode === 'buy') {
                // 先做本地预估检查
                const estAmount = quantity * price;
                const commission = estAmount * Config.COMMISSION_RATE;
                const totalNeed = estAmount + commission;
                
                if (Store.player.cash < totalNeed) {
                    this.showError(`资金不足！需要 ${Format.money(totalNeed)}，可用 ${Format.money(Store.player.cash)}`);
                    return;
                }
                
                const result = TradingSystem.buy(stockId, quantity, price);
                if (result.success) {
                    this.showSuccess(`买入成功！${quantity}股 ${Format.price(price)}，共 ${Format.money(totalNeed)}`);
                } else {
                    this.showError(result.message || '买入失败');
                }
            } else {
                // 检查持仓
                const pos = Store.portfolio.find(p => p.stockId === stockId);
                if (!pos) {
                    this.showError('你没有持有这只股票，无法卖出');
                    return;
                }
                if (pos.quantity < quantity) {
                    this.showError(`持仓不足！你只有 ${pos.quantity} 股，需要 ${quantity} 股`);
                    return;
                }
                
                const result = TradingSystem.sell(stockId, quantity, price);
                if (result.success) {
                    const profitText = result.profit >= 0 ? `盈利 +${Format.money(result.profit)}` : `亏损 ${Format.money(Math.abs(result.profit))}`;
                    this.showSuccess(`卖出成功！${quantity}股 ${Format.price(price)}，${profitText}`);
                } else {
                    this.showError(result.message || '卖出失败');
                }
            }
        } catch (err) {
            // 兜底：捕获任何未预期的异常
            console.error('[Trade] executeTrade error:', err);
            this.showError('交易异常，请返回行情页重新选择股票后重试');
        }
    }
    
    onTabChange(index) {
        const scenes = ['home', 'market', 'trade', 'portfolio', 'profile'];
        Router.switchTo(scenes[index]);
    }
};

module.exports = TradeScene;
