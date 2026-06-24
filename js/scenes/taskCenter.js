/**
 * 任务中心场景
 */
const { BaseScene } = require('./base.js');
const Theme = require('../ui/theme.js');
const Components = require('../ui/components.js');
const Router = require('../router.js');
const TaskSystem = require('../systems/task.js');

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

module.exports = TaskCenterScene;
