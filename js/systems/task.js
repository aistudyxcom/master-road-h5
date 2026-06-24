/**
 * 任务系统
 */

const Store = require('../store.js');
const Config = require('../config.js');
const RankSystem = require('./rank.js');
const { NotificationSystem } = require('../scenes/base.js');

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

module.exports = TaskSystem;
