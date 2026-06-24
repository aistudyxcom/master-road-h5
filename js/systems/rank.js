/**
 * 段位系统
 */

const Store = require('../store.js');
const Config = require('../config.js');
const AchievementSystem = require('./achievement.js');
const { NotificationSystem } = require('../scenes/base.js');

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

module.exports = RankSystem;
