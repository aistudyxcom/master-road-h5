/**
 * 主页场景
 */
const { BaseScene, NotificationSystem } = require('./base.js');
const Theme = require('../ui/theme.js');
const Store = require('../store.js');
const Components = require('../ui/components.js');
const RankSystem = require('../systems/rank.js');
const Router = require('../router.js');
const Format = require('../utils/format.js');
const MarketEngine = require('../stocks/engine.js');
const TradingSystem = require('../systems/trading.js');
const NewsSystem = require('../systems/news.js');
const Animations = require('../ui/animations.js');

const HomeScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.tickerOffset = 0;
        this.tickerText = '';
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;

        // 顶部区域 — 紧凑布局，各区块间距控制在 8~12*s
        this.headerHeight = 150 * s;

        // 段位卡片 (y=210, h=160)
        this.rankCard = this.addCard(30, 210, 690, 160);

        // 功能入口 (y=380, h=140) — 4个卡片左上角对齐，减小高度
        const features = [
            { x: 30, y: 380, icon: '📊', name: '行情', scene: 'market' },
            { x: 195, y: 380, icon: '💹', name: '交易', scene: 'trade' },
            { x: 360, y: 380, icon: '💼', name: '持仓', scene: 'portfolio' },
            { x: 525, y: 380, icon: '🎯', name: '任务', scene: 'taskCenter' }
        ];

        for (const f of features) {
            const card = this.addCard(f.x, f.y, 150, 140, {
                onTap: () => Router.switchTo(f.scene)
            });
            card.icon = f.icon;
            card.name = f.name;
        }

        // 市场动态 (y=530, h=248) — 内部间距加大
        this.marketCard = this.addCard(30, 530, 690, 248);

        // 快速操作 (y=790, h=138)
        this.quickCard = this.addCard(30, 790, 330, 138);
        this.quickCard.type = 'rank';
        this.quickCard.onTap = () => Router.switchTo('rankCenter');

        this.quickCard2 = this.addCard(390, 790, 330, 138);
        this.quickCard2.type = 'quiz';
        this.quickCard2.onTap = () => Router.switchTo('quizScene');

        // VIP会员入口 (y=942, h=80)
        this.vipCard = this.addCard(30, 942, 690, 80, {
            onTap: () => Router.switchTo('vipCenter')
        });

        // 排行榜入口（无视觉卡片，仅触摸）
        this.leaderboardCard = this.addCard(30, 1052, 690, 0);
        this.leaderboardCard.onTap = () => Router.switchTo('leaderboard');

        // 持仓概览卡片 (y=1052, h=130)
        this.portfolioOverviewCard = this.addCard(30, 1052, 690, 130);

        // 底部TabBar
        this.setupTabBar();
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
            defaultIndex: 0,
            onChange: (index) => this.onTabChange(index)
        });
    }
    
    onTabChange(index) {
        const scenes = ['home', 'market', 'trade', 'portfolio', 'profile'];
        Router.switchTo(scenes[index]);
    }
    
    update(dt) {
        RankSystem.updateProgress();
        
        // 滚动新闻播报
        this.tickerText = NewsSystem.getTickerText();
        this.tickerOffset += dt * 60; // 像素/秒滚动
        // 测量文本宽度以重置
        const estimatedWidth = this.tickerText.length * 22 * this.scale;
        if (this.tickerOffset > estimatedWidth + this.width) {
            this.tickerOffset = -this.width;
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
        
        // 渲染顶部标题栏
        this.renderHeader(ctx, w, h, s);
        
        // 渲染新闻滚动播报条
        this.renderNewsTicker(ctx, w, s);
        
        // 渲染段位卡片
        this.renderRankCard(ctx, w, s);
        
        // 渲染功能入口
        this.renderFeatureCards(ctx, s);
        
        // 渲染市场动态
        this.renderMarketCard(ctx, w, s);
        
        // 渲染快速操作
        this.renderQuickCards(ctx, s);
        
        // 渲染VIP会员入口
        this.renderVIPCard(ctx, w, s);
        
        // 渲染持仓概览
        this.renderPortfolioOverview(ctx, w, s);
        
        // 渲染风险提示
        this.renderDisclaimer(ctx, w, h, s);
        
        // 渲染TabBar
        this.tabBar.render(ctx);
        
        // 注意：卡片背景和内容已在 renderRankCard/renderFeatureCards 等专用方法中绘制，
        // 不再通过 card.render() 重绘，避免覆盖已渲染的内容。
        
        // 渲染通知
        NotificationSystem.render(ctx, w);
        
        // 底部合规提示已在 renderDisclaimer 中渲染
    }
    
    renderHeader(ctx, w, h, s) {
        // 背景渐变
        const headerH = 150 * s;
        const gradient = ctx.createLinearGradient(0, 0, 0, headerH);
        gradient.addColorStop(0, Theme.colors.bgDark);
        gradient.addColorStop(1, Theme.colors.bg);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, headerH);

        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${36 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('大师之路', w / 2, 90 * s);

        // 新手指南按钮
        ctx.font = `${30 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('📖', 50 * s, 90 * s);

        // 设置按钮
        ctx.font = `${30 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText('⚙️', w - 50 * s, 90 * s);
    }
    
    renderRankCard(ctx, w, s) {
        const x = 30 * s;
        const y = 210 * s;
        const cardW = 690 * s;
        const cardH = 160 * s;
        
        // 卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 16 * s);
        ctx.fill();
        
        // 段位图标
        const rank = RankSystem.getCurrentRank();
        ctx.font = `${58 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(rank.icon, x + 25 * s, y + cardH / 2);
        
        // 段位名称
        ctx.fillStyle = RankSystem.getRankColor(Store.player.level);
        ctx.font = `bold ${34 * s}px sans-serif`;
        ctx.textBaseline = 'middle';
        ctx.fillText(rank.name, x + 130 * s, y + 44 * s);
        
        // 玩家昵称
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${28 * s}px sans-serif`;
        ctx.textBaseline = 'middle';
        ctx.fillText(Store.player.nickname, x + 130 * s, y + 80 * s);
        
        // 进度条
        const progressX = x + 130 * s;
        const progressY = y + 108 * s;
        const progressW = 240 * s;
        const progressH = 12 * s;
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        ctx.roundRect(progressX, progressY, progressW, progressH, progressH / 2);
        ctx.fill();
        
        const fillW = progressW * (RankSystem.progress / 100);
        if (fillW > 0) {
            ctx.fillStyle = RankSystem.getRankColor(Store.player.level);
            ctx.beginPath();
            ctx.roundRect(progressX, progressY, fillW, progressH, progressH / 2);
            ctx.fill();
        }
        
        // 进度文字
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${RankSystem.progress}%`, progressX + progressW + 10 * s, progressY + progressH / 2);
        
        // 总资产（右上）
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(Format.money(Store.player.totalAssets), w - 50 * s, y + 46 * s);
        
        // 累计收益（右下）
        const profit = Store.player.totalProfit;
        const profitColor = profit >= 0 ? Theme.colors.up : Theme.colors.down;
        ctx.fillStyle = profitColor;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.fillText(Format.changeRate(profit >= 0 ? profit / 100000 : 0), w - 50 * s, y + 80 * s);
    }
    
    renderFeatureCards(ctx, s) {
        const features = [
            { x: 30, y: 380, icon: '📊', name: '行情' },
            { x: 195, y: 380, icon: '💹', name: '交易' },
            { x: 360, y: 380, icon: '💼', name: '持仓' },
            { x: 525, y: 380, icon: '🎯', name: '任务' }
        ];
        
        for (const f of features) {
            const x = f.x * s;
            const y = f.y * s;
            const w = 150 * s;
            const h = 140 * s;
            
            // 卡片背景
            ctx.fillStyle = Theme.colors.card;
            ctx.beginPath();
            ctx.roundRect(x, y, w, h, 16 * s);
            ctx.fill();
            
            // 图标
            ctx.font = `${50 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(f.icon, x + w / 2, y + 42 * s);
            
            // 名称
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `${34 * s}px sans-serif`;
            ctx.fillText(f.name, x + w / 2, y + 100 * s);
        }
    }
    
    renderMarketCard(ctx, w, s) {
        const x = 30 * s;
        const y = 530 * s;
        const cardW = 690 * s;
        const cardH = 248 * s;
        
        // 卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 16 * s);
        ctx.fill();
        
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('市场动态', x + 25 * s, y + 38 * s);
        
        // 查看更多
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${23 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('更多 >', w - 54 * s, y + 38 * s);
        
        // 涨幅榜 — 加大标题与列表间距
        const gainers = MarketEngine.getGainers(3);
        const startY = y + 94 * s;
        
        for (let i = 0; i < gainers.length; i++) {
            const stock = gainers[i];
            const rowY = startY + i * 48 * s;
            
            // 股票名
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `bold ${26 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(stock.name, x + 30 * s, rowY);
            
            // 价格
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${24 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(Format.price(stock.currentPrice), x + cardW / 2, rowY);
            
            // 涨跌幅
            let rateStr;
            const rate = stock.changeRate || 0;
            if (Math.abs(rate) > 9999) {
                rateStr = rate >= 0 ? '+涨停' : '-跌停';
            } else {
                const sign = rate >= 0 ? '+' : '';
                rateStr = `${sign}${rate.toFixed(2)}%`;
            }
            ctx.fillStyle = rate >= 0 ? Theme.colors.up : Theme.colors.down;
            ctx.font = `bold ${26 * s}px sans-serif`;
            ctx.textAlign = 'right';
            ctx.fillText(rateStr, w - 54 * s, rowY);
        }
        
        // 分隔线 — 加大列表与分隔线间距
        const sepY = startY + 112 * s;
        ctx.strokeStyle = Theme.colors.border;
        ctx.lineWidth = 1 * s;
        ctx.beginPath();
        ctx.moveTo(x + 25 * s, sepY);
        ctx.lineTo(x + cardW - 25 * s, sepY);
        ctx.stroke();
        
        // 底部市场概况 — 加大分隔线与统计间距
        const statsY = sepY + 38 * s;
        const stocks = Object.values(Store.stocks);
        const upCount = stocks.filter(s => s.changeRate > 0).length;
        const downCount = stocks.filter(s => s.changeRate < 0).length;
        
        ctx.font = `${23 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        
        ctx.fillStyle = Theme.colors.up;
        ctx.fillText(`↑${upCount}`, x + 60 * s, statsY);
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.fillText('上涨', x + 110 * s, statsY);
        
        ctx.fillStyle = Theme.colors.down;
        ctx.fillText(`↓${downCount}`, x + 220 * s, statsY);
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.fillText('下跌', x + 270 * s, statsY);
    }
    
    renderQuickCards(ctx, s) {
        // 段位中心
        const x1 = 30 * s;
        const y1 = 790 * s;
        const w1 = 330 * s;
        const h1 = 138 * s;
        
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x1, y1, w1, h1, 16 * s);
        ctx.fill();
        
        ctx.font = `${40 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🏆', x1 + 50 * s, y1 + h1 / 2);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('段位中心', x1 + 100 * s, y1 + 48 * s);
        
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText('查看我的段位', x1 + 100 * s, y1 + 84 * s);
        
        // 知识考核
        const x2 = 390 * s;
        const y2 = 790 * s;
        const w2 = 330 * s;
        const h2 = 138 * s;
        
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x2, y2, w2, h2, 16 * s);
        ctx.fill();
        
        ctx.font = `${40 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('📚', x2 + 50 * s, y2 + h2 / 2);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('知识考核', x2 + 100 * s, y2 + 48 * s);
        
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText('学习投资知识', x2 + 100 * s, y2 + 84 * s);
    }
    
    renderVIPCard(ctx, w, s) {
        const x = 30 * s;
        const y = 942 * s;
        const cardW = 690 * s;
        const cardH = 80 * s;
        
        // 卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 16 * s);
        ctx.fill();
        
        // 左侧金色装饰条
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.roundRect(x, y + 6 * s, 4 * s, cardH - 12 * s, 2 * s);
        ctx.fill();
        
        // 图标
        ctx.font = `${34 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('👑', x + 28 * s, y + cardH / 2);
        
        // 标题
        ctx.fillStyle = '#FFD700';
        ctx.font = `bold ${26 * s}px sans-serif`;
        ctx.fillText('VIP 会员', x + 80 * s, y + 30 * s);
        
        // 描述
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${22 * s}px sans-serif`;
        
        const VIPSystem = require('../systems/vip.js');
        const vip = VIPSystem.getCurrentVIP();
        if (vip.isActive) {
            ctx.fillText(`${vip.icon} ${vip.name} · 剩余${vip.remainingDays}天`, x + 80 * s, y + 56 * s);
        } else {
            ctx.fillText('开通VIP享手续费折扣、多倍PK等特权', x + 80 * s, y + 56 * s);
        }
        
        // 右侧箭头
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${28 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText('›', x + cardW - 28 * s, y + cardH / 2);
    }
    
    renderPortfolioOverview(ctx, w, s) {
        const x = 30 * s;
        const y = 1052 * s;
        const cardW = 690 * s;
        const cardH = 130 * s;
        
        // 卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 16 * s);
        ctx.fill();
        
        // 标题行
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${26 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('持仓概览', x + 25 * s, y + 30 * s);
        
        // 持仓数量
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `${30 * s}px sans-serif`;
        ctx.textBaseline = 'middle';
        ctx.fillText(`${Store.portfolio.length}只`, x + 25 * s, y + 66 * s);
        
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText('持有股票', x + 80 * s, y + 66 * s);
        
        // 持仓统计
        const stats = TradingSystem.getPortfolioStats();
        
        // === 左列：持仓市值 ===
        const colLabelY = y + 48 * s;
        const colValueY = y + 82 * s;
        const colCX = x + 280 * s;   // 左列中心
        const colRX = x + 510 * s;   // 右列中心
        
        // 左列标签
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('持仓市值', colCX, colLabelY);
        
        // 左列数值
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${32 * s}px sans-serif`;
        ctx.fillText(Format.money(stats.totalValue), colCX, colValueY);
        
        // === 右列：持仓盈亏 ===
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText('持仓盈亏', colRX, colLabelY);
        
        const profitColor = stats.totalProfit >= 0 ? Theme.colors.up : Theme.colors.down;
        ctx.fillStyle = profitColor;
        ctx.font = `bold ${32 * s}px sans-serif`;
        ctx.fillText(Format.profit(stats.totalProfit), colRX, colValueY);
        
        // 重置 textAlign
        ctx.textAlign = 'left';
    }
    
    /**
     * 渲染新闻滚动播报条
     */
    renderNewsTicker(ctx, w, s) {
        const y = 150 * s;
        const barH = 44 * s;
        const news = NewsSystem.getRecent(1);
        const isImportant = news.length > 0;
        
        // 背景条
        const bgColor = isImportant 
            ? (news[0].category === 'positive' ? 'rgba(38, 166, 154, 0.12)' : 'rgba(239, 83, 80, 0.12)')
            : 'rgba(255, 255, 255, 0.04)';
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, y, w, barH);
        
        // 图标
        ctx.font = `${26 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const icon = isImportant ? (news[0].category === 'positive' ? '📈' : '📉') : '📰';
        ctx.fillText(icon, 15 * s, y + barH / 2);
        
        // 裁剪区域
        ctx.save();
        ctx.beginPath();
        ctx.rect(45 * s, y, w - 60 * s, barH);
        ctx.clip();
        
        // 滚动文字
        ctx.fillStyle = isImportant
            ? (news[0].category === 'positive' ? '#26A69A' : '#EF5350')
            : Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        
        const textX = 45 * s - this.tickerOffset;
        ctx.fillText(this.tickerText, textX, y + barH / 2);
        
        // 如果文本不够宽，重复一次
        const textW = this.tickerText.length * 30 * s;
        if (textX + textW < w) {
            ctx.fillText(this.tickerText, textX + textW + 54 * s, y + barH / 2);
        }
        
        ctx.restore();
        
        // 时间戳
        if (isImportant) {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${19 * s}px sans-serif`;
            ctx.textAlign = 'right';
            ctx.fillText('实时', w - 10 * s, y + barH / 2);
        }
    }
    
    renderDisclaimer(ctx, w, h, s) {
        const barY = h - 142 * s;
        const barH = 36 * s;
        
        // 半透明背景条
        ctx.fillStyle = 'rgba(255, 215, 0, 0.12)';
        ctx.fillRect(0, barY, w, barH);
        
        // 提示文字
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${22 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⚠️ 虚拟模拟 | 不构成投资建议 | 不涉及真实金融交易', w / 2, barY + barH / 2);
    }
    
    onTouchStart(x, y) {
        // 先调用基类处理所有 Card/Button 组件（与 TradeScene 同理，必须调用 super）
        if (super.onTouchStart(x, y)) return true;
        
        const s = this.scale;
        
        // 检查新手指南按钮（📖 在左上角 50*s, 90*s 附近，x 坐标需同步缩放）
        if (x >= 20 * s && x <= 120 * s && y >= 50 * s && y <= 130 * s) {
            Router.switchTo('guide');
            return true;
        }
        
        // 检查TabBar
        if (this.tabBar.onTouchStart(x, y)) return true;
        
        return false;
    }
    
    onTouchEnd(x, y) {
        // 检查TabBar
        this.tabBar.onTouchEnd(x, y);
        
        // 检查卡片
        for (const card of this.cards) {
            if (card.onTouchEnd) card.onTouchEnd(x, y);
        }
    }
};

module.exports = HomeScene;
