// 大师之路 H5 Bundle — 34 modules
(function(){
var __modules = {};
var __exports = {};

function __require(id) {
  if (__exports.hasOwnProperty(id)) return __exports[id];
  var m = __modules[id];
  if (!m) throw new Error("Module not found: "+id);
  var e = {};
  __exports[id] = e;
  var ret = m.call(e, e, __require);
  if (ret !== undefined) __exports[id] = ret;
  return __exports[id];
}

__modules["js/config.js"]=function(e,r){
/**
 * 全局配置常量
 */

const Config = {
    // 游戏名称
    GAME_NAME: '大师之路',
    GAME_NAME_EN: 'Master\'s Path',
    
    // 设计基准尺寸
    BASE_WIDTH: 750,
    BASE_HEIGHT: 1334,
    
    // 初始资金
    INITIAL_CASH: 100000,
    
    // 手续费率 (双边0.1%)
    COMMISSION_RATE: 0.001,
    
    // 每手数量
    LOT_SIZE: 100,
    
    // 段位配置
    RANKS: [
        { level: 1, name: '青铜', icon: '🥉', profitRequired: 0, unlockStocks: 5, features: ['市价单'] },
        { level: 2, name: '白银', icon: '🥈', profitRequired: 0.1, unlockStocks: 10, features: ['限价单'] },
        { level: 3, name: '黄金', icon: '🥇', profitRequired: 0.3, unlockStocks: 20, features: ['止损止盈'] },
        { level: 4, name: '铂金', icon: '💎', profitRequired: 0.6, unlockStocks: 30, features: ['融资融券'] },
        { level: 5, name: '钻石', icon: '👑', profitRequired: 1.0, unlockStocks: 30, features: ['衍生品'] },
        { level: 6, name: '大师', icon: '🏆', profitRequired: 2.0, unlockStocks: 30, features: ['量化策略'] },
        { level: 7, name: '股神', icon: '⭐', profitRequired: 5.0, unlockStocks: 30, features: ['专属称号'] }
    ],
    
    // 板块配置
    SECTORS: {
        TECH: { name: '科技', color: '#4FC3F7', volatility: 0.025 },
        FINANCE: { name: '金融', color: '#FFD54F', volatility: 0.015 },
        CONSUMER: { name: '消费', color: '#81C784', volatility: 0.012 },
        ENERGY: { name: '能源', color: '#FF8A65', volatility: 0.02 },
        MEDICAL: { name: '医药', color: '#BA68C8', volatility: 0.018 }
    },
    
    // 行情更新间隔 (ms)
    TICK_INTERVAL: 100,
    
    // K线历史数据长度
    KLINE_LENGTH: 100,
    
    // MA周期
    MA_PERIODS: [5, 20],
    
    // 任务刷新时间 (每日0点)
    DAILY_RESET_HOUR: 0,
    
    // 每日任务
    DAILY_TASKS: [
        { id: 'login', name: '每日登录', desc: '登录游戏', reward: { gold: 100 }, target: 1 },
        { id: 'trade', name: '完成交易', desc: '完成1笔交易', reward: { gold: 50 }, target: 1 },
        { id: 'view_market', name: '关注行情', desc: '查看行情3次', reward: { gold: 30 }, target: 3 },
        { id: 'quiz', name: '学习知识', desc: '完成知识问答1题', reward: { gold: 80 }, target: 1 },
        { id: 'profit', name: '盈利目标', desc: '当日盈利>2%', reward: { gold: 200 }, target: 0.02 }
    ],
    
    // 知识考核配置
    QUIZ: {
        questionsPerLevel: 5,
        passCorrectRate: 0.8,  // 80%正确率通过
        levels: [1, 2, 3, 4, 5] // 可考核的段位等级
    },
    
    // 云开发配置
    CLOUD: {
        // 替换为你的云环境ID（微信开发者工具 → 云开发控制台获取）
        // 格式如: 'cloud1-xxxxx'
        env: 'YOUR_CLOUD_ENV_HERE',
        timeout: 5000,
        // 设为 true 时，云环境未配置也不会阻塞游戏
        gracefulFallback: true
    },
    
    // ===== VIP 会员体系 =====
    VIP_TIERS: {
        // 等级定义
        FREE: 0,
        SILVER: 1,
        GOLD: 2,
        DIAMOND: 3
    },
    
    // VIP 等级配置
    VIP_CONFIG: [
        {
            level: 0,
            name: '普通用户',
            icon: '👤',
            color: '#A0A0B0',
            price: 0,
            duration: 0,
            commissionRate: 0.001,     // 0.1%
            dailyPKLimit: 3,
            dailyGoldBonus: 0,
            indicators: [],
            benefits: ['基础行情', '市价交易', '3次PK/天', '基础任务'],
            frame: ''
        },
        {
            level: 1,
            name: '白银VIP',
            icon: '🥈',
            color: '#C0C0C0',
            price: 1000,               // 游戏金币
            duration: 30,              // 天
            commissionRate: 0.0005,    // 0.05%
            dailyPKLimit: 5,
            dailyGoldBonus: 50,
            indicators: [],
            benefits: ['手续费减半', '5次PK/天', '每日+50金币', '专属银框'],
            frame: '🥈 '
        },
        {
            level: 2,
            name: '黄金VIP',
            icon: '🥇',
            color: '#FFD700',
            price: 5000,
            duration: 30,
            commissionRate: 0.00025,   // 0.025%
            dailyPKLimit: 10,
            dailyGoldBonus: 150,
            indicators: ['MACD', 'RSI'],
            benefits: ['手续费0.025%', '10次PK/天', '每日+150金币', 'MACD+RSI指标'],
            frame: '🥇 '
        },
        {
            level: 3,
            name: '钻石VIP',
            icon: '💎',
            color: '#BA68C8',
            price: 20000,
            duration: 30,
            commissionRate: 0,         // 0手续费
            dailyPKLimit: Infinity,
            dailyGoldBonus: 500,
            indicators: ['MACD', 'RSI', 'KDJ', 'BOLL', 'VOL'],
            benefits: ['0手续费', '无限PK', '每日+500金币', '全技术指标', '云存档', '排行榜优先'],
            frame: '💎 '
        }
    ],
    
    // 存储键名
    STORAGE_KEYS: {
        PLAYER_DATA: 'player_data',
        PORTFOLIO: 'portfolio',
        STOCK_DATA: 'stock_data',
        DAILY_TASKS: 'daily_tasks',
        ACHIEVEMENTS: 'achievements',
        SETTINGS: 'settings'
    }
};

// 导出
return Config;

};

__modules["js/ui/theme.js"]=function(e,r){
/**
 * 主题配色
 */

const Theme = {
    // 颜色
    colors: {
        // 背景
        bg: '#1A1A2E',
        bgDark: '#12121F',
        card: '#16213E',
        cardLight: '#1F2B4D',
        
        // 主色
        primary: '#FFD700',
        primaryDark: '#CC9900',
        primaryLight: '#FFDF33',
        
        // 涨跌
        up: '#FF4757',
        down: '#2ED573',
        flat: '#A0A0B0',
        
        // 文字
        text: '#FFFFFF',
        textSecondary: '#A0A0B0',
        textMuted: '#6C6C80',
        
        // 边框
        border: 'rgba(255, 255, 255, 0.1)',
        borderLight: 'rgba(255, 255, 255, 0.2)',
        
        // 渐变
        gradientGold: ['#FFD700', '#FFA500'],
        gradientUp: ['#FF4757', '#FF6B7A'],
        gradientDown: ['#2ED573', '#5AE592'],
        
        // 板块颜色
        sector: {
            TECH: '#4FC3F7',
            FINANCE: '#FFD54F',
            CONSUMER: '#81C784',
            ENERGY: '#FF8A65',
            MEDICAL: '#BA68C8'
        }
    },
    
    // 阴影
    shadows: {
        card: {
            offsetX: 0,
            offsetY: 4,
            blur: 12,
            color: 'rgba(0, 0, 0, 0.3)'
        },
        button: {
            offsetX: 0,
            offsetY: 2,
            blur: 8,
            color: 'rgba(0, 0, 0, 0.2)'
        }
    },
    
    // 字体大小
    fontSize: {
        xs: 20,
        sm: 24,
        md: 28,
        lg: 32,
        xl: 40,
        xxl: 56
    },
    
    // 间距
    spacing: {
        xs: 10,
        sm: 15,
        md: 20,
        lg: 30,
        xl: 40
    },
    
    // 圆角
    borderRadius: {
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        full: 999
    },
    
    // 获取板块颜色
    getSectorColor(sector) {
        return this.colors.sector[sector] || this.colors.textSecondary;
    },
    
    // 获取涨跌颜色
    getChangeColor(change) {
        if (change > 0) return this.colors.up;
        if (change < 0) return this.colors.down;
        return this.colors.flat;
    },
    
    // 创建渐变
    createGradient(ctx, x1, y1, x2, y2, colors) {
        const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
        colors.forEach((color, index) => {
            gradient.addColorStop(index / (colors.length - 1), color);
        });
        return gradient;
    },
    
    // 绘制圆角矩形
    roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    },
    
    // 绘制圆形头像背景
    circleAvatar(ctx, x, y, r, bgColor) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = bgColor;
        ctx.fill();
    }
};

return Theme;

};

__modules["js/utils/storage.js"]=function(e,r){
/**
 * 本地存储封装 — Web 版 (localStorage)
 */

const Storage = {
    prefix: 'stock_master_',
    
    set(key, value) {
        try {
            localStorage.setItem(this.prefix + key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Storage.set error:', e);
            return false;
        }
    },
    
    get(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(this.prefix + key);
            if (data) return JSON.parse(data);
            return defaultValue;
        } catch (e) {
            console.error('Storage.get error:', e);
            return defaultValue;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(this.prefix + key);
            return true;
        } catch (e) {
            console.error('Storage.remove error:', e);
            return false;
        }
    },
    
    clear() {
        try {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.startsWith(this.prefix)) keys.push(k);
            }
            keys.forEach(k => localStorage.removeItem(k));
            return true;
        } catch (e) {
            console.error('Storage.clear error:', e);
            return false;
        }
    },
    
    getAllKeys() {
        try {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.startsWith(this.prefix)) {
                    keys.push(k.replace(this.prefix, ''));
                }
            }
            return keys;
        } catch (e) {
            console.error('Storage.getAllKeys error:', e);
            return [];
        }
    },
    
    // ═══ 业务数据方法 ═══
    savePlayerData(data)     { return this.set('player_data', data); },
    loadPlayerData()         { return this.get('player_data'); },
    savePortfolio(portfolio) { return this.set('portfolio', portfolio); },
    loadPortfolio()          { return this.get('portfolio', []); },
    
    saveStockData(stocks) {
        const data = {};
        for (const id in stocks) {
            data[id] = { prices: stocks[id].prices, currentPrice: stocks[id].currentPrice };
        }
        return this.set('stock_data', data);
    },
    loadStockData() { return this.get('stock_data'); },
    
    saveSettings(s)     { return this.set('settings', s); },
    loadSettings()      { return this.get('settings', {}); },
    saveDailyTasks(t)   { return this.set('daily_tasks', t); },
    loadDailyTasks()    { return this.get('daily_tasks', {}); },
    saveAchievements(a) { return this.set('achievements', a); },
    loadAchievements()  { return this.get('achievements', []); }
};

return Storage;

};

__modules["js/store.js"]=function(e,r){
/**
 * 全局状态管理
 */

const Storage = r("js/utils/storage.js");

const Store = {
    // 玩家数据
    player: {
        uid: '',
        nickname: '投资者',
        avatar: '',
        level: 1,
        exp: 0,
        cash: 100000,
        totalAssets: 100000,
        totalProfit: 0,
        totalProfitRate: 0,
        tradeCount: 0,
        winCount: 0,
        loseCount: 0,
        winRate: 0,
        consecutiveWins: 0,
        maxConsecutiveWins: 0,
        achievements: [],
        dailyReward: { claimed: false, date: '' },
        createTime: Date.now(),
        lastLoginTime: Date.now(),
        gold: 0,                       // 游戏金币（用于购买VIP等）
        vipLevel: 0,                   // VIP等级 0=免费 1=白银 2=黄金 3=钻石
        vipExpireTime: 0               // VIP过期时间戳 0=未激活
    },
    
    // 持仓列表
    portfolio: [],
    
    // 股票数据
    stocks: {},
    
    // 当前选中的股票
    selectedStock: null,
    
    // 今日盈亏
    todayProfit: 0,
    todayProfitRate: 0,
    todayInitialAssets: 0,   // 每日初始总资产（用于计算 todayProfitRate）
    
    // 任务进度
    dailyTasks: {},
    taskProgress: {},
    
    // 成就进度
    achievementProgress: {},
    
    // 界面状态
    ui: {
        currentScene: 'boot',
        previousScene: null,
        toasts: [],
        modals: [],
        loading: false,
        loadingText: '加载中...'
    },
    
    // 游戏时间
    gameTime: {
        day: 1,
        hour: 9,
        minute: 30,
        speed: 1,  // 1 = 正常速度
        paused: false
    },
    
    // 排行榜数据
    leaderboard: {
        weekly: [],
        allTime: []
    },
    
    // 设置
    settings: {
        sound: true,
        music: true,
        vibration: true,
        showGuide: true,
        disclaimerAgreed: false,       // 启动页声明已同意
        tradeDisclaimerShown: false    // 交易页声明已展示
    },
    
    // 临时数据
    temp: {
        pendingOrder: null,  // 待成交订单
        tradeHistory: [],    // 交易历史
        assetHistory: []     // 资产曲线记录 [{time, totalAssets, cash, stockValue}]
    },
    
    // 更新玩家数据
    updatePlayer(data) {
        Object.assign(this.player, data);
        this.savePlayerData();
    },
    
    // 更新总资产计算
    updateTotalAssets() {
        let stockValue = 0;
        for (const pos of this.portfolio) {
            const stock = this.stocks[pos.stockId];
            if (stock) {
                const value = pos.quantity * stock.currentPrice;
                // 跳过 NaN/非法的持仓估值
                if (typeof value === 'number' && !isNaN(value) && isFinite(value)) {
                    stockValue += value;
                }
            }
        }
        this.player.totalAssets = (typeof this.player.cash === 'number' && !isNaN(this.player.cash) ? this.player.cash : 0) + stockValue;
        this.player.totalProfit = this.player.totalAssets - 100000;
        this.player.totalProfitRate = this.player.totalProfit / 100000;
    },
    
    // 记录资产快照（用于资产曲线图）
    recordAssetSnapshot() {
        let stockValue = 0;
        for (const pos of this.portfolio) {
            const stock = this.stocks[pos.stockId];
            if (stock) stockValue += pos.quantity * stock.currentPrice;
        }
        // 每30秒记录一次，最多保留200个点
        const now = Date.now();
        const last = this.temp.assetHistory[this.temp.assetHistory.length - 1];
        if (!last || (now - last.time) > 30000) {
            this.temp.assetHistory.push({
                time: now,
                totalAssets: this.player.cash + stockValue,
                cash: this.player.cash,
                stockValue: stockValue
            });
            if (this.temp.assetHistory.length > 200) {
                this.temp.assetHistory.shift();
            }
        }
    },
    
    // 更新胜率
    updateWinRate() {
        const total = this.player.winCount + this.player.loseCount;
        if (total > 0) {
            this.player.winRate = this.player.winCount / total;
        }
    },
    
    // 保存玩家数据到本地
    savePlayerData() {
        const data = {
            player: this.player,
            portfolio: this.portfolio,
            dailyTasks: this.dailyTasks,
            achievementProgress: this.achievementProgress,
            settings: this.settings,
            temp: {
                tradeHistory: this.temp.tradeHistory.slice(-100),
                assetHistory: this.temp.assetHistory.slice(-200)
            },
            todayInitialAssets: this.todayInitialAssets,
            gold: this.player.gold,
            vipLevel: this.player.vipLevel,
            vipExpireTime: this.player.vipExpireTime,
            pkDaily: this.player.pkDaily
        };
        try {
            Storage.set('save_data', data);
        } catch (e) {
            console.error('Failed to save player data:', e);
        }
    },
    
    // 加载玩家数据
    loadPlayerData() {
        try {
            const parsed = Storage.get('save_data');
            if (parsed) {
                if (parsed.player) {
                    Object.assign(this.player, parsed.player);
                    
                    // 安全校验：修复可能的资金数据损坏
                    if (typeof this.player.cash !== 'number' || isNaN(this.player.cash) || this.player.cash < 0) {
                        console.warn('[Store] Cash data corrupted, resetting to initial');
                        this.player.cash = 100000;
                    }
                    if (typeof this.player.totalAssets !== 'number' || isNaN(this.player.totalAssets)) {
                        this.player.totalAssets = this.player.cash;
                    }
                }
                if (parsed.portfolio) {
                    this.portfolio = parsed.portfolio;
                }
                if (parsed.dailyTasks) {
                    this.dailyTasks = parsed.dailyTasks;
                }
                if (parsed.achievementProgress) {
                    this.achievementProgress = parsed.achievementProgress;
                }
                if (parsed.settings) {
                    Object.assign(this.settings, parsed.settings);
                }
                if (parsed.temp && parsed.temp.tradeHistory) {
                    this.temp.tradeHistory = parsed.temp.tradeHistory;
                }
                if (parsed.temp && parsed.temp.assetHistory) {
                    this.temp.assetHistory = parsed.temp.assetHistory;
                }
                if (parsed.todayInitialAssets) {
                    this.todayInitialAssets = parsed.todayInitialAssets;
                }
                if (typeof parsed.gold === 'number') {
                    this.player.gold = parsed.gold;
                }
                if (typeof parsed.vipLevel === 'number') {
                    this.player.vipLevel = parsed.vipLevel;
                }
                if (typeof parsed.vipExpireTime === 'number') {
                    this.player.vipExpireTime = parsed.vipExpireTime;
                }
                if (parsed.pkDaily) {
                    this.player.pkDaily = parsed.pkDaily;
                }
                return true;
            }
        } catch (e) {
            console.error('Failed to load player data:', e);
        }
        return false;
    },
    
    // 检查每日任务刷新
    checkDailyReset() {
        const now = new Date();
        const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
        
        if (this.player.lastLoginTime) {
            const lastLogin = new Date(this.player.lastLoginTime);
            const lastDate = `${lastLogin.getFullYear()}-${lastLogin.getMonth() + 1}-${lastLogin.getDate()}`;
            
            if (lastDate !== today) {
                // 新的一天，重置每日任务和数据
                this.dailyTasks = {};
                this.todayProfit = 0;
                this.todayProfitRate = 0;
                this.todayInitialAssets = this.player.totalAssets;
                // 重置VIP每日福利领取状态
                this.player.dailyReward = { claimed: false, date: '' };
                // 重置每日PK次数
                this.player.pkDaily = { date: today, count: 0 };
            }
        }
        
        // 首次加载或未初始化，记录初始资产
        if (!this.todayInitialAssets || this.todayInitialAssets <= 0) {
            this.todayInitialAssets = this.player.totalAssets || this.player.cash;
        }
        
        this.player.lastLoginTime = Date.now();
    },
    
    // 获取今日实时收益率（当前总资产 vs 今日初始资产）
    getTodayProfitRate() {
        if (!this.todayInitialAssets || this.todayInitialAssets <= 0) {
            this.todayInitialAssets = this.player.totalAssets || 100000;
        }
        return (this.player.totalAssets - this.todayInitialAssets) / this.todayInitialAssets;
    },
    
    // 标记启动页声明已同意
    agreeDisclaimer() {
        this.settings.disclaimerAgreed = true;
        this.savePlayerData();
    },

    // ===== VIP 会员方法 =====
    
    // 获取当前VIP等级配置
    getVIPConfig() {
        const Config = r("js/config.js");
        const level = this.player.vipLevel || 0;
        // 检查VIP是否过期
        if (level > 0 && this.player.vipExpireTime && Date.now() > this.player.vipExpireTime) {
            this.player.vipLevel = 0;
            this.player.vipExpireTime = 0;
            this.savePlayerData();
            return Config.VIP_CONFIG[0];
        }
        return Config.VIP_CONFIG[level] || Config.VIP_CONFIG[0];
    },
    
    // VIP是否有效
    isVIPActive() {
        if (this.player.vipLevel <= 0) return false;
        if (!this.player.vipExpireTime) return false;
        return Date.now() < this.player.vipExpireTime;
    },
    
    // 获取当前VIP手续费率
    getVIPCommissionRate() {
        return this.getVIPConfig().commissionRate;
    },
    
    // 获取每日PK限制
    getVIPDailyPKLimit() {
        return this.getVIPConfig().dailyPKLimit;
    },
    
    // 增加金币
    addGold(amount) {
        this.player.gold = (this.player.gold || 0) + amount;
        this.savePlayerData();
        return this.player.gold;
    },
    
    // 消费金币（返回是否成功）
    spendGold(amount) {
        if ((this.player.gold || 0) < amount) return false;
        this.player.gold -= amount;
        this.savePlayerData();
        return true;
    },
    
    // 购买/续费VIP
    purchaseVIP(vipLevel) {
        const Config = r("js/config.js");
        const tier = Config.VIP_CONFIG[vipLevel];
        if (!tier || tier.level === 0) return { success: false, message: '无效的VIP等级' };
        
        if (!this.spendGold(tier.price)) {
            return { success: false, message: '金币不足' };
        }
        
        const now = Date.now();
        // 如果已同等级且未过期，在现有基础上续期
        if (this.player.vipLevel === vipLevel && this.isVIPActive()) {
            this.player.vipExpireTime += tier.duration * 24 * 60 * 60 * 1000;
        } else {
            this.player.vipLevel = vipLevel;
            this.player.vipExpireTime = now + tier.duration * 24 * 60 * 60 * 1000;
        }
        this.savePlayerData();
        return { success: true, message: `成功开通${tier.name}！`, tier };
    },
    
    // 获取VIP剩余天数
    getVIPRemainingDays() {
        if (!this.isVIPActive()) return 0;
        const remaining = this.player.vipExpireTime - Date.now();
        return Math.ceil(remaining / (24 * 60 * 60 * 1000));
    },

    // 标记启动页声明已同意

    // 标记交易页声明已展示
    markTradeDisclaimerShown() {
        this.settings.tradeDisclaimerShown = true;
        this.savePlayerData();
    },

    // 重置
    reset() {
        this.player = {
            uid: this.player.uid,
            nickname: '投资者',
            avatar: '',
            level: 1,
            exp: 0,
            cash: 100000,
            totalAssets: 100000,
            totalProfit: 0,
            totalProfitRate: 0,
            tradeCount: 0,
            winCount: 0,
            loseCount: 0,
            winRate: 0,
            consecutiveWins: 0,
            maxConsecutiveWins: 0,
            achievements: [],
            dailyReward: { claimed: false, date: '' },
            createTime: Date.now(),
            lastLoginTime: Date.now(),
            gold: 0,
            vipLevel: 0,
            vipExpireTime: 0
        };
        this.portfolio = [];
        this.dailyTasks = {};
        this.achievementProgress = {};
        this.temp.tradeHistory = [];
        this.temp.assetHistory = [];
        this.todayProfit = 0;
        this.todayProfitRate = 0;
        this.todayInitialAssets = this.player.totalAssets || this.player.cash;
        this.savePlayerData();
    }
};

return Store;

};

__modules["js/router.js"]=function(e,r){
/**
 * 场景路由管理
 */
const Store = r("js/store.js");

const Router = {
    scenes: {},
    currentScene: null,
    canvas: null,
    ctx: null,
    scale: 1,
    
    // 注册场景
    register(name, SceneClass) {
        this.scenes[name] = SceneClass;
    },
    
    // 初始化路由
    init(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        // 确保 router 的 ctx 也有 roundRect（与 game.js 同策略）
        if (!this.ctx.roundRect) {
            this.ctx.roundRect = function(x, y, w, h, radii) {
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
        this.scale = canvas.width / 750;
    },
    
    // 切换场景
    switchTo(sceneName, options = {}) {
        if (this.currentScene) {
            this.currentScene.onExit();
        }
        
        const SceneClass = this.scenes[sceneName];
        if (!SceneClass) {
            console.error(`Scene not found: ${sceneName}`);
            return;
        }
        
        try {
            this.currentScene = new SceneClass(this.ctx, this.canvas, this.scale, options);
            this.currentScene.onEnter();
        } catch (err) {
            console.error(`Scene '${sceneName}' 创建失败:`, err.message, err.stack);
            return;
        }
        
        Store.ui.currentScene = sceneName;
    },
    
    // 返回上一个场景
    goBack() {
        if (Store.ui.previousScene) {
            this.switchTo(Store.ui.previousScene);
        }
    },
    
    // 更新当前场景
    update(dt) {
        if (this.currentScene) {
            this.currentScene.update(dt);
        }
    },
    
    // 渲染当前场景
    render() {
        if (this.currentScene) {
            this.currentScene.render();
        }
    },
    
    // 处理触摸开始
    onTouchStart(x, y) {
        if (this.currentScene && this.currentScene.onTouchStart) {
            this.currentScene.onTouchStart(x, y);
        }
    },
    
    // 处理触摸移动
    onTouchMove(x, y) {
        if (this.currentScene && this.currentScene.onTouchMove) {
            this.currentScene.onTouchMove(x, y);
        }
    },
    
    // 处理触摸结束
    onTouchEnd(x, y) {
        if (this.currentScene && this.currentScene.onTouchEnd) {
            this.currentScene.onTouchEnd(x, y);
        }
    },
    
    // 处理滚轮事件（PC端翻页滚动）
    onWheel(x, y, deltaY) {
        if (this.currentScene && this.currentScene.onWheel) {
            this.currentScene.onWheel(x, y, deltaY);
        }
    },

    // 处理键盘事件（PC端上下键翻页）
    onKeyDown(key) {
        if (this.currentScene && this.currentScene.onKeyDown) {
            this.currentScene.onKeyDown(key);
        }
    },
    
    // 获取当前场景
    getCurrentScene() {
        return this.currentScene;
    }
};

return Router;

};

__modules["js/utils/format.js"]=function(e,r){
/**
 * 格式化工具
 */

const Format = {
    // 格式化金额
    money(value, decimals = 2) {
        if (typeof value !== 'number') value = parseFloat(value) || 0;
        return value.toLocaleString('zh-CN', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
    },
    
    // 格式化金额(带符号)
    moneyWithSign(value, decimals = 2) {
        const sign = value >= 0 ? '+' : '';
        return sign + this.money(value, decimals);
    },
    
    // 格式化百分比
    percent(value, decimals = 2) {
        if (typeof value !== 'number') value = parseFloat(value) || 0;
        return (value * 100).toFixed(decimals) + '%';
    },
    
    // 格式化百分比(带符号)
    percentWithSign(value, decimals = 2) {
        const sign = value >= 0 ? '+' : '';
        return sign + this.percent(value, decimals);
    },
    
    // 格式化涨跌幅
    changeRate(value) {
        if (typeof value !== 'number') value = parseFloat(value) || 0;
        const sign = value >= 0 ? '+' : '';
        return sign + value.toFixed(2) + '%';
    },
    
    // 格式化股票价格
    price(value) {
        if (typeof value !== 'number') value = parseFloat(value) || 0;
        return value.toFixed(2);
    },
    
    // 格式化成交量
    volume(value) {
        if (value >= 100000000) {
            return (value / 100000000).toFixed(2) + '亿';
        } else if (value >= 10000) {
            return (value / 10000).toFixed(2) + '万';
        }
        return value.toLocaleString();
    },
    
    // 格式化日期
    date(timestamp, format = 'Y-M-D') {
        const date = new Date(timestamp);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hour = String(date.getHours()).padStart(2, '0');
        const minute = String(date.getMinutes()).padStart(2, '0');
        const second = String(date.getSeconds()).padStart(2, '0');
        
        return format
            .replace('Y', year)
            .replace('M', month)
            .replace('D', day)
            .replace('h', hour)
            .replace('m', minute)
            .replace('s', second);
    },
    
    // 格式化时间戳为相对时间
    relativeTime(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
        if (days > 0) return days + '天前';
        if (hours > 0) return hours + '小时前';
        if (minutes > 0) return minutes + '分钟前';
        return '刚刚';
    },
    
    // 格式化时长 (秒)
    duration(seconds) {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        
        if (h > 0) {
            return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        }
        return `${m}:${String(s).padStart(2, '0')}`;
    },
    
    // 格式化倒计时
    countdown(endTime) {
        const now = Date.now();
        const diff = endTime - now;
        
        if (diff <= 0) return '00:00:00';
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    },
    
    // 格式化昵称 (脱敏)
    nickname(name, showLength = 2) {
        if (!name) return '匿名';
        if (name.length <= showLength) return name;
        return name.substring(0, showLength) + '***';
    },
    
    // 格式化股票代码
    stockCode(code) {
        return code.toUpperCase();
    },
    
    // 格式化盈亏
    profit(value) {
        if (value > 0) {
            return `+${this.money(value)}`;
        } else if (value < 0) {
            return this.money(value);
        }
        return '0.00';
    },
    
    // 格式化持仓数量
    shares(quantity) {
        return quantity + '股';
    },
    
    // 格式化持仓数量(手)
    lots(quantity) {
        return (quantity / 100) + '手';
    },
    
    // 截断文本
    truncate(text, maxLength, ellipsis = '...') {
        if (!text || text.length <= maxLength) return text;
        return text.substring(0, maxLength - ellipsis.length) + ellipsis;
    },
    
    // 格式化PE
    pe(value) {
        if (!value || value <= 0) return '-';
        return value.toFixed(1);
    },
    
    // 格式化PB
    pb(value) {
        if (!value || value <= 0) return '-';
        return value.toFixed(2);
    },
    
    // 格式化股息率
    dividendYield(value) {
        if (!value || value <= 0) return '-';
        return value.toFixed(2) + '%';
    },
    
    // 格式化游戏天数
    gameDay(day) {
        return `第${day}天`;
    },
    
    // 格式化交易方向
    direction(dir) {
        if (dir === 'buy') return '买入';
        if (dir === 'sell') return '卖出';
        return dir;
    },
    
    // 格式化订单类型
    orderType(type) {
        const types = {
            market: '市价单',
            limit: '限价单',
            stop_loss: '止损单',
            take_profit: '止盈单'
        };
        return types[type] || type;
    },
    
    // 数字转中文
    toChineseNum(num) {
        const chineseNum = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
        if (num <= 10) return chineseNum[num];
        if (num < 20) return '十' + chineseNum[num - 10];
        if (num < 100) {
            const ten = Math.floor(num / 10);
            const one = num % 10;
            return chineseNum[ten] + '十' + (one > 0 ? chineseNum[one] : '');
        }
        return num.toString();
    }
};

return Format;

};

__modules["js/utils/cloud.js"]=function(e,r){
/**
 * 云端服务 — Web 版 (纯本地模式)
 * H5 版本无微信云开发，所有功能降级为本地操作
 */

const Cloud = {
    enabled: false,
    autoSyncInterval: null,
    
    init() {
        console.log('[Cloud] Web 模式：云端服务不可用，使用纯本地存储');
        this.enabled = false;
    },
    
    isAvailable() { return false; },
    
    // 所有云方法返回 null，调用方会 fallback 到本地
    async syncPlayerData()  { return null; },
    async loadPlayerData()  { return null; },
    async saveSnapshot()    { return null; },
    async getLeaderboard()  { return null; },
    async submitScore()     { return null; },
    async getRank()         { return null; },
    
    startAutoSync() {},
    stopAutoSync()  {},
    
    isOnline() { return navigator.onLine; }
};

return Cloud;

};

__modules["js/utils/math.js"]=function(e,r){
/**
 * 数学工具
 */

const MathUtils = {
    // 随机数
    random(min, max) {
        return Math.random() * (max - min) + min;
    },
    
    // 随机整数
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    // 正态分布随机数 (Box-Muller)
    normalRandom(mean = 0, stdDev = 1) {
        let u = 0, v = 0;
        while (u === 0) u = Math.random();
        while (v === 0) v = Math.random();
        const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
        return z * stdDev + mean;
    },
    
    // clamp限制范围
    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    },
    
    // 线性插值
    lerp(a, b, t) {
        return a + (b - a) * t;
    },
    
    // 角度转弧度
    degToRad(deg) {
        return deg * Math.PI / 180;
    },
    
    // 弧度转角度
    radToDeg(rad) {
        return rad * 180 / Math.PI;
    },
    
    // 两点距离
    distance(x1, y1, x2, y2) {
        return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    },
    
    // 是否在圆内
    isInCircle(px, py, cx, cy, r) {
        return this.distance(px, py, cx, cy) <= r;
    },
    
    // 是否在矩形内
    isInRect(px, py, rx, ry, rw, rh) {
        return px >= rx && px <= rx + rw && py >= ry && py <= ry + rh;
    },
    
    // 计算百分比
    percent(value, total) {
        if (total === 0) return 0;
        return (value / total) * 100;
    },
    
    // 计算涨跌百分比
    changePercent(oldValue, newValue) {
        if (oldValue === 0) return 0;
        return ((newValue - oldValue) / oldValue) * 100;
    },
    
    // 数组求和
    sum(arr) {
        return arr.reduce((a, b) => a + b, 0);
    },
    
    // 数组平均值
    average(arr) {
        if (arr.length === 0) return 0;
        return this.sum(arr) / arr.length;
    },
    
    // 数组最大值
    max(arr) {
        return Math.max(...arr);
    },
    
    // 数组最小值
    min(arr) {
        return Math.min(...arr);
    },
    
    // 计算标准差
    stdDev(arr) {
        if (arr.length === 0) return 0;
        const avg = this.average(arr);
        const squareDiffs = arr.map(v => (v - avg) ** 2);
        return Math.sqrt(this.average(squareDiffs));
    },
    
    // 计算移动平均
    movingAverage(arr, period) {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            if (i < period - 1) {
                result.push(null);
            } else {
                const sum = arr.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
                result.push(sum / period);
            }
        }
        return result;
    },
    
    // 计算指数移动平均 (EMA)
    exponentialMovingAverage(arr, period) {
        const result = [];
        const k = 2 / (period + 1);
        
        for (let i = 0; i < arr.length; i++) {
            if (i === 0) {
                result.push(arr[i]);
            } else if (i < period - 1) {
                // SMA for initial values
                const sum = arr.slice(0, i + 1).reduce((a, b) => a + b, 0);
                result.push(sum / (i + 1));
            } else if (i === period - 1) {
                // First EMA is SMA
                const sum = arr.slice(0, period).reduce((a, b) => a + b, 0);
                result.push(sum / period);
            } else {
                result.push(arr[i] * k + result[i - 1] * (1 - k));
            }
        }
        return result;
    },
    
    // 计算MACD
    calculateMACD(prices, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
        const fastEMA = this.exponentialMovingAverage(prices, fastPeriod);
        const slowEMA = this.exponentialMovingAverage(prices, slowPeriod);
        
        const dif = [];
        for (let i = 0; i < prices.length; i++) {
            dif.push(fastEMA[i] - slowEMA[i]);
        }
        
        const dea = this.exponentialMovingAverage(dif, signalPeriod);
        
        const macd = [];
        for (let i = 0; i < dif.length; i++) {
            macd.push((dif[i] - dea[i]) * 2);
        }
        
        return { dif, dea, macd };
    },
    
    // 计算RSI
    calculateRSI(prices, period = 14) {
        const changes = [];
        for (let i = 1; i < prices.length; i++) {
            changes.push(prices[i] - prices[i - 1]);
        }
        
        const rsi = [];
        let avgGain = 0;
        let avgLoss = 0;
        
        for (let i = 0; i < changes.length; i++) {
            if (i < period) {
                const change = changes[i];
                if (change > 0) avgGain += change;
                else avgLoss -= change;
                
                if (i === period - 1) {
                    avgGain /= period;
                    avgLoss /= period;
                }
                
                rsi.push(null);
            } else if (i === period) {
                const change = changes[i];
                if (change > 0) avgGain = (avgGain * (period - 1) + change) / period;
                else avgLoss = (avgLoss * (period - 1) - change) / period;
                
                const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
                rsi.push(100 - (100 / (1 + rs)));
            } else {
                const change = changes[i];
                const gain = change > 0 ? change : 0;
                const loss = change < 0 ? -change : 0;
                
                avgGain = (avgGain * (period - 1) + gain) / period;
                avgLoss = (avgLoss * (period - 1) + loss) / period;
                
                const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
                rsi.push(100 - (100 / (1 + rs)));
            }
        }
        
        return rsi;
    },
    
    // 四舍五入到指定位数
    round(value, decimals = 2) {
        return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
    },
    
    // 格式化大数字 (如10000 -> 1万)
    formatLargeNumber(num) {
        if (num >= 100000000) {
            return (num / 100000000).toFixed(1) + '亿';
        } else if (num >= 10000) {
            return (num / 10000).toFixed(1) + '万';
        }
        return num.toString();
    }
};

return MathUtils;

};

__modules["js/ui/components.js"]=function(e,r){
/**
 * UI组件库
 */
const Theme = r("js/ui/theme.js");   // ← 加这一行

const Components = {
    /**
     * 按钮组件
     */
    Button: class Button {
        constructor(x, y, width, height, text, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.text = text;
            this.bgColor = options.bgColor || Theme.colors.primary;
            this.textColor = options.textColor || '#FFFFFF';
            this.borderRadius = options.borderRadius || 10;
            this.fontSize = options.fontSize || 28;
            this.disabled = options.disabled || false;
            this.pressed = false;
            this.onTap = options.onTap || null;
        }
        
        contains(x, y) {
            return x >= this.x && x <= this.x + this.width &&
                   y >= this.y && y <= this.y + this.height;
        }
        
        onTouchStart(x, y) {
            if (this.disabled) return;
            if (this.contains(x, y)) {
                this.pressed = true;
                return true;
            }
            return false;
        }
        
        onTouchEnd(x, y) {
            if (this.pressed && this.contains(x, y)) {
                if (this.onTap) {
                    this.onTap();
                }
            }
            this.pressed = false;
        }
        
        render(ctx) {
            ctx.save();
            
            // 按钮背景
            ctx.fillStyle = this.disabled ? '#666666' : (this.pressed ? this.darken(this.bgColor) : this.bgColor);
            this.roundRect(ctx, this.x, this.y, this.width, this.height, this.borderRadius);
            ctx.fill();
            
            // 按钮文字
            ctx.fillStyle = this.textColor;
            ctx.font = `bold ${this.fontSize}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.text, this.x + this.width / 2, this.y + this.height / 2);
            
            ctx.restore();
        }
        
        roundRect(ctx, x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
        }
        
        darken(color) {
            const rgb = this.hexToRgb(color);
            return `rgb(${Math.floor(rgb.r * 0.8)}, ${Math.floor(rgb.g * 0.8)}, ${Math.floor(rgb.b * 0.8)})`;
        }
        
        hexToRgb(hex) {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : { r: 0, g: 0, b: 0 };
        }
    },
    
    /**
     * 卡片组件
     */
    Card: class Card {
        constructor(x, y, width, height, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.bgColor = options.bgColor || Theme.colors.card;
            this.borderColor = options.borderColor || Theme.colors.border;
            this.borderWidth = options.borderWidth || 1;
            this.borderRadius = options.borderRadius || 15;
            this.padding = options.padding || 20;
            this.onTap = options.onTap || null;
            this.pressed = false;
        }
        
        contains(x, y) {
            return x >= this.x && x <= this.x + this.width &&
                   y >= this.y && y <= this.y + this.height;
        }
        
        onTouchStart(x, y) {
            if (this.onTap && this.contains(x, y)) {
                this.pressed = true;
                return true;
            }
            return false;
        }
        
        onTouchEnd(x, y) {
            if (this.pressed && this.contains(x, y)) {
                if (this.onTap) {
                    this.onTap();
                }
            }
            this.pressed = false;
        }
        
        render(ctx) {
            ctx.save();
            
            const scale = this.pressed ? 0.98 : 1;
            const offsetX = (1 - scale) * this.width / 2;
            const offsetY = (1 - scale) * this.height / 2;
            
            ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
            ctx.scale(scale, scale);
            ctx.translate(-this.width / 2, -this.height / 2);
            
            // 卡片背景
            ctx.fillStyle = this.pressed ? this.darken(this.bgColor) : this.bgColor;
            this.roundRect(ctx, 0, 0, this.width, this.height, this.borderRadius);
            ctx.fill();
            
            // 边框
            if (this.borderWidth > 0) {
                ctx.strokeStyle = this.borderColor;
                ctx.lineWidth = this.borderWidth;
                ctx.stroke();
            }
            
            ctx.restore();
        }
        
        roundRect(ctx, x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
        }
        
        darken(color) {
            const rgb = this.hexToRgb(color);
            return `rgb(${Math.floor(rgb.r * 0.9)}, ${Math.floor(rgb.g * 0.9)}, ${Math.floor(rgb.b * 0.9)})`;
        }
        
        hexToRgb(hex) {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : { r: 22, g: 33, b: 62 };
        }
    },
    
    /**
     * 列表组件
     */
    ListView: class ListView {
        constructor(x, y, width, height, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.items = options.items || [];
            this.itemHeight = options.itemHeight || 80;
            this.renderItem = options.renderItem || this.defaultRenderItem;
            this.onItemTap = options.onItemTap || null;
            this.scrollY = 0;
            this.maxScroll = 0;
            this.lastTouchY = 0;
            this.velocity = 0;
            this.friction = 0.95;
            this.bouncing = true;
            
            this.updateScroll();
        }
        
        updateScroll() {
            const contentHeight = this.items.length * this.itemHeight;
            this.maxScroll = Math.max(0, contentHeight - this.height);
        }
        
        setItems(items) {
            this.items = items;
            this.scrollY = 0;
            this.updateScroll();
        }
        
        onTouchStart(x, y) {
            if (x >= this.x && x <= this.x + this.width &&
                y >= this.y && y <= this.y + this.height) {
                this.lastTouchY = y;
                this.touchStartX = x;
                this.touchStartY = y;
                this.velocity = 0;
                return true;
            }
            return false;
        }
        
        onTouchMove(x, y) {
            const deltaY = y - this.lastTouchY;
            this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY - deltaY));
            this.velocity = -deltaY;
            this.lastTouchY = y;
        }
        
        onTouchEnd(x, y) {
            // 惯性滚动
            if (this.velocity > 0.1 && this.maxScroll > 0) return;
            
            // 检测点击（移动距离小 = 点击而非滑动）
            if (this.touchStartX !== undefined && this.touchStartY !== undefined && this.onItemTap) {
                const dx = Math.abs((x || this.touchStartX) - this.touchStartX);
                const dy = Math.abs((y || this.touchStartY) - this.touchStartY);
                if (dx < 10 && dy < 10) {
                    const tapY = this.touchStartY - this.y + this.scrollY;
                    const index = Math.floor(tapY / this.itemHeight);
                    if (index >= 0 && index < this.items.length) {
                        this.onItemTap(this.items[index], index);
                    }
                }
                this.touchStartX = undefined;
                this.touchStartY = undefined;
            }
        }
        
        update(dt) {
            if (Math.abs(this.velocity) > 0.1) {
                this.velocity *= this.friction;
                this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY + this.velocity));
            } else {
                this.velocity = 0;
            }
            
            // 弹性效果
            if (this.bouncing && this.scrollY > this.maxScroll) {
                this.scrollY = this.maxScroll + (this.scrollY - this.maxScroll) * 0.1;
            }
        }
        
        render(ctx) {
            ctx.save();
            
            // 裁剪区域
            ctx.beginPath();
            ctx.rect(this.x, this.y, this.width, this.height);
            ctx.clip();
            
            // 渲染可见项
            const startIndex = Math.floor(this.scrollY / this.itemHeight);
            const endIndex = Math.min(this.items.length, startIndex + Math.ceil(this.height / this.itemHeight) + 1);
            
            for (let i = startIndex; i < endIndex; i++) {
                const itemY = this.y + i * this.itemHeight - this.scrollY;
                if (itemY + this.itemHeight < this.y || itemY > this.y + this.height) continue;
                
                this.renderItem(ctx, this.items[i], this.x, itemY, this.width, this.itemHeight, i);
            }
            
            // 滚动条
            if (this.maxScroll > 0) {
                const scrollBarHeight = Math.max(20, this.height * (this.height / (this.items.length * this.itemHeight)));
                const scrollBarY = this.y + (this.height - scrollBarHeight) * (this.scrollY / this.maxScroll);
                
                ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.fillRect(this.x + this.width - 4, scrollBarY, 4, scrollBarHeight);
            }
            
            ctx.restore();
        }
        
        defaultRenderItem(ctx, item, x, y, w, h, index) {
            ctx.fillStyle = Theme.colors.card;
            ctx.fillRect(x, y, w, h - 1);
            ctx.fillStyle = Theme.colors.text;
            ctx.font = '36px sans-serif';
            ctx.textBaseline = 'middle';
            ctx.fillText(item.name || item, x + 20, y + h / 2);
        }
    },
    
    /**
     * 标签栏组件
     */
    TabBar: class TabBar {
        constructor(x, y, width, height, tabs, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.tabs = tabs;
            this.selectedIndex = options.defaultIndex || 0;
            this.bgColor = options.bgColor || Theme.colors.card;
            this.activeColor = options.activeColor || Theme.colors.primary;
            this.inactiveColor = options.inactiveColor || Theme.colors.textSecondary;
            this.onChange = options.onChange || null;
            this.tabsWidth = width / tabs.length;
        }
        
        onTouchStart(x, y) {
            if (y >= this.y && y <= this.y + this.height) {
                const index = Math.floor((x - this.x) / this.tabsWidth);
                console.log('[TabBar] touch at (' + x.toFixed(0) + ',' + y.toFixed(0) + '), barY=' + this.y.toFixed(0) + '-' + (this.y+this.height).toFixed(0) + ', index=' + index + ', sel=' + this.selectedIndex);
                if (index >= 0 && index < this.tabs.length && index !== this.selectedIndex) {
                    this.selectedIndex = index;
                    console.log('[TabBar] switching to tab ' + index + ' (' + this.tabs[index].name + ')');
                    if (this.onChange) {
                        this.onChange(index);
                    }
                    return true;
                }
                console.log('[TabBar] no action (same tab or invalid)');
            }
            return false;
        }
        
        onTouchEnd(x, y) {
            // TabBar 的触摸结束处理，当前无需额外操作
        }
        
        render(ctx) {
            ctx.save();
            
            // 背景
            ctx.fillStyle = this.bgColor;
            ctx.fillRect(this.x, this.y, this.width, this.height);
            
            // 顶部边框
            ctx.strokeStyle = Theme.colors.border;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.width, this.y);
            ctx.stroke();
            
            // 标签
            for (let i = 0; i < this.tabs.length; i++) {
                const tab = this.tabs[i];
                const tabX = this.x + i * this.tabsWidth + this.tabsWidth / 2;
                const tabY = this.y + this.height / 2;
                
                // 图标
                ctx.fillStyle = i === this.selectedIndex ? this.activeColor : this.inactiveColor;
                ctx.font = '44px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(tab.icon, tabX, tabY - 22);
                
                // 文字
                ctx.fillStyle = i === this.selectedIndex ? this.activeColor : this.inactiveColor;
                ctx.font = '28px sans-serif';
                ctx.fillText(tab.name, tabX, tabY + 26);
                
                // 选中指示器
                if (i === this.selectedIndex) {
                    ctx.fillStyle = this.activeColor;
                    ctx.fillRect(tabX - 15, this.y + this.height - 4, 30, 3);
                }
            }
            
            ctx.restore();
        }
    },
    
    /**
     * 弹窗组件
     */
    Modal: class Modal {
        constructor(options = {}) {
            this.title = options.title || '';
            this.content = options.content || '';
            this.buttons = options.buttons || [{ text: '确定', onTap: () => {} }];
            this.width = options.width || 560;
            this.height = options.height || 400;
            this.visible = false;
            this.onClose = options.onClose || null;
        }
        
        show() {
            this.visible = true;
        }
        
        hide() {
            this.visible = false;
            if (this.onClose) {
                this.onClose();
            }
        }
        
        render(ctx, canvasWidth, canvasHeight) {
            if (!this.visible) return;
            
            ctx.save();
            
            // 半透明遮罩
            ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
            ctx.fillRect(0, 0, canvasWidth, canvasHeight);
            
            // 弹窗居中
            const x = (canvasWidth - this.width) / 2;
            const y = (canvasHeight - this.height) / 2;
            
            // 弹窗背景
            ctx.fillStyle = Theme.colors.card;
            this.roundRect(ctx, x, y, this.width, this.height, 20);
            ctx.fill();
            
            // 标题
            if (this.title) {
                ctx.fillStyle = Theme.colors.text;
                ctx.font = 'bold 42px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'top';
                ctx.fillText(this.title, canvasWidth / 2, y + 30);
            }
            
            // 内容
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = '36px sans-serif';
            ctx.fillText(this.content, canvasWidth / 2, y + 90, this.width - 40);
            
            // 按钮
            const buttonWidth = 200;
            const buttonHeight = 70;
            const buttonY = y + this.height - buttonHeight - 30;
            const totalButtonWidth = this.buttons.length * buttonWidth + (this.buttons.length - 1) * 20;
            let buttonX = (canvasWidth - totalButtonWidth) / 2;
            
            for (const button of this.buttons) {
                ctx.fillStyle = Theme.colors.primary;
                this.roundRect(ctx, buttonX, buttonY, buttonWidth, buttonHeight, 10);
                ctx.fill();
                
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 36px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(button.text, buttonX + buttonWidth / 2, buttonY + buttonHeight / 2);
                
                buttonX += buttonWidth + 20;
            }
            
            ctx.restore();
        }
        
        onTouchStart(x, y, canvasWidth, canvasHeight) {
            if (!this.visible) return false;
            
            const buttonWidth = 200;
            const buttonHeight = 70;
            const buttonY = (canvasHeight - this.height) / 2 + this.height - buttonHeight - 30;
            const totalButtonWidth = this.buttons.length * buttonWidth + (this.buttons.length - 1) * 20;
            let buttonX = (canvasWidth - totalButtonWidth) / 2;
            
            for (let i = 0; i < this.buttons.length; i++) {
                if (x >= buttonX && x <= buttonX + buttonWidth && y >= buttonY && y <= buttonY + buttonHeight) {
                    if (this.buttons[i].onTap) {
                        this.buttons[i].onTap();
                    }
                    return true;
                }
                buttonX += buttonWidth + 20;
            }
            
            return true;
        }
        
        roundRect(ctx, x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
        }
    },
    
    /**
     * Toast轻提示
     */
    Toast: class Toast {
        constructor(message, duration = 2000) {
            this.message = message;
            this.duration = duration;
            this.visible = false;
            this.alpha = 0;
            this.y = 0;
        }
        
        show() {
            this.visible = true;
            this.alpha = 0;
            this.y = 0;
            
            // 淡入
            const fadeIn = () => {
                if (this.alpha < 1) {
                    this.alpha += 0.1;
                    this.y = -20 * (1 - this.alpha);
                    setTimeout(fadeIn, 30);
                }
            };
            fadeIn();
            
            // 自动隐藏
            setTimeout(() => {
                this.hide();
            }, this.duration);
        }
        
        hide() {
            this.visible = false;
        }
        
        render(ctx, canvasWidth, canvasHeight) {
            if (!this.visible) return;
            
            ctx.save();
            
            const width = Math.min(500, ctx.measureText(this.message).width + 60);
            const height = 70;
            const x = (canvasWidth - width) / 2;
            const y = canvasHeight / 2 - 100 + this.y;
            
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
            ctx.fillRect(x, y, width, height);
            
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '36px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.message, canvasWidth / 2, y + height / 2);
            
            ctx.restore();
        }
    },
    
    /**
     * 进度条组件
     */
    ProgressBar: class ProgressBar {
        constructor(x, y, width, height, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.progress = options.progress || 0;
            this.bgColor = options.bgColor || 'rgba(255, 255, 255, 0.2)';
            this.fillColor = options.fillColor || Theme.colors.primary;
            this.borderRadius = options.borderRadius || height / 2;
            this.showText = options.showText !== false;
            this.textColor = options.textColor || '#FFFFFF';
            this.animated = options.animated !== false;
            this.targetProgress = this.progress;
        }
        
        setProgress(value) {
            this.targetProgress = Math.max(0, Math.min(100, value));
            if (!this.animated) {
                this.progress = this.targetProgress;
            }
        }
        
        update(dt) {
            if (this.animated && Math.abs(this.progress - this.targetProgress) > 0.1) {
                this.progress += (this.targetProgress - this.progress) * 0.1;
            } else {
                this.progress = this.targetProgress;
            }
        }
        
        render(ctx) {
            ctx.save();
            
            // 背景
            ctx.fillStyle = this.bgColor;
            ctx.beginPath();
            ctx.roundRect(this.x, this.y, this.width, this.height, this.borderRadius);
            ctx.fill();
            
            // 填充
            if (this.progress > 0) {
                const fillWidth = (this.width - 4) * (this.progress / 100);
                ctx.fillStyle = this.fillColor;
                ctx.beginPath();
                ctx.roundRect(this.x + 2, this.y + 2, fillWidth, this.height - 4, this.borderRadius - 2);
                ctx.fill();
            }
            
            // 文字
            if (this.showText) {
                ctx.fillStyle = this.textColor;
                ctx.font = `${this.height * 0.6}px sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(`${Math.floor(this.progress)}%`, this.x + this.width / 2, this.y + this.height / 2);
            }
            
            ctx.restore();
        }
    },
    
    /**
     * K线图组件 — 蜡烛图(OHLC) + 成交量 + MACD 三区联动
     */
    KlineChart: class KlineChart {
        constructor(x, y, width, height, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.data = null;
            this.candles = [];
            this.volumes = [];
            this.ma5 = [];
            this.ma20 = [];
            this.macd = null;
            this.scrollX = 0;
            this.colors = {
                up: '#26A69A',          // 阳线绿（A股习惯）
                down: '#EF5350',        // 阴线红
                ma5: '#FFD700',
                ma20: '#4FC3F7',
                grid: 'rgba(255, 255, 255, 0.06)',
                text: Theme.colors.textSecondary,
                dif: '#FF9800',         // DIF线
                dea: '#2196F3',         // DEA线
                macdUp: '#26A69A',
                macdDown: '#EF5350'
            };
            
            // 三区比例：K线60% | 成交量18% | MACD 22%
            this.mainRatio = 0.58;
            this.volRatio = 0.17;
            this.macdRatio = 0.25;
            
            this.padding = { top: 8, right: 40, bottom: 4, left: 4 };
            
            // 可见蜡烛数
            this.visibleCount = Math.floor(this.width / 10);
            this.candleWidth = Math.max(4, this.width / this.visibleCount * 0.7);
            this.candleGap = this.width / this.visibleCount * 0.3;
        }
        
        setData(klineData) {
            if (!klineData) return;
            this.candles = klineData.candles || [];
            this.volumes = klineData.volumes || [];
            this.ma5 = klineData.ma5 || [];
            this.ma20 = klineData.ma20 || [];
            this.macd = klineData.macd || null;
            
            // 自动滚动到最新
            this.scrollX = Math.max(0, this.candles.length - this.visibleCount);
        }
        
        render(ctx) {
            if (!this.candles || this.candles.length < 2) {
                // 无数据时显示提示
                ctx.save();
                ctx.fillStyle = Theme.colors.textSecondary;
                ctx.font = '28px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('正在加载K线数据...', this.x + this.width / 2, this.y + this.height / 2);
                ctx.restore();
                return;
            }
            
            ctx.save();
            
            const w = this.width;
            
            // 可见范围
            const startIdx = Math.max(0, this.scrollX);
            const endIdx = Math.min(this.candles.length, startIdx + this.visibleCount);
            const visibleCandles = this.candles.slice(startIdx, endIdx);
            
            // 计算各分区高度
            const mainH = this.height * this.mainRatio;
            const volH = this.height * this.volRatio;
            const macdH = this.height * this.macdRatio;
            
            const mainY = this.y;
            const volY = mainY + mainH;
            const macdY = volY + volH;
            
            // === 渲染主图(K线 + MA) ===
            this.renderMainChart(ctx, visibleCandles, startIdx, endIdx, mainY, mainH, w);
            
            // === 渲染成交量 ===
            this.renderVolume(ctx, visibleCandles, startIdx, endIdx, volY, volH, w);
            
            // === 渲染MACD ===
            if (this.macd) {
                this.renderMACD(ctx, startIdx, endIdx, macdY, macdH, w);
            }
            
            ctx.restore();
        }
        
        // ========== 主图：蜡烛 + MA ==========
        renderMainChart(ctx, visibleCandles, startIdx, endIdx, y, height, w) {
            const pt = this.padding;
            
            // 裁剪区域
            ctx.save();
            ctx.beginPath();
            ctx.rect(this.x, y, w, height);
            ctx.clip();
            
            // 计算价格范围
            let minPrice = Infinity, maxPrice = -Infinity;
            for (const c of visibleCandles) {
                if (c.low < minPrice) minPrice = c.low;
                if (c.high > maxPrice) maxPrice = c.high;
            }
            // 包含MA范围
            for (let i = startIdx; i < endIdx; i++) {
                if (this.ma5[i] !== null && this.ma5[i] !== undefined) {
                    if (this.ma5[i] < minPrice) minPrice = this.ma5[i];
                    if (this.ma5[i] > maxPrice) maxPrice = this.ma5[i];
                }
                if (this.ma20[i] !== null && this.ma20[i] !== undefined) {
                    if (this.ma20[i] < minPrice) minPrice = this.ma20[i];
                    if (this.ma20[i] > maxPrice) maxPrice = this.ma20[i];
                }
            }
            
            if (minPrice === Infinity) { ctx.restore(); return; }
            const priceRange = maxPrice - minPrice || 1;
            const chartH = height - pt.top - pt.bottom;
            const chartW = w - pt.left - pt.right;
            
            // 坐标转换
            const toX = (i) => this.x + pt.left + i * (chartW / this.visibleCount);
            const toY = (p) => y + pt.top + chartH - ((p - minPrice) / priceRange) * chartH;
            
            // 网格线
            ctx.strokeStyle = this.colors.grid;
            ctx.lineWidth = 0.5;
            for (let i = 0; i <= 4; i++) {
                const gy = y + pt.top + (chartH / 4) * i;
                const price = maxPrice - (priceRange / 4) * i;
                ctx.beginPath();
                ctx.moveTo(this.x, gy);
                ctx.lineTo(this.x + w, gy);
                ctx.stroke();
                
                // 价格标签
                ctx.fillStyle = this.colors.text;
                ctx.font = '14px sans-serif';
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                ctx.fillText(price.toFixed(2), this.x + w - 2, gy);
            }
            
            // 绘制蜡烛
            const cw = this.candleWidth;
            const cg = this.candleGap;
            const slotW = cw + cg;
            
            for (let i = 0; i < visibleCandles.length; i++) {
                const candle = visibleCandles[i];
                const cx = toX(i) + slotW / 2;
                
                const openY = toY(candle.open);
                const closeY = toY(candle.close);
                const highY = toY(candle.high);
                const lowY = toY(candle.low);
                
                const isUp = candle.close >= candle.open;
                const bodyColor = isUp ? this.colors.up : this.colors.down;
                const bodyH = Math.max(1, Math.abs(closeY - openY));
                const bodyTop = isUp ? closeY : openY;
                
                // 影线（wick）
                ctx.strokeStyle = bodyColor;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(cx, highY);
                ctx.lineTo(cx, lowY);
                ctx.stroke();
                
                // 实体（body）
                ctx.fillStyle = bodyColor;
                ctx.fillRect(cx - cw / 2, bodyTop, cw, bodyH);
            }
            
            // 绘制MA线
            this._drawMALine(ctx, this.ma5, this.colors.ma5, startIdx, endIdx, toX, toY, 1.5);
            this._drawMALine(ctx, this.ma20, this.colors.ma20, startIdx, endIdx, toX, toY, 1.5);
            
            // 图例
            ctx.font = '11px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            
            // MA5图例
            ctx.fillStyle = this.colors.ma5;
            ctx.fillRect(this.x + 6, y + 4, 20, 3);
            ctx.fillText('MA5', this.x + 30, y + 1);
            
            // MA20图例
            ctx.fillStyle = this.colors.ma20;
            ctx.fillRect(this.x + 80, y + 4, 20, 3);
            ctx.fillText('MA20', this.x + 104, y + 1);
            
            ctx.restore();
        }
        
        _drawMALine(ctx, maData, color, startIdx, endIdx, toX, toY, lineWidth) {
            ctx.strokeStyle = color;
            ctx.lineWidth = lineWidth;
            ctx.beginPath();
            let started = false;
            
            for (let i = startIdx; i < endIdx; i++) {
                const val = maData[i];
                if (val === null || val === undefined) { started = false; continue; }
                
                const px = toX(i - startIdx) + (this.candleWidth + this.candleGap) / 2;
                const py = toY(val);
                
                if (!started) { ctx.moveTo(px, py); started = true; }
                else { ctx.lineTo(px, py); }
            }
            ctx.stroke();
        }
        
        // ========== 成交量子图 ==========
        renderVolume(ctx, visibleCandles, startIdx, endIdx, y, height, w) {
            const pt = this.padding;
            
            ctx.save();
            ctx.beginPath();
            ctx.rect(this.x, y, w, height);
            ctx.clip();
            
            if (visibleCandles.length === 0) { ctx.restore(); return; }
            
            const chartH = height - pt.top - pt.bottom;
            const chartW = w - pt.left - pt.right;
            
            // 成交量范围
            let maxVol = 0;
            for (const c of visibleCandles) {
                if (c.volume > maxVol) maxVol = c.volume;
            }
            maxVol = maxVol || 1;
            
            const toX = (i) => this.x + pt.left + i * (chartW / this.visibleCount);
            const cw = this.candleWidth;
            const slotW = cw + this.candleGap;
            
            // 成交量柱子
            for (let i = 0; i < visibleCandles.length; i++) {
                const candle = visibleCandles[i];
                const isUp = candle.close >= candle.open;
                const barH = (candle.volume / maxVol) * chartH * 0.9;
                const barX = toX(i) + slotW / 2 - cw / 2;
                const barY = y + height - pt.bottom - barH;
                
                ctx.fillStyle = isUp ? this.colors.up : this.colors.down;
                ctx.globalAlpha = 0.7;
                ctx.fillRect(barX, barY, cw, barH);
                ctx.globalAlpha = 1;
            }
            
            // VOL标签
            ctx.fillStyle = this.colors.text;
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText('VOL', this.x + 6, y + 2);
            
            ctx.restore();
        }
        
        // ========== MACD子图 ==========
        renderMACD(ctx, startIdx, endIdx, y, height, w) {
            if (!this.macd) return;
            
            const pt = this.padding;
            
            ctx.save();
            ctx.beginPath();
            ctx.rect(this.x, y, w, height);
            ctx.clip();
            
            const chartH = height - pt.top - pt.bottom;
            const chartW = w - pt.left - pt.right;
            
            // MACD数据范围
            const dif = this.macd.dif;
            const dea = this.macd.dea;
            const macd = this.macd.macd;
            
            let minVal = Infinity, maxVal = -Infinity;
            for (let i = startIdx; i < Math.min(endIdx, dif.length); i++) {
                if (dif[i] !== undefined) { if (dif[i] < minVal) minVal = dif[i]; if (dif[i] > maxVal) maxVal = dif[i]; }
                if (dea[i] !== undefined) { if (dea[i] < minVal) minVal = dea[i]; if (dea[i] > maxVal) maxVal = dea[i]; }
            }
            if (minVal === Infinity) { ctx.restore(); return; }
            const range = (maxVal - minVal) || 1;
            
            const toX = (i) => this.x + pt.left + (i - startIdx) * (chartW / this.visibleCount);
            const toY = (v) => y + pt.top + chartH / 2 - (v / range) * (chartH / 2);
            
            const zeroY = toY(0);
            const slotW = (this.candleWidth + this.candleGap);
            
            // 零轴
            ctx.strokeStyle = 'rgba(255,255,255,0.15)';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(this.x, zeroY);
            ctx.lineTo(this.x + w, zeroY);
            ctx.stroke();
            
            // MACD柱状图
            for (let i = startIdx; i < Math.min(endIdx, macd.length); i++) {
                const val = macd[i];
                if (val === undefined || val === null) continue;
                
                const cx = toX(i) + slotW / 2;
                const barH = Math.max(1, Math.abs(toY(val) - zeroY));
                const barY = val >= 0 ? toY(val) : zeroY;
                
                ctx.fillStyle = val >= 0 ? this.colors.macdUp : this.colors.macdDown;
                ctx.globalAlpha = 0.6;
                ctx.fillRect(cx - slotW * 0.35, barY, slotW * 0.7, barH);
                ctx.globalAlpha = 1;
            }
            
            // DIF线
            ctx.strokeStyle = this.colors.dif;
            ctx.lineWidth = 1;
            ctx.beginPath();
            let startedDif = false;
            for (let i = startIdx; i < Math.min(endIdx, dif.length); i++) {
                const v = dif[i];
                if (v === undefined || v === null) { startedDif = false; continue; }
                const px = toX(i) + slotW / 2;
                const py = toY(v);
                if (!startedDif) { ctx.moveTo(px, py); startedDif = true; }
                else { ctx.lineTo(px, py); }
            }
            ctx.stroke();
            
            // DEA线
            ctx.strokeStyle = this.colors.dea;
            ctx.lineWidth = 1;
            ctx.beginPath();
            let startedDea = false;
            for (let i = startIdx; i < Math.min(endIdx, dea.length); i++) {
                const v = dea[i];
                if (v === undefined || v === null) { startedDea = false; continue; }
                const px = toX(i) + slotW / 2;
                const py = toY(v);
                if (!startedDea) { ctx.moveTo(px, py); startedDea = true; }
                else { ctx.lineTo(px, py); }
            }
            ctx.stroke();
            
            // MACD图例
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            
            ctx.fillStyle = this.colors.dif;
            ctx.fillRect(this.x + 6, y + 2, 16, 2);
            ctx.fillText('DIF', this.x + 26, y + 1);
            
            ctx.fillStyle = this.colors.dea;
            ctx.fillRect(this.x + 60, y + 2, 16, 2);
            ctx.fillText('DEA', this.x + 80, y + 1);
            
            ctx.restore();
        }
    },
    
    /**
     * 数字滚动动画
     */
    NumberRoll: class NumberRoll {
        constructor(x, y, options = {}) {
            this.x = x;
            this.y = y;
            this.value = options.value || 0;
            this.targetValue = this.value;
            this.fontSize = options.fontSize || 32;
            this.color = options.color || Theme.colors.text;
            this.prefix = options.prefix || '';
            this.suffix = options.suffix || '';
            this.decimals = options.decimals || 2;
            this.animated = options.animated !== false;
        }
        
        setValue(value) {
            this.targetValue = value;
            if (!this.animated) {
                this.value = value;
            }
        }
        
        update(dt) {
            if (this.animated && Math.abs(this.value - this.targetValue) > 0.01) {
                this.value += (this.targetValue - this.value) * 0.2;
            } else {
                this.value = this.targetValue;
            }
        }
        
        render(ctx) {
            const text = this.prefix + this.value.toFixed(this.decimals) + this.suffix;
            
            ctx.fillStyle = this.color;
            ctx.font = `bold ${this.fontSize}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(text, this.x, this.y);
        }
    }
};

return Components;

};

__modules["js/ui/animations.js"]=function(e,r){
/**
 * 动画效果
 */

const Theme = r("js/ui/theme.js");

const Animations = {
    // 缓动函数
    easing: {
        // 线性
        linear: t => t,
        
        // 二次方缓动
        easeInQuad: t => t * t,
        easeOutQuad: t => t * (2 - t),
        easeInOutQuad: t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
        
        // 三次方缓动
        easeInCubic: t => t * t * t,
        easeOutCubic: t => (--t) * t * t + 1,
        easeInOutCubic: t => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
        
        // 弹性
        easeOutElastic: t => {
            const p = 0.3;
            return Math.pow(2, -10 * t) * Math.sin((t - p / 4) * (2 * Math.PI) / p) + 1;
        },
        
        // 回弹
        easeOutBounce: t => {
            if (t < 1 / 2.75) {
                return 7.5625 * t * t;
            } else if (t < 2 / 2.75) {
                t -= 1.5 / 2.75;
                return 7.5625 * t * t + 0.75;
            } else if (t < 2.5 / 2.75) {
                t -= 2.25 / 2.75;
                return 7.5625 * t * t + 0.9375;
            } else {
                t -= 2.625 / 2.75;
                return 7.5625 * t * t + 0.984375;
            }
        }
    },
    
    // 动画对象池
    pool: [],
    
    // 创建动画
    create(options) {
        const anim = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            target: options.target || {},
            from: options.from || {},
            to: options.to || {},
            duration: options.duration || 1000,
            delay: options.delay || 0,
            easing: options.easing || this.easing.easeOutQuad,
            onUpdate: options.onUpdate || null,
            onComplete: options.onComplete || null,
            startTime: 0,
            ended: false
        };
        
        this.pool.push(anim);
        return anim;
    },
    
    // 创建数字滚动动画
    createNumberRoll(target, property, from, to, duration, onUpdate) {
        return this.create({
            target,
            from: { [property]: from },
            to: { [property]: to },
            duration,
            easing: this.easing.easeOutQuad,
            onUpdate: (values) => {
                target[property] = values[property];
                if (onUpdate) onUpdate(values[property]);
            }
        });
    },
    
    // 创建闪烁动画
    createFlicker(target, property, from, to, duration, onComplete) {
        return this.create({
            target,
            from: { [property]: from },
            to: { [property]: to },
            duration,
            easing: this.easing.easeInOutQuad,
            onComplete
        });
    },
    
    // 创建位置动画
    createPosition(target, x, y, duration, easing, onComplete) {
        const fromX = target.x;
        const fromY = target.y;
        
        return this.create({
            target,
            from: { progress: 0 },
            to: { progress: 1 },
            duration,
            easing: easing || this.easing.easeOutQuad,
            onUpdate: (values) => {
                target.x = fromX + (x - fromX) * values.progress;
                target.y = fromY + (y - fromY) * values.progress;
            },
            onComplete
        });
    },
    
    // 创建缩放动画
    createScale(target, fromScale, toScale, duration, easing, onComplete) {
        target.scale = fromScale;
        
        return this.create({
            target,
            from: { progress: 0 },
            to: { progress: 1 },
            duration,
            easing: easing || this.easing.easeOutElastic,
            onUpdate: (values) => {
                target.scale = fromScale + (toScale - fromScale) * values.progress;
            },
            onComplete
        });
    },
    
    // 创建透明度动画
    createAlpha(target, fromAlpha, toAlpha, duration, easing, onComplete) {
        target.alpha = fromAlpha;
        
        return this.create({
            target,
            from: { progress: 0 },
            to: { progress: 1 },
            duration,
            easing: easing || this.easing.easeOutQuad,
            onUpdate: (values) => {
                target.alpha = fromAlpha + (toAlpha - fromAlpha) * values.progress;
            },
            onComplete
        });
    },
    
    // 创建组合动画
    createSequence(animations, onComplete) {
        let index = 0;
        
        const runNext = () => {
            if (index < animations.length) {
                const anim = animations[index]();
                const originalComplete = anim.onComplete;
                anim.onComplete = () => {
                    index++;
                    runNext();
                    if (originalComplete) originalComplete();
                };
            } else {
                if (onComplete) onComplete();
            }
        };
        
        runNext();
    },
    
    // 创建并行动画
    createParallel(animations, onComplete) {
        let completed = 0;
        
        animations.forEach((anim, index) => {
            const originalComplete = anim.onComplete;
            anim.onComplete = () => {
                completed++;
                if (originalComplete) originalComplete();
                if (completed >= animations.length && onComplete) {
                    onComplete();
                }
            };
        });
    },
    
    // 更新所有动画
    update(currentTime) {
        const toRemove = [];
        
        for (let i = 0; i < this.pool.length; i++) {
            const anim = this.pool[i];
            
            if (anim.ended) {
                toRemove.push(i);
                continue;
            }
            
            if (anim.delay > 0 && anim.startTime === 0) {
                anim.startTime = currentTime;
                continue;
            }
            
            if (anim.startTime === 0) {
                anim.startTime = currentTime;
            }
            
            const elapsed = currentTime - anim.startTime - anim.delay;
            
            if (elapsed < 0) continue;
            
            let progress = Math.min(1, elapsed / anim.duration);
            const values = {};
            
            for (const key in anim.from) {
                if (key === 'progress') {
                    values[key] = anim.easing(progress);
                } else {
                    values[key] = anim.from[key] + (anim.to[key] - anim.from[key]) * anim.easing(progress);
                }
            }
            
            if (anim.onUpdate) {
                anim.onUpdate(values);
            }
            
            if (progress >= 1) {
                anim.ended = true;
                if (anim.onComplete) {
                    anim.onComplete();
                }
                toRemove.push(i);
            }
        }
        
        // 移除已结束的动画
        for (let i = toRemove.length - 1; i >= 0; i--) {
            this.pool.splice(toRemove[i], 1);
        }
    },
    
    // 清理所有动画
    clear() {
        this.pool = [];
    },
    
    // 停止指定动画
    stop(animId) {
        const index = this.pool.findIndex(a => a.id === animId);
        if (index > -1) {
            this.pool[index].ended = true;
            this.pool.splice(index, 1);
        }
    },
    
    // 粒子效果
    Particles: class {
        constructor(options = {}) {
            this.particles = [];
            this.x = options.x || 0;
            this.y = options.y || 0;
            this.count = options.count || 20;
            this.colors = options.colors || ['#FFD700', '#FFA500', '#FF6B00'];
            this.gravity = options.gravity || 0.1;
            this.friction = options.friction || 0.99;
            this.life = options.life || 60;
            this.active = false;
        }
        
        emit() {
            this.active = true;
            
            for (let i = 0; i < this.count; i++) {
                const angle = (Math.PI * 2 / this.count) * i + Math.random() * 0.5;
                const speed = 3 + Math.random() * 5;
                
                this.particles.push({
                    x: this.x,
                    y: this.y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 2,
                    size: 3 + Math.random() * 4,
                    color: this.colors[Math.floor(Math.random() * this.colors.length)],
                    life: this.life,
                    maxLife: this.life,
                    alpha: 1
                });
            }
        }
        
        update() {
            if (!this.active) return;
            
            for (let i = this.particles.length - 1; i >= 0; i--) {
                const p = this.particles[i];
                
                p.x += p.vx;
                p.y += p.vy;
                p.vy += this.gravity;
                p.vx *= this.friction;
                p.vy *= this.friction;
                p.life--;
                p.alpha = p.life / p.maxLife;
                
                if (p.life <= 0) {
                    this.particles.splice(i, 1);
                }
            }
            
            if (this.particles.length === 0) {
                this.active = false;
            }
        }
        
        render(ctx) {
            if (!this.active) return;
            
            for (const p of this.particles) {
                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }
    },
    
    // 数字滚动效果
    NumberRollEffect: class {
        constructor(x, y, startValue, endValue, options = {}) {
            this.x = x;
            this.y = y;
            this.value = startValue;
            this.startValue = startValue;
            this.endValue = endValue;
            this.duration = options.duration || 500;
            this.easing = options.easing || Animations.easing.easeOutQuad;
            this.formatter = options.formatter || (v => v.toFixed(2));
            this.color = options.color || Theme.colors.text;
            this.fontSize = options.fontSize || 32;
            this.active = false;
            this.startTime = 0;
        }
        
        start() {
            this.active = true;
            this.startTime = Date.now();
        }
        
        update() {
            if (!this.active) return;
            
            const elapsed = Date.now() - this.startTime;
            const progress = Math.min(1, elapsed / this.duration);
            const easedProgress = this.easing(progress);
            
            this.value = this.startValue + (this.endValue - this.startValue) * easedProgress;
            
            if (progress >= 1) {
                this.active = false;
            }
        }
        
        render(ctx) {
            if (!this.active && this.value === this.endValue) return;
            
            ctx.fillStyle = this.color;
            ctx.font = `bold ${this.fontSize}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.formatter(this.value), this.x, this.y);
        }
        
        isActive() {
            return this.active;
        }
    }
};

return Animations;

};

__modules["js/stocks/data.js"]=function(e,r){
/**
 * 30只股票定义
 */

const Config = r("js/config.js");

const StockData = {
    // 科技股 (8只) - 高波动、高增长
    TECH_STOCKS: [
        { id: 'tech001', name: '创新科技', sector: 'TECH', basePrice: 88.50, pe: 45.2, pb: 6.8, dividend: 0.3 },
        { id: 'tech002', name: '智能互联', sector: 'TECH', basePrice: 156.80, pe: 52.1, pb: 8.5, dividend: 0.2 },
        { id: 'tech003', name: '云端数据', sector: 'TECH', basePrice: 42.30, pe: 68.5, pb: 12.3, dividend: 0.1 },
        { id: 'tech004', name: '芯片先锋', sector: 'TECH', basePrice: 235.60, pe: 75.8, pb: 15.2, dividend: 0.15 },
        { id: 'tech005', name: '软件帝国', sector: 'TECH', basePrice: 67.90, pe: 38.6, pb: 7.2, dividend: 0.5 },
        { id: 'tech006', name: '人工智能', sector: 'TECH', basePrice: 128.40, pe: 95.3, pb: 18.6, dividend: 0.1 },
        { id: 'tech007', name: '网络安全', sector: 'TECH', basePrice: 34.20, pe: 55.8, pb: 9.4, dividend: 0.25 },
        { id: 'tech008', name: '万物互联', sector: 'TECH', basePrice: 78.60, pe: 42.7, pb: 6.9, dividend: 0.4 }
    ],
    
    // 金融股 (6只) - 中波动、分红稳
    FINANCE_STOCKS: [
        { id: 'fin001', name: '华夏银行', sector: 'FINANCE', basePrice: 8.25, pe: 6.2, pb: 0.8, dividend: 4.2 },
        { id: 'fin002', name: '保险龙头', sector: 'FINANCE', basePrice: 45.80, pe: 12.5, pb: 1.8, dividend: 3.5 },
        { id: 'fin003', name: '券商先锋', sector: 'FINANCE', basePrice: 22.40, pe: 18.6, pb: 2.1, dividend: 1.8 },
        { id: 'fin004', name: '信托控股', sector: 'FINANCE', basePrice: 15.60, pe: 8.9, pb: 1.2, dividend: 3.2 },
        { id: 'fin005', name: '互联网金融', sector: 'FINANCE', basePrice: 12.80, pe: 25.4, pb: 3.5, dividend: 0.8 },
        { id: 'fin006', name: '财富管理', sector: 'FINANCE', basePrice: 28.90, pe: 15.2, pb: 2.6, dividend: 2.5 }
    ],
    
    // 消费股 (6只) - 中低波动、抗跌
    CONSUMER_STOCKS: [
        { id: 'con001', name: '食品饮料', sector: 'CONSUMER', basePrice: 68.50, pe: 32.5, pb: 8.2, dividend: 1.2 },
        { id: 'con002', name: '家电龙头', sector: 'CONSUMER', basePrice: 42.30, pe: 18.9, pb: 3.5, dividend: 2.8 },
        { id: 'con003', name: '服装品牌', sector: 'CONSUMER', basePrice: 15.80, pe: 22.4, pb: 4.2, dividend: 1.5 },
        { id: 'con004', name: '零售巨头', sector: 'CONSUMER', basePrice: 25.60, pe: 15.8, pb: 2.8, dividend: 2.2 },
        { id: 'con005', name: '新能源汽车', sector: 'CONSUMER', basePrice: 185.40, pe: 65.8, pb: 12.5, dividend: 0.3 },
        { id: 'con006', name: '旅游休闲', sector: 'CONSUMER', basePrice: 38.20, pe: 28.6, pb: 5.4, dividend: 1.8 }
    ],
    
    // 能源股 (5只) - 周期性波动
    ENERGY_STOCKS: [
        { id: 'ene001', name: '石油巨头', sector: 'ENERGY', basePrice: 6.85, pe: 8.5, pb: 1.2, dividend: 5.2 },
        { id: 'ene002', name: '电力龙头', sector: 'ENERGY', basePrice: 4.25, pe: 12.8, pb: 1.5, dividend: 4.5 },
        { id: 'ene003', name: '煤炭先锋', sector: 'ENERGY', basePrice: 12.40, pe: 6.5, pb: 1.1, dividend: 6.8 },
        { id: 'ene004', name: '光伏能源', sector: 'ENERGY', basePrice: 28.60, pe: 35.8, pb: 4.8, dividend: 1.2 },
        { id: 'ene005', name: '氢能源', sector: 'ENERGY', basePrice: 45.80, pe: 88.5, pb: 8.5, dividend: 0.2 }
    ],
    
    // 医药股 (5只) - 事件驱动型
    MEDICAL_STOCKS: [
        { id: 'med001', name: '创新药企', sector: 'MEDICAL', basePrice: 125.60, pe: 85.5, pb: 12.8, dividend: 0.5 },
        { id: 'med002', name: '医疗器械', sector: 'MEDICAL', basePrice: 68.40, pe: 45.8, pb: 8.5, dividend: 1.2 },
        { id: 'med003', name: '中药老字号', sector: 'MEDICAL', basePrice: 35.80, pe: 28.6, pb: 5.2, dividend: 2.5 },
        { id: 'med004', name: '疫苗龙头', sector: 'MEDICAL', basePrice: 85.20, pe: 55.8, pb: 9.8, dividend: 0.8 },
        { id: 'med005', name: '医疗服务', sector: 'MEDICAL', basePrice: 52.40, pe: 62.5, pb: 11.2, dividend: 0.6 }
    ],
    
    // 获取所有股票
    getAllStocks() {
        return [
            ...this.TECH_STOCKS,
            ...this.FINANCE_STOCKS,
            ...this.CONSUMER_STOCKS,
            ...this.ENERGY_STOCKS,
            ...this.MEDICAL_STOCKS
        ];
    },
    
    // 根据ID获取股票
    getStockById(id) {
        const all = this.getAllStocks();
        return all.find(s => s.id === id);
    },
    
    // 根据板块获取股票
    getStocksBySector(sector) {
        const all = this.getAllStocks();
        return all.filter(s => s.sector === sector);
    },
    
    // 获取解锁的股票 (根据段位)
    getUnlockedStocks(level) {
        const all = this.getAllStocks();
        return all.filter(s => s.unlockLevel <= level);
    },
    
    // 初始化股票数据 (添加运行时属性)
    initStocks() {
        const stocks = {};
        const all = this.getAllStocks();
        const sectors = Object.keys(Config.SECTORS);
        
        all.forEach((stock, index) => {
            // 根据段位设置解锁等级
            const sectorIndex = sectors.indexOf(stock.sector);
            if (sectorIndex === 0) stock.unlockLevel = 1;  // 科技 青铜
            else if (sectorIndex === 1) stock.unlockLevel = 2;  // 金融 白银
            else if (sectorIndex === 2) stock.unlockLevel = 2;  // 消费 白银
            else if (sectorIndex === 3) stock.unlockLevel = 3;  // 能源 黄金
            else if (sectorIndex === 4) stock.unlockLevel = 4;  // 医药 铂金
            
            stocks[stock.id] = {
                ...stock,
                currentPrice: stock.basePrice,
                previousClose: stock.basePrice,
                openPrice: stock.basePrice,
                highPrice: stock.basePrice,
                lowPrice: stock.basePrice,
                change: 0,
                changeRate: 0,
                volume: Math.floor(Math.random() * 10000000) + 1000000,
                prices: [stock.basePrice],
                trendPhase: ['bull', 'bear', 'sideways'][Math.floor(Math.random() * 3)],
                trendStrength: Math.random() * 0.5 + 0.5,
                eventCooldown: 0,
                lastPrice: stock.basePrice
            };
        });
        
        return stocks;
    }
};

return StockData;

};

__modules["js/stocks/engine.js"]=function(e,r){
/**
 * 行情模拟引擎
 * 负责股票价格的实时模拟
 */

const Config = r("js/config.js");

const MathUtils = r("js/utils/math.js");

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

return MarketEngine;

};

__modules["js/scenes/base.js"]=function(e,r){
/**
 * 通知系统
 */

const Components = r("js/ui/components.js");

const NotificationSystem = {
    notifications: [],
    
    // 显示通知
    show(message, type = 'info', duration = 2000) {
        this.notifications.push({
            id: Date.now(),
            message,
            type,
            duration,
            startTime: Date.now(),
            alpha: 0,
            y: 0
        });
        
        // 自动移除
        setTimeout(() => {
            this.remove(message);
        }, duration + 500);
    },
    
    // 移除通知
    remove(id) {
        const index = this.notifications.findIndex(n => n.id === id);
        if (index > -1) {
            this.notifications.splice(index, 1);
        }
    },
    
    // 更新通知
    update() {
        const now = Date.now();
        
        for (const notif of this.notifications) {
            const elapsed = now - notif.startTime;
            
            // 淡入
            if (elapsed < 200) {
                notif.alpha = elapsed / 200;
                notif.y = -20 * (1 - notif.alpha);
            }
            // 正常显示
            else if (elapsed < notif.duration) {
                notif.alpha = 1;
                notif.y = 0;
            }
            // 淡出
            else {
                const fadeOut = elapsed - notif.duration;
                notif.alpha = Math.max(0, 1 - fadeOut / 300);
                notif.y = -20 * notif.alpha;
            }
        }
    },
    
    // 渲染通知
    render(ctx, canvasWidth, s = 1) {
        let offsetY = 0;
        
        for (const notif of this.notifications) {
            const sw = s || 1;
            const width = Math.min(500 * sw, canvasWidth - 40 * sw);
            const height = 60 * sw;
            const x = (canvasWidth - width) / 2;
            const y = 120 * sw + offsetY + notif.y * sw;
            
            ctx.save();
            ctx.globalAlpha = notif.alpha;
            
            // 背景
            const colors = {
                info: 'rgba(50, 50, 50, 0.9)',
                success: 'rgba(46, 213, 115, 0.9)',
                error: 'rgba(255, 71, 87, 0.9)',
                warning: 'rgba(255, 215, 0, 0.9)'
            };
            
            ctx.fillStyle = colors[notif.type] || colors.info;
            ctx.beginPath();
            ctx.roundRect(x, y, width, height, 10 * sw);
            ctx.fill();
            
            // 文字
            ctx.fillStyle = '#FFFFFF';
            ctx.font = `${28 * sw}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(notif.message, canvasWidth / 2, y + height / 2);
            
            ctx.restore();
            
            offsetY += height + 10 * sw;
        }
    },
    
    // 清空所有通知
    clear() {
        this.notifications = [];
    }
};

// 场景基类
class BaseScene {
    constructor(ctx, canvas, scale, options = {}) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.scale = scale;
        this.options = options;
        this.width = canvas.width;
        this.height = canvas.height;
        this.buttons = [];
        this.cards = [];
        this.animations = [];
        this.touchHandlers = {};
    }
    
    onEnter() {}
    onExit() {}
    update(dt) {}
    render() {}
    
    // 添加按钮
    addButton(x, y, width, height, text, options = {}) {
        const button = new Components.Button(
            x * this.scale,
            y * this.scale,
            width * this.scale,
            height * this.scale,
            text,
            {
                ...options,
                fontSize: (options.fontSize || 36) * this.scale
            }
        );
        this.buttons.push(button);
        return button;
    }
    
    // 添加卡片
    addCard(x, y, width, height, options = {}) {
        const card = new Components.Card(
            x * this.scale,
            y * this.scale,
            width * this.scale,
            height * this.scale,
            options
        );
        this.cards.push(card);
        return card;
    }
    
    onTouchStart(x, y) {
        for (const button of this.buttons) {
            if (button.onTouchStart(x, y)) return true;
        }
        for (const card of this.cards) {
            if (card.onTouchStart(x, y)) return true;
        }
        if (this.touchHandlers.start) {
            return this.touchHandlers.start(x, y);
        }
        return false;
    }
    
    onTouchMove(x, y) {
        if (this.touchHandlers.move) {
            this.touchHandlers.move(x, y);
        }
    }
    
    onTouchEnd(x, y) {
        for (const button of this.buttons) {
            button.onTouchEnd(x, y);
        }
        for (const card of this.cards) {
            card.onTouchEnd(x, y);
        }
        if (this.touchHandlers.end) {
            this.touchHandlers.end(x, y);
        }
    }
    
    // 显示Toast
    showToast(message, duration) {
        NotificationSystem.show(message, 'info', duration);
    }
    
    // 显示成功提示
    showSuccess(message) {
        NotificationSystem.show(message, 'success');
    }
    
    // 显示错误提示
    showError(message) {
        NotificationSystem.show(message, 'error');
    }
}

return { NotificationSystem, BaseScene };

};

__modules["js/systems/achievement.js"]=function(e,r){
/**
 * 成就系统
 */

const Store = r("js/store.js");
const Config = r("js/config.js");
const RankSystem = r("js/systems/rank.js");
const { NotificationSystem } = r("js/scenes/base.js");

const AchievementSystem = {
    // 成就定义
    ACHIEVEMENTS: {
        // 交易类
        FIRST_TRADE: {
            id: 'first_trade',
            name: '初入股市',
            desc: '完成第一笔交易',
            category: 'trade',
            reward: { gold: 100, exp: 50 }
        },
        TRADE_10: {
            id: 'trade_10',
            name: '小试牛刀',
            desc: '累计完成10笔交易',
            category: 'trade',
            reward: { gold: 200, exp: 100 }
        },
        TRADE_100: {
            id: 'trade_100',
            name: '交易老手',
            desc: '累计完成100笔交易',
            category: 'trade',
            reward: { gold: 1000, exp: 500 }
        },
        FIRST_PROFIT: {
            id: 'first_profit',
            name: '首战告捷',
            desc: '首次实现盈利',
            category: 'trade',
            reward: { gold: 150, exp: 80 }
        },
        CONSECUTIVE_7: {
            id: 'consecutive_7',
            name: '连战连捷',
            desc: '连续7天盈利',
            category: 'trade',
            reward: { gold: 500, exp: 300 }
        },
        SINGLE_DAY_10: {
            id: 'single_day_10',
            name: '日进斗金',
            desc: '单日盈利超过10%',
            category: 'trade',
            reward: { gold: 800, exp: 400 }
        },
        
        // 学习类
        QUIZ_LEVEL_1: {
            id: 'quiz_level_1',
            name: '入门知识',
            desc: '通过白银段位知识考核',
            category: 'learn',
            reward: { gold: 300, exp: 200 }
        },
        QUIZ_LEVEL_2: {
            id: 'quiz_level_2',
            name: '进阶知识',
            desc: '通过黄金段位知识考核',
            category: 'learn',
            reward: { gold: 500, exp: 400 }
        },
        QUIZ_LEVEL_3: {
            id: 'quiz_level_3',
            name: '高级知识',
            desc: '通过铂金段位知识考核',
            category: 'learn',
            reward: { gold: 800, exp: 600 }
        },
        ALL_QUIZ: {
            id: 'all_quiz',
            name: '学富五车',
            desc: '通过所有知识考核',
            category: 'learn',
            reward: { gold: 2000, exp: 1500 }
        },
        
        // 段位类
        RANK_2: {
            id: 'rank_2',
            name: '崭露头角',
            desc: '晋升白银段位',
            category: 'rank',
            reward: { gold: 500, exp: 300 }
        },
        RANK_3: {
            id: 'rank_3',
            name: '小有名气',
            desc: '晋升黄金段位',
            category: 'rank',
            reward: { gold: 1000, exp: 600 }
        },
        RANK_4: {
            id: 'rank_4',
            name: '声名鹊起',
            desc: '晋升铂金段位',
            category: 'rank',
            reward: { gold: 2000, exp: 1000 }
        },
        RANK_5: {
            id: 'rank_5',
            name: '高手风范',
            desc: '晋升钻石段位',
            category: 'rank',
            reward: { gold: 5000, exp: 2000 }
        },
        RANK_6: {
            id: 'rank_6',
            name: '一代宗师',
            desc: '晋升大师段位',
            category: 'rank',
            reward: { gold: 10000, exp: 5000 }
        },
        RANK_7: {
            id: 'rank_7',
            name: '封神榜',
            desc: '晋升股神段位',
            category: 'rank',
            reward: { gold: 50000, exp: 20000 }
        },
        
        // 收集类
        ALL_SECTORS: {
            id: 'all_sectors',
            name: '板块收集',
            desc: '持有所有5个板块的股票',
            category: 'collect',
            reward: { gold: 1000, exp: 500 }
        },
        TECH_STOCKS: {
            id: 'tech_stocks',
            name: '科技达人',
            desc: '持有5只科技股',
            category: 'collect',
            reward: { gold: 500, exp: 300 }
        },
        HOLD_30_DAYS: {
            id: 'hold_30_days',
            name: '长期主义',
            desc: '持有单只股票超过30天',
            category: 'collect',
            reward: { gold: 800, exp: 400 }
        },
        
        // 社交类
        FIRST_PK: {
            id: 'first_pk',
            name: '初出茅庐',
            desc: '参与第一次PK赛',
            category: 'social',
            reward: { gold: 200, exp: 100 }
        },
        PK_WIN: {
            id: 'pk_win',
            name: '首战告捷',
            desc: '赢得第一次PK赛',
            category: 'social',
            reward: { gold: 500, exp: 300 }
        },
        LEADERBOARD_TOP10: {
            id: 'leaderboard_top10',
            name: '榜上有名',
            desc: '进入排行榜前10',
            category: 'social',
            reward: { gold: 1000, exp: 500 }
        }
    },
    
    // 初始化
    init() {
        if (!Store.player.achievements) {
            Store.player.achievements = [];
        }
        if (!Store.achievementProgress) {
            Store.achievementProgress = {};
        }
    },
    
    // 解锁成就
    unlock(achievementId) {
        const achievement = this.ACHIEVEMENTS[achievementId];
        if (!achievement) return false;
        
        if (Store.player.achievements.includes(achievementId)) {
            return false; // 已解锁
        }
        
        Store.player.achievements.push(achievementId);
        
        // 发放奖励（金币存入 player.gold）
        if (achievement.reward.gold) {
            Store.addGold(achievement.reward.gold);
        }
        if (achievement.reward.exp) {
            RankSystem.addExp(achievement.reward.exp);
        }
        
        // 显示通知
        NotificationSystem.show(`🏆 成就解锁：${achievement.name}`);
        
        Store.savePlayerData();
        return true;
    },
    
    // 检查是否已解锁
    isUnlocked(achievementId) {
        return Store.player.achievements.includes(achievementId);
    },
    
    // 检查首次交易
    onFirstTrade() {
        this.unlock('first_trade');
    },
    
    // 检查交易次数
    onTradeCountUpdate(count) {
        if (count >= 10) this.unlock('trade_10');
        if (count >= 100) this.unlock('trade_100');
    },
    
    // 检查首次盈利
    onFirstProfit() {
        this.unlock('first_profit');
    },
    
    // 检查连续盈利
    onContinuousProfit(days) {
        if (days >= 7) this.unlock('consecutive_7');
    },
    
    // 检查单日盈利
    onSingleDayProfit(rate) {
        if (rate >= 0.10) this.unlock('single_day_10');
    },
    
    // 检查段位晋升
    onRankUp(level) {
        const rankMap = { 2: 'rank_2', 3: 'rank_3', 4: 'rank_4', 5: 'rank_5', 6: 'rank_6', 7: 'rank_7' };
        const achievementId = rankMap[level];
        if (achievementId) {
            this.unlock(achievementId);
        }
    },
    
    // 检查知识考核
    onQuizPass(level) {
        const quizMap = { 2: 'quiz_level_1', 3: 'quiz_level_2', 4: 'quiz_level_3' };
        const achievementId = quizMap[level];
        if (achievementId) {
            this.unlock(achievementId);
        }
        
        // 检查是否通过所有考核
        const quizLevels = [2, 3, 4];
        const passedCount = quizLevels.filter(l => 
            Store.achievementProgress[`quiz_${l}`] === true
        ).length;
        
        if (passedCount >= 3) {
            this.unlock('all_quiz');
        }
    },
    
    // 检查板块覆盖
    checkSectorCoverage() {
        const sectors = new Set();
        for (const pos of Store.portfolio) {
            sectors.add(pos.sector);
        }
        
        if (sectors.size >= 5) {
            this.unlock('all_sectors');
        }
        
        const techCount = Store.portfolio.filter(p => p.sector === 'TECH').length;
        if (techCount >= 5) {
            this.unlock('tech_stocks');
        }
    },
    
    // 获取已解锁成就列表
    getUnlockedAchievements() {
        return Store.player.achievements.map(id => ({
            ...this.ACHIEVEMENTS[id],
            unlocked: true
        }));
    },
    
    // 获取所有成就列表
    getAllAchievements() {
        const achievements = [];
        
        for (const id in this.ACHIEVEMENTS) {
            achievements.push({
                ...this.ACHIEVEMENTS[id],
                unlocked: this.isUnlocked(id)
            });
        }
        
        return achievements;
    },
    
    // 按分类获取成就
    getAchievementsByCategory(category) {
        return this.getAllAchievements().filter(a => a.category === category);
    },
    
    // 获取成就统计
    getStats() {
        const all = this.getAllAchievements();
        const unlocked = all.filter(a => a.unlocked);
        
        return {
            total: all.length,
            unlocked: unlocked.length,
            locked: all.length - unlocked.length,
            progress: all.length > 0 ? Math.floor(unlocked.length / all.length * 100) : 0
        };
    }
};

return AchievementSystem;

};

__modules["js/systems/rank.js"]=function(e,r){
/**
 * 段位系统
 */

const Store = r("js/store.js");
const Config = r("js/config.js");
const AchievementSystem = r("js/systems/achievement.js");
const { NotificationSystem } = r("js/scenes/base.js");

const RankSystem = {
    // 当前段位进度
    progress: 0,
    
    // 晋级赛状态
    promotionMatch: {
        active: false,
        opponentData: null,
        endTime: 0,
        duration: 7 * 24 * 60 * 60 * 1000, // 7天
        myReturn: 0,
        opponentReturn: 0
    },
    
    // 段位保护
    protection: {
        active: false,
        endTime: 0
    },
    
    // 初始化
    init() {
        // 检查段位保护是否过期
        if (this.protection.active && Date.now() > this.protection.endTime) {
            this.protection.active = false;
        }
        
        // 更新进度
        this.updateProgress();
    },
    
    // 获取当前段位配置
    getCurrentRank() {
        return Config.RANKS[Store.player.level - 1] || Config.RANKS[0];
    },
    
    // 获取下一段位配置
    getNextRank() {
        return Config.RANKS[Store.player.level] || null;
    },
    
    // 更新段位进度
    updateProgress() {
        const currentRank = this.getCurrentRank();
        const nextRank = this.getNextRank();
        
        if (!nextRank) {
            this.progress = 100;
            return;
        }
        
        // 计算进度 (基于累计收益率)
        const currentRequired = currentRank.profitRequired;
        const nextRequired = nextRank.profitRequired;
        const currentProfitRate = Store.player.totalProfitRate;
        
        if (currentProfitRate >= nextRequired) {
            this.progress = 100;
        } else if (currentProfitRate >= currentRequired) {
            this.progress = Math.floor(((currentProfitRate - currentRequired) / (nextRequired - currentRequired)) * 100);
        } else {
            this.progress = 0;
        }
    },
    
    // 检查是否可以晋级
    canPromote() {
        const nextRank = this.getNextRank();
        if (!nextRank) return { can: false, reason: '已是最高段位' };

        // 检查交易次数（至少交易10笔）
        if (Store.player.tradeCount < 10) {
            return { can: false, reason: `还需交易 ${10 - Store.player.tradeCount} 笔（当前 ${Store.player.tradeCount} 笔）` };
        }

        // 检查收益率
        if (Store.player.totalProfitRate < nextRank.profitRequired) {
            return { can: false, reason: `累计收益率需达到 ${(nextRank.profitRequired * 100).toFixed(0)}%` };
        }

        return { can: true };
    },
    
    // 开始晋级（简化为直接晋升，移除7天等待）
    startPromotion() {
        const check = this.canPromote();
        if (!check.can) {
            return check;
        }
        
        // 直接晋升
        Store.player.level++;
        Store.player.exp += 500;
        
        // 解锁提示
        const newRank = this.getCurrentRank();
        NotificationSystem.show(`🎉 恭喜晋升${newRank.name}！`);
        
        // 成就检查
        AchievementSystem.onRankUp(Store.player.level);
        
        Store.savePlayerData();
        this.updateProgress();
        
        return { success: true, message: `恭喜晋升${newRank.name}！` };
    },
    
    // 兼容旧代码：结束晋级赛（不再使用）
    endPromotionMatch() {
        // 不再使用，保留方法以避免报错
    },

    // 兼容旧代码：更新晋级赛（不再使用）
    updatePromotionMatch() {
        // 不再使用，保留方法以避免报错
    },
    
    // 获取段位图标
    getRankIcon(level) {
        const rank = Config.RANKS[level - 1];
        return rank ? rank.icon : '🥉';
    },
    
    // 获取段位名称
    getRankName(level) {
        const rank = Config.RANKS[level - 1];
        return rank ? rank.name : '青铜';
    },
    
    // 获取段位颜色
    getRankColor(level) {
        const colors = {
            1: '#CD7F32', // 青铜
            2: '#C0C0C0', // 白银
            3: '#FFD700', // 黄金
            4: '#E5E4E2', // 铂金
            5: '#B9F2FF', // 钻石
            6: '#FF6B35', // 大师
            7: '#FF1493'  // 股神
        };
        return colors[level] || colors[1];
    },
    
    // 检查降段风险
    checkDemotionRisk() {
        // 如果总资产低于初始的80%，进入保护期
        if (Store.player.totalAssets < 100000 * 0.8 && !this.protection.active) {
            this.protection.active = true;
            this.protection.endTime = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7天保护期
            NotificationSystem.show('⚠️ 资产接近警戒线，进入段位保护期');
            Store.savePlayerData();
        }
    },
    
    // 获取随机对手名称
    getRandomOpponentName() {
        const names = [
            '股神007', '价值投资', '趋势猎手', '量化大师', '长线持有',
            '波段高手', '价值发现', '成长猎手', '稳健投资', '短线狙击手',
            '市场观察者', '蓝筹猎手', '技术分析派', '基本面研究', '逆向投资'
        ];
        return names[Math.floor(Math.random() * names.length)];
    },

    // 获得经验
    addExp(amount) {
        Store.player.exp += amount;
        
        // 检查升级 (经验值足够)
        while (Store.player.exp >= this.getExpForNextLevel()) {
            Store.player.exp -= this.getExpForNextLevel();
            // 可以在这里添加额外奖励
        }
        
        Store.savePlayerData();
    },
    
    // 获取升级所需经验
    getExpForNextLevel() {
        return 1000 * Store.player.level;
    },
    
    // 获取段位详细数据
    getRankDetails() {
        const current = this.getCurrentRank();
        const next = this.getNextRank();
        
        return {
            current: {
                level: Store.player.level,
                name: current.name,
                icon: current.icon,
                color: this.getRankColor(Store.player.level),
                features: current.features,
                unlockStocks: current.unlockStocks
            },
            next: next ? {
                level: next.level,
                name: next.name,
                icon: next.icon,
                color: this.getRankColor(next.level),
                profitRequired: next.profitRequired,
                features: next.features,
                unlockStocks: next.unlockStocks
            } : null,
            progress: this.progress,
            totalProfitRate: Store.player.totalProfitRate,
            promotionMatch: this.promotionMatch
        };
    }
};

return RankSystem;

};

__modules["js/systems/task.js"]=function(e,r){
/**
 * 任务系统
 */

const Store = r("js/store.js");
const Config = r("js/config.js");
const RankSystem = r("js/systems/rank.js");
const { NotificationSystem } = r("js/scenes/base.js");

const TaskSystem = {
    // 任务状态
    STATUS: {
        NOT_STARTED: 'not_started',
        IN_PROGRESS: 'in_progress',
        COMPLETED: 'completed',
        REWARDED: 'rewarded'
    },
    
    // 初始化
    init() {
        this.checkDailyReset();
        this.initDailyTasks();
    },
    
    // 检查每日重置
    checkDailyReset() {
        const now = new Date();
        const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
        
        // 检查最后登录日期
        const lastLogin = Store.player.lastLoginTime;
        if (lastLogin) {
            const lastDate = new Date(lastLogin);
            const lastLoginDay = `${lastDate.getFullYear()}-${lastDate.getMonth() + 1}-${lastDate.getDate()}`;
            
            if (lastLoginDay !== today) {
                // 新的一天，重置每日任务
                this.resetDailyTasks();
            }
        }
    },
    
    // 初始化每日任务
    initDailyTasks() {
        if (Object.keys(Store.dailyTasks).length === 0) {
            for (const task of Config.DAILY_TASKS) {
                Store.dailyTasks[task.id] = {
                    id: task.id,
                    progress: 0,
                    status: this.STATUS.NOT_STARTED
                };
            }
            Store.savePlayerData();
        }
    },
    
    // 重置每日任务
    resetDailyTasks() {
        Store.dailyTasks = {};
        this.initDailyTasks();
        NotificationSystem.show('📅 每日任务已刷新');
    },
    
    // 更新任务进度
    updateTaskProgress(taskId, progress) {
        const task = Store.dailyTasks[taskId];
        if (!task || task.status === this.STATUS.REWARDED) return;
        
        const taskConfig = Config.DAILY_TASKS.find(t => t.id === taskId);
        if (!taskConfig) return;
        
        task.progress = Math.min(progress, taskConfig.target);
        
        if (task.progress >= taskConfig.target) {
            task.status = this.STATUS.COMPLETED;
        } else {
            task.status = this.STATUS.IN_PROGRESS;
        }
        
        Store.savePlayerData();
    },
    
    // 增加任务进度
    addTaskProgress(taskId, amount = 1) {
        const task = Store.dailyTasks[taskId];
        if (!task) return;
        
        this.updateTaskProgress(taskId, task.progress + amount);
    },
    
    // 领取任务奖励
    claimTaskReward(taskId) {
        const task = Store.dailyTasks[taskId];
        if (!task) return { success: false, message: '任务不存在' };
        
        // 盈利任务：领取时用实时收益率再次校验
        if (taskId === 'profit') {
            const realTimeRate = Store.getTodayProfitRate();
            if (realTimeRate < 0.02) {
                return { success: false, message: '当日盈利未达到2%' };
            }
        } else if (task.status !== this.STATUS.COMPLETED) {
            return { success: false, message: '任务未完成' };
        }
        
        const taskConfig = Config.DAILY_TASKS.find(t => t.id === taskId);
        if (!taskConfig) return { success: false, message: '任务不存在' };
        
        // 发放奖励（金币存入 player.gold，不是 cash）
        if (taskConfig.reward.gold) {
            Store.addGold(taskConfig.reward.gold);
        }
        if (taskConfig.reward.exp) {
            RankSystem.addExp(taskConfig.reward.exp);
        }
        
        task.status = this.STATUS.REWARDED;
        Store.savePlayerData();
        
        return { success: true, message: '奖励已领取', reward: taskConfig.reward };
    },
    
    // 交易完成回调
    onTradeComplete(stockId) {
        this.addTaskProgress('trade', 1);
    },
    
    // 查看行情回调
    onViewMarket() {
        this.addTaskProgress('view_market', 1);
    },
    
    // 答题回调
    onQuizComplete() {
        this.addTaskProgress('quiz', 1);
    },
    
    // 盈利更新回调
    onProfitUpdate() {
        this.checkProfitTask();
    },
    
    // 定期检测盈利任务（游戏循环调用，只在状态变化时存盘）
    checkProfitTask() {
        const rate = Store.getTodayProfitRate();
        const task = Store.dailyTasks['profit'];
        if (!task) return;
        
        const newProgress = Math.min(rate, 0.02);
        const newStatus = rate >= 0.02 ? this.STATUS.COMPLETED
            : (rate > 0 ? this.STATUS.IN_PROGRESS : this.STATUS.NOT_STARTED);
        
        // 只有状态或进度变化时才更新和存盘
        if (task.status !== newStatus || Math.abs(task.progress - newProgress) > 0.001) {
            task.progress = newProgress;
            task.status = newStatus;
            Store.savePlayerData();
        }
    },
    
    // 登录回调
    onLogin() {
        this.addTaskProgress('login', 1);
    },
    
    // 获取每日任务列表
    getDailyTasks() {
        const tasks = [];
        const realTimeRate = Store.getTodayProfitRate();
        
        for (const task of Config.DAILY_TASKS) {
            const progress = Store.dailyTasks[task.id] || { progress: 0, status: this.STATUS.NOT_STARTED };
            
            // 盈利任务使用实时总资产收益率（而非卖出累计盈亏）
            if (task.id === 'profit') {
                const currentProgress = Math.min(realTimeRate, task.target);
                const currentStatus = realTimeRate >= task.target ? this.STATUS.COMPLETED
                    : (realTimeRate > 0 ? this.STATUS.IN_PROGRESS : this.STATUS.NOT_STARTED);
                tasks.push({
                    ...task,
                    progress: currentProgress,
                    status: currentStatus,
                    canClaim: currentStatus === this.STATUS.COMPLETED
                });
            } else {
                tasks.push({
                    ...task,
                    progress: progress.progress,
                    status: progress.status,
                    canClaim: progress.status === this.STATUS.COMPLETED
                });
            }
        }
        return tasks;
    },
    
    // 获取段位任务
    getRankTasks() {
        const currentLevel = Store.player.level;
        const rankConfig = Config.RANKS[currentLevel - 1];
        
        return [
            {
                id: 'rank_trade_count',
                name: '交易达人',
                desc: `累计完成 ${currentLevel * 10} 笔交易`,
                progress: Math.min(Store.player.tradeCount, currentLevel * 10),
                target: currentLevel * 10,
                reward: { exp: 100 * currentLevel, gold: 200 * currentLevel }
            },
            {
                id: 'rank_profit',
                name: '盈利挑战',
                desc: `累计收益率达到 ${(rankConfig.profitRequired * 100).toFixed(0)}%`,
                progress: Math.min(Store.player.totalProfitRate * 100, rankConfig.profitRequired * 100),
                target: rankConfig.profitRequired * 100,
                reward: { exp: 200 * currentLevel, gold: 500 * currentLevel }
            },
            {
                id: 'rank_winrate',
                name: '胜率提升',
                desc: `胜率达到 ${50 + currentLevel * 5}%`,
                progress: Math.min(Store.player.winRate * 100, 50 + currentLevel * 5),
                target: 50 + currentLevel * 5,
                reward: { exp: 150 * currentLevel, gold: 300 * currentLevel }
            }
        ];
    },
    
    // 获取所有未完成任务
    getPendingTasks() {
        const daily = this.getDailyTasks().filter(t => t.status !== this.STATUS.REWARDED);
        const rank = this.getRankTasks().filter(t => t.progress < t.target);
        return { daily, rank };
    }
};

return TaskSystem;

};

__modules["js/systems/vip.js"]=function(e,r){
/**
 * VIP 会员系统
 * 管理会员购买、激活、过期、每日福利等核心逻辑
 */

const Store = r("js/store.js");
const Config = r("js/config.js");

const VIPSystem = {
    // ===== 查询 =====
    
    /** 获取当前VIP信息（含是否过期） */
    getCurrentVIP() {
        const tier = Store.getVIPConfig();
        const isActive = Store.isVIPActive();
        const remainingDays = Store.getVIPRemainingDays();
        return { ...tier, isActive, remainingDays };
    },
    
    /** 获取所有VIP等级列表（含当前激活状态） */
    getAllTiers() {
        const current = this.getCurrentVIP();
        return Config.VIP_CONFIG.map(tier => ({
            ...tier,
            isCurrent: current.level === tier.level && current.isActive,
            isActiveForDisplay: current.level === tier.level && current.isActive
        }));
    },
    
    /** 获取当前有效的手续费率 */
    getCommissionRate() {
        if (Store.isVIPActive()) {
            return Store.getVIPConfig().commissionRate;
        }
        return Config.COMMISSION_RATE;
    },
    
    /** 获取今日PK限制次数 */
    getDailyPKLimit() {
        if (Store.isVIPActive()) {
            return Store.getVIPConfig().dailyPKLimit;
        }
        return 3;  // 默认免费用户3次/天
    },
    
    /** 获取可用的技术指标列表 */
    getAvailableIndicators() {
        return Store.getVIPConfig().indicators || [];
    },
    
    /** 是否可使用某个技术指标 */
    canUseIndicator(indicatorName) {
        const indicators = this.getAvailableIndicators();
        return indicators.includes(indicatorName);
    },
    
    // ===== 购买 =====
    
    /** 购买VIP */
    purchase(vipLevel) {
        const result = Store.purchaseVIP(vipLevel);
        return result;
    },
    
    /** 续费VIP (购买当前等级) */
    renew() {
        const currentLevel = Store.player.vipLevel || 1;
        return this.purchase(currentLevel);
    },
    
    // ===== 每日 =====
    
    /** 领取每日VIP金币福利 */
    claimDailyBonus() {
        if (!Store.isVIPActive()) {
            return { success: false, message: '未开通VIP或已过期' };
        }
        
        const tier = Store.getVIPConfig();
        if (tier.dailyGoldBonus <= 0) {
            return { success: false, message: '当前等级无每日金币福利' };
        }
        
        const today = new Date().toDateString();
        const lastClaim = Store.player.dailyReward ? Store.player.dailyReward.date : '';
        
        if (lastClaim === today) {
            return { success: false, message: '今日已领取' };
        }
        
        Store.addGold(tier.dailyGoldBonus);
        Store.player.dailyReward = { claimed: true, date: today };
        Store.savePlayerData();
        
        return { success: true, message: `领取成功！+${tier.dailyGoldBonus}金币`, amount: tier.dailyGoldBonus };
    },
    
    /** 检查今日是否已领取VIP福利 */
    isDailyClaimed() {
        const today = new Date().toDateString();
        return Store.player.dailyReward && Store.player.dailyReward.date === today;
    },
    
    /** 每日重置时给VIP用户加金币（由task系统或game loop调用） */
    onDailyReset() {
        if (Store.isVIPActive()) {
            const tier = Store.getVIPConfig();
            if (tier.dailyGoldBonus > 0) {
                Store.addGold(tier.dailyGoldBonus);
            }
        }
    },
    
    // ===== 格式化 =====
    
    /** 获取VIP等级颜色 */
    getVIPColor() {
        const tier = Store.getVIPConfig();
        return tier.color || '#A0A0B0';
    },
    
    /** 获取VIP名称标签（带图标） */
    getVIPBadge() {
        const tier = Store.getVIPConfig();
        if (tier.level === 0) return '';
        if (!Store.isVIPActive()) return 'VIP已过期';
        return `${tier.icon} ${tier.name}`;
    }
};

return VIPSystem;

};

__modules["js/systems/trading.js"]=function(e,r){
/**
 * 交易系统
 */

const Store = r("js/store.js");
const Config = r("js/config.js");
const TaskSystem = r("js/systems/task.js");
const AchievementSystem = r("js/systems/achievement.js");
const VIPSystem = r("js/systems/vip.js");
const { NotificationSystem } = r("js/scenes/base.js");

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

return TradingSystem;

};

__modules["js/systems/quiz.js"]=function(e,r){
/**
 * 知识考核系统
 */

const Store = r("js/store.js");
const Config = r("js/config.js");
const AchievementSystem = r("js/systems/achievement.js");
const RankSystem = r("js/systems/rank.js");
const TaskSystem = r("js/systems/task.js");

const QuizSystem = {
    // 题目类型
    QUESTION_TYPES: {
        KLINE: 'kline',      // K线识别
        INDICATOR: 'indicator', // 指标理解
        FUNDAMENTAL: 'fundamental', // 基本面
        RISK: 'risk'         // 风险管理
    },
    
    // 题库 (按段位分级)
    QUESTION_BANKS: {
        1: [ // 青铜（新手入门）
            {
                type: 'risk',
                question: '股票是什么？',
                options: ['一种债券', '公司所有权凭证', '一种存款', '一种保险'],
                answer: 1
            },
            {
                type: 'risk',
                question: '买入股票后，股价上涨卖出可以？',
                options: ['赚取差价', '获得利息', '获得分红', '退还本金'],
                answer: 0
            },
            {
                type: 'risk',
                question: '以下哪个是A股的代码格式？',
                options: ['AAPL', '600519', 'GOOG', 'NKE'],
                answer: 1
            },
            {
                type: 'risk',
                question: '股票价格实时波动是由于什么？',
                options: ['公司决定', '买卖供需关系', '政府规定', '随机变化'],
                answer: 1
            },
            {
                type: 'risk',
                question: '买入100股，每股10元，总共需要多少钱？',
                options: ['10元', '100元', '1000元', '10000元'],
                answer: 2
            },
            {
                type: 'risk',
                question: '止损是指什么？',
                options: ['锁定利润', '限制亏损', '提高收益', '降低成本'],
                answer: 1
            },
            {
                type: 'kline',
                question: 'K线图中，红色通常表示？',
                options: ['价格下跌', '价格上涨', '价格不变', '停牌'],
                answer: 1
            },
            {
                type: 'kline',
                question: '一只股票昨天收盘10元，今天收盘11元，今天收的是什么线？',
                options: ['阴线', '阳线', '十字星', '无含义'],
                answer: 1
            },
            {
                type: 'risk',
                question: '分散投资的主要目的是？',
                options: ['提高收益', '降低风险', '降低成本', '简化操作'],
                answer: 1
            },
            {
                type: 'risk',
                question: '市盈率(PE)是什么？',
                options: ['价格÷收益', '收益÷价格', '价格÷分红', '分红÷价格'],
                answer: 0
            },
            {
                type: 'risk',
                question: '股息是指什么？',
                options: ['股票差价', '公司分给股东的利润', '手续费', '印花税'],
                answer: 1
            },
            {
                type: 'risk',
                question: '以下哪个行为属于"追涨"？',
                options: ['股价涨了买入', '股价跌了买入', '长期持有', '分散投资'],
                answer: 0
            },
            {
                type: 'risk',
                question: '模拟炒股的目的是？',
                options: ['赚取真实利润', '学习投资技巧', '逃避风险', '快速致富'],
                answer: 1
            },
            {
                type: 'kline',
                question: 'K线由哪几个价格组成？',
                options: ['仅开盘价', '开盘/收盘/最高/最低', '仅收盘价', '仅最高最低'],
                answer: 1
            },
            {
                type: 'risk',
                question: '初学者最适合哪种投资方式？',
                options: ['满仓一只股', '分散投资', '频繁交易', '追涨杀跌'],
                answer: 1
            }
        ],
        2: [ // 白银
            {
                type: 'kline',
                question: 'K线图中，阳线表示什么？',
                options: ['价格上涨', '价格下跌', '价格不变', '交易量增加'],
                answer: 0
            },
            {
                type: 'kline',
                question: '光头阳线是指？',
                options: ['有上下影线', '只有下影线', '没有上影线', '开盘价等于收盘价'],
                answer: 2
            },
            {
                type: 'kline',
                question: '黄昏之星通常预示着什么？',
                options: ['继续上涨', '见顶回落', '横盘整理', '大幅波动'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'MA5表示什么？',
                options: ['5日均线', '5周均线', '5月均线', '5分钟均线'],
                answer: 0
            },
            {
                type: 'indicator',
                question: 'MACD中的DIF线代表什么？',
                options: ['快速移动平均线', '慢速移动平均线', '信号线', '柱状线'],
                answer: 0
            },
            {
                type: 'indicator',
                question: 'KDJ指标中，K值超买区域是？',
                options: ['低于20', '20-80', '高于80', '等于50'],
                answer: 2
            },
            {
                type: 'fundamental',
                question: '市盈率(PE)越低通常意味着？',
                options: ['估值越高', '估值越低', '风险越大', '收益越高'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '市净率(PB)主要用于评估什么？',
                options: ['成长性', '盈利能力', '净资产价值', '股息率'],
                answer: 2
            },
            {
                type: 'risk',
                question: '止损的作用是什么？',
                options: ['锁定利润', '限制亏损', '提高收益', '降低成本'],
                answer: 1
            },
            {
                type: 'risk',
                question: '分散投资的主要目的是？',
                options: ['提高收益', '降低风险', '降低成本', '简化管理'],
                answer: 1
            },
            {
                type: 'kline',
                question: '十字星K线通常表示？',
                options: ['强势上涨', '强势下跌', '多空平衡', '成交量放大'],
                answer: 2
            },
            {
                type: 'indicator',
                question: '成交量放大但价格不涨，可能意味着什么？',
                options: ['继续看涨', '抛压较大', '主力吸筹', '市场冷淡'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '高股息率通常适合什么类型的投资者？',
                options: ['追求高增长', '追求稳定收益', '激进型', '投机者'],
                answer: 1
            },
            {
                type: 'risk',
                question: '金字塔式加仓的缺点是？',
                options: ['成本越来越高', '成本越来越低', '风险不变', '操作复杂'],
                answer: 0
            },
            {
                type: 'kline',
                question: '早晨之星通常出现在什么位置？',
                options: ['顶部', '底部', '任意位置', '盘整中'],
                answer: 1
            }
        ],
        3: [ // 黄金
            {
                type: 'indicator',
                question: 'MACD金叉通常被视为？',
                options: ['卖出信号', '买入信号', '观望信号', '不确定'],
                answer: 1
            },
            {
                type: 'indicator',
                question: '乖离率(BIAS)主要用于判断什么？',
                options: ['趋势方向', '价格偏离程度', '成交量', '波动率'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: 'ROE是指什么财务指标？',
                options: ['资产收益率', '净资产收益率', '销售利润率', '毛利率'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '资产负债率过高可能带来什么风险？',
                options: ['流动性风险', '经营风险', '市场风险', '操作风险'],
                answer: 0
            },
            {
                type: 'risk',
                question: '"不要把所有鸡蛋放在一个篮子里"说的是？',
                options: ['集中投资', '分散投资', '长期投资', '定投'],
                answer: 1
            },
            {
                type: 'risk',
                question: '最大回撤描述的是什么？',
                options: ['最高收益', '最大亏损', '平均收益', '波动幅度'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'boll指标中，股价触及上轨可能意味着？',
                options: ['严重超买', '超卖', '低估', '横盘'],
                answer: 0
            },
            {
                type: 'fundamental',
                question: '现金流折现模型(DCF)主要评估什么？',
                options: ['当前盈利能力', '内在价值', '市场情绪', '技术趋势'],
                answer: 1
            },
            {
                type: 'risk',
                question: '仓位管理的核心原则是？',
                options: ['满仓操作', '合理控制仓位', '频繁交易', '追涨杀跌'],
                answer: 1
            },
            {
                type: 'kline',
                question: '顶背离现象通常预示着什么？',
                options: ['继续上涨', '见顶回落', '横盘整理', '无法判断'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'RSI指标中，超卖区域通常是？',
                options: ['高于70', '低于30', '50附近', '80以上'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '商誉减值会直接影响什么？',
                options: ['营业收入', '净利润', '现金流', '负债率'],
                answer: 1
            },
            {
                type: 'risk',
                question: '"截断亏损，让利润奔跑"是指？',
                options: ['止损持盈', '止损持亏', '追涨杀跌', '频繁交易'],
                answer: 0
            },
            {
                type: 'kline',
                question: '底部放量通常被视为什么信号？',
                options: ['出货信号', '吸筹信号', '盘整信号', '下跌信号'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'VOL-TDX成交量指标中，红柱表示什么？',
                options: ['价格下跌量', '价格上涨量', '持平量', '不确定'],
                answer: 1
            }
        ],
        4: [ // 铂金
            {
                type: 'fundamental',
                question: '自由现金流(Free Cash Flow)是指？',
                options: ['经营现金流', '扣除资本支出后的现金流', '融资现金流', '投资现金流'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: 'PEG指标大于1通常意味着？',
                options: ['低估', '合理', '高估', '无法判断'],
                answer: 2
            },
            {
                type: 'risk',
                question: '系统性风险和非系统性风险的主要区别是？',
                options: ['无法分散/可以分散', '可以分散/无法分散', '都是可以分散', '都是无法分散'],
                answer: 0
            },
            {
                type: 'indicator',
                question: '缠论中的"笔"是指什么？',
                options: ['单根K线', '至少5根K线', '任意K线', '成交量的单位'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '杜邦分析法的核心公式是？',
                options: ['ROE=净利率×资产周转率×权益乘数', 'ROE=毛利率×周转率', 'ROE=收入/成本', 'ROE=利润/收入'],
                answer: 0
            },
            {
                type: 'risk',
                question: '凯利公式用于计算什么？',
                options: ['选股策略', '最优仓位', '止损位置', '止盈位置'],
                answer: 1
            },
            {
                type: 'indicator',
                question: '波浪理论中，一个完整循环包含多少浪？',
                options: ['3浪', '5浪', '8浪', '10浪'],
                answer: 2
            },
            {
                type: 'fundamental',
                question: '戴维斯双击效应是指？',
                options: ['估值和利润同时下降', '估值和利润同时上升', '估值上升利润下降', '估值下降利润上升'],
                answer: 1
            },
            {
                type: 'risk',
                question: '尾部风险(Tail Risk)是指？',
                options: ['普通风险', '极端小概率事件风险', '日常波动', '可控风险'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'ATR指标主要用于衡量什么？',
                options: ['趋势强度', '波动率', '成交量', '动量'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '经济周期中的"衰退期"特征是？',
                options: ['GDP增长放缓或负增长', 'GDP高速增长', '通胀上升', '就业增加'],
                answer: 0
            },
            {
                type: 'risk',
                question: '"黑天鹅"事件的特点是？',
                options: ['可预测且影响小', '不可预测且影响大', '可预测且影响大', '不可预测但影响小'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'MACD的顶背离和底背离主要用于？',
                options: ['选股', '判断顶底', '计算估值', '分析基本面'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '企业估值中，EV/EBITDA指标的含义是？',
                options: ['市销率', '企业价值倍数', '市盈率', '市净率'],
                answer: 1
            },
            {
                type: 'risk',
                question: '"模糊的正确优于精确的错误"这句话的含义是？',
                options: ['不要太精确', '方向比精确更重要', '计算不重要', '不需要分析'],
                answer: 1
            }
        ]
    },
    
    // 当前考核状态
    currentQuiz: {
        level: 0,
        questions: [],
        currentIndex: 0,
        correctCount: 0,
        answers: [],
        startTime: 0,
        endTime: 0
    },
    
    // 开始考核
    startQuiz(level) {
        const bank = this.QUESTION_BANKS[level];
        if (!bank) {
            return { success: false, message: '该段位暂无考核题目' };
        }
        
        // 检查是否已通过
        if (Store.achievementProgress[`quiz_${level}`]) {
            return { success: false, message: '您已通过该段位考核' };
        }
        
        // 随机抽取5题
        const shuffled = [...bank].sort(() => Math.random() - 0.5);
        const questions = shuffled.slice(0, Config.QUIZ.questionsPerLevel);
        
        this.currentQuiz = {
            level,
            questions,
            currentIndex: 0,
            correctCount: 0,
            answers: [],
            startTime: Date.now(),
            endTime: 0
        };
        
        return { success: true, questions };
    },
    
    // 回答问题
    answer(questionIndex, answerIndex) {
        if (questionIndex !== this.currentQuiz.currentIndex) {
            return { success: false, message: '题目序号错误' };
        }
        
        const question = this.currentQuiz.questions[questionIndex];
        const isCorrect = answerIndex === question.answer;
        
        this.currentQuiz.answers.push({
            questionIndex,
            selectedAnswer: answerIndex,
            correctAnswer: question.answer,
            isCorrect
        });
        
        if (isCorrect) {
            this.currentQuiz.correctCount++;
        }
        
        // 触发"学习知识"每日任务
        TaskSystem.onQuizComplete();
        
        // 移动到下一题
        this.currentQuiz.currentIndex++;
        
        return {
            success: true,
            isCorrect,
            correctAnswer: question.answer,
            isLastQuestion: this.currentQuiz.currentIndex >= this.currentQuiz.questions.length
        };
    },
    
    // 结束考核
    finishQuiz() {
        this.currentQuiz.endTime = Date.now();
        
        const totalQuestions = this.currentQuiz.questions.length;
        const correctRate = this.currentQuiz.correctCount / totalQuestions;
        const passed = correctRate >= Config.QUIZ.passCorrectRate;
        
        if (passed) {
            Store.achievementProgress[`quiz_${this.currentQuiz.level}`] = true;
            AchievementSystem.onQuizPass(this.currentQuiz.level);
            Store.savePlayerData();
        }
        
        const result = {
            level: this.currentQuiz.level,
            totalQuestions,
            correctCount: this.currentQuiz.correctCount,
            correctRate: Math.floor(correctRate * 100),
            passed,
            answers: this.currentQuiz.answers,
            timeSpent: Math.floor((this.currentQuiz.endTime - this.currentQuiz.startTime) / 1000)
        };
        
        // 重置当前考核
        this.currentQuiz = {
            level: 0,
            questions: [],
            currentIndex: 0,
            correctCount: 0,
            answers: [],
            startTime: 0,
            endTime: 0
        };
        
        return result;
    },
    
    // 获取当前题目
    getCurrentQuestion() {
        if (this.currentQuiz.currentIndex >= this.currentQuiz.questions.length) {
            return null;
        }
        
        const question = this.currentQuiz.questions[this.currentQuiz.currentIndex];
        return {
            index: this.currentQuiz.currentIndex,
            total: this.currentQuiz.questions.length,
            question: question.question,
            options: question.options,
            type: question.type,
            progress: Math.floor((this.currentQuiz.currentIndex / this.currentQuiz.questions.length) * 100)
        };
    },
    
    // 获取考核状态
    getQuizStatus() {
        const availableLevels = [];
        
        for (const level in this.QUESTION_BANKS) {
            availableLevels.push({
                level: parseInt(level),
                name: RankSystem.getRankName(parseInt(level)),
                passed: !!Store.achievementProgress[`quiz_${level}`]
            });
        }
        
        return {
            currentQuiz: this.currentQuiz.currentIndex > 0 ? this.currentQuiz : null,
            availableLevels,
            canStartQuiz: this.currentQuiz.currentIndex === 0
        };
    },
    
    // 初始化（由 boot.js 调用，暂无需要初始化的内容）
    init() {
        // QuizSystem 无需初始化操作
    },
    
    // 检查是否可以开始考核
    canStartQuiz(level) {
        // 必须达到对应段位（青铜考核对青铜及以上开放）
        if (Store.player.level < level) {
            return { can: false, reason: `需要达到${RankSystem.getRankName(level)}段位` };
        }

        // 检查交易次数（至少交易10笔）
        if (Store.player.tradeCount < 10) {
            return { can: false, reason: `还需交易 ${10 - Store.player.tradeCount} 笔才能参加考核（当前 ${Store.player.tradeCount} 笔）` };
        }

        // 高一级考核需要先通过当前段位考核（青铜无需前置）
        if (level > 1 && !Store.achievementProgress[`quiz_${level - 1}`]) {
            return { can: false, reason: `需要先通过${RankSystem.getRankName(level - 1)}段位考核` };
        }

        return { can: true };
    }
};

return QuizSystem;

};

__modules["js/systems/social.js"]=function(e,r){
/**
 * 社交系统 - 排行榜和好友
 */

const Store = r("js/store.js");
const RankSystem = r("js/systems/rank.js");
const Cloud = r("js/utils/cloud.js");
const AchievementSystem = r("js/systems/achievement.js");
const VIPSystem = r("js/systems/vip.js");
const { NotificationSystem } = r("js/scenes/base.js");

const SocialSystem = {
    // 排行榜类型
    LEADERBOARD_TYPE: {
        WEEKLY: 'weekly',
        ALL_TIME: 'all_time',
        SECTOR: 'sector'
    },
    
    // PK赛状态
    PK_STATUS: {
        IDLE: 'idle',
        MATCHING: 'matching',
        BATTLING: 'battling',
        ENDED: 'ended'
    },
    
    // 当前PK
    currentPK: {
        status: 'idle',
        opponent: null,
        startTime: 0,
        endTime: 0,
        myReturn: 0,
        opponentReturn: 0,
        result: null // win/lose
    },
    
    // 战队数据
    team: {
        id: null,
        name: '',
        members: [],
        weeklyProfit: 0
    },
    
    // 初始化
    init() {
        // 尝试加载云端排行榜
        this.loadLeaderboard();
    },
    
    // 获取排行榜数据
    async getLeaderboard(type = this.LEADERBOARD_TYPE.WEEKLY) {
        try {
            const result = await Cloud.callFunction('leaderboard', {
                action: 'get',
                type: type,
                limit: 100
            });
            
            if (result.success) {
                return result.data;
            }
        } catch (e) {
            console.error('Failed to load leaderboard:', e);
        }
        
        // 返回模拟数据
        return this.generateMockLeaderboard(type);
    },
    
    // 生成模拟排行榜
    generateMockLeaderboard(type) {
        const mockPlayers = [
            { nickname: '股神007', avatar: '', profitRate: 0.156 },
            { nickname: '价值投资', avatar: '', profitRate: 0.128 },
            { nickname: '趋势猎手', avatar: '', profitRate: 0.105 },
            { nickname: '量化大师', avatar: '', profitRate: 0.089 },
            { nickname: '长线持有', avatar: '', profitRate: 0.072 },
            { nickname: '波段高手', avatar: '', profitRate: 0.065 },
            { nickname: '价值发现', avatar: '', profitRate: 0.058 },
            { nickname: '成长猎手', avatar: '', profitRate: 0.045 },
            { nickname: '稳健投资', avatar: '', profitRate: 0.032 },
            { nickname: '新手小白', avatar: '', profitRate: 0.015 }
        ];
        
        // 插入当前玩家
        const playerRank = {
            nickname: Store.player.nickname,
            avatar: Store.player.avatar,
            profitRate: Store.player.totalProfitRate,
            isSelf: true
        };
        
        let list = [...mockPlayers];
        
        // 找到插入位置
        let insertIndex = list.findIndex(p => playerRank.profitRate > p.profitRate);
        if (insertIndex === -1) insertIndex = list.length;
        
        list.splice(insertIndex, 0, playerRank);
        
        return {
            type,
            list: list.slice(0, 20).map((player, index) => ({
                rank: index + 1,
                ...player
            })),
            myRank: insertIndex + 1
        };
    },
    
    // 提交分数到排行榜
    async submitScore(profitRate) {
        try {
            await Cloud.callFunction('leaderboard', {
                action: 'submit',
                uid: Store.player.uid,
                nickname: Store.player.nickname,
                avatar: Store.player.avatar,
                profitRate: profitRate,
                level: Store.player.level,
                tradeCount: Store.player.tradeCount
            });
        } catch (e) {
            console.error('Failed to submit score:', e);
        }
    },
    
    // 开始匹配PK
    startPKMatch(duration = 7) {
        if (this.currentPK.status !== this.PK_STATUS.IDLE) {
            return { success: false, message: '已有进行中的PK' };
        }
        
        // 检查每日PK次数限制
        const dailyLimit = VIPSystem.getDailyPKLimit();
        const todayKey = new Date().toDateString();
        if (!Store.player.pkDaily) {
            Store.player.pkDaily = { date: todayKey, count: 0 };
        } else if (Store.player.pkDaily.date !== todayKey) {
            Store.player.pkDaily = { date: todayKey, count: 0 };
        }
        
        if (dailyLimit !== Infinity && Store.player.pkDaily.count >= dailyLimit) {
            const vip = VIPSystem.getCurrentVIP();
            if (!vip.isActive) {
                return { success: false, message: '今日PK次数已用完，开通VIP增加次数' };
            }
            return { success: false, message: `今日PK次数已用完（上限${dailyLimit}次）` };
        }
        
        Store.player.pkDaily.count++;
        Store.savePlayerData();
        
        this.currentPK = {
            status: this.PK_STATUS.MATCHING,
            opponent: null,
            startTime: 0,
            endTime: 0,
            myReturn: Store.player.totalProfitRate,
            opponentReturn: 0,
            result: null,
            duration: duration * 24 * 60 * 60 * 1000
        };
        
        // 模拟匹配
        setTimeout(() => {
            this.currentPK.status = this.PK_STATUS.BATTLING;
            this.currentPK.opponent = {
                nickname: RankSystem.getRandomOpponentName(),
                avatar: '',
                level: Store.player.level,
                startReturn: Store.player.totalProfitRate + (Math.random() - 0.5) * 0.2
            };
            this.currentPK.startTime = Date.now();
            this.currentPK.endTime = Date.now() + this.currentPK.duration;
            
            NotificationSystem.show(`⚔️ PK开始：VS ${this.currentPK.opponent.nickname}`);
        }, 2000);
        
        return { success: true, message: '匹配中...' };
    },
    
    // 更新PK状态
    updatePK() {
        if (this.currentPK.status !== this.PK_STATUS.BATTLING) return;
        
        // 模拟对手收益变化
        const elapsed = Date.now() - this.currentPK.startTime;
        const progress = Math.min(1, elapsed / this.currentPK.duration);
        const opponentBase = this.currentPK.opponent.startReturn;
        
        // 对手收益在一定范围内波动
        if (!this.currentPK.opponent) return;
        this.currentPK.opponentReturn = opponentBase + (Math.random() - 0.3) * 0.1 * progress;
        
        // 更新我的收益
        this.currentPK.myReturn = Store.player.totalProfitRate;
        
        // 检查是否结束
        if (Date.now() >= this.currentPK.endTime) {
            this.endPK();
        }
    },
    
    // 结束PK
    endPK() {
        this.currentPK.status = this.PK_STATUS.ENDED;
        
        const won = this.currentPK.myReturn > this.currentPK.opponentReturn;
        this.currentPK.result = won ? 'win' : 'lose';
        
        if (won) {
            AchievementSystem.unlock('pk_win');
            NotificationSystem.show(`🏆 PK胜利！收益率 ${(this.currentPK.myReturn * 100).toFixed(1)}% vs ${(this.currentPK.opponentReturn * 100).toFixed(1)}%`);
        } else {
            NotificationSystem.show(`😢 PK失败！收益率 ${(this.currentPK.myReturn * 100).toFixed(1)}% vs ${(this.currentPK.opponentReturn * 100).toFixed(1)}%`);
        }
        
        // 5秒后重置
        setTimeout(() => {
            this.currentPK = {
                status: 'idle',
                opponent: null,
                startTime: 0,
                endTime: 0,
                myReturn: 0,
                opponentReturn: 0,
                result: null
            };
        }, 5000);
    },
    
    // 认输
    forfeitPK() {
        if (this.currentPK.status !== this.PK_STATUS.BATTLING) return;
        
        this.currentPK.myReturn = -0.5; // 认输视为-50%
        this.endPK();
    },
    
    // 获取当前PK状态
    getPKStatus() {
        return {
            ...this.currentPK,
            myCurrentReturn: Store.player.totalProfitRate,
            progress: this.currentPK.startTime ? 
                Math.min(100, Math.floor((Date.now() - this.currentPK.startTime) / this.currentPK.duration * 100)) : 0
        };
    },
    
    // 加载排行榜
    async loadLeaderboard() {
        try {
            const result = await this.getLeaderboard();
            if (result) {
                Store.leaderboard.weekly = result.list || [];
            }
        } catch (e) {
            console.error('Failed to load leaderboard:', e);
        }
    },
    
    // 生成分享卡片数据
    generateShareCard() {
        return {
            title: '大师之路',
            nickname: Store.player.nickname,
            level: Store.player.level,
            levelName: RankSystem.getRankName(Store.player.level),
            levelIcon: RankSystem.getRankIcon(Store.player.level),
            profitRate: Store.player.totalProfitRate,
            totalAssets: Store.player.totalAssets,
            tradeCount: Store.player.tradeCount,
            winRate: Store.player.winRate,
            day: Store.gameTime.day
        };
    },
    
    // 获取我的排名
    async getMyRank(type = this.LEADERBOARD_TYPE.WEEKLY) {
        try {
            const result = await Cloud.callFunction('leaderboard', {
                action: 'getMyRank',
                uid: Store.player.uid,
                type: type
            });
            
            if (result.success) {
                return result.rank;
            }
        } catch (e) {
            console.error('Failed to get my rank:', e);
        }
        
        // 本地计算
        return Math.floor(Math.random() * 50) + 10;
    },
    
    // 邀请好友回调
    onInviteFriend() {
        // 模拟邀请奖励
        NotificationSystem.show('🎁 邀请成功，好友双方各获得100金币');
    }
};

return SocialSystem;

};

__modules["js/systems/news.js"]=function(e,r){
/**
 * 市场新闻事件播报系统
 * 生成新闻事件，影响市场行情，并在首页滚动播报
 */

const Config = r("js/config.js");

const NewsSystem = {
    // 新闻队列（滚动播报用）
    queue: [],
    maxQueue: 20,
    
    // 事件冷却
    lastEventTime: 0,
    eventCooldown: 8000, // 8秒冷却
    
    // 新闻模板库
    templates: {
        // 利好消息
        positive: [
            { text: '【重磅】{sector}板块迎来政策利好，行业前景看好', impact: 0.03, scope: 'sector' },
            { text: '机构集体看好{stock}，目标价上调20%', impact: 0.04, scope: 'stock' },
            { text: '{stock}发布超预期季报，营收同比增长35%', impact: 0.05, scope: 'stock' },
            { text: '外资大规模流入{sector}板块，市场情绪高涨', impact: 0.03, scope: 'sector' },
            { text: '{stock}获重大技术突破，行业格局或将改变', impact: 0.06, scope: 'stock' },
            { text: '央行释放流动性，{sector}板块受提振', impact: 0.025, scope: 'sector' },
            { text: '{stock}签订百亿级大单，未来三年业绩锁定', impact: 0.05, scope: 'stock' },
            { text: '全球经济复苏预期升温，{sector}需求激增', impact: 0.03, scope: 'sector' },
            { text: '{stock}获知名投资机构增持至5%', impact: 0.035, scope: 'stock' },
            { text: '行业整合加速，{sector}龙头市场份额扩大', impact: 0.03, scope: 'sector' },
        ],
        
        // 利空消息
        negative: [
            { text: '【预警】{sector}板块面临监管收紧，短期承压', impact: -0.03, scope: 'sector' },
            { text: '{stock}遭遇做空报告，股价大幅波动', impact: -0.05, scope: 'stock' },
            { text: '行业产能过剩担忧，{sector}板块集体下挫', impact: -0.03, scope: 'sector' },
            { text: '{stock}大股东计划减持2%股份', impact: -0.04, scope: 'stock' },
            { text: '国际油价剧烈波动，{sector}板块受冲击', impact: -0.03, scope: 'sector' },
            { text: '{stock}被下调评级至"减持"', impact: -0.04, scope: 'stock' },
            { text: '贸易摩擦升级，{sector}出口前景堪忧', impact: -0.035, scope: 'sector' },
            { text: '{stock}业绩预告不及预期，投资者信心受挫', impact: -0.05, scope: 'stock' },
            { text: '地缘政治风险上升，{sector}面临不确定性', impact: -0.03, scope: 'sector' },
        ],
        
        // 中性/综合消息
        neutral: [
            { text: '市场热点轮动，{sector}板块今日成交活跃', impact: 0.01, scope: 'sector' },
            { text: '{stock}召开股东大会，市场关注分红方案', impact: 0.015, scope: 'stock' },
            { text: '分析师：{sector}板块估值处于历史中位', impact: 0.005, scope: 'sector' },
        ],
    },
    
    // 板块名称映射
    sectorNames: {
        'TECH': '科技',
        'FINANCE': '金融',
        'CONSUMER': '消费',
        'ENERGY': '能源',
        'MEDICAL': '医药'
    },
    
    // 初始化
    init() {
        this.queue = [];
        this.lastEventTime = 0;
    },
    
    // 随机选择一只股票
    _pickStock(stocks) {
        const stockArr = Object.values(stocks);
        if (stockArr.length === 0) return null;
        return stockArr[Math.floor(Math.random() * stockArr.length)];
    },
    
    // 随机选择一只特定板块的股票
    _pickStockBySector(stocks, sector) {
        const filtered = Object.values(stocks).filter(s => s.sector === sector);
        if (filtered.length === 0) return this._pickStock(stocks);
        return filtered[Math.floor(Math.random() * filtered.length)];
    },
    
    // 生成新闻事件
    generateEvent(stocks) {
        const now = Date.now();
        if (now - this.lastEventTime < this.eventCooldown) return null;
        
        // 大概率(70%)触发新闻
        if (Math.random() > 0.7) return null;
        
        this.lastEventTime = now;
        
        // 55% 利好, 35% 利空, 10% 中性
        const roll = Math.random();
        let category, template;
        if (roll < 0.55) {
            category = 'positive';
            template = this.templates.positive[Math.floor(Math.random() * this.templates.positive.length)];
        } else if (roll < 0.9) {
            category = 'negative';
            template = this.templates.negative[Math.floor(Math.random() * this.templates.negative.length)];
        } else {
            category = 'neutral';
            template = this.templates.neutral[Math.floor(Math.random() * this.templates.neutral.length)];
        }
        
        // 选择目标
        let sector, stock;
        if (template.scope === 'sector') {
            const sectors = Object.keys(this.sectorNames);
            sector = sectors[Math.floor(Math.random() * sectors.length)];
            stock = this._pickStockBySector(stocks, sector);
        } else {
            stock = this._pickStock(stocks);
            if (stock) sector = stock.sector;
            else {
                const sectors = Object.keys(this.sectorNames);
                sector = sectors[Math.floor(Math.random() * sectors.length)];
            }
        }
        
        // 替换模板
        let text = template.text
            .replace('{sector}', this.sectorNames[sector] || sector)
            .replace('{stock}', stock ? stock.name : '某公司');
        
        const event = {
            id: now,
            text: text,
            category: category,
            impact: template.impact,
            scope: template.scope,
            sector: sector,
            stockId: stock ? stock.id : null,
            time: now,
            ttl: 15000 // 15秒显示
        };
        
        // 加入队列
        this.queue.unshift(event);
        if (this.queue.length > this.maxQueue) this.queue.pop();
        
        // 应用市场影响
        this._applyImpact(event, stocks);
        
        return event;
    },
    
    // 应用新闻对市场的影响
    _applyImpact(event, stocks) {
        if (event.scope === 'sector') {
            // 影响整个板块
            for (const stockId in stocks) {
                const s = stocks[stockId];
                if (s.sector === event.sector) {
                    const jitter = 1 + (Math.random() - 0.5) * 0.5; // ±25%随机性
                    s.currentPrice *= (1 + event.impact * jitter);
                    s.currentPrice = parseFloat(Math.max(0.01, s.currentPrice).toFixed(2));
                    // 更新蜡烛追踪数据
                    if (s._currentCandle) {
                        if (s.currentPrice > s._currentCandle.high) s._currentCandle.high = s.currentPrice;
                        if (s.currentPrice < s._currentCandle.low) s._currentCandle.low = s.currentPrice;
                        s._currentCandle.close = s.currentPrice;
                    }
                }
            }
        } else if (event.scope === 'stock' && event.stockId && stocks[event.stockId]) {
            const s = stocks[event.stockId];
            s.currentPrice *= (1 + event.impact);
            s.currentPrice = parseFloat(Math.max(0.01, s.currentPrice).toFixed(2));
            if (s._currentCandle) {
                if (s.currentPrice > s._currentCandle.high) s._currentCandle.high = s.currentPrice;
                if (s.currentPrice < s._currentCandle.low) s._currentCandle.low = s.currentPrice;
                s._currentCandle.close = s.currentPrice;
            }
        }
    },
    
    // 获取当前滚动新闻文本
    getTickerText() {
        if (this.queue.length === 0) return '欢迎来到大师之路 | 虚拟模拟，不构成投资建议';
        return this.queue[0].text;
    },
    
    // 获取最近的新闻（用于列表展示）
    getRecent(count = 5) {
        return this.queue.slice(0, count);
    },
    
    // 清理过期新闻
    update(dt) {
        const now = Date.now();
        this.queue = this.queue.filter(e => (now - e.time) < e.ttl);
    },
};

return NewsSystem;

};

__modules["js/scenes/boot.js"]=function(e,r){
/**
 * 启动/加载场景
 */
const { BaseScene } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Store = r("js/store.js");
const Config = r("js/config.js");
const Animations = r("js/ui/animations.js");
const StockData = r("js/stocks/data.js");
const MarketEngine = r("js/stocks/engine.js");
const TradingSystem = r("js/systems/trading.js");
const RankSystem = r("js/systems/rank.js");
const TaskSystem = r("js/systems/task.js");
const AchievementSystem = r("js/systems/achievement.js");
const QuizSystem = r("js/systems/quiz.js");
const SocialSystem = r("js/systems/social.js");
const NewsSystem = r("js/systems/news.js");
const Router = r("js/router.js");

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

return BootScene;

};

__modules["js/scenes/home.js"]=function(e,r){
/**
 * 主页场景
 */
const { BaseScene, NotificationSystem } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Store = r("js/store.js");
const Components = r("js/ui/components.js");
const RankSystem = r("js/systems/rank.js");
const Router = r("js/router.js");
const Format = r("js/utils/format.js");
const MarketEngine = r("js/stocks/engine.js");
const TradingSystem = r("js/systems/trading.js");
const NewsSystem = r("js/systems/news.js");
const Animations = r("js/ui/animations.js");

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
        
        const VIPSystem = r("js/systems/vip.js");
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

return HomeScene;

};

__modules["js/scenes/market.js"]=function(e,r){
/**
 * 行情列表场景
 */
const { BaseScene } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Store = r("js/store.js");
const Components = r("js/ui/components.js");
const Router = r("js/router.js");
const Config = r("js/config.js");
const Format = r("js/utils/format.js");
const RankSystem = r("js/systems/rank.js");
const TaskSystem = r("js/systems/task.js");

const MarketScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.selectedSector = 'ALL';
        this.sortType = 'change'; // change, volume, name
        this.searchText = '';
        this.searchMode = false;
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮
        this.addButton(20, 55, 80, 60, '←', {
            fontSize: 32,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('home')
        });
        
        // 搜索框
        this.searchCard = this.addCard(110, 60, 550, 50, {
            bgColor: 'rgba(255, 255, 255, 0.1)'
        });
        
        // 板块筛选
        this.sectors = ['ALL', 'TECH', 'FINANCE', 'CONSUMER', 'ENERGY', 'MEDICAL'];
        this.sectorButtons = [];
        
        // 排序按钮
        this.sortButton = this.addButton(580, 60, 120, 50, '涨跌幅', {
            fontSize: 24,
            bgColor: Theme.colors.primary,
            onTap: () => this.cycleSortType()
        });
        
        // 列表
        this.listView = new Components.ListView(0, 220 * s, w, h - 260 * s, {
            itemHeight: 170 * s,
            renderItem: (ctx, item, x, y, w, h, index) => this.renderListItem(ctx, item, x, y, w, h, index),
            onItemTap: (item, index) => this.onItemTap(item)
        });
        
        // TabBar
        this.setupTabBar();
        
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
            defaultIndex: 1,
            onChange: (index) => this.onTabChange(index)
        });
    }
    
    // 每次进入行情页记录一次"关注行情"任务进度
    onEnter() {
        TaskSystem.onViewMarket();
    }
    
    cycleSortType() {
        const types = ['change', 'volume', 'name'];
        const currentIndex = types.indexOf(this.sortType);
        this.sortType = types[(currentIndex + 1) % types.length];
        this.updateList();
    }
    
    updateList() {
        let stocks = Object.values(Store.stocks);
        
        // 筛选板块
        if (this.selectedSector !== 'ALL') {
            stocks = stocks.filter(s => s.sector === this.selectedSector);
        }
        
        // 筛选搜索
        if (this.searchText) {
            stocks = stocks.filter(s => 
                s.name.includes(this.searchText) || s.id.toLowerCase().includes(this.searchText.toLowerCase())
            );
        }
        
        // 排序
        switch (this.sortType) {
            case 'change':
                stocks.sort((a, b) => b.changeRate - a.changeRate);
                break;
            case 'volume':
                stocks.sort((a, b) => b.volume - a.volume);
                break;
            case 'name':
                stocks.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }
        
        this.stockList = stocks;
        this.listView.setItems(stocks);
    }
    
    renderListItem(ctx, item, x, y, w, h, index) {
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = index % 2 === 0 ? Theme.colors.bg : Theme.colors.card;
        ctx.fillRect(x, y, w, h - 1 * s);
        
        // ── 第一行 ──
        // 股票名称
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.name, x + 30 * s, y + 40 * s);
        
        // 价格（第一行右侧）
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText(Format.price(item.currentPrice), x + w - 30 * s, y + 40 * s);
        
        // ── 第二行 ──
        const row2Y = y + 110 * s;
        
        // 股票代码
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.id.toUpperCase(), x + 30 * s, row2Y);
        
        // 板块标签
        const sectorColor = Theme.getSectorColor(item.sector);
        const sectorName = Config.SECTORS[item.sector]?.name || item.sector;
        ctx.fillStyle = sectorColor;
        ctx.font = `${22 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(sectorName, x + 160 * s, row2Y);
        
        // 涨跌条（第二行右侧，涨跌幅左边）
        const changeColor = Theme.getChangeColor(item.changeRate);
        const barWidth = 80 * s;
        const barHeight = 6 * s;
        const barX = x + w - barWidth - 190 * s;
        const barCenterY = row2Y;
        
        // 涨跌幅文字
        ctx.fillStyle = changeColor;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText(Format.changeRate(item.changeRate), x + w - 30 * s, row2Y);
        
        // 绘制涨跌条（在涨跌幅左侧）
        const barY = row2Y - 3 * s;
        
        // 背景条
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        ctx.roundRect(barX, barY, barWidth, barHeight, 3 * s);
        ctx.fill();
        
        // 涨跌条
        const changeWidth = barWidth * Math.min(1, Math.abs(item.changeRate) / 10);
        if (changeWidth > 0) {
            ctx.fillStyle = changeColor;
            ctx.beginPath();
            ctx.roundRect(barX, barY, changeWidth, barHeight, 3 * s);
            ctx.fill();
        }
        
        // 解锁状态
        if (item.unlockLevel > Store.player.level) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(x, y, w, h);
            
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${27 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(`🔒 ${RankSystem.getRankName(item.unlockLevel)}解锁`, x + w / 2, y + h / 2);
        }
    }
    
    onItemTap(item) {
        // 点击查看股票详情计入"关注行情"任务
        TaskSystem.onViewMarket();
        
        if (item.unlockLevel <= Store.player.level) {
            Store.selectedStock = item;
            Router.switchTo('trade');
        } else {
            this.showToast(`需要达到${RankSystem.getRankName(item.unlockLevel)}段位`);
        }
    }
    
    update(dt) {
        this.listView.update(dt);
        this.updateList(); // 实时更新数据
    }
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        // 标题栏
        ctx.fillStyle = Theme.colors.bgDark;
        ctx.fillRect(0, 0, w, 120 * s);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${40 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('行情中心', w / 2, 68 * s);
        
        // 搜索图标
        ctx.font = `${34 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('🔍', 130 * s, 85 * s);
        
        // 搜索占位符
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${42 * s}px sans-serif`;
        ctx.fillText('搜索股票名称/代码', 175 * s, 85 * s);
        
        // 板块筛选
        this.renderSectorFilter(ctx, s);
        
        // 列表
        this.listView.render(ctx);
        
        // TabBar
        this.tabBar.render(ctx);
        
        // 渲染按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
    }
    
    renderSectorFilter(ctx, s) {
        const startX = 30 * s;
        const y = 140 * s;
        const filterH = 50 * s;
        
        const sectorNames = {
            'ALL': '全部',
            'TECH': '科技',
            'FINANCE': '金融',
            'CONSUMER': '消费',
            'ENERGY': '能源',
            'MEDICAL': '医药'
        };
        
        let x = startX;
        
        for (const sector of this.sectors) {
            const name = sectorNames[sector];
            const width = 90 * s;
            const isSelected = this.selectedSector === sector;
            
            // 背景
            ctx.fillStyle = isSelected ? Theme.colors.primary : 'rgba(255, 255, 255, 0.1)';
            ctx.beginPath();
            ctx.roundRect(x, y, width, filterH, 8 * s);
            ctx.fill();
            
            // 文字
            ctx.fillStyle = isSelected ? Theme.colors.bg : Theme.colors.text;
            ctx.font = `${24 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(name, x + width / 2, y + filterH / 2);
            
            // 存储位置用于点击检测
            if (!this.sectorButtons[sector]) {
                this.sectorButtons[sector] = { x, y, width, height: filterH };
            } else {
                this.sectorButtons[sector] = { x, y, width, height: filterH };
            }
            
            x += width + 10 * s;
        }
    }
    
    onTouchStart(x, y) {
        // 检查TabBar
        if (this.tabBar.onTouchStart(x, y)) return true;
        
        // 检查板块筛选
        for (const sector in this.sectorButtons) {
            const btn = this.sectorButtons[sector];
            if (x >= btn.x && x <= btn.x + btn.width &&
                y >= btn.y && y <= btn.y + btn.height) {
                this.selectedSector = sector;
                this.updateList();
                return true;
            }
        }
        
        // 检查列表
        if (this.listView.onTouchStart(x, y)) return true;
        
        // 检查按钮
        for (const button of this.buttons) {
            if (button.onTouchStart(x, y)) return true;
        }
        
        return false;
    }
    
    onTouchMove(x, y) {
        this.listView.onTouchMove(x, y);
    }
    
    onTouchEnd(x, y) {
        this.listView.onTouchEnd(x, y);
        
        for (const button of this.buttons) {
            button.onTouchEnd(x, y);
        }
    }
    
    onTabChange(index) {
        const scenes = ['home', 'market', 'trade', 'portfolio', 'profile'];
        Router.switchTo(scenes[index]);
    }
};

return MarketScene;

};

__modules["js/scenes/trade.js"]=function(e,r){
/**
 * 交易页面场景
 */
const { BaseScene } = r("js/scenes/base.js");
const Store = r("js/store.js");
const Theme = r("js/ui/theme.js");
const Components = r("js/ui/components.js");
const Router = r("js/router.js");
const Config = r("js/config.js");
const Format = r("js/utils/format.js");
const MarketEngine = r("js/stocks/engine.js");
const TradingSystem = r("js/systems/trading.js");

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

return TradeScene;

};

__modules["js/scenes/portfolio.js"]=function(e,r){
/**
 * 持仓页面场景
 */
const { BaseScene } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Store = r("js/store.js");
const Components = r("js/ui/components.js");
const Router = r("js/router.js");
const Format = r("js/utils/format.js");
const TradingSystem = r("js/systems/trading.js");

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

return PortfolioScene;

};

__modules["js/scenes/rankCenter.js"]=function(e,r){
/**
 * 段位中心场景
 */
const { BaseScene, NotificationSystem } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Store = r("js/store.js");
const Components = r("js/ui/components.js");
const Router = r("js/router.js");
const Config = r("js/config.js");
const Format = r("js/utils/format.js");
const RankSystem = r("js/systems/rank.js");

const RankCenterScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮
        this.addButton(20, 50, 80, 60, '←', {
            fontSize: 32,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('home')
        });
        
        // 当前段位卡片 (增高以容纳晋级按钮)
        this.currentRankCard = this.addCard(20, 115, 710, 410);
        
        // 段位列表 (跟随卡片整体下移)
        this.rankListView = new Components.ListView(0, 585 * s, w, h - 560 * s, {
            itemHeight: 86 * s,
            renderItem: (ctx, item, x, y, w, h, index) => this.renderRankItem(ctx, item, x, y, w, h, index)
        });
        
        this.initRanks();
    }
    
    initRanks() {
        this.ranks = Config.RANKS.map((rank, index) => ({
            ...rank,
            level: index + 1,
            isCurrent: index + 1 === Store.player.level,
            isUnlocked: index + 1 <= Store.player.level,
            isNext: index + 1 === Store.player.level + 1
        }));
        
        this.rankListView.setItems(this.ranks);
        this._lastPlayerLevel = Store.player.level;
    }
    
    update(dt) {
        this.rankListView.update(dt);
    }
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 自动检测段位变化，刷新列表
        if (this._lastPlayerLevel !== Store.player.level) {
            this.initRanks();
            this._promoteBtnRegistered = false;
        }
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${38 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('段位中心', w / 2, 90 * s);
        
        // 渲染当前段位卡片
        this.renderCurrentRank(ctx, w, s);
        
        // 段位列表标题 (卡片底部 + 40*s 间距)
        const sectionY = (115 + 410 + 40) * s;
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('全部段位', 20 * s, sectionY);
        
        // 段位列表
        this.rankListView.render(ctx);
        
        // 渲染按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
    }
    
    renderCurrentRank(ctx, w, s) {
        const cardX = 20 * s;
        const cardY = 115 * s;
        const cardW = 710 * s;
        const cardH = 410 * s;
        
        // 卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 20 * s);
        ctx.fill();
        
        const rank = RankSystem.getCurrentRank();
        const rankColor = RankSystem.getRankColor(Store.player.level);
        
        // === 左侧图标区 ===
        const iconCenterX = 150 * s;
        const iconCenterY = cardY + 90 * s;
        
        // 图标圆形背景
        ctx.fillStyle = rankColor + '18';
        ctx.beginPath();
        ctx.arc(iconCenterX, iconCenterY, 44 * s, 0, Math.PI * 2);
        ctx.fill();
        
        // 段位图标
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${48 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(rank.icon, iconCenterX, iconCenterY);
        
        // === 右侧文字区 ===
        const textX = 220 * s;
        
        // 段位名称
        ctx.fillStyle = rankColor;
        ctx.font = `bold ${40 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(rank.name, textX, cardY + 74 * s);
        
        // 段位等级
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${27 * s}px sans-serif`;
        ctx.fillText(`Lv.${Store.player.level}`, textX, cardY + 118 * s);
        
        // === 分隔线 ===
        const sepY = cardY + 178 * s;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1 * s;
        ctx.beginPath();
        ctx.moveTo(cardX + 30 * s, sepY);
        ctx.lineTo(cardX + cardW - 30 * s, sepY);
        ctx.stroke();
        
        // === 进度条 ===
        const progressX = cardX + 35 * s;
        const progressY = cardY + 215 * s;
        const progressW = cardW - 70 * s;
        const progressH = 40 * s;
        
        // 进度条背景
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.roundRect(progressX, progressY, progressW, progressH, progressH / 2);
        ctx.fill();
        
        // 进度条填充
        const fillW = progressW * (RankSystem.progress / 100);
        if (fillW > progressH) {
            const gradient = ctx.createLinearGradient(progressX, 0, progressX + progressW, 0);
            gradient.addColorStop(0, rankColor);
            gradient.addColorStop(1, Theme.colors.primary);
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(progressX, progressY, fillW, progressH, progressH / 2);
            ctx.fill();
        }
        
        // 进度百分比（居中叠在进度条上）
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${26 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${RankSystem.progress}%`, progressX + progressW / 2, progressY + progressH / 2);
        
        // === "距离下一段位" + 累计收益率 ===
        const infoY = cardY + 285 * s;
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${27 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('距离下一段位', progressX, infoY);
        
        const profitRate = Store.player.totalProfitRate * 100;
        const profitColor = profitRate >= 0 ? Theme.colors.up : Theme.colors.down;
        ctx.fillStyle = profitColor;
        ctx.font = `bold ${29 * s}px sans-serif`;
        ctx.fillText(`累计  ${Format.changeRate(profitRate)}`, progressX + 240 * s, infoY);
        
        // === 已解锁功能 ===
        const featureY = cardY + 325 * s;
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${27 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('已解锁:    ', progressX, featureY);
        
        ctx.fillStyle = Theme.colors.primary;
        ctx.textAlign = 'left';
        ctx.fillText(rank.features.join('    '), progressX + 120 * s, featureY);
        
        // === 晋级按钮（当条件满足时显示）===
        const canPromoteResult = RankSystem.canPromote();
        if (canPromoteResult.can && RankSystem.getNextRank()) {
            const btnW = 220 * s;
            const btnH = 56 * s;
            const btnX = cardX + (cardW - btnW) / 2;
            const btnY = featureY + 52 * s;
            
            // 按钮背景
            ctx.fillStyle = Theme.colors.primary;
            ctx.beginPath();
            ctx.roundRect(btnX, btnY, btnW, btnH, 14 * s);
            ctx.fill();
            
            // 按钮文字（字间距加宽）
            ctx.fillStyle = Theme.colors.bg;
            ctx.font = `bold ${26 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🚀  开 始 晋 级', btnX + btnW / 2, btnY + btnH / 2);
            
            // 注册按钮触摸区域（如果还没注册）
            const btnKey = 'promote_btn';
            if (!this._promoteBtnRegistered) {
                this.addButton(btnX / s, btnY / s, btnW / s, btnH / s, '', {
                    bgColor: 'transparent',
                    onTap: () => {
                        const result = RankSystem.startPromotion();
                        if (result.success) {
                            NotificationSystem.show(result.message, 'success');
                            this.initRanks();
                        } else {
                            NotificationSystem.show(result.reason || '无法晋级', 'error');
                        }
                    }
                });
                this._promoteBtnRegistered = true;
            }
        } else if (!canPromoteResult.can) {
            // 显示无法晋级的原因
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${24 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(canPromoteResult.reason || '已完成最高段位', cardX + cardW / 2, featureY + 52 * s);
        }
    }
    
    renderRankItem(ctx, item, x, y, w, h, index) {
        const s = this.scale;
        const itemH = h; // h is the actual item height
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(x, y, w, itemH - 2 * s);
        
        // 选中背景
        if (item.isCurrent) {
            ctx.fillStyle = 'rgba(255, 215, 0, 0.08)';
            ctx.beginPath();
            ctx.roundRect(x + 8 * s, y + 2 * s, w - 16 * s, itemH - 6 * s, 12 * s);
            ctx.fill();
        }
        
        const rankColor = RankSystem.getRankColor(item.level);
        const leftX = x + 145 * s;
        const rightX = x + w - 30 * s;
        const centerY = y + itemH / 2;
        
        // 段位图标（圆形背景）
        const iconX = x + 58 * s;
        const iconBgR = 30 * s;
        ctx.fillStyle = item.isUnlocked ? rankColor + '15' : 'rgba(255,255,255,0.04)';
        ctx.beginPath();
        ctx.arc(iconX, centerY, iconBgR, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = item.isUnlocked ? rankColor : Theme.colors.textSecondary;
        ctx.font = `${42 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.icon, iconX, centerY);
        
        // 段位名称
        ctx.fillStyle = item.isUnlocked ? rankColor : Theme.colors.textSecondary;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.name, leftX, centerY - 13 * s);
        
        // 当前标记 / 下一目标 / 段位描述
        if (item.isCurrent) {
            ctx.fillStyle = Theme.colors.primary;
            ctx.font = `${25 * s}px sans-serif`;
            ctx.fillText('● 当前段位', leftX, centerY + 17 * s);
        } else if (item.isNext) {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${25 * s}px sans-serif`;
            ctx.fillText('下一目标', leftX, centerY + 17 * s);
        } else {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${25 * s}px sans-serif`;
            ctx.fillText(item.isUnlocked ? '已解锁' : '未解锁', leftX, centerY + 17 * s);
        }
        
        // 右侧：晋级条件（第一行）
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        if (item.level > 1) {
            ctx.fillText(`累计盈利${(item.profitRequired * 100).toFixed(0)}%`, rightX, centerY - 13 * s);
        } else {
            ctx.fillText('初始段位', rightX, centerY - 13 * s);
        }
        
        // 右侧：解锁股票数（第二行）
        ctx.fillStyle = item.isUnlocked ? Theme.colors.primary : Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.fillText(`解锁${item.unlockStocks}只股票`, rightX, centerY + 17 * s);
        
        // 解锁对勾
        if (item.isUnlocked) {
            ctx.fillStyle = Theme.colors.success || '#2ED573';
            ctx.font = `${28 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('✓', x + w - 36 * s, centerY);
        }
    }
    
    onTouchStart(x, y) {
        // 先走基类（检查所有 addButton 注册的按钮，包括返回和晋级按钮）
        if (super.onTouchStart(x, y)) return true;
        
        // 再检查段位列表滚动
        if (this.rankListView.onTouchStart(x, y)) return true;
        
        return false;
    }
    
    onTouchMove(x, y) {
        super.onTouchMove(x, y);
        this.rankListView.onTouchMove(x, y);
    }
    
    onTouchEnd(x, y) {
        super.onTouchEnd(x, y);
        this.rankListView.onTouchEnd(x, y);
    }
};

return RankCenterScene;

};

__modules["js/scenes/taskCenter.js"]=function(e,r){
/**
 * 任务中心场景
 */
const { BaseScene } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Components = r("js/ui/components.js");
const Router = r("js/router.js");
const TaskSystem = r("js/systems/task.js");

const TaskCenterScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.tabIndex = 0;
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮
        this.addButton(20, 80, 80, 60, '←', {
            fontSize: 32,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('home')
        });
        
        // Tab切换
        this.tabs = ['每日任务', '段位任务'];
        this.tabWidth = 200 * s;
        this.tabX = (w - this.tabWidth * 2) / 2;
        
        // 任务列表
        this.listView = new Components.ListView(0, 225 * s, w, h - 325 * s, {
            itemHeight: 155 * s,
            renderItem: (ctx, item, x, y, w, h, index) => this.renderTaskItem(ctx, item, x, y, w, h, index),
            onItemTap: (item, index) => this.onTaskTap(item)
        });
        
        this.updateList();
    }
    
    updateList() {
        if (this.tabIndex === 0) {
            this.tasks = TaskSystem.getDailyTasks();
        } else {
            this.tasks = TaskSystem.getRankTasks();
        }
        this.listView.setItems(this.tasks);
    }
    
    update(dt) {
        this.listView.update(dt);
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
        ctx.fillText('任务中心', w / 2, 85 * s);
        
        // Tab栏
        this.renderTabs(ctx, w, s);
        
        // 任务列表
        this.listView.render(ctx);
        
        // 渲染按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
    }
    
    renderTabs(ctx, w, s) {
        const y = 150 * s;
        const tabH = 56 * s;
        
        for (let i = 0; i < this.tabs.length; i++) {
            const x = this.tabX + i * this.tabWidth;
            const isSelected = i === this.tabIndex;
            
            // 背景
            ctx.fillStyle = isSelected ? Theme.colors.primary : 'rgba(255, 255, 255, 0.1)';
            ctx.beginPath();
            ctx.roundRect(x, y, this.tabWidth - 10 * s, tabH, 10 * s);
            ctx.fill();
            
            // 文字
            ctx.fillStyle = isSelected ? Theme.colors.bg : Theme.colors.text;
            ctx.font = `bold ${30 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.tabs[i], x + (this.tabWidth - 10 * s) / 2, y + tabH / 2);
        }
        
        this.tabRects = [
            { x: this.tabX, y, width: this.tabWidth - 10 * s, height: tabH },
            { x: this.tabX + this.tabWidth, y, width: this.tabWidth - 10 * s, height: tabH }
        ];
    }
    
    renderTaskItem(ctx, item, x, y, w, h, index) {
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = index % 2 === 0 ? Theme.colors.bg : Theme.colors.card;
        ctx.fillRect(x, y, w, h - 1 * s);
        
        // 任务图标
        ctx.font = `${39 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const icons = ['📅', '💰', '📊', '📚', '📈', '🏆', '💹', '📉'];
        ctx.fillText(icons[index % icons.length], x + 60 * s, y + h / 2);
        
        // 左侧：任务名称 + 描述
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${34 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.name, x + 138 * s, y + 42 * s);
        
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        ctx.fillText(item.desc, x + 138 * s, y + 88 * s);

        // 右侧区域：根据状态分三种互斥布局
        const rightCenterX = x + w - 80 * s; // 右侧区域中心X

        if (item.canClaim) {
            // === 状态1：可领取（已完成未领） ===
            // 上方：金币奖励
            ctx.fillStyle = Theme.colors.primary;
            ctx.font = `${24 * s}px sans-serif`;
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(`+${item.reward.gold || 0}金币`, x + w - 30 * s, y + 38 * s);

            // 下方：领取按钮（居中于右侧）
            const btnW = 100 * s;
            const btnH = 52 * s;
            const btnX = rightCenterX - btnW / 2;
            const btnY = y + 78 * s;

            ctx.fillStyle = Theme.colors.primary;
            ctx.beginPath();
            ctx.roundRect(btnX, btnY, btnW, btnH, 10 * s);
            ctx.fill();

            ctx.fillStyle = Theme.colors.bg;
            ctx.font = `bold ${26 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('领取', rightCenterX, btnY + btnH / 2);

            item.claimBtnRect = { x: btnX, y: btnY, width: btnW, height: btnH };

        } else if (item.status === TaskSystem.STATUS.REWARDED) {
            // === 状态2：已领取 ===
            // 上方：金币奖励
            ctx.fillStyle = Theme.colors.primary;
            ctx.font = `${24 * s}px sans-serif`;
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(`+${item.reward.gold || 0}金币`, x + w - 30 * s, y + 38 * s);

            // 下方：已领取标记
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${26 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('✓ 已领取', rightCenterX, y + 88 * s);

        } else {
            // === 状态3：进行中 ===
            // 右上：金币奖励（靠上）
            ctx.fillStyle = Theme.colors.primary;
            ctx.font = `${24 * s}px sans-serif`;
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(`+${item.reward.gold || 0}金币`, x + w - 30 * s, y + 34 * s);

            // 中下：进度文字 + 进度条
            if (item.target) {
                ctx.fillStyle = Theme.colors.textSecondary;
                ctx.font = `${27 * s}px sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                
                // profit 任务用百分比显示（保留1位小数）
                if (item.id === 'profit') {
                    const pct = (item.progress * 100).toFixed(1);
                    const tgt = (item.target * 100).toFixed(0);
                    ctx.fillText(`${pct}% / ${tgt}%`, rightCenterX, y + 76 * s);
                } else {
                    ctx.fillText(`${item.progress}/${item.target}`, rightCenterX, y + 76 * s);
                }

                // 进度条
                const barW = 110 * s;
                const barH = 10 * s;
                const barX = rightCenterX - barW / 2;
                const barY = y + 98 * s;

                ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
                ctx.beginPath();
                ctx.roundRect(barX, barY, barW, barH, 5 * s);
                ctx.fill();

                const fillW = barW * Math.min(1, item.progress / item.target);
                if (fillW > 0) {
                    ctx.fillStyle = Theme.colors.primary;
                    ctx.beginPath();
                    ctx.roundRect(barX, barY, fillW, barH, 5 * s);
                    ctx.fill();
                }
            }
        }
    }
    
    onTaskTap(item) {
        // 检查领取按钮
        if (item.claimBtnRect) {
            return; // 点击事件在onTouchStart处理
        }
    }
    
    onTouchStart(x, y) {
        // 检查返回按钮
        if (x < 100 * this.scale && y < 140 * this.scale) {
            Router.switchTo('home');
            return true;
        }
        
        // 检查Tab
        if (this.tabRects) {
            for (let i = 0; i < this.tabRects.length; i++) {
                const rect = this.tabRects[i];
                if (x >= rect.x && x <= rect.x + rect.width &&
                    y >= rect.y && y <= rect.y + rect.height) {
                    this.tabIndex = i;
                    this.updateList();
                    return true;
                }
            }
        }
        
        // 检查任务列表
        if (this.listView.onTouchStart(x, y)) {
            // 检查是否有点击领取按钮
            const itemHeight = 155 * this.scale;
            const scrollY = this.listView.scrollY;
            const index = Math.floor((y - 225 * this.scale + scrollY) / itemHeight);
            
            if (index >= 0 && index < this.tasks.length) {
                const item = this.tasks[index];
                if (item.claimBtnRect) {
                    const rect = item.claimBtnRect;
                    if (x >= rect.x && x <= rect.x + rect.width &&
                        y >= rect.y && y <= rect.y + rect.height) {
                        const result = TaskSystem.claimTaskReward(item.id);
                        if (result.success) {
                            this.showSuccess(`获得${result.reward.gold}金币`);
                            this.updateList();
                        }
                        return true;
                    }
                }
            }
            return true;
        }
        
        return false;
    }
    
    onTouchMove(x, y) {
        this.listView.onTouchMove(x, y);
    }
    
    onTouchEnd(x, y) {
        this.listView.onTouchEnd(x, y);
    }
};

return TaskCenterScene;

};

__modules["js/scenes/quizScene.js"]=function(e,r){
/**
 * 知识考核场景
 */
const { BaseScene } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Router = r("js/router.js");
const Config = r("js/config.js");
const Store = r("js/store.js");
const Format = r("js/utils/format.js");
const QuizSystem = r("js/systems/quiz.js");
const RankSystem = r("js/systems/rank.js");

const QuizScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.status = 'select'; // select, quiz, result
        this.selectedLevel = 0;
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮（下移至状态栏安全区下方，增大触摸区域）
        this.addButton(20, 52, 90, 70, '←', {
            fontSize: 34,
            bgColor: 'transparent',
            onTap: () => {
                if (this.status === 'quiz') {
                    this.status = 'select';
                } else {
                    Router.switchTo('home');
                }
            }
        });
    }
    
    update(dt) {}
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        switch (this.status) {
            case 'select':
                this.renderSelect(ctx, w, h, s);
                break;
            case 'quiz':
                this.renderQuiz(ctx, w, h, s);
                break;
            case 'result':
                this.renderResult(ctx, w, h, s);
                break;
        }
        
        // 渲染按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
    }
    
    renderSelect(ctx, w, h, s) {
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${38 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('知识考核', w / 2, 90 * s);
        
        // 说明
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${28 * s}px sans-serif`;
        ctx.fillText('通过考核可解锁更高级功能', w / 2, 145 * s);
        
        // 考核选择
        const quizStatus = QuizSystem.getQuizStatus();
        
        // 可考核的段位（从青铜开始，所有已解锁段位都可考核）
        const levels = Config.RANKS
            .map((r, idx) => idx + 1)
            .filter(level => level <= Store.player.level + 1);

        // 重置触摸区域数组
        this.levelCards = [];
        
        for (let i = 0; i < levels.length; i++) {
            const level = levels[i];
            const x = 30 * s;
            const y = 205 * s + i * 200 * s;
            const cardW = w - 78 * s;
            const cardH = 170 * s;
            
            const rank = Config.RANKS[level - 1];
            const isPassed = quizStatus.availableLevels.find(l => l.level === level)?.passed;
            const canStart = QuizSystem.canStartQuiz(level);
            
            // 卡片背景
            ctx.fillStyle = Theme.colors.card;
            ctx.beginPath();
            ctx.roundRect(x, y, cardW, cardH, 16 * s);
            ctx.fill();
            
            // 段位图标
            ctx.font = `${56 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(rank.icon, x + 80 * s, y + 85 * s);
            
            // 段位名称（左上）
            ctx.fillStyle = RankSystem.getRankColor(level);
            ctx.font = `bold ${34 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(rank.name + '考核', x + 160 * s, y + 52 * s);
            
            // 描述文字（下方，避开右侧状态）
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${26 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText('答对4题以上通过', x + 160 * s, y + 120 * s);
            
            // 状态（右侧居中，与图标同高）
            if (isPassed) {
                ctx.fillStyle = Theme.colors.down;
                ctx.font = `${27 * s}px sans-serif`;
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                ctx.fillText('✓ 已通过', x + cardW - 30 * s, y + 85 * s);
                
                this.levelCards.push({ x, y, width: cardW, height: cardH, level, action: 'replay' });
            } else if (!canStart.can) {
                ctx.fillStyle = Theme.colors.textSecondary;
                ctx.font = `${22 * s}px sans-serif`;
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                ctx.fillText(canStart.reason, x + cardW - 25 * s, y + 85 * s);
            } else {
                // 开始按钮（右侧居中）
                ctx.fillStyle = Theme.colors.primary;
                ctx.beginPath();
                ctx.roundRect(x + cardW - 166 * s, y + 85 * s - 30 * s, 138 * s, 60 * s, 10 * s);
                ctx.fill();
                
                ctx.fillStyle = Theme.colors.bg;
                ctx.font = `bold ${30 * s}px sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('开始', x + cardW - 90 * s, y + 85 * s);
                
                this.levelCards = this.levelCards || [];
                this.levelCards.push({ x: x + cardW - 166 * s, y: y + 85 * s - 30 * s, width: 138 * s, height: 60 * s, level, action: 'start' });
            }
        }
        
        if (!this.levelCards) this.levelCards = [];
    }
    
    renderQuiz(ctx, w, h, s) {
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${34 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`第${QuizSystem.currentQuiz.currentIndex + 1}/${QuizSystem.currentQuiz.questions.length}题`, w / 2, 85 * s);
        
        // 进度条
        const progressW = w - 78 * s;
        const progressH = 10 * s;
        const progressX = 30 * s;
        const progressY = 130 * s;
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        ctx.roundRect(progressX, progressY, progressW, progressH, 5 * s);
        ctx.fill();
        
        const fillW = progressW * ((QuizSystem.currentQuiz.currentIndex) / QuizSystem.currentQuiz.questions.length);
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.roundRect(progressX, progressY, fillW, progressH, 5 * s);
        ctx.fill();
        
        // 当前题目
        const question = QuizSystem.getCurrentQuestion();
        if (!question) {
            this.finishQuiz();
            return;
        }
        
        // 题目标题
        const questionY = 200 * s;
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${27 * s}px sans-serif`;
        ctx.textAlign = 'left';
        
        // 换行显示长题目
        const questionText = question.question;
        const maxWidth = w - 78 * s;
        const lineHeight = 54 * s;
        
        this.wrapText(ctx, questionText, 30 * s, questionY, maxWidth, lineHeight);
        
        // 选项
        const optionY = questionY + 166 * s;
        
        this.optionRects = [];
        
        for (let i = 0; i < question.options.length; i++) {
            const option = question.options[i];
            const y = optionY + i * 100 * s;
            
            // 选项背景
            ctx.fillStyle = Theme.colors.card;
            ctx.beginPath();
            ctx.roundRect(30 * s, y, w - 78 * s, 80 * s, 12 * s);
            ctx.fill();
            
            // 选项字母
            const letters = ['A', 'B', 'C', 'D'];
            ctx.fillStyle = Theme.colors.primary;
            ctx.font = `bold ${27 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(letters[i], 70 * s, y + 45 * s);
            
            // 选项内容
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `${34 * s}px sans-serif`;
            ctx.textAlign = 'left';
            this.wrapText(ctx, option, 110 * s, y + 35 * s, w - 178 * s, 35 * s);
            
            this.optionRects.push({ x: 30 * s, y, width: w - 78 * s, height: 80 * s, index: i });
        }
    }
    
    wrapText(ctx, text, x, y, maxWidth, lineHeight) {
        const chars = text.split('');
        let line = '';
        let currentY = y;
        
        for (const char of chars) {
            const testLine = line + char;
            const metrics = ctx.measureText(testLine);
            
            if (metrics.width > maxWidth && line !== '') {
                ctx.fillText(line, x, currentY);
                line = char;
                currentY += lineHeight;
            } else {
                line = testLine;
            }
        }
        
        if (line) {
            ctx.fillText(line, x, currentY);
        }
    }
    
    renderResult(ctx, w, h, s) {
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${39 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.quizResult.passed ? '🎉 考核通过!' : '😢 考核未通过', w / 2, 160 * s);
        
        // 结果卡片
        const cardY = 220 * s;
        const cardW = w - 78 * s;
        const cardH = 400 * s;
        
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(30 * s, cardY, cardW, cardH, 38 * s);
        ctx.fill();
        
        // 正确率
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${27 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('正确率', w / 2, cardY + 78 * s);
        
        ctx.fillStyle = this.quizResult.passed ? Theme.colors.up : Theme.colors.down;
        ctx.font = `bold ${63 * s}px sans-serif`;
        ctx.fillText(`${this.quizResult.correctRate}%`, w / 2, cardY + 166 * s);
        
        // 正确题数
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${34 * s}px sans-serif`;
        ctx.fillText(`答对 ${this.quizResult.correctCount} / ${this.quizResult.totalQuestions} 题`, w / 2, cardY + 238 * s);
        
        // 用时
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText(`用时 ${Format.duration(this.quizResult.timeSpent)}`, w / 2, cardY + 280 * s);
        
        // 提示
        if (!this.quizResult.passed) {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${31 * s}px sans-serif`;
            ctx.fillText('再接再厉，需要答对80%才能通过', w / 2, cardY + 354 * s);
        }
        
        // 返回按钮
        const btnY = cardY + cardH + 30 * s;
        const btnW = cardW;
        const btnH = 80 * s;
        
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.roundRect(30 * s, btnY, btnW, btnH, 15 * s);
        ctx.fill();
        
        ctx.fillStyle = Theme.colors.bg;
        ctx.font = `bold ${31 * s}px sans-serif`;
        ctx.fillText('返回', w / 2, btnY + btnH / 2);
        
        this.returnBtn = { x: 30 * s, y: btnY, width: btnW, height: btnH };
    }
    
    finishQuiz() {
        this.quizResult = QuizSystem.finishQuiz();
        this.status = 'result';
    }
    
    onTouchStart(x, y) {
        // 优先让基类/Button组件处理返回按钮触摸
        if (super.onTouchStart(x, y)) return true;
        
        if (this.status === 'select') {
            // 检查段位卡片
            if (this.levelCards) {
                for (const card of this.levelCards) {
                    if (x >= card.x && x <= card.x + card.width &&
                        y >= card.y && y <= card.y + card.height) {
                        if (card.action === 'start') {
                            const result = QuizSystem.startQuiz(card.level);
                            if (result.success) {
                                this.status = 'quiz';
                            } else {
                                this.showToast(result.message);
                            }
                        } else if (card.action === 'replay') {
                            const result = QuizSystem.startQuiz(card.level);
                            if (result.success) {
                                this.status = 'quiz';
                            }
                        }
                        return true;
                    }
                }
            }
        }
        
        if (this.status === 'quiz') {
            // 检查选项
            if (this.optionRects) {
                for (const rect of this.optionRects) {
                    if (x >= rect.x && x <= rect.x + rect.width &&
                        y >= rect.y && y <= rect.y + rect.height) {
                        const result = QuizSystem.answer(QuizSystem.currentQuiz.currentIndex, rect.index);
                        if (result.isLastQuestion) {
                            this.finishQuiz();
                        }
                        return true;
                    }
                }
            }
        }
        
        if (this.status === 'result') {
            // 检查返回按钮
            if (this.returnBtn && x >= this.returnBtn.x && x <= this.returnBtn.x + this.returnBtn.width &&
                y >= this.returnBtn.y && y <= this.returnBtn.y + this.returnBtn.height) {
                this.status = 'select';
                return true;
            }
        }
        
        return false;
    }
};

return QuizScene;

};

__modules["js/scenes/leaderboard.js"]=function(e,r){
/**
 * 排行榜场景
 */
const { BaseScene } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Components = r("js/ui/components.js");
const Router = r("js/router.js");
const Format = r("js/utils/format.js");
const Store = r("js/store.js");
const SocialSystem = r("js/systems/social.js");
const RankSystem = r("js/systems/rank.js");

const LeaderboardScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.tabIndex = 0;
        this.leaderboard = [];
        this.myRank = 0;
        this.loading = true;
        this.setupUI();
        this.loadData();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮
        this.addButton(20, 40, 80, 60, '←', {
            fontSize: 32,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('home')
        });
        
        // Tab
        this.tabs = ['周收益榜', '总收益榜'];
        this.tabWidth = 180 * s;
        this.tabX = (w - this.tabWidth * 2) / 2;
        
        // 列表
        this.listView = new Components.ListView(0, 200 * s, w, h - 400 * s, {
            itemHeight: 100 * s,
            renderItem: (ctx, item, x, y, w, h, index) => this.renderRankItem(ctx, item, x, y, w, h, index)
        });
    }
    
    async loadData() {
        this.loading = true;
        
        const type = this.tabIndex === 0 ? SocialSystem.LEADERBOARD_TYPE.WEEKLY : SocialSystem.LEADERBOARD_TYPE.ALL_TIME;
        const data = await SocialSystem.getLeaderboard(type);
        
        this.leaderboard = data.list || [];
        this.myRank = data.myRank || 0;
        this.loading = false;
        
        this.listView.setItems(this.leaderboard);
    }
    
    updateList() {
        this.listView.setItems(this.leaderboard);
    }
    
    update(dt) {
        this.listView.update(dt);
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
        ctx.font = `bold ${26 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('排行榜', w / 2, 55 * s);
        
        // Tab
        this.renderTabs(ctx, w, s);
        
        // 我的排名
        this.renderMyRank(ctx, w, s);
        
        // 加载状态
        if (this.loading) {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${20 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('加载中...', w / 2, h / 2);
        } else {
            // 列表
            this.listView.render(ctx);
        }
        
        // 渲染按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
    }
    
    renderTabs(ctx, w, s) {
        const y = 100 * s;
        const tabH = 60 * s;
        
        for (let i = 0; i < this.tabs.length; i++) {
            const x = this.tabX + i * this.tabWidth;
            const isSelected = i === this.tabIndex;
            
            ctx.fillStyle = isSelected ? Theme.colors.primary : 'rgba(255, 255, 255, 0.1)';
            ctx.beginPath();
            ctx.roundRect(x, y, this.tabWidth - 10 * s, tabH, 10 * s);
            ctx.fill();
            
            ctx.fillStyle = isSelected ? Theme.colors.bg : Theme.colors.text;
            ctx.font = `bold ${19 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.tabs[i], x + (this.tabWidth - 10 * s) / 2, y + tabH / 2);
        }
        
        this.tabRects = [
            { x: this.tabX, y, width: this.tabWidth - 10 * s, height: tabH },
            { x: this.tabX + this.tabWidth, y, width: this.tabWidth - 10 * s, height: tabH }
        ];
    }
    
    renderMyRank(ctx, w, s) {
        const y = 180 * s;
        const cardW = w - 40 * s;
        const cardH = 100 * s;
        
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(28 * s, y, cardW, cardH, 12 * s);
        ctx.fill();
        
        // 我的排名
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${20 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(`我的排名: 第${this.myRank}名`, 50 * s, y + cardH / 2 - 10 * s);
        
        // 我的收益
        const profitRate = Store.player.totalProfitRate * 100;
        const profitColor = profitRate >= 0 ? Theme.colors.up : Theme.colors.down;
        ctx.fillStyle = profitColor;
        ctx.font = `bold ${19 * s}px sans-serif`;
        ctx.fillText(Format.changeRate(profitRate), 50 * s, y + cardH / 2 + 25 * s);
        
        // 刷新按钮
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.roundRect(w - 160 * s, y + cardH / 2 - 25 * s, 128 * s, 50 * s, 10 * s);
        ctx.fill();
        
        ctx.fillStyle = Theme.colors.bg;
        ctx.font = `${21 * s}px sans-serif`;
        ctx.fillText('刷新', w - 100 * s, y + cardH / 2 + 5 * s);
        
        this.refreshBtn = { x: w - 160 * s, y: y + cardH / 2 - 25 * s, width: 128 * s, height: 50 * s };
    }
    
    renderRankItem(ctx, item, x, y, w, h, index) {
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = index % 2 === 0 ? Theme.colors.bg : Theme.colors.card;
        ctx.fillRect(x, y, w, h - 1 * s);
        
        // 排名
        let rankColor = Theme.colors.text;
        let rankIcon = '';
        
        if (item.rank === 1) {
            rankColor = '#FFD700';
            rankIcon = '🥇';
        } else if (item.rank === 2) {
            rankColor = '#C0C0C0';
            rankIcon = '🥈';
        } else if (item.rank === 3) {
            rankColor = '#CD7F32';
            rankIcon = '🥉';
        }
        
        if (rankIcon) {
            ctx.font = `${29 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(rankIcon, x + 60 * s, y + h / 2);
        } else {
            ctx.fillStyle = rankColor;
            ctx.font = `bold ${20 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(`#${item.rank}`, x + 60 * s, y + h / 2);
        }
        
        // 头像占位
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.arc(x + 140 * s, y + h / 2, 30 * s, 0, Math.PI * 2);
        ctx.fill();
        
        // 昵称
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${19 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(item.nickname || '玩家', x + 190 * s, y + 35 * s);
        
        // 段位
        const levelName = RankSystem.getRankName(item.level || 1);
        ctx.fillStyle = RankSystem.getRankColor(item.level || 1);
        ctx.font = `${20 * s}px sans-serif`;
        ctx.fillText(levelName, x + 190 * s, y + 65 * s);
        
        // 收益率
        const profitRate = (item.profitRate || 0) * 100;
        const profitColor = profitRate >= 0 ? Theme.colors.up : Theme.colors.down;
        ctx.fillStyle = profitColor;
        ctx.font = `bold ${20 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText(Format.changeRate(profitRate), x + w - 30 * s, y + h / 2);
        
        // 我的标记
        if (item.isSelf) {
            ctx.fillStyle = Theme.colors.primary;
            ctx.font = `${19 * s}px sans-serif`;
            ctx.fillText('我', x + w - 100 * s, y + 25 * s);
        }
    }
    
    onTouchStart(x, y) {
        // 检查返回按钮
        if (x < 100 * this.scale && y < 100 * this.scale) {
            Router.switchTo('home');
            return true;
        }
        
        // 检查Tab
        if (this.tabRects) {
            for (let i = 0; i < this.tabRects.length; i++) {
                const rect = this.tabRects[i];
                if (x >= rect.x && x <= rect.x + rect.width &&
                    y >= rect.y && y <= rect.y + rect.height) {
                    if (i !== this.tabIndex) {
                        this.tabIndex = i;
                        this.loadData();
                    }
                    return true;
                }
            }
        }
        
        // 检查刷新按钮
        if (this.refreshBtn && x >= this.refreshBtn.x && x <= this.refreshBtn.x + this.refreshBtn.width &&
            y >= this.refreshBtn.y && y <= this.refreshBtn.y + this.refreshBtn.height) {
            this.loadData();
            return true;
        }
        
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
};

return LeaderboardScene;

};

__modules["js/scenes/profile.js"]=function(e,r){
/**
 * 个人中心场景
 */
const { BaseScene } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Components = r("js/ui/components.js");
const Router = r("js/router.js");
const Format = r("js/utils/format.js");
const Store = r("js/store.js");
const RankSystem = r("js/systems/rank.js");
const AchievementSystem = r("js/systems/achievement.js");
const TradingSystem = r("js/systems/trading.js");
const SocialSystem = r("js/systems/social.js");

// ========== 可滚动信息面板 ==========
class InfoPanel {
    constructor() {
        this.visible = false;
        this.title = '';
        this.lines = [];
        this.scrollY = 0;
        this.maxScroll = 0;
        this.lastTouchY = 0;
        this.isScrolling = false;
        this.touchStartY = 0;
        this.lineHeight = 36;
        this.panelX = 30;
        this.panelY = 120;
        this.panelW = 0;
        this.panelH = 0;
        this.headerH = 60;
        this.footerH = 80;
        this.paddingTop = 20;
        this.paddingX = 30;
    }

    show(title, lines, canvasW, canvasH) {
        this.visible = true;
        this.title = title;
        this.lines = lines;
        this.scrollY = 0;
        this.lastTouchY = 0;
        this.isScrolling = false;

        this.panelW = canvasW - 60;
        this.panelH = canvasH - 240;
        this.panelX = 30;
        this.panelY = 120;

        const contentH = lines.length * this.lineHeight;
        const visibleH = this.panelH - this.headerH - this.footerH - this.paddingTop;
        this.maxScroll = Math.max(0, contentH - visibleH);
    }

    hide() {
        this.visible = false;
    }

    contains(x, y) {
        return x >= this.panelX && x <= this.panelX + this.panelW &&
               y >= this.panelY && y <= this.panelY + this.panelH;
    }

    inContentArea(x, y) {
        const contentY = this.panelY + this.headerH;
        const contentH = this.panelH - this.headerH - this.footerH;
        return x >= this.panelX + 10 && x <= this.panelX + this.panelW - 10 &&
               y >= contentY && y <= contentY + contentH;
    }

    inCloseButton(x, y) {
        const btnX = this.panelX + this.panelW - 70;
        const btnY = this.panelY + 8;
        return x >= btnX && x <= btnX + 50 && y >= btnY && y <= btnY + 44;
    }

    inBottomCloseButton(x, y) {
        const btnW = 200;
        const btnH = 50;
        const btnX = this.panelX + (this.panelW - btnW) / 2;
        const btnY = this.panelY + this.panelH - this.footerH + (this.footerH - btnH) / 2;
        return x >= btnX && x <= btnX + btnW && y >= btnY && y <= btnY + btnH;
    }

    onTouchStart(x, y) {
        if (!this.visible) return false;

        if (this.inCloseButton(x, y)) {
            this.hide();
            return true;
        }

        if (this.inBottomCloseButton(x, y)) {
            this.hide();
            return true;
        }

        if (this.inContentArea(x, y)) {
            this.isScrolling = true;
            this.touchStartY = y;
            this.lastTouchY = y;
            return true;
        }

        if (this.contains(x, y)) {
            return true;
        }

        this.hide();
        return true;
    }

    onTouchMove(x, y) {
        if (!this.visible || !this.isScrolling) return;
        const dy = y - this.lastTouchY;
        this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY - dy));
        this.lastTouchY = y;
    }

    onTouchEnd(x, y) {
        this.isScrolling = false;
    }

    render(ctx, canvasW, canvasH, s) {
        if (!this.visible) return;

        ctx.save();

        // 半透明遮罩
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.fillRect(0, 0, canvasW, canvasH);

        const x = this.panelX;
        const y = this.panelY;
        const w = this.panelW;
        const h = this.panelH;

        // 面板背景
        ctx.fillStyle = '#1a2040';
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 16);
        ctx.fill();

        // 面板边框
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // 标题
        const titleY = y + this.headerH / 2;
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${30 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.title, x + w / 2, titleY);

        // 标题底线
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 20, y + this.headerH);
        ctx.lineTo(x + w - 20, y + this.headerH);
        ctx.stroke();

        // 关闭按钮
        const closeX = x + w - 45;
        const closeY = y + 30;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.font = `${34 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✕', closeX, closeY);

        // 底线
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 20, y + h - this.footerH);
        ctx.lineTo(x + w - 20, y + h - this.footerH);
        ctx.stroke();

        // 底部关闭按钮
        const btnW = 200;
        const btnH = 50;
        const btnX = x + (w - btnW) / 2;
        const btnY = y + h - this.footerH + (this.footerH - btnH) / 2;
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.roundRect(btnX, btnY, btnW, btnH, 10);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${34 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('关 闭', btnX + btnW / 2, btnY + btnH / 2);

        // === 可滚动内容区域 ===
        const contentX = x + this.paddingX;
        const contentY = y + this.headerH + this.paddingTop;
        const contentW = w - this.paddingX * 2;
        const contentH = h - this.headerH - this.footerH - this.paddingTop;

        // 裁剪区域
        ctx.save();
        ctx.beginPath();
        ctx.rect(x + 5, contentY, w - 10, contentH);
        ctx.clip();

        // 滚动偏移
        ctx.translate(0, -this.scrollY);

        ctx.fillStyle = '#ccd6f0';
        ctx.font = `${34 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';

        for (let i = 0; i < this.lines.length; i++) {
            const line = this.lines[i];
            const lineY = contentY + i * this.lineHeight;

            // 跳过不可见的行
            if (lineY + this.lineHeight < contentY - this.scrollY) continue;
            if (lineY > contentY + contentH - this.scrollY) continue;

            // 标题行
            if (line.startsWith('##')) {
                ctx.fillStyle = Theme.colors.primary;
                ctx.font = `bold ${27 * s}px sans-serif`;
                ctx.fillText(line.replace('##', '').trim(), contentX, lineY);
                ctx.fillStyle = '#ccd6f0';
                ctx.font = `${34 * s}px sans-serif`;
            }
            // 分隔线
            else if (line === '---') {
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(contentX, lineY + this.lineHeight / 2);
                ctx.lineTo(contentX + contentW, lineY + this.lineHeight / 2);
                ctx.stroke();
            }
            // 空行
            else if (line === '') {
                // skip
            }
            // 普通行
            else {
                ctx.fillText(line, contentX, lineY);
            }
        }

        ctx.restore();

        // 滚动条
        if (this.maxScroll > 0) {
            const barH = Math.max(40, contentH * (contentH / (contentH + this.maxScroll)));
            const barY = contentY + (contentH - barH) * (this.scrollY / this.maxScroll);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.beginPath();
            ctx.roundRect(x + w - 8, barY, 4, barH, 2);
            ctx.fill();
        }

        ctx.restore();
    }
}

const ProfileScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.infoPanel = new InfoPanel();
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // TabBar
        this.setupTabBar();
        
        // 头像区域（下移避免状态栏遮挡，增高卡片防止文字被切）
        this.avatarY = 168 * s;
        
        // 统计区域（跟随头像卡片下移，卡片增高了20s）
        this.statsY = 398 * s;
        
        // 功能菜单
        this.menuItems = [
            { icon: '👑', name: 'VIP会员', action: 'vip' },
            { icon: '🏆', name: '成就', action: 'achievements' },
            { icon: '📜', name: '交易记录', action: 'history' },
            { icon: '⚔️', name: 'PK对战', action: 'pk' },
            { icon: '📤', name: '分享', action: 'share' },
            { icon: '📋', name: '隐私政策', action: 'privacy' },
            { icon: '📄', name: '用户协议', action: 'terms' },
            { icon: 'ℹ️', name: '关于', action: 'about' },
            { icon: '⚙️', name: '设置', action: 'settings' }
        ];
        
        // 菜单区域
        this.menuY = this.statsY + 180 * s;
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
            defaultIndex: 4,
            onChange: (index) => this.onTabChange(index)
        });
    }
    
    update(dt) {}
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        // 渲染头像区域
        this.renderAvatar(ctx, w, s);
        
        // 渲染统计区域
        this.renderStats(ctx, w, s);
        
        // 渲染功能菜单
        this.renderMenu(ctx, w, s);
        
        // TabBar
        this.tabBar.render(ctx);
        
        // 信息面板（覆盖层）
        this.infoPanel.render(ctx, w, h, s);
    }
    
    renderAvatar(ctx, w, s) {
        const y = this.avatarY;
        
        // 背景卡片（增高至 200*s 防止段位文字被切）
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(38 * s, y, w - 54 * s, 200 * s, 16 * s);
        ctx.fill();
        
        // 头像
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.arc(w / 2, y + 70 * s, 50 * s, 0, Math.PI * 2);
        ctx.fill();
        
        // 头像文字
        ctx.fillStyle = Theme.colors.bg;
        ctx.font = `bold ${39 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👤', w / 2, y + 70 * s);
        
        // 昵称（上移）
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${31 * s}px sans-serif`;
        ctx.fillText(Store.player.nickname, w / 2, y + 140 * s);

        // 段位（加大间距，原 178s → 188s，间隙从 32s 增至 48s）
        const rank = RankSystem.getCurrentRank();
        ctx.fillStyle = RankSystem.getRankColor(Store.player.level);
        ctx.font = `${31 * s}px sans-serif`;
        ctx.fillText(`${rank.icon} ${rank.name}`, w / 2, y + 188 * s);
    }
    
    renderStats(ctx, w, s) {
        const y = this.statsY;
        const stats = [
            { label: '总资产', value: Format.money(Store.player.totalAssets), color: Theme.colors.text },
            { label: '累计收益', value: Format.profit(Store.player.totalProfit), color: Store.player.totalProfit >= 0 ? Theme.colors.up : Theme.colors.down },
            { label: '胜率', value: `${(Store.player.winRate * 100).toFixed(1)}%`, color: Theme.colors.text },
            { label: '交易次数', value: Store.player.tradeCount.toString(), color: Theme.colors.text }
        ];
        
        const itemW = (w - 60 * s) / 2;
        const rowH = 72 * s;  // 每行高度（标签+值+间距）
        
        for (let i = 0; i < stats.length; i++) {
            const stat = stats[i];
            const col = i % 2;
            const row = Math.floor(i / 2);
            const cx = 42 * s + col * itemW + itemW / 2;
            const rowY = y + row * rowH;
            
            // 标签
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${26 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText(stat.label, cx, rowY);
            
            // 值
            ctx.fillStyle = stat.color;
            ctx.font = `bold ${30 * s}px sans-serif`;
            ctx.textBaseline = 'top';
            ctx.fillText(stat.value, cx, rowY + 30 * s);
        }
    }
    
    renderMenu(ctx, w, s) {
        const y = this.menuY;
        const itemH = 106 * s;  // 增大菜单项间距
        
        for (let i = 0; i < this.menuItems.length; i++) {
            const item = this.menuItems[i];
            const itemY = y + i * itemH;
            
            // 背景
            ctx.fillStyle = Theme.colors.card;
            ctx.fillRect(38 * s, itemY, w - 54 * s, itemH - 2 * s);
            
            // 图标
            ctx.font = `${34 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(item.icon, 80 * s, itemY + itemH / 2);
            
            // 名称
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `${27 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.fillText(item.name, 142 * s, itemY + itemH / 2 + 5 * s);
            
            // 箭头
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${27 * s}px sans-serif`;
            ctx.textAlign = 'right';
            ctx.fillText('>', w - 50 * s, itemY + itemH / 2 + 5 * s);
            
            // 存储位置
            item.rect = { x: 38 * s, y: itemY, width: w - 54 * s, height: itemH - 2 * s };
        }
    }
    
    onTouchStart(x, y) {
        // 信息面板优先
        if (this.infoPanel.visible) {
            return this.infoPanel.onTouchStart(x, y);
        }
        
        // 检查TabBar
        if (this.tabBar.onTouchStart(x, y)) return true;
        
        // 检查菜单项
        for (const item of this.menuItems) {
            if (item.rect && x >= item.rect.x && x <= item.rect.x + item.rect.width &&
                y >= item.rect.y && y <= item.rect.y + item.rect.height) {
                this.onMenuTap(item.action);
                return true;
            }
        }
        
        return false;
    }
    
    onTouchMove(x, y) {
        if (this.infoPanel.visible) {
            this.infoPanel.onTouchMove(x, y);
        }
    }
    
    onTouchEnd(x, y) {
        if (this.infoPanel.visible) {
            this.infoPanel.onTouchEnd(x, y);
        }
        this.tabBar.onTouchEnd(x, y);
    }
    
    onMenuTap(action) {
        switch (action) {
            case 'vip':
                Router.switchTo('vipCenter');
                break;
            case 'achievements':
                this.showAchievements();
                break;
            case 'history':
                this.showTradeHistory();
                break;
            case 'pk':
                this.startPK();
                break;
            case 'share':
                this.share();
                break;
            case 'privacy':
                this.showPrivacy();
                break;
            case 'terms':
                this.showTerms();
                break;
            case 'about':
                this.showAbout();
                break;
            case 'settings':
                this.showSettings();
                break;
        }
    }
    
    showAchievements() {
        const all = AchievementSystem.getAllAchievements();
        const stats = AchievementSystem.getStats();
        
        const lines = [
            `已解锁 ${stats.unlocked} / ${stats.total}  (${stats.progress}%)`,
            '',
            '---',
        ];
        
        // 按分类分组
        const categories = {
            'trade': '📈 交易类',
            'learn': '📚 学习类',
            'rank': '🏅 段位类',
            'collect': '🎯 收集类',
            'social': '👥 社交类'
        };
        
        for (const [catKey, catName] of Object.entries(categories)) {
            const catAchievements = all.filter(a => a.category === catKey);
            if (catAchievements.length === 0) continue;
            
            lines.push('');
            lines.push(`##${catName}`);
            
            for (const a of catAchievements) {
                const status = a.unlocked ? '✅' : '🔒';
                const name = a.unlocked ? a.name : a.name;
                lines.push(` ${status}  ${name}`);
                lines.push(`     ${a.desc}`);
                lines.push(`     奖励: ${a.reward.gold}金币 +${a.reward.exp}经验`);
            }
        }
        
        this.infoPanel.show('成就系统', lines, this.width, this.height);
    }
    
    showTradeHistory() {
        const history = TradingSystem.getTradeHistory(20);
        
        if (history.length === 0) {
            this.infoPanel.show('交易记录', [
                '',
                '暂无交易记录',
                '',
                '前往行情页面开始你的',
                '第一笔交易吧！',
            ], this.width, this.height);
            return;
        }
        
        const lines = [
            `共 ${Store.player.tradeCount} 笔交易`,
            '',
            '---',
        ];
        
        for (const t of history) {
            const isBuy = t.type === 'buy';
            const sign = isBuy ? '+' : '-';
            const color = isBuy ? '📈' : '📉';
            const typeName = isBuy ? '买入' : '卖出';
            
            lines.push(`##${color} ${typeName}  ${t.stockName || t.stockId}`);
            lines.push(`   方向: ${typeName}`);
            lines.push(`   数量: ${t.quantity} 股`);
            lines.push(`   价格: ¥${(t.price || 0).toFixed(2)}`);
            if (t.total) {
                lines.push(`   金额: ¥${t.total.toFixed(2)}`);
            }
            lines.push('');
        }
        
        this.infoPanel.show('交易记录', lines, this.width, this.height);
    }
    
    startPK() {
        const pkStatus = SocialSystem.getPKStatus();
        
        if (pkStatus.status === 'idle') {
            const result = SocialSystem.startPKMatch(7);
            if (result.success) {
                const lines = [
                    '正在为您匹配对手...',
                    '',
                    '---',
                    '',
                    'PK规则：',
                    '• 匹配同段位玩家',
                    '• 比较指定时间内的收益率',
                    '• 收益率高者获胜',
                    '• 获胜可获得丰厚奖励',
                    '',
                    '---',
                    '',
                    '当前状态: 匹配中 ⏳',
                ];
                this.infoPanel.show('PK对战', lines, this.width, this.height);
            }
        } else {
            const progress = pkStatus.progress || 0;
            const myReturn = (pkStatus.myCurrentReturn || 0) * 100;
            
            const lines = [
                '当前PK进行中',
                '',
                '---',
                '',
                `对手: ${pkStatus.opponent?.nickname || '未知'}`,
                `我的收益率: ${myReturn.toFixed(2)}%`,
                `进度: ${progress}%`,
                '',
                '---',
                '',
                'PK规则：',
                '• 比较指定时间内的收益率',
                '• 收益率高者获胜',
                '• 获胜可获得丰厚奖励',
            ];
            this.infoPanel.show('PK对战', lines, this.width, this.height);
        }
    }
    
    share() {
        const card = SocialSystem.generateShareCard();
        
        const lines = [
            '分享你的股神战绩',
            '',
            '---',
            '',
            `昵称: ${card.nickname}`,
            `段位: ${card.levelIcon} ${card.levelName}`,
            `总资产: ¥${card.totalAssets.toFixed(2)}`,
            `收益率: ${(card.profitRate * 100).toFixed(2)}%`,
            `交易次数: ${card.tradeCount}`,
            `胜率: ${(card.winRate * 100).toFixed(1)}%`,
            '',
            '---',
            '',
            '点击右上角按钮即可',
            '分享给微信好友或群聊',
        ];
        this.infoPanel.show('分享战绩', lines, this.width, this.height);
    }
    
    showSettings() {
        const lines = [
            '游戏设置',
            '',
            '---',
            '',
            '##音效设置',
            '🔊  音效开关',
            '🎵  背景音乐',
            '',
            '##游戏数据',
            '💾  本地存档',
            '☁️  云端同步（需配置云环境）',
            '',
            '##其他',
            '🔄  重置游戏数据',
            '📋  隐私政策',
            '📄  用户协议',
            '',
            '---',
            '',
            '更多设置功能开发中...',
        ];
        this.infoPanel.show('设置', lines, this.width, this.height);
    }
    
    showPrivacy() {
        this.infoPanel.show('隐私政策', [
            '##一、信息收集',
            '1. 我们仅收集您在游戏中主动提供的',
            '   昵称和头像信息。',
            '2. 我们会自动收集游戏进度数据，',
            '   包括但不限于：资产数据、交易记录、',
            '   段位等级、任务完成情况。',
            '3. 我们不会收集您的手机号、身份证号、',
            '   银行卡号等个人敏感信息。',
            '',
            '##二、信息使用',
            '1. 收集的信息仅用于提供游戏服务，',
            '   包括：保存游戏进度、排行榜展示、',
            '   成就系统计算。',
            '2. 我们不会将您的信息出售、交易或',
            '   转让给任何第三方。',
            '3. 我们不会将您的信息用于广告推送',
            '   或商业营销。',
            '',
            '##三、信息安全',
            '1. 您的游戏数据存储在微信云开发平台，',
            '   遵循腾讯云的安全标准。',
            '2. 数据传输使用 HTTPS 加密。',
            '3. 我们采取合理的技术手段保护您的',
            '   信息安全。',
            '',
            '##四、免责声明',
            '1. 本游戏为模拟经营类游戏，所有股票',
            '   数据为虚拟模拟，与真实市场无关。',
            '2. 本游戏不提供真实证券行情、投资咨询',
            '   或任何形式的投资建议。',
            '3. 如因不可抗力或第三方原因导致数据',
            '   丢失，我们将在合理范围内尽力恢复。',
            '',
            '##五、政策更新',
            '我们可能会不时更新本隐私政策，',
            '更新后的政策将在游戏内公布。',
            '',
            '如有疑问，请联系开发者。',
        ], this.width, this.height);
    }
    
    showTerms() {
        this.infoPanel.show('用户协议', [
            '##一、服务说明',
            '1. 大师之路（以下简称"本游戏"）是',
            '   一款模拟股票交易的经营类游戏。',
            '2. 本游戏中的所有股票名称、价格、走势',
            '   均为随机虚拟生成，与真实证券市场',
            '   不存在任何关联。',
            '3. 游戏内金币为虚拟货币，不具有任何',
            '   现实货币价值，不可兑换、不可交易、',
            '   不可转让。',
            '',
            '##二、用户义务',
            '1. 用户应遵守法律法规，不得利用本游戏',
            '   进行任何违法违规活动。',
            '2. 用户不得利用游戏漏洞或使用外挂程序',
            '   获取不正当利益。',
            '3. 用户应妥善保管自己的微信账号，',
            '   因账号保管不善导致的损失由用户自行',
            '   承担。',
            '',
            '##三、免责声明',
            '⚠️ 重要提示：请务必阅读以下内容',
            '',
            '1. 本游戏不提供真实证券行情数据。',
            '2. 本游戏不提供任何投资咨询服务。',
            '3. 本游戏内容不构成任何形式的',
            '   投资建议或理财指导。',
            '4. 请理性对待游戏内容，切勿将游戏中的',
            '   虚拟交易策略应用于真实投资。',
            '5. 真实股票投资存在风险，入市需谨慎。',
            '',
            '##四、知识产权',
            '1. 本游戏的所有内容（包括但不限于代码、',
            '   界面设计、图标、文字）的知识产权归',
            '   开发者所有。',
            '2. 未经开发者书面许可，任何人不得复制、',
            '   修改、传播本游戏的任何内容。',
            '',
            '##五、协议变更',
            '我们保留随时修改本协议的权利，',
            '修改后的协议将在游戏内公布。',
            '继续使用本游戏即表示您同意修改后的',
            '协议条款。',
        ], this.width, this.height);
    }
    
    showAbout() {
        this.infoPanel.show('关于', [
            '大师之路 v1.0.0',
            '',
            '---',
            '',
            '本游戏是一款模拟股票交易的',
            '经营类微信小游戏。',
            '',
            '在虚拟的股票市场中，您可以：',
            '• 学习股票交易的基础知识',
            '• 体验买入、卖出、持仓管理',
            '• 通过段位系统逐步晋级',
            '• 完成每日任务获取奖励',
            '• 解锁成就系统收集勋章',
            '• 与好友 PK 切磋交易技巧',
            '',
            '---',
            '',
            '##⚠️ 重要声明',
            '',
            '本游戏为纯模拟经营类游戏：',
            '',
            '❌ 不提供真实证券行情',
            '❌ 不提供投资咨询服务',
            '❌ 不构成任何投资建议',
            '❌ 不涉及真实金钱交易',
            '',
            '所有股票名称、价格、走势均',
            '为随机虚拟生成，与现实世界',
            '的证券市场无任何关联。',
            '',
            '请理性对待游戏内容，切勿将',
            '虚拟交易策略应用于真实投资。',
            '真实股票投资存在重大风险，',
            '入市需格外谨慎。',
            '',
            '---',
            '',
            '##技术栈',
            '微信小游戏 + Canvas 2D',
            '纯 JavaScript 原生开发',
            '',
            '---',
            '',
            '感谢您的游玩！',
            '祝您在大师之路中玩得开心 🎉',
        ], this.width, this.height);
    }
    
    onTabChange(index) {
        const scenes = ['home', 'market', 'trade', 'portfolio', 'profile'];
        Router.switchTo(scenes[index]);
    }
};

return ProfileScene;

};

__modules["js/scenes/guide.js"]=function(e,r){
/**
 * 新手指南 / 攻略场景
 */
const { BaseScene } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Components = r("js/ui/components.js");
const Router = r("js/router.js");

const GuideScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.scrollY = 0;
        this.maxScroll = 0;
        this.lastTouchY = 0;
        this.velocity = 0;
        this.touchStartY = 0;
        this.setupUI();
    }

    setupUI() {
        const s = this.scale;
        
        // 返回按钮（下移至状态栏安全区下方）
        this.addButton(20, 52, 90, 70, '←', {
            fontSize: 34,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('home')
        });
        
        // 初始内容高度估算（会在 render 中海动态修正）
        this.contentHeight = 4000 * s;
        this.maxScroll = Math.max(0, this.contentHeight - this.height);
    }
    
    update(dt) {
        if (Math.abs(this.velocity) > 0.1) {
            this.velocity *= 0.92;
            this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY + this.velocity));
        } else {
            this.velocity = 0;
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

        // 标题栏
        const headerH = 100 * s;
        ctx.fillStyle = Theme.colors.bgDark;
        ctx.fillRect(0, 0, w, headerH);

        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${40 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('📖 新手指南', w / 2, 54 * s);

        // 返回按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }

        // 内容区域（可滚动）
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, headerH, w, h - headerH);
        ctx.clip();

        const contentY = headerH - this.scrollY;
        const finalY = this.renderContent(ctx, w, s, contentY);

        // 根据渲染结果动态修正内容总高度
        // totalContentH = finalY - startY + 底部留白
        const totalContentH = finalY - contentY + 120 * s;
        this.contentHeight = totalContentH;
        this.maxScroll = Math.max(0, this.contentHeight - this.height);
        if (this.scrollY > this.maxScroll) this.scrollY = this.maxScroll;

        ctx.restore();

        // 底部渐变提示
        if (this.scrollY < this.maxScroll - 40 * s) {
            const gradH = 40 * s;
            const gradY = h - gradH;
            const gradient = ctx.createLinearGradient(0, gradY, 0, h);
            gradient.addColorStop(0, 'rgba(26, 26, 46, 0)');
            gradient.addColorStop(1, Theme.colors.bg);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, gradY, w, gradH);
        }
    }

    renderContent(ctx, w, s, startY) {
        let y = startY + 30 * s;

        // ═══════ 欢迎标题 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🎮 欢迎来到大师之路！');
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${23 * s}px sans-serif`;
        y = this.drawWrappedText(ctx,
            '你是一名策略竞技新手，手握10万元初始资金，从「青铜」段位起步，通过市场博弈、学习知识、完成挑战，一步步登上「大师」之位！',
            40 * s, y, w - 80 * s, 28 * s);
        y += 24 * s;

        // ═══════ 快速上手 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🚀 快速上手（3步入门）');
        const steps = [
            { num: '1', title: '查看行情，买入第一只股票', desc: '进入「行情」页面，浏览科技板块的5只初始股票，选一只看涨的，点击进入交易页，用「市价单」买入100股。', icon: '📊' },
            { num: '2', title: '关注持仓，等待盈利', desc: '在「持仓」页面查看你的股票涨跌。股价实时波动，耐心持有等它上涨。盈利了就卖出，赚取差价！', icon: '💼' },
            { num: '3', title: '完成每日任务，积累金币', desc: '进入「任务中心」页面，每天完成5个每日任务最多可得460金币。金币累积后可开通VIP会员，享受更多游戏权益。', icon: '🎯' }
        ];
        for (const step of steps) {
            y = this.drawStepCard(ctx, w, s, y, step);
        }

        // ═══════ 每日任务 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🎯 每日任务（每日最多460金币）');
        y = this.drawInfoCard(ctx, w, s, y, '📋 5个每日任务详情',
            '每天0点自动刷新，完成后点击领取按钮：',
            [
                '每日登录：+100金币（打开游戏即触发）',
                '完成交易：+50金币（完成至少1笔买入或卖出）',
                '关注行情：+30金币（进入行情中心查看行情3次）',
                '学习知识：+80金币（在知识考核中回答至少1道题）',
                '盈利目标：+200金币（当日总资产收益率超过 +2%）',
                '盈利任务基于实时总资产计算，持仓浮盈也计入'
            ]);

        // ═══════ 段位任务 ═══════
        y = this.drawInfoCard(ctx, w, s, y, '📌 段位进阶任务',
            '段位任务随你的段位自动升级，完成后奖励更丰厚：',
            [
                '交易达人：完成10/50/100笔交易（奖励200~2000金币）',
                '盈利挑战：累计盈利率达10%/30%/60%（奖励300~3000金币）',
                '胜率提升：交易胜率达50%/60%/70%（奖励200~2000金币）',
                '段位任务完成后需手动点击领取，奖励入账金币账户'
            ]);

        // ═══════ 成就系统 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🏆 成就系统（一次性大额奖励）');
        y = this.drawInfoCard(ctx, w, s, y, '🎖️ 交易类成就',
            '达成交易里程碑自动解锁，奖励一次性发放：',
            [
                '初露锋芒：首次完成交易 → +100金币',
                '小试牛刀：累计完成10笔交易 → +200金币',
                '交易老手：累计完成100笔交易 → +1000金币',
                '首战告捷：首次实现盈利 → +150金币',
                '连胜将军：连续7天盈利 → +500金币',
                '长期主义：持有同一股票超30天 → +300金币',
                '分散投资：同时持有5只股票 → +400金币'
            ]);
        y = this.drawInfoCard(ctx, w, s, y, '📚 学习与段位成就',
            '知识考核和段位晋升各有独立奖励：',
            [
                '通过青铜考核 → +300金币',
                '通过白银考核 → +500金币',
                '通过黄金考核 → +800金币',
                '通过铂金考核 → +1200金币',
                '晋升白银段位 → +500金币',
                '晋升黄金段位 → +800金币',
                '晋升铂金段位 → +1500金币'
            ]);
        y = this.drawInfoCard(ctx, w, s, y, '⚔️ PK对战成就',
            'PK赛获胜也有专项奖励：',
            [
                '初战告捷：首次PK获胜 → +500金币',
                '常胜将军：PK连胜5场 → +2000金币',
                '邀请达人：成功邀请3位好友 → +300金币'
            ]);

        // ═══════ 金币获取汇总 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🪙 金币获取汇总');
        y = this.drawInfoCard(ctx, w, s, y, '💰 快速攒到1000金币（开通白银VIP）',
            '当前账户金币为0？以下是最快路线：',
            [
                '第1天：完成全部5个每日任务 → +460金币',
                '同时解锁「初露锋芒」成就 → +100金币（首次交易）',
                '同时解锁「首战告捷」成就 → +150金币（如果盈利）',
                '第1天合计可达 ~710金币',
                '第2天：再做任务 → +460金币，累计超1000金币',
                '加速方式：多笔交易解锁更多成就，通过知识考核'
            ]);

        // ═══════ VIP会员 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '👑 VIP会员体系');
        y = this.drawInfoCard(ctx, w, s, y, '🎖️ 4个会员等级（金币购买，30天有效）',
            '会员全部用游戏金币购买，不需要人民币：',
            [
                '免费版：手续费0.1%，每日PK 3次，无每日金币',
                '白银VIP（1,000金币/30天）：手续费0%，PK不限次',
                '黄金VIP（5,000金币/30天）：+每日50金币福利',
                '钻石VIP（20,000金币/30天）：+每日500金币福利',
                '会员到期后自动回到免费版，不影响已有资产',
                '在首页点击「👑 VIP会员」卡片即可查看和购买'
            ]);

        // ═══════ 段位系统 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '📈 段位系统');
        y = this.drawInfoCard(ctx, w, s, y, '🏅 7个段位全解析',
            '从青铜到股神，每个段位对应不同的股票池和功能：',
            [
                '🥉 青铜（起步）：5只科技股，市价单，10万初始资金',
                '🥈 白银（+10%收益）：10只股票，解锁限价单',
                '🥇 黄金（+30%收益）：20只股票，解锁止损止盈',
                '💎 铂金（+60%收益）：30只股票，解锁融资融券',
                '👑 钻石（+100%收益）：解锁衍生品交易',
                '🏆 大师（+200%收益）：解锁量化策略',
                '⭐ 股神（+500%收益）：专属称号，顶级玩家'
            ]);
        y = this.drawInfoCard(ctx, w, s, y, '⬆️ 晋升机制',
            '满足条件后会开启晋级赛窗口：',
            [
                '晋升条件：达到对应累计收益率 + 完成足够笔数交易',
                '晋级赛：7天内与虚拟对手比拼收益，胜者晋升',
                '段位晋升看「累计收益率」，不是看当前账户余额',
                '亏损不会降段，只要累计盈利达标就可晋级'
            ]);

        // ═══════ 交易系统 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '💹 交易系统');
        y = this.drawInfoCard(ctx, w, s, y, '📑 订单类型说明',
            '随段位逐步解锁更多交易方式：',
            [
                '市价单（青铜解锁）：立即按当前价成交，最简单',
                '限价单（白银解锁）：设定价格，到达后自动成交',
                '止损单（黄金解锁）：跌破设定价自动卖出，防止大亏',
                '止盈单（黄金解锁）：涨到设定价自动卖出，锁定利润',
                '最小交易单位：1手 = 100股',
                '手续费：免费版0.1%，白银及以上VIP会员0%'
            ]);
        y = this.drawInfoCard(ctx, w, s, y, '📊 5大板块特性',
            '不同板块波动幅度不同，选适合自己的：',
            [
                '🔵 科技板块：波动较大（±2.5%/轮），适合短线',
                '🟡 金融板块：波动较小（±1.5%/轮），稳健型',
                '🟢 消费板块：波动最小（±1.2%/轮），防御型',
                '🟠 能源板块：波动中等（±2.0%/轮），周期型',
                '🟣 医药板块：波动中等（±1.8%/轮），成长型',
                '新手建议先玩科技+消费，组合分散风险'
            ]);

        // ═══════ 知识考核 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '📚 知识考核');
        y = this.drawInfoCard(ctx, w, s, y, '🧪 考核规则',
            '每个段位有对应知识测试，通过后永久有效：',
            [
                '白银考核：K线识别、均线、量价关系',
                '黄金考核：MACD、KDJ、RSI等技术指标',
                '铂金考核：PE、PB、ROE等基本面分析',
                '每次随机抽5道题，答对4题通过（正确率≥80%）',
                '每答对1题得80金币（作为学习激励）',
                '通过考核后不可重考，一次性成就奖励另外发放'
            ]);

        // ═══════ PK对战 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '⚔️ PK对战');
        y = this.drawInfoCard(ctx, w, s, y, '🥊 PK赛规则',
            '与随机匹配的对手实时比拼投资收益：',
            [
                '免费版每天最多参加3场PK',
                '白银及以上VIP会员不限次数',
                '比拼指定时间内的投资收益率',
                '获胜方获得金币奖励，连胜有额外加成',
                '在「社交」页面点击「发起PK」即可匹配'
            ]);

        // ═══════ 新手技巧 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🧠 新手技巧');
        const tips = [
            '💡 每天做满5个任务 —— 460金币/天是最稳定的金币来源，2天就能攒够白银VIP',
            '💡 先买科技股练手 —— 青铜只能买科技板块，波动大，容易触发+2%盈利任务',
            '💡 别全仓一只 —— 分散持有2~3只，降低单股暴跌风险',
            '💡 涨了适时锁利 —— 新手建议盈利5%~10%就卖，避免追高后亏损',
            '💡 关注行情中心 —— 涨幅榜可以找到今天最强势的股票',
            '💡 知识考核边学边赚 —— 每道题答对有80金币，学知识的同时快速攒币',
            '💡 成就是隐藏宝藏 —— 首次交易+首次盈利+通过考核，第一天就能解锁数百金币'
        ];
        for (const tip of tips) {
            const tipLineCount = this.measureTextLines(ctx, tip, w - 100 * s);
            const tipLineH = 30 * s;
            const tipCardH = 20 * s + tipLineCount * tipLineH + 20 * s;
            ctx.fillStyle = Theme.colors.card;
            ctx.beginPath();
            ctx.roundRect(30 * s, y, w - 60 * s, tipCardH, 10 * s);
            ctx.fill();
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `${25 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            this.drawWrappedText(ctx, tip, 50 * s, y + 20 * s, w - 100 * s, tipLineH);
            y += tipCardH + 10 * s;
        }

        y += 30 * s;
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('📈 祝你早日晋升股神，财富自由！🎉', w / 2, y);

        y += 80 * s;
        return y;
    }

    // 辅助：计算文本在指定宽度内会换成几行
    measureTextLines(ctx, text, maxWidth) {
        const chars = text.split('');
        let line = '';
        let lineCount = 1;
        for (const char of chars) {
            const testLine = line + char;
            if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
                lineCount++;
                line = char;
            } else {
                line = testLine;
            }
        }
        return lineCount;
    }

    // ═══════ 绘制辅助方法 ═══════

    drawSectionTitle(ctx, w, s, y, title) {
        y += 20 * s;
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${32 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(title, 30 * s, y);
        y += 48 * s;
        return y;
    }

    drawStepCard(ctx, w, s, y, step) {
        const cardX = 30 * s;
        const cardW = w - 60 * s;

        // 先测量描述文字有几行
        const descLineCount = this.measureTextLines(ctx, step.desc, cardW - 115 * s);
        const descLineH = 30 * s;
        const descActualH = descLineCount * descLineH;

        // 动态卡片高度：图标区(80s) + 描述实际高度 + 上下padding
        const cardH = 90 * s + descActualH + 20 * s;

        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(cardX, y, cardW, cardH, 14 * s);
        ctx.fill();

        // 步骤编号圆圈
        const circleX = cardX + 40 * s;
        const circleY = y + 45 * s;
        const circleR = 28 * s;
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.arc(circleX, circleY, circleR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = Theme.colors.bg;
        ctx.font = `bold ${32 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(step.num, circleX, circleY);

        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`${step.icon} ${step.title}`, cardX + 85 * s, y + 20 * s);

        // 描述（可能多行）
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        this.drawWrappedText(ctx, step.desc, cardX + 85 * s, y + 58 * s, cardW - 115 * s, descLineH);

        return y + cardH + 16 * s;
    }

    drawInfoCard(ctx, w, s, y, title, subtitle, items) {
        const cardX = 30 * s;
        const cardW = w - 60 * s;
        const itemH = 36 * s;
        const padding = 28 * s;

        // 先测量副标题实际占用高度
        const subLineCount = this.measureTextLines(ctx, subtitle, cardW - 48 * s);
        const subLineH = 28 * s; // drawWrappedText 用的 lineHeight
        const subActualH = subLineCount * subLineH;

        // 动态计算卡片高度
        const titleH = 36 * s;   // 标题字体实际占用
        const cardH = padding + titleH + 12 * s + subActualH + 16 * s + items.length * itemH + padding;

        // 绘制卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(cardX, y, cardW, cardH, 14 * s);
        ctx.fill();

        let cy = y + padding;

        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(title, cardX + 24 * s, cy);
        cy += titleH + 12 * s;

        // 副标题（可能多行）
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${23 * s}px sans-serif`;
        cy = this.drawWrappedText(ctx, subtitle, cardX + 24 * s, cy, cardW - 48 * s, subLineH);
        cy += 16 * s;

        // 列表项
        for (const item of items) {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${23 * s}px sans-serif`;
            ctx.fillText('• ' + item, cardX + 32 * s, cy);
            cy += itemH;
        }

        return y + cardH + 20 * s;
    }

    drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
        ctx.textBaseline = 'top';
        const chars = text.split('');
        let line = '';
        let cy = y;

        for (let i = 0; i < chars.length; i++) {
            const testLine = line + chars[i];
            const metrics = ctx.measureText(testLine);

            if (metrics.width > maxWidth && line.length > 0) {
                ctx.fillText(line, x, cy);
                line = chars[i];
                cy += lineHeight;
            } else {
                line = testLine;
            }
        }
        if (line.length > 0) {
            ctx.fillText(line, x, cy);
        }
        return cy + lineHeight; // 返回文字结束位置的下一行
    }

    onTouchStart(x, y) {
        // 返回按钮
        for (const button of this.buttons) {
            if (button.onTouchStart(x, y)) return true;
        }
        
        this.lastTouchY = y;
        this.touchStartY = y;
        this.velocity = 0;
        return true;
    }

    onTouchMove(x, y) {
        const deltaY = y - this.lastTouchY;
        this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY - deltaY));
        this.velocity = -deltaY;
        this.lastTouchY = y;
    }

    onTouchEnd(x, y) {
        for (const button of this.buttons) {
            button.onTouchEnd(x, y);
        }
    }

    // 滚轮滚动（PC端）
    onWheel(x, y, deltaY) {
        // deltaY > 0 向下滚 → 内容上移
        this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY + deltaY));
    }

    // 键盘上下键翻页（PC端）
    onKeyDown(key) {
        const step = 60; // 每按一次滚动 60px
        if (key === 'ArrowDown') {
            this.scrollY = Math.min(this.maxScroll, this.scrollY + step);
        } else if (key === 'ArrowUp') {
            this.scrollY = Math.max(0, this.scrollY - step);
        }
    }
};

return GuideScene;

};

__modules["js/scenes/vipCenter.js"]=function(e,r){
/**
 * VIP 会员中心场景
 */

const { BaseScene, NotificationSystem } = r("js/scenes/base.js");
const Theme = r("js/ui/theme.js");
const Store = r("js/store.js");
const Config = r("js/config.js");
const Components = r("js/ui/components.js");
const VIPSystem = r("js/systems/vip.js");
const Router = r("js/router.js");
const Format = r("js/utils/format.js");

const VIPCenterScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.purchaseConfirm = null;  // 购买确认弹窗
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮
        this.addButton(20, 42, 80, 60, '←', {
            fontSize: 32,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('profile')
        });
        
        // 底部TabBar
        const tabs = [
            { icon: '🏠', name: '首页' },
            { icon: '📊', name: '行情' },
            { icon: '💹', name: '交易' },
            { icon: '💼', name: '持仓' },
            { icon: '👤', name: '我的' }
        ];
        this.tabBar = new Components.TabBar(0, h - 100 * s, w, 100 * s, tabs, {
            defaultIndex: 4,
            onChange: (index) => {
                const scenes = ['home', 'market', 'trade', 'portfolio', 'profile'];
                Router.switchTo(scenes[index]);
            }
        });
    }
    
    onEnter() {
        this.purchaseConfirm = null;
    }
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        // 标题栏
        this.renderHeader(ctx, w, s);
        
        // 当前VIP状态卡
        this.renderCurrentVIP(ctx, w, s);
        
        // VIP等级选择
        this.renderTierCards(ctx, w, s);
        
        // 每日福利按钮
        this.renderDailyBonus(ctx, w, s);
        
        // 购买确认弹窗
        if (this.purchaseConfirm) {
            this.renderPurchaseModal(ctx, w, h, s);
        }
        
        // 按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
        
        // TabBar
        this.tabBar.render(ctx);
    }
    
    renderHeader(ctx, w, s) {
        const headerH = 110 * s;
        ctx.fillStyle = Theme.colors.bgDark;
        ctx.fillRect(0, 0, w, headerH);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${38 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIP 会员中心', w / 2, 68 * s);
    }
    
    renderCurrentVIP(ctx, w, s) {
        const vip = VIPSystem.getCurrentVIP();
        const x = 25 * s;
        const y = 125 * s;
        const cardW = w - 50 * s;
        const cardH = 180 * s;
        
        // 卡片背景（渐变色按VIP等级）
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 16 * s);
        ctx.fill();
        
        // 顶部色条
        ctx.fillStyle = vip.color;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, 6 * s, [16 * s, 16 * s, 0, 0]);
        ctx.fill();
        
        // 用户头像区域
        ctx.font = `${56 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(vip.icon, x + 30 * s, y + 55 * s);
        
        // 等级名称
        ctx.fillStyle = vip.color;
        ctx.font = `bold ${32 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(
            vip.isActive ? `${vip.name}会员` : (vip.level > 0 ? `${vip.name} 已过期` : vip.name),
            x + 110 * s,
            y + 45 * s
        );
        
        // 剩余天数/状态
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        if (vip.isActive) {
            ctx.fillText(`剩余 ${vip.remainingDays} 天`, x + 110 * s, y + 78 * s);
        } else if (vip.level > 0) {
            ctx.fillText('已过期，续费享特权', x + 110 * s, y + 78 * s);
        } else {
            ctx.fillText('开通VIP，解锁更多特权', x + 110 * s, y + 78 * s);
        }
        
        // 金币余额
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(`🪙 ${Format.money(Store.player.gold || 0)}`, x + cardW - 30 * s, y + 55 * s);
        
        // 权益标签行
        const benefitY = y + 115 * s;
        ctx.font = `${22 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        
        const benefits = vip.benefits || [];
        const maxShow = 4;
        for (let i = 0; i < Math.min(benefits.length, maxShow); i++) {
            const bx = x + 30 * s + (i % 2) * 320 * s;
            const by = benefitY + Math.floor(i / 2) * 28 * s;
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.fillText(`✓ ${benefits[i]}`, bx, by);
        }
    }
    
    renderTierCards(ctx, w, s) {
        const tiers = VIPSystem.getAllTiers();
        const startX = 25 * s;
        let y = 325 * s;
        
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${30 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('选择会员等级', startX, y);
        y += 45 * s;
        
        for (let i = 0; i < tiers.length; i++) {
            const tier = tiers[i];
            const rowH = tier.level === 0 ? 70 * s : 110 * s;
            const cardW = w - 50 * s;
            
            // 跳过免费用户在列表中的大卡片（只在currentVIP里展示）
            if (tier.level === 0) {
                y += 12 * s;
                continue;
            }
            
            // 卡片背景
            ctx.fillStyle = Theme.colors.card;
            ctx.beginPath();
            ctx.roundRect(startX, y, cardW, rowH, 14 * s);
            ctx.fill();
            
            // 是否为当前等级
            if (tier.isCurrent) {
                ctx.strokeStyle = tier.color;
                ctx.lineWidth = 2 * s;
                ctx.stroke();
            }
            
            // 图标
            ctx.font = `${44 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(tier.icon, startX + 25 * s, y + rowH / 2);
            
            // 名称
            ctx.fillStyle = tier.color;
            ctx.font = `bold ${30 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.fillText(tier.name, startX + 85 * s, y + 28 * s);
            
            // 价格
            ctx.fillStyle = Theme.colors.primary;
            ctx.font = `${26 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.fillText(`🪙 ${Format.money(tier.price)} / ${tier.duration}天`, startX + 85 * s, y + 58 * s);
            
            // 权益简述
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${22 * s}px sans-serif`;
            ctx.textAlign = 'left';
            const shortBenefits = tier.benefits.slice(0, 3).join(' · ');
            ctx.fillText(shortBenefits, startX + 85 * s, y + 85 * s);
            
            // 按钮
            const btnX = startX + cardW - 156 * s;
            const btnY = y + rowH / 2;
            
            if (tier.isCurrent) {
                // 续费按钮
                ctx.fillStyle = tier.color;
                ctx.globalAlpha = 0.2;
            } else {
                ctx.fillStyle = tier.color;
                ctx.globalAlpha = 1;
            }
            ctx.beginPath();
            ctx.roundRect(btnX, btnY - 24 * s, 128 * s, 48 * s, 10 * s);
            ctx.fill();
            ctx.globalAlpha = 1;
            
            ctx.fillStyle = tier.isCurrent ? tier.color : Theme.colors.bg;
            ctx.font = `bold ${28 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(tier.isCurrent ? '续费' : '开通', btnX + 64 * s, btnY);
            
            y += rowH + 14 * s;
        }
        
        // 存储点击区域
        this.tierRects = [];
        y = 370 * s;
        for (let i = 0; i < tiers.length; i++) {
            const tier = tiers[i];
            if (tier.level === 0) { y += 12 * s; continue; }
            const rowH = 110 * s;
            this.tierRects.push({
                x: startX,
                y: y,
                width: w - 50 * s,
                height: rowH,
                level: tier.level
            });
            y += rowH + 14 * s;
        }
    }
    
    renderDailyBonus(ctx, w, s) {
        const vip = VIPSystem.getCurrentVIP();
        if (!vip.isActive || vip.dailyGoldBonus <= 0) return;
        
        const x = 25 * s;
        const y = VIPSystem.getAllTiers().filter(t => t.level > 0).length * 124 * s + 380 * s;
        const cardW = w - 50 * s;
        const cardH = 80 * s;
        
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 14 * s);
        ctx.fill();
        
        const isClaimed = VIPSystem.isDailyClaimed();
        
        ctx.font = `${36 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('🎁', x + 25 * s, y + cardH / 2);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(`每日VIP福利`, x + 80 * s, y + 26 * s);
        
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText(`+${vip.dailyGoldBonus}金币/天`, x + 80 * s, y + 54 * s);
        
        // 领取按钮
        const btnX = x + cardW - 166 * s;
        const btnY = y + cardH / 2;
        
        if (isClaimed) {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `bold ${26 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('已领取', btnX + 66 * s, btnY);
        } else {
            ctx.fillStyle = Theme.colors.primary;
            ctx.beginPath();
            ctx.roundRect(btnX, btnY - 22 * s, 138 * s, 44 * s, 8 * s);
            ctx.fill();
            
            ctx.fillStyle = Theme.colors.bg;
            ctx.font = `bold ${26 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('领取', btnX + 72 * s, btnY);
        }
        
        this.dailyBonusRect = {
            x: btnX, y: btnY - 22 * s, width: 138 * s, height: 44 * s
        };
    }
    
    renderPurchaseModal(ctx, w, h, s) {
        // 半透明遮罩
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(0, 0, w, h);
        
        const modalW = 560 * s;
        const modalH = 360 * s;
        const modalX = (w - modalW) / 2;
        const modalY = (h - modalH) / 2;
        
        const tier = this.purchaseConfirm;
        
        // 弹窗背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(modalX, modalY, modalW, modalH, 20 * s);
        ctx.fill();
        
        // 标题
        ctx.fillStyle = tier.color;
        ctx.font = `${46 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tier.icon, modalX + modalW / 2, modalY + 50 * s);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${34 * s}px sans-serif`;
        ctx.fillText(`开通 ${tier.name}`, modalX + modalW / 2, modalY + 100 * s);
        
        // 价格
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${36 * s}px sans-serif`;
        ctx.fillText(`🪙 ${Format.money(tier.price)}`, modalX + modalW / 2, modalY + 150 * s);
        
        // 权益
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        const benefitText = tier.benefits.slice(0, 4).join(' · ');
        ctx.fillText(benefitText, modalX + modalW / 2, modalY + 192 * s);
        
        // 金币余额
        const goldEnough = (Store.player.gold || 0) >= tier.price;
        ctx.fillStyle = goldEnough ? Theme.colors.textSecondary : Theme.colors.down;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText(`当前金币: 🪙 ${Format.money(Store.player.gold || 0)}`, modalX + modalW / 2, modalY + 228 * s);
        
        // 确认按钮
        const btnW = 220 * s;
        const btnH = 56 * s;
        const btnX = modalX + (modalW - btnW * 2 - 20 * s) / 2;
        const btnY = modalY + 270 * s;
        
        // 取消
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.roundRect(btnX, btnY, btnW, btnH, 12 * s);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('取消', btnX + btnW / 2, btnY + btnH / 2);
        
        this.modalCancelRect = { x: btnX, y: btnY, width: btnW, height: btnH };
        
        // 确认
        const btnX2 = btnX + btnW + 20 * s;
        ctx.fillStyle = goldEnough ? tier.color : Theme.colors.textSecondary;
        ctx.beginPath();
        ctx.roundRect(btnX2, btnY, btnW, btnH, 12 * s);
        ctx.fill();
        
        ctx.fillStyle = Theme.colors.bg;
        ctx.textAlign = 'center';
        ctx.fillText(goldEnough ? '确认开通' : '金币不足', btnX2 + btnW / 2, btnY + btnH / 2);
        
        this.modalConfirmRect = { x: btnX2, y: btnY, width: btnW, height: btnH, level: tier.level, canBuy: goldEnough };
    }
    
    // ===== 触摸处理 =====
    
    onTouchStart(x, y) {
        // 购买确认弹窗（优先级最高）
        if (this.purchaseConfirm) {
            if (this.modalCancelRect &&
                x >= this.modalCancelRect.x && x <= this.modalCancelRect.x + this.modalCancelRect.width &&
                y >= this.modalCancelRect.y && y <= this.modalCancelRect.y + this.modalCancelRect.height) {
                this.purchaseConfirm = null;
                return true;
            }
            if (this.modalConfirmRect &&
                x >= this.modalConfirmRect.x && x <= this.modalConfirmRect.x + this.modalConfirmRect.width &&
                y >= this.modalConfirmRect.y && y <= this.modalConfirmRect.y + this.modalConfirmRect.height) {
                if (this.modalConfirmRect.canBuy) {
                    this.doPurchase(this.modalConfirmRect.level);
                } else {
                    NotificationSystem.show('金币不足，通过交易/任务赚取金币吧！', 'warning', 2500);
                }
                this.purchaseConfirm = null;
                return true;
            }
            // 弹窗外点击关闭
            return true;
        }
        
        // 按钮
        if (super.onTouchStart(x, y)) return true;
        
        // TabBar
        if (this.tabBar && this.tabBar.onTouchStart(x, y)) return true;
        
        // 等级卡片点击
        if (this.tierRects) {
            for (const rect of this.tierRects) {
                if (x >= rect.x && x <= rect.x + rect.width &&
                    y >= rect.y && y <= rect.y + rect.height) {
                    this.showPurchaseConfirm(rect.level);
                    return true;
                }
            }
        }
        
        // 每日福利点击
        if (this.dailyBonusRect &&
            x >= this.dailyBonusRect.x && x <= this.dailyBonusRect.x + this.dailyBonusRect.width &&
            y >= this.dailyBonusRect.y && y <= this.dailyBonusRect.y + this.dailyBonusRect.height) {
            if (!VIPSystem.isDailyClaimed()) {
                const result = VIPSystem.claimDailyBonus();
                if (result.success) {
                    NotificationSystem.show(result.message, 'success', 2000);
                }
            }
            return true;
        }
        
        return false;
    }
    
    showPurchaseConfirm(level) {
        const tiers = VIPSystem.getAllTiers();
        this.purchaseConfirm = tiers.find(t => t.level === level) || tiers[1];
    }
    
    doPurchase(level) {
        const result = VIPSystem.purchase(level);
        if (result.success) {
            NotificationSystem.show(result.message, 'success', 2500);
        } else {
            NotificationSystem.show(result.message, 'error', 2000);
        }
    }
};

return VIPCenterScene;

};

__modules["game.js"]=function(e,r){
/**
 * 大师之路 - HTML5 Web 游戏入口
 * Master's Path - HTML5 Web Game
 */

// 引入配置和主题
const Config = r("js/config.js");
const Theme = r("js/ui/theme.js");
const Store = r("js/store.js");
const Router = r("js/router.js");
const Format = r("js/utils/format.js");
const Storage = r("js/utils/storage.js");
const Cloud = r("js/utils/cloud.js");
const MathUtils = r("js/utils/math.js");
const Components = r("js/ui/components.js");
const Animations = r("js/ui/animations.js");

// 股票数据
const StockData = r("js/stocks/data.js");
const MarketEngine = r("js/stocks/engine.js");

// 系统
const TradingSystem = r("js/systems/trading.js");
const RankSystem = r("js/systems/rank.js");
const TaskSystem = r("js/systems/task.js");
const AchievementSystem = r("js/systems/achievement.js");
const QuizSystem = r("js/systems/quiz.js");
const SocialSystem = r("js/systems/social.js");
const NewsSystem = r("js/systems/news.js");

// 场景
const { NotificationSystem, BaseScene } = r("js/scenes/base.js");
const BootScene = r("js/scenes/boot.js");
const HomeScene = r("js/scenes/home.js");
const MarketScene = r("js/scenes/market.js");
const TradeScene = r("js/scenes/trade.js");
const PortfolioScene = r("js/scenes/portfolio.js");
const RankCenterScene = r("js/scenes/rankCenter.js");
const TaskCenterScene = r("js/scenes/taskCenter.js");
const QuizScene = r("js/scenes/quizScene.js");
const LeaderboardScene = r("js/scenes/leaderboard.js");
const ProfileScene = r("js/scenes/profile.js");
const GuideScene = r("js/scenes/guide.js");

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
            const VIPCenterScene = r("js/scenes/vipCenter.js");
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

return Game;

};

__require("game.js");
})();