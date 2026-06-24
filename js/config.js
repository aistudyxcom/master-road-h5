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
module.exports = Config;
