/**
 * 社交系统 - 排行榜和好友
 */

const Store = require('../store.js');
const RankSystem = require('./rank.js');
const Cloud = require('../utils/cloud.js');
const AchievementSystem = require('./achievement.js');
const VIPSystem = require('./vip.js');
const { NotificationSystem } = require('../scenes/base.js');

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

module.exports = SocialSystem;
