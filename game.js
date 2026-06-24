/**
 * 大师之路 - HTML5 Web 游戏入口
 * Master's Path - HTML5 Web Game
 */

// 引入配置和主题
const Config = require('./js/config.js');
const Theme = require('./js/ui/theme.js');
const Store = require('./js/store.js');
const Router = require('./js/router.js');
const Format = require('./js/utils/format.js');
const Storage = require('./js/utils/storage.js');
const Cloud = require('./js/utils/cloud.js');
const MathUtils = require('./js/utils/math.js');
const Components = require('./js/ui/components.js');
const Animations = require('./js/ui/animations.js');

// 股票数据
const StockData = require('./js/stocks/data.js');
const MarketEngine = require('./js/stocks/engine.js');

// 系统
const TradingSystem = require('./js/systems/trading.js');
const RankSystem = require('./js/systems/rank.js');
const TaskSystem = require('./js/systems/task.js');
const AchievementSystem = require('./js/systems/achievement.js');
const QuizSystem = require('./js/systems/quiz.js');
const SocialSystem = require('./js/systems/social.js');
const NewsSystem = require('./js/systems/news.js');

// 场景
const { NotificationSystem, BaseScene } = require('./js/scenes/base.js');
const BootScene = require('./js/scenes/boot.js');
const HomeScene = require('./js/scenes/home.js');
const MarketScene = require('./js/scenes/market.js');
const TradeScene = require('./js/scenes/trade.js');
const PortfolioScene = require('./js/scenes/portfolio.js');
const RankCenterScene = require('./js/scenes/rankCenter.js');
const TaskCenterScene = require('./js/scenes/taskCenter.js');
const QuizScene = require('./js/scenes/quizScene.js');
const LeaderboardScene = require('./js/scenes/leaderboard.js');
const ProfileScene = require('./js/scenes/profile.js');
const GuideScene = require('./js/scenes/guide.js');

// 游戏主类
class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = null;
        this.scale = 1;
        this.lastTime = 0;
        this.running = false;
        this.touchStartPos = null;
        
        // 触摸/鼠标坐标转换比例
        this.touchScaleX = 1;
        this.touchScaleY = 1;
        
        this.init();
    }
    
    init() {
        console.log('大师之路 - 初始化中...');
        
        // 设置 Canvas 内部分辨率（设计稿 750×1334）
        this.canvas.width = 750;
        this.canvas.height = 1334;
        this.ctx = this.canvas.getContext('2d');
        this._patchRoundRect(this.ctx);
        
        // 等比缩放适配：按设计稿比例缩放到窗口内，保留黑边
        const screenW = window.innerWidth;
        const screenH = window.innerHeight;
        const designRatio = 750 / 1334;      // ≈ 0.562
        const screenRatio = screenW / screenH;
        
        var displayW, displayH;
        if (screenRatio <= designRatio) {
            // 窗口更窄 → 宽度撑满，高度留黑边
            displayW = screenW;
            displayH = screenW / designRatio;
        } else {
            // 窗口更宽 → 高度撑满，宽度留黑边
            displayH = screenH;
            displayW = screenH * designRatio;
        }
        
        this.canvas.style.width = Math.floor(displayW) + 'px';
        this.canvas.style.height = Math.floor(displayH) + 'px';
        
        // 居中
        this.canvas.style.left = Math.floor((screenW - displayW) / 2) + 'px';
        this.canvas.style.top = Math.floor((screenH - displayH) / 2) + 'px';
        
        this.displayW = displayW;
        this.displayH = displayH;
        this.offsetX = (screenW - displayW) / 2;
        this.offsetY = (screenH - displayH) / 2;
        
        // 触摸坐标转换
        this.touchScaleX = this.canvas.width / displayW;
        this.touchScaleY = this.canvas.height / displayH;
        this.scale = this.canvas.width / 750;
        
        console.log('屏幕尺寸: ' + screenW + 'x' + screenH);
        console.log('显示尺寸: ' + displayW.toFixed(0) + 'x' + displayH.toFixed(0));
        console.log('偏移: ' + this.offsetX.toFixed(0) + ', ' + this.offsetY.toFixed(0));
        
        // 初始化路由和云服务
        Router.init(this.canvas);
        Cloud.init();
        this.registerScenes();
        this.setupInputEvents();
        this.initUID();
        
        // 启动
        this.start();
    }
    
    // roundRect polyfill（兼容不支持此 API 的浏览器）
    _patchRoundRect(ctx) {
        if (ctx.roundRect) return;
        ctx.roundRect = function(x, y, w, h, radii) {
            var r = typeof radii === 'number' ? [radii, radii, radii, radii] : (radii || [0, 0, 0, 0]);
            var tl = Math.max(0, Math.min(r[0] || 0, w / 2, h / 2));
            var tr = Math.max(0, Math.min(r[1] || 0, w / 2, h / 2));
            var br = Math.max(0, Math.min(r[2] || 0, w / 2, h / 2));
            var bl = Math.max(0, Math.min(r[3] || 0, w / 2, h / 2));
            this.beginPath();
            this.moveTo(x + tl, y);
            this.lineTo(x + w - tr, y);
            if (tr > 0) this.arcTo(x + w, y, x + w, y + tr, tr);
            this.lineTo(x + w, y + h - br);
            if (br > 0) this.arcTo(x + w, y + h, x + w - br, y + h, br);
            this.lineTo(x + bl, y + h);
            if (bl > 0) this.arcTo(x, y + h, x, y + h - bl, bl);
            this.lineTo(x, y + tl);
            if (tl > 0) this.arcTo(x, y, x + tl, y, tl);
            this.closePath();
            return this;
        };
    }
    
    registerScenes() {
        Router.register('boot', BootScene);
        Router.register('home', HomeScene);
        Router.register('market', MarketScene);
        Router.register('trade', TradeScene);
        Router.register('portfolio', PortfolioScene);
        Router.register('rankCenter', RankCenterScene);
        Router.register('taskCenter', TaskCenterScene);
        Router.register('quizScene', QuizScene);
        Router.register('leaderboard', LeaderboardScene);
        Router.register('profile', ProfileScene);
        Router.register('guide', GuideScene);
        
        try {
            const VIPCenterScene = require('./js/scenes/vipCenter.js');
            if (VIPCenterScene) {
                Router.register('vipCenter', VIPCenterScene);
                console.log('[VIP] 场景注册成功');
            }
        } catch (e) {
            console.error('[VIP] 场景加载失败:', e.message || e);
        }
        
        console.log('场景注册完成');
    }
    
    setupInputEvents() {
        const canvas = this.canvas;
        const getPos = (e) => {
            const rect = canvas.getBoundingClientRect();
            return {
                x: (e.clientX - rect.left) * this.touchScaleX,
                y: (e.clientY - rect.top) * this.touchScaleY
            };
        };
        
        // === 触摸事件（移动端）===
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (e.touches.length > 0) {
                const pos = getPos(e.touches[0]);
                this.touchStartPos = pos;
                Router.onTouchStart(pos.x, pos.y);
            }
        }, { passive: false });
        
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (e.touches.length > 0) {
                const pos = getPos(e.touches[0]);
                Router.onTouchMove(pos.x, pos.y);
            }
        }, { passive: false });
        
        canvas.addEventListener('touchend', (e) => {
            if (this.touchStartPos) {
                Router.onTouchEnd(this.touchStartPos.x, this.touchStartPos.y);
                this.touchStartPos = null;
            }
        });
        
        // === 鼠标事件（PC端）===
        canvas.addEventListener('mousedown', (e) => {
            const pos = getPos(e);
            this.touchStartPos = pos;
            Router.onTouchStart(pos.x, pos.y);
        });
        
        canvas.addEventListener('mousemove', (e) => {
            if (e.buttons > 0) {
                const pos = getPos(e);
                Router.onTouchMove(pos.x, pos.y);
            }
        });
        
        canvas.addEventListener('mouseup', (e) => {
            if (this.touchStartPos) {
                Router.onTouchEnd(this.touchStartPos.x, this.touchStartPos.y);
                this.touchStartPos = null;
            }
        });

        // === 滚轮事件（PC端翻页滚动）===
        canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            const pos = getPos(e);
            Router.onWheel(pos.x, pos.y, e.deltaY);
        }, { passive: false });

        // === 键盘事件（PC端上下滚轮翻页）===
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                e.preventDefault();
                Router.onKeyDown(e.key);
            }
        });
        
        console.log('输入事件已设置 (触屏+鼠标+滚轮+键盘)');
    }
    
    initUID() {
        if (!Store.player.uid) {
            // Web 版用 localStorage 持久化 UID
            let uid = localStorage.getItem('stock_master_uid');
            if (!uid) {
                uid = 'web_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
                localStorage.setItem('stock_master_uid', uid);
            }
            Store.player.uid = uid;
            console.log('[Init] 本地UID:', uid);
        }
    }
    
    start() {
        console.log('游戏开始');
        this.running = true;
        this.lastTime = performance.now();
        
        // 行情引擎事件 → 新闻播报
        MarketEngine.onEvent = (stock, event) => {
            NewsSystem.queue.unshift({
                id: Date.now(),
                text: `【${event.name}】${stock.name}: ${event.desc}`,
                category: event.impact > 0 ? 'positive' : 'negative',
                impact: event.impact,
                scope: 'stock',
                sector: stock.sector,
                stockId: stock.id,
                time: Date.now(),
                ttl: 15000
            });
            if (NewsSystem.queue.length > NewsSystem.maxQueue) NewsSystem.queue.pop();
        };
        
        Router.switchTo('boot');
        this.loop();
    }
    
    loop() {
        if (!this.running) return;
        
        const currentTime = performance.now();
        const dt = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        
        // 主更新
        this.update(dt);
        this.render();
        
        // 系统更新
        Animations.update(currentTime);
        NotificationSystem.update();
        MarketEngine.update(dt);
        Store.updateTotalAssets();
        Store.recordAssetSnapshot();
        TaskSystem.checkProfitTask();
        NewsSystem.update(dt);
        NewsSystem.generateEvent(Store.stocks);
        TradingSystem.checkStopLossTakeProfit();
        RankSystem.updatePromotionMatch();
        SocialSystem.updatePK();
        
        // 下一帧
        window.requestAnimationFrame(() => this.loop());
    }
    
    update(dt) {
        Router.update(dt);
    }
    
    render() {
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        Router.render();
        NotificationSystem.render(ctx, w, this.scale);
    }
    
    pause() {
        this.running = false;
    }
    
    resume() {
        if (!this.running) {
            this.running = true;
            this.lastTime = performance.now();
            this.loop();
        }
    }
    
    restart() {
        Store.reset();
        Router.switchTo('boot');
    }
}

// ========== Web 入口 ==========
window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) {
        console.error('找不到 #gameCanvas 元素');
        return;
    }
    const game = new Game(canvas);
    
    // 页面生命周期
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            game.pause();
            Store.savePlayerData();
        } else {
            game.resume();
        }
    });
    
    window.addEventListener('pagehide', () => {
        game.pause();
        Store.savePlayerData();
    });
});

module.exports = Game;
