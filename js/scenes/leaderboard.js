/**
 * 排行榜场景
 */
const { BaseScene } = require('./base.js');
const Theme = require('../ui/theme.js');
const Components = require('../ui/components.js');
const Router = require('../router.js');
const Format = require('../utils/format.js');
const Store = require('../store.js');
const SocialSystem = require('../systems/social.js');
const RankSystem = require('../systems/rank.js');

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

module.exports = LeaderboardScene;
