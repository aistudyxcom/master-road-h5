/**
 * 持仓页面场景
 */
const { BaseScene } = require('./base.js');
const Theme = require('../ui/theme.js');
const Store = require('../store.js');
const Components = require('../ui/components.js');
const Router = require('../router.js');
const Format = require('../utils/format.js');
const TradingSystem = require('../systems/trading.js');

const PortfolioScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮
        this.addButton(20, 40, 80, 60, '←', {
            fontSize: 36,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('home')
        });
        
        // TabBar
        this.setupTabBar();
        
        // 统计卡片
        this.statsCard = this.addCard(20, 140, 710, 160);
        
        // 资产曲线图区域
        this.chartY = 355 * s;
        this.chartH = 175 * s;
        
        // 持仓列表
        this.listView = new Components.ListView(0, 550 * s, w, h - 650 * s, {
            itemHeight: 160 * s,
            renderItem: (ctx, item, x, y, w, h, index) => this.renderPositionItem(ctx, item, x, y, w, h, index),
            onItemTap: (item, index) => this.onPositionTap(item)
        });
        
        this.updateList();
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
            defaultIndex: 3,
            onChange: (index) => this.onTabChange(index)
        });
    }
    
    updateList() {
        this.listView.setItems(Store.portfolio);
    }
    
    update(dt) {
        this.listView.update(dt);
        this.updateList();
    }
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${38 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('我的持仓', w / 2, 80 * s);
        
        // 渲染统计卡片
        this.renderStats(ctx, w, s);
        
        // 渲染资产曲线图
        this.renderAssetChart(ctx, w, s);
        
        // 持仓列表
        if (Store.portfolio.length === 0) {
            this.renderEmpty(ctx, w, h, s);
        } else {
            this.listView.render(ctx);
        }
        
        // TabBar
        this.tabBar.render(ctx);
        
        // 渲染按钮（返回按钮等）
        for (const button of this.buttons) {
            button.render(ctx);
        }
    }
    
    renderStats(ctx, w, s) {
        const y = 145 * s;
        const cardW = w - 54 * s;
        const cardH = 195 * s;
        
        // 卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(38 * s, y, cardW, cardH, 24 * s);
        ctx.fill();
        
        const stats = TradingSystem.getPortfolioStats();
        
        // 总市值 — 标签
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('持仓总市值', 55 * s, y + 52 * s);
        
        // 总市值 — 数值
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${36 * s}px sans-serif`;
        ctx.fillText(Format.money(stats.totalValue), 55 * s, y + 86 * s);
        
        // 持仓盈亏 — 标签
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${28 * s}px sans-serif`;
        ctx.fillText('持仓盈亏', 400 * s, y + 52 * s);
        
        // 持仓盈亏 — 数值
        const profitColor = stats.totalProfit >= 0 ? Theme.colors.up : Theme.colors.down;
        ctx.fillStyle = profitColor;
        ctx.font = `bold ${36 * s}px sans-serif`;
        ctx.fillText(Format.profit(stats.totalProfit), 400 * s, y + 86 * s);
        
        // 持仓盈亏率（安全保护）
        const rawRate = Number(stats.profitRate || 0);
        const profitRate = isNaN(rawRate) ? 0 : rawRate;
        const profitRateColor = (stats.totalProfit || 0) >= 0 ? Theme.colors.up : Theme.colors.down;
        ctx.fillStyle = profitRateColor;
        ctx.font = `${30 * s}px sans-serif`;
        ctx.fillText((profitRate >= 0 ? '+' : '') + profitRate.toFixed(2) + '%', 55 * s, y + 142 * s);
        
        // 持仓数量
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.fillText(`共 ${stats.count} 只`, 280 * s, y + 142 * s);
        
        // 账户可用资金
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `${29 * s}px sans-serif`;
        ctx.fillText(`可用: ${Format.money(Store.player.cash)}`, 400 * s, y + 142 * s);
    }
    
    renderEmpty(ctx, w, h, s) {
        const centerY = h / 2;
        
        ctx.font = `${63 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('📊', w / 2, centerY - 50 * s);
        
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${30 * s}px sans-serif`;
        ctx.fillText('暂无持仓', w / 2, centerY + 30 * s);
        
        ctx.font = `${34 * s}px sans-serif`;
        ctx.fillText('快去行情中心挑选股票吧~', w / 2, centerY + 70 * s);
    }
    
    /**
     * 渲染资产曲线图
     */
    renderAssetChart(ctx, w, s) {
        const history = Store.temp.assetHistory;
        if (history.length < 2) return;
        
        const x = 38 * s;
        const y = this.chartY;
        const chartW = w - 54 * s;
        const chartH = this.chartH;
        
        // 卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x, y, chartW, chartH, 12 * s);
        ctx.fill();
        
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('资产走势', x + 24 * s, y + 16 * s);
        
        // 图表区域（增大左侧padding给Y轴标签足够空间）
        const pad = { top: 42 * s, bottom: 18 * s, left: 78 * s, right: 38 * s };
        const plotW = chartW - pad.left - pad.right;
        const plotH = chartH - pad.top - pad.bottom;
        const plotX = x + pad.left;
        const plotY = y + pad.top;
        
        // 数据范围
        let minVal = Infinity, maxVal = -Infinity;
        for (const p of history) {
            if (p.totalAssets < minVal) minVal = p.totalAssets;
            if (p.totalAssets > maxVal) maxVal = p.totalAssets;
        }
        const range = maxVal - minVal || 1;
        const startVal = history[0].totalAssets;
        
        // 裁剪区域
        ctx.save();
        ctx.beginPath();
        ctx.rect(plotX, plotY, plotW, plotH);
        ctx.clip();
        
        // 网格线
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= 3; i++) {
            const gy = plotY + (plotH / 3) * i;
            ctx.beginPath();
            ctx.moveTo(plotX, gy);
            ctx.lineTo(plotX + plotW, gy);
            ctx.stroke();
        }
        
        // 基准线（初始资产）
        const baseY = plotY + plotH - ((startVal - minVal) / range) * plotH;
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(plotX, baseY);
        ctx.lineTo(plotX + plotW, baseY);
        ctx.stroke();
        ctx.setLineDash([]);
        
        // 资产曲线
        ctx.strokeStyle = Theme.colors.primary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < history.length; i++) {
            const px = plotX + (i / Math.max(history.length - 1, 1)) * plotW;
            const py = plotY + plotH - ((history[i].totalAssets - minVal) / range) * plotH;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
        
        // 渐变填充
        const grad = ctx.createLinearGradient(0, plotY, 0, plotY + plotH);
        grad.addColorStop(0, 'rgba(0, 200, 150, 0.15)');
        grad.addColorStop(1, 'rgba(0, 200, 150, 0)');
        ctx.fillStyle = grad;
        ctx.lineTo(plotX + plotW, plotY + plotH);
        ctx.lineTo(plotX, plotY + plotH);
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
        
        // Y轴标签 — 放在图表内部左侧，增大字体提高可读性
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${23 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        const labelX = plotX + 6 * s;
        ctx.fillText(Format.money(maxVal), labelX, plotY + 8 * s);
        
        // 底部标签
        ctx.textBaseline = 'bottom';
        ctx.fillText(Format.money(minVal), labelX, plotY + plotH - 6 * s);
        
        // 盈亏标记 — 标题同一行右侧
        const latestVal = history[history.length - 1].totalAssets;
        const isProfit = latestVal >= startVal;
        const changeColor = isProfit ? Theme.colors.up : Theme.colors.down;
        ctx.fillStyle = changeColor;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'top';
        ctx.fillText(isProfit ? '+' + Format.money(latestVal - startVal) : Format.money(latestVal - startVal), x + chartW - 14 * s, y + 16 * s);
    }
    
    renderPositionItem(ctx, item, x, y, w, h, index) {
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = index % 2 === 0 ? Theme.colors.bg : Theme.colors.card;
        ctx.fillRect(x, y, w, h - 1 * s);
        
        const stock = Store.stocks[item.stockId];
        if (!stock) return;
        
        const currentPrice = stock.currentPrice;
        const profit = (currentPrice - item.buyPrice) * item.quantity;
        const profitRate = (currentPrice - item.buyPrice) / item.buyPrice * 100;
        const profitColor = profit >= 0 ? Theme.colors.up : Theme.colors.down;
        
        // 股票名称
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${30 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.stockName, x + 30 * s, y + 35 * s);
        
        // 持仓成本
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${27 * s}px sans-serif`;
        ctx.fillText(`成本: ${Format.price(item.buyPrice)}`, x + 30 * s, y + 70 * s);
        
        // 当前价
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${31 * s}px sans-serif`;
        ctx.fillText(`现价: ${Format.price(currentPrice)}`, x + 30 * s, y + 105 * s);
        
        // 盈亏
        ctx.fillStyle = profitColor;
        ctx.font = `bold ${30 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText(Format.profit(profit), x + w - 30 * s, y + 40 * s);
        
        // 盈亏率
        ctx.fillStyle = profitColor;
        ctx.font = `${34 * s}px sans-serif`;
        ctx.fillText(Format.changeRate(profitRate), x + w - 30 * s, y + 80 * s);
        
        // 持仓数量
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${27 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(`${item.quantity}股`, x + 250 * s, y + 70 * s);
        
        // 市值
        ctx.fillText(`市值: ${Format.money(currentPrice * item.quantity)}`, x + 250 * s, y + 105 * s);
    }
    
    onPositionTap(item) {
        Store.selectedStock = Store.stocks[item.stockId];
        Router.switchTo('trade');
    }
    
    onTouchStart(x, y) {
        // 检查返回按钮
        for (const button of this.buttons) {
            if (button.contains(x, y)) {
                button.onTap();
                return true;
            }
        }
        
        // 检查TabBar
        if (this.tabBar.onTouchStart(x, y)) return true;
        
        // 检查列表
        if (this.listView.onTouchStart(x, y)) return true;
        
        return false;
    }
    
    onTouchMove(x, y) {
        this.listView.onTouchMove(x, y);
    }
    
    onTouchEnd(x, y) {
        this.listView.onTouchEnd(x, y);
    }
    
    onTabChange(index) {
        const scenes = ['home', 'market', 'trade', 'portfolio', 'profile'];
        Router.switchTo(scenes[index]);
    }
};

module.exports = PortfolioScene;
