/**
 * 全局状态管理
 */

const Storage = require('./utils/storage.js');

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
        const Config = require('./config.js');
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
        const Config = require('./config.js');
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

module.exports = Store;
