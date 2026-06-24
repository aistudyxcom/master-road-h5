/**
 * VIP 会员系统
 * 管理会员购买、激活、过期、每日福利等核心逻辑
 */

const Store = require('../store.js');
const Config = require('../config.js');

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

module.exports = VIPSystem;
