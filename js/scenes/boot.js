/**
 * 启动/加载场景
 */
const { BaseScene } = require('./base.js');
const Theme = require('../ui/theme.js');
const Store = require('../store.js');
const Config = require('../config.js');
const Animations = require('../ui/animations.js');
const StockData = require('../stocks/data.js');
const MarketEngine = require('../stocks/engine.js');
const TradingSystem = require('../systems/trading.js');
const RankSystem = require('../systems/rank.js');
const TaskSystem = require('../systems/task.js');
const AchievementSystem = require('../systems/achievement.js');
const QuizSystem = require('../systems/quiz.js');
const SocialSystem = require('../systems/social.js');
const NewsSystem = require('../systems/news.js');
const Router = require('../router.js');

const BootScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.progress = 0;
        this.tipIndex = 0;
        this.tips = [
            '止损是股市生存的第一法则',
            '不要把鸡蛋放在一个篮子里',
            '别人贪婪时我恐惧，别人恐惧时我贪婪',
            '控制仓位就是控制风险',
            '趋势是你的朋友',
            '基本面选股，技术面择时'
        ];
        this.tipChangeTime = 0;
        this.currentTip = this.tips[0];
        this.showDisclaimer = false;    // 是否显示合规声明
        this.agreeBtnRect = null;       // 同意按钮区域
    }
    
    onEnter() {
        this.load();
    }
    
    async load() {
        const steps = [
            () => this.updateProgress(10, '初始化...'),
            () => this.updateProgress(30, '加载股票数据...'),
            () => this.updateProgress(50, '恢复玩家数据...'),
            () => this.updateProgress(70, '初始化行情引擎...'),
            () => this.updateProgress(90, '准备就绪...'),
            () => this.finishLoad()
        ];
        
        for (const step of steps) {
            await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 300));
            step();
        }
    }
    
    updateProgress(value, tip) {
        this.progress = value;
        if (tip) this.currentTip = tip;
    }
    
    async finishLoad() {
        this.progress = 100;
        this.currentTip = '正在进入游戏...';
        
        // 初始化系统
        await this.initSystems();
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // 检查是否需要展示合规声明
        if (!Store.settings.disclaimerAgreed) {
            this.showDisclaimer = true;
        } else {
            Router.switchTo('home');
        }
    }
    
    async initSystems() {
        // 加载玩家数据
        Store.loadPlayerData();
        
        // 检查每日重置
        Store.checkDailyReset();
        
        // 初始化股票数据
        Store.stocks = StockData.initStocks();
        
        // 初始化行情引擎
        MarketEngine.init(Store.stocks);
        
        // 初始化各系统
        TradingSystem.init();
        RankSystem.init();
        TaskSystem.init();
        AchievementSystem.init();
        QuizSystem.init();
        SocialSystem.init();
        NewsSystem.init();
        
        // 登录任务
        TaskSystem.onLogin();
    }
    
    update(dt) {
        if (this.showDisclaimer) return; // 声明页面不需要更新提示
        
        // 切换提示语
        this.tipChangeTime += dt;
        if (this.tipChangeTime > 3000) {
            this.tipChangeTime = 0;
            this.tipIndex = (this.tipIndex + 1) % this.tips.length;
        }
    }
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        if (this.showDisclaimer) {
            this.renderDisclaimer(ctx, w, h);
            return;
        }
        
        this.renderLoading(ctx, w, h);
    }
    
    renderLoading(ctx, w, h) {
        const s = this.scale;
        
        // 顶部装饰
        const gradient = ctx.createLinearGradient(0, 0, 0, h * 0.4);
        gradient.addColorStop(0, 'rgba(255, 215, 0, 0.1)');
        gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h * 0.4);
        
        // 游戏标题
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${40 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('大师之路', w / 2, h * 0.25);
        
        // 副标题
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText('Stock Evolution', w / 2, h * 0.36);
        
        // Logo区域 (使用文字代替)
        const logoY = h * 0.48;
        
        // 股票图标装饰
        ctx.font = `${57 * s}px sans-serif`;
        ctx.fillText('📈', w / 2 - 80 * s, logoY);
        ctx.fillText('💰', w / 2, logoY);
        ctx.fillText('📊', w / 2 + 80 * s, logoY);
        
        // 加载进度条背景
        const barWidth = 500 * s;
        const barHeight = 28 * s;
        const barX = (w - barWidth) / 2;
        const barY = h * 0.60;
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        ctx.roundRect(barX, barY, barWidth, barHeight, barHeight / 2);
        ctx.fill();
        
        // 加载进度条
        const progressWidth = barWidth * (this.progress / 100);
        if (progressWidth > 0) {
            const progressGradient = ctx.createLinearGradient(barX, 0, barX + barWidth, 0);
            progressGradient.addColorStop(0, Theme.colors.primary);
            progressGradient.addColorStop(1, '#FFA500');
            ctx.fillStyle = progressGradient;
            ctx.beginPath();
            ctx.roundRect(barX, barY, progressWidth, barHeight, barHeight / 2);
            ctx.fill();
        }
        
        // 进度文字（进度条下方留足间距）
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${28 * s}px sans-serif`;
        ctx.fillText(`${Math.floor(this.progress)}%`, w / 2, barY + barHeight + 50 * s);
        
        // 当前提示（进度文字下方）
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${32 * s}px sans-serif`;
        ctx.fillText(this.currentTip, w / 2, h * 0.77);
        
        // 底部提示轮播
        const showTip = this.tips[Math.floor(this.tipChangeTime / 500) % this.tips.length];
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.fillText(`💡 ${showTip}`, w / 2, h * 0.88);
        
        // 版本信息
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText('v1.0.0', w / 2, h * 0.96);
    }
    
    /**
     * 渲染合规声明弹窗（首次进入全屏展示）
     */
    renderDisclaimer(ctx, w, h) {
        const s = this.scale;
        
        // 半透明遮罩
        ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.fillRect(0, 0, w, h);
        
        // 声明卡片
        const cardW = 650 * s;
        const cardH = 900 * s;
        const cardX = (w - cardW) / 2;
        const cardY = (h - cardH) / 2;
        
        // 卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 24 * s);
        ctx.fill();
        
        // 卡片边框
        ctx.strokeStyle = Theme.colors.primary;
        ctx.lineWidth = 2 * s;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 24 * s);
        ctx.stroke();
        
        // 标题
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${29 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⚠️ 重要声明', cardX + cardW / 2, cardY + 60 * s);
        
        // 分隔线
        ctx.strokeStyle = Theme.colors.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cardX + 40 * s, cardY + 100 * s);
        ctx.lineTo(cardX + cardW - 40 * s, cardY + 100 * s);
        ctx.stroke();
        
        // 声明内容
        const contentX = cardX + 50 * s;
        const contentW = cardW - 100 * s;
        let textY = cardY + 140 * s;
        const lineHeight = 44 * s;
        
        const disclaimerLines = [
            '本游戏为虚拟模拟娱乐产品，',
            '所有股票数据均为系统模拟生成，',
            '不代表任何真实证券行情。',
            '',
            '本游戏不构成任何投资建议，',
            '不涉及任何真实金融交易。',
            '',
            '虚拟交易有风险，',
            '投资学习需谨慎。',
            '',
            '请勿将游戏经验',
            '作为真实投资依据。'
        ];
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${20 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        
        for (const line of disclaimerLines) {
            ctx.fillText(line, contentX, textY);
            textY += lineHeight;
        }
        
        // 重点提示框
        const tipY = cardY + 570 * s;
        ctx.fillStyle = 'rgba(255, 215, 0, 0.1)';
        ctx.beginPath();
        ctx.roundRect(contentX, tipY, contentW, 100 * s, 12 * s);
        ctx.fill();
        
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${17 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🎮 虚拟模拟 | 不构成投资建议', cardX + cardW / 2, tipY + 50 * s);
        
        // 同意按钮
        const btnW = 500 * s;
        const btnH = 90 * s;
        const btnX = (w - btnW) / 2;
        const btnY = cardY + cardH - 140 * s;
        
        const btnGradient = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY);
        btnGradient.addColorStop(0, Theme.colors.primary);
        btnGradient.addColorStop(1, '#FFA500');
        ctx.fillStyle = btnGradient;
        ctx.beginPath();
        ctx.roundRect(btnX, btnY, btnW, btnH, 45 * s);
        ctx.fill();
        
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${23 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('我已阅读并同意', btnX + btnW / 2, btnY + btnH / 2);
        
        // 保存按钮区域用于点击检测
        this.agreeBtnRect = { x: btnX, y: btnY, width: btnW, height: btnH };
    }
    
    onTouchStart(x, y) {
        // 检查声明页同意按钮
        if (this.showDisclaimer && this.agreeBtnRect) {
            const rect = this.agreeBtnRect;
            if (x >= rect.x && x <= rect.x + rect.width &&
                y >= rect.y && y <= rect.y + rect.height) {
                // 用户同意声明
                Store.agreeDisclaimer();
                this.showDisclaimer = false;
                Router.switchTo('home');
                return true;
            }
        }
        return false;
    }
    
    onTouchEnd(x, y) {}
};

module.exports = BootScene;
