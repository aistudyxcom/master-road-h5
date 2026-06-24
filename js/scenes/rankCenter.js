/**
 * 段位中心场景
 */
const { BaseScene, NotificationSystem } = require('./base.js');
const Theme = require('../ui/theme.js');
const Store = require('../store.js');
const Components = require('../ui/components.js');
const Router = require('../router.js');
const Config = require('../config.js');
const Format = require('../utils/format.js');
const RankSystem = require('../systems/rank.js');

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

module.exports = RankCenterScene;
