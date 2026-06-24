/**
 * 成就系统
 */

const Store = require('../store.js');
const Config = require('../config.js');
const RankSystem = require('./rank.js');
const { NotificationSystem } = require('../scenes/base.js');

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

module.exports = AchievementSystem;
