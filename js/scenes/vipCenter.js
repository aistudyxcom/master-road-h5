/**
 * VIP 会员中心场景
 */

const { BaseScene, NotificationSystem } = require('./base.js');
const Theme = require('../ui/theme.js');
const Store = require('../store.js');
const Config = require('../config.js');
const Components = require('../ui/components.js');
const VIPSystem = require('../systems/vip.js');
const Router = require('../router.js');
const Format = require('../utils/format.js');

const VIPCenterScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.purchaseConfirm = null;  // 购买确认弹窗
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮
        this.addButton(20, 42, 80, 60, '←', {
            fontSize: 32,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('profile')
        });
        
        // 底部TabBar
        const tabs = [
            { icon: '🏠', name: '首页' },
            { icon: '📊', name: '行情' },
            { icon: '💹', name: '交易' },
            { icon: '💼', name: '持仓' },
            { icon: '👤', name: '我的' }
        ];
        this.tabBar = new Components.TabBar(0, h - 100 * s, w, 100 * s, tabs, {
            defaultIndex: 4,
            onChange: (index) => {
                const scenes = ['home', 'market', 'trade', 'portfolio', 'profile'];
                Router.switchTo(scenes[index]);
            }
        });
    }
    
    onEnter() {
        this.purchaseConfirm = null;
    }
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        // 标题栏
        this.renderHeader(ctx, w, s);
        
        // 当前VIP状态卡
        this.renderCurrentVIP(ctx, w, s);
        
        // VIP等级选择
        this.renderTierCards(ctx, w, s);
        
        // 每日福利按钮
        this.renderDailyBonus(ctx, w, s);
        
        // 购买确认弹窗
        if (this.purchaseConfirm) {
            this.renderPurchaseModal(ctx, w, h, s);
        }
        
        // 按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
        
        // TabBar
        this.tabBar.render(ctx);
    }
    
    renderHeader(ctx, w, s) {
        const headerH = 110 * s;
        ctx.fillStyle = Theme.colors.bgDark;
        ctx.fillRect(0, 0, w, headerH);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${38 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIP 会员中心', w / 2, 68 * s);
    }
    
    renderCurrentVIP(ctx, w, s) {
        const vip = VIPSystem.getCurrentVIP();
        const x = 25 * s;
        const y = 125 * s;
        const cardW = w - 50 * s;
        const cardH = 180 * s;
        
        // 卡片背景（渐变色按VIP等级）
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 16 * s);
        ctx.fill();
        
        // 顶部色条
        ctx.fillStyle = vip.color;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, 6 * s, [16 * s, 16 * s, 0, 0]);
        ctx.fill();
        
        // 用户头像区域
        ctx.font = `${56 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(vip.icon, x + 30 * s, y + 55 * s);
        
        // 等级名称
        ctx.fillStyle = vip.color;
        ctx.font = `bold ${32 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(
            vip.isActive ? `${vip.name}会员` : (vip.level > 0 ? `${vip.name} 已过期` : vip.name),
            x + 110 * s,
            y + 45 * s
        );
        
        // 剩余天数/状态
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        if (vip.isActive) {
            ctx.fillText(`剩余 ${vip.remainingDays} 天`, x + 110 * s, y + 78 * s);
        } else if (vip.level > 0) {
            ctx.fillText('已过期，续费享特权', x + 110 * s, y + 78 * s);
        } else {
            ctx.fillText('开通VIP，解锁更多特权', x + 110 * s, y + 78 * s);
        }
        
        // 金币余额
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(`🪙 ${Format.money(Store.player.gold || 0)}`, x + cardW - 30 * s, y + 55 * s);
        
        // 权益标签行
        const benefitY = y + 115 * s;
        ctx.font = `${22 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        
        const benefits = vip.benefits || [];
        const maxShow = 4;
        for (let i = 0; i < Math.min(benefits.length, maxShow); i++) {
            const bx = x + 30 * s + (i % 2) * 320 * s;
            const by = benefitY + Math.floor(i / 2) * 28 * s;
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.fillText(`✓ ${benefits[i]}`, bx, by);
        }
    }
    
    renderTierCards(ctx, w, s) {
        const tiers = VIPSystem.getAllTiers();
        const startX = 25 * s;
        let y = 325 * s;
        
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${30 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('选择会员等级', startX, y);
        y += 45 * s;
        
        for (let i = 0; i < tiers.length; i++) {
            const tier = tiers[i];
            const rowH = tier.level === 0 ? 70 * s : 110 * s;
            const cardW = w - 50 * s;
            
            // 跳过免费用户在列表中的大卡片（只在currentVIP里展示）
            if (tier.level === 0) {
                y += 12 * s;
                continue;
            }
            
            // 卡片背景
            ctx.fillStyle = Theme.colors.card;
            ctx.beginPath();
            ctx.roundRect(startX, y, cardW, rowH, 14 * s);
            ctx.fill();
            
            // 是否为当前等级
            if (tier.isCurrent) {
                ctx.strokeStyle = tier.color;
                ctx.lineWidth = 2 * s;
                ctx.stroke();
            }
            
            // 图标
            ctx.font = `${44 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(tier.icon, startX + 25 * s, y + rowH / 2);
            
            // 名称
            ctx.fillStyle = tier.color;
            ctx.font = `bold ${30 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.fillText(tier.name, startX + 85 * s, y + 28 * s);
            
            // 价格
            ctx.fillStyle = Theme.colors.primary;
            ctx.font = `${26 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.fillText(`🪙 ${Format.money(tier.price)} / ${tier.duration}天`, startX + 85 * s, y + 58 * s);
            
            // 权益简述
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${22 * s}px sans-serif`;
            ctx.textAlign = 'left';
            const shortBenefits = tier.benefits.slice(0, 3).join(' · ');
            ctx.fillText(shortBenefits, startX + 85 * s, y + 85 * s);
            
            // 按钮
            const btnX = startX + cardW - 156 * s;
            const btnY = y + rowH / 2;
            
            if (tier.isCurrent) {
                // 续费按钮
                ctx.fillStyle = tier.color;
                ctx.globalAlpha = 0.2;
            } else {
                ctx.fillStyle = tier.color;
                ctx.globalAlpha = 1;
            }
            ctx.beginPath();
            ctx.roundRect(btnX, btnY - 24 * s, 128 * s, 48 * s, 10 * s);
            ctx.fill();
            ctx.globalAlpha = 1;
            
            ctx.fillStyle = tier.isCurrent ? tier.color : Theme.colors.bg;
            ctx.font = `bold ${28 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(tier.isCurrent ? '续费' : '开通', btnX + 64 * s, btnY);
            
            y += rowH + 14 * s;
        }
        
        // 存储点击区域
        this.tierRects = [];
        y = 370 * s;
        for (let i = 0; i < tiers.length; i++) {
            const tier = tiers[i];
            if (tier.level === 0) { y += 12 * s; continue; }
            const rowH = 110 * s;
            this.tierRects.push({
                x: startX,
                y: y,
                width: w - 50 * s,
                height: rowH,
                level: tier.level
            });
            y += rowH + 14 * s;
        }
    }
    
    renderDailyBonus(ctx, w, s) {
        const vip = VIPSystem.getCurrentVIP();
        if (!vip.isActive || vip.dailyGoldBonus <= 0) return;
        
        const x = 25 * s;
        const y = VIPSystem.getAllTiers().filter(t => t.level > 0).length * 124 * s + 380 * s;
        const cardW = w - 50 * s;
        const cardH = 80 * s;
        
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 14 * s);
        ctx.fill();
        
        const isClaimed = VIPSystem.isDailyClaimed();
        
        ctx.font = `${36 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('🎁', x + 25 * s, y + cardH / 2);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(`每日VIP福利`, x + 80 * s, y + 26 * s);
        
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText(`+${vip.dailyGoldBonus}金币/天`, x + 80 * s, y + 54 * s);
        
        // 领取按钮
        const btnX = x + cardW - 166 * s;
        const btnY = y + cardH / 2;
        
        if (isClaimed) {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `bold ${26 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('已领取', btnX + 66 * s, btnY);
        } else {
            ctx.fillStyle = Theme.colors.primary;
            ctx.beginPath();
            ctx.roundRect(btnX, btnY - 22 * s, 138 * s, 44 * s, 8 * s);
            ctx.fill();
            
            ctx.fillStyle = Theme.colors.bg;
            ctx.font = `bold ${26 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('领取', btnX + 72 * s, btnY);
        }
        
        this.dailyBonusRect = {
            x: btnX, y: btnY - 22 * s, width: 138 * s, height: 44 * s
        };
    }
    
    renderPurchaseModal(ctx, w, h, s) {
        // 半透明遮罩
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(0, 0, w, h);
        
        const modalW = 560 * s;
        const modalH = 360 * s;
        const modalX = (w - modalW) / 2;
        const modalY = (h - modalH) / 2;
        
        const tier = this.purchaseConfirm;
        
        // 弹窗背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(modalX, modalY, modalW, modalH, 20 * s);
        ctx.fill();
        
        // 标题
        ctx.fillStyle = tier.color;
        ctx.font = `${46 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tier.icon, modalX + modalW / 2, modalY + 50 * s);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${34 * s}px sans-serif`;
        ctx.fillText(`开通 ${tier.name}`, modalX + modalW / 2, modalY + 100 * s);
        
        // 价格
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${36 * s}px sans-serif`;
        ctx.fillText(`🪙 ${Format.money(tier.price)}`, modalX + modalW / 2, modalY + 150 * s);
        
        // 权益
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${26 * s}px sans-serif`;
        const benefitText = tier.benefits.slice(0, 4).join(' · ');
        ctx.fillText(benefitText, modalX + modalW / 2, modalY + 192 * s);
        
        // 金币余额
        const goldEnough = (Store.player.gold || 0) >= tier.price;
        ctx.fillStyle = goldEnough ? Theme.colors.textSecondary : Theme.colors.down;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText(`当前金币: 🪙 ${Format.money(Store.player.gold || 0)}`, modalX + modalW / 2, modalY + 228 * s);
        
        // 确认按钮
        const btnW = 220 * s;
        const btnH = 56 * s;
        const btnX = modalX + (modalW - btnW * 2 - 20 * s) / 2;
        const btnY = modalY + 270 * s;
        
        // 取消
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.roundRect(btnX, btnY, btnW, btnH, 12 * s);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('取消', btnX + btnW / 2, btnY + btnH / 2);
        
        this.modalCancelRect = { x: btnX, y: btnY, width: btnW, height: btnH };
        
        // 确认
        const btnX2 = btnX + btnW + 20 * s;
        ctx.fillStyle = goldEnough ? tier.color : Theme.colors.textSecondary;
        ctx.beginPath();
        ctx.roundRect(btnX2, btnY, btnW, btnH, 12 * s);
        ctx.fill();
        
        ctx.fillStyle = Theme.colors.bg;
        ctx.textAlign = 'center';
        ctx.fillText(goldEnough ? '确认开通' : '金币不足', btnX2 + btnW / 2, btnY + btnH / 2);
        
        this.modalConfirmRect = { x: btnX2, y: btnY, width: btnW, height: btnH, level: tier.level, canBuy: goldEnough };
    }
    
    // ===== 触摸处理 =====
    
    onTouchStart(x, y) {
        // 购买确认弹窗（优先级最高）
        if (this.purchaseConfirm) {
            if (this.modalCancelRect &&
                x >= this.modalCancelRect.x && x <= this.modalCancelRect.x + this.modalCancelRect.width &&
                y >= this.modalCancelRect.y && y <= this.modalCancelRect.y + this.modalCancelRect.height) {
                this.purchaseConfirm = null;
                return true;
            }
            if (this.modalConfirmRect &&
                x >= this.modalConfirmRect.x && x <= this.modalConfirmRect.x + this.modalConfirmRect.width &&
                y >= this.modalConfirmRect.y && y <= this.modalConfirmRect.y + this.modalConfirmRect.height) {
                if (this.modalConfirmRect.canBuy) {
                    this.doPurchase(this.modalConfirmRect.level);
                } else {
                    NotificationSystem.show('金币不足，通过交易/任务赚取金币吧！', 'warning', 2500);
                }
                this.purchaseConfirm = null;
                return true;
            }
            // 弹窗外点击关闭
            return true;
        }
        
        // 按钮
        if (super.onTouchStart(x, y)) return true;
        
        // TabBar
        if (this.tabBar && this.tabBar.onTouchStart(x, y)) return true;
        
        // 等级卡片点击
        if (this.tierRects) {
            for (const rect of this.tierRects) {
                if (x >= rect.x && x <= rect.x + rect.width &&
                    y >= rect.y && y <= rect.y + rect.height) {
                    this.showPurchaseConfirm(rect.level);
                    return true;
                }
            }
        }
        
        // 每日福利点击
        if (this.dailyBonusRect &&
            x >= this.dailyBonusRect.x && x <= this.dailyBonusRect.x + this.dailyBonusRect.width &&
            y >= this.dailyBonusRect.y && y <= this.dailyBonusRect.y + this.dailyBonusRect.height) {
            if (!VIPSystem.isDailyClaimed()) {
                const result = VIPSystem.claimDailyBonus();
                if (result.success) {
                    NotificationSystem.show(result.message, 'success', 2000);
                }
            }
            return true;
        }
        
        return false;
    }
    
    showPurchaseConfirm(level) {
        const tiers = VIPSystem.getAllTiers();
        this.purchaseConfirm = tiers.find(t => t.level === level) || tiers[1];
    }
    
    doPurchase(level) {
        const result = VIPSystem.purchase(level);
        if (result.success) {
            NotificationSystem.show(result.message, 'success', 2500);
        } else {
            NotificationSystem.show(result.message, 'error', 2000);
        }
    }
};

module.exports = VIPCenterScene;
