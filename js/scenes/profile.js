/**
 * 个人中心场景
 */
const { BaseScene } = require('./base.js');
const Theme = require('../ui/theme.js');
const Components = require('../ui/components.js');
const Router = require('../router.js');
const Format = require('../utils/format.js');
const Store = require('../store.js');
const RankSystem = require('../systems/rank.js');
const AchievementSystem = require('../systems/achievement.js');
const TradingSystem = require('../systems/trading.js');
const SocialSystem = require('../systems/social.js');

// ========== 可滚动信息面板 ==========
class InfoPanel {
    constructor() {
        this.visible = false;
        this.title = '';
        this.lines = [];
        this.scrollY = 0;
        this.maxScroll = 0;
        this.lastTouchY = 0;
        this.isScrolling = false;
        this.touchStartY = 0;
        this.lineHeight = 36;
        this.panelX = 30;
        this.panelY = 120;
        this.panelW = 0;
        this.panelH = 0;
        this.headerH = 60;
        this.footerH = 80;
        this.paddingTop = 20;
        this.paddingX = 30;
    }

    show(title, lines, canvasW, canvasH) {
        this.visible = true;
        this.title = title;
        this.lines = lines;
        this.scrollY = 0;
        this.lastTouchY = 0;
        this.isScrolling = false;

        this.panelW = canvasW - 60;
        this.panelH = canvasH - 240;
        this.panelX = 30;
        this.panelY = 120;

        const contentH = lines.length * this.lineHeight;
        const visibleH = this.panelH - this.headerH - this.footerH - this.paddingTop;
        this.maxScroll = Math.max(0, contentH - visibleH);
    }

    hide() {
        this.visible = false;
    }

    contains(x, y) {
        return x >= this.panelX && x <= this.panelX + this.panelW &&
               y >= this.panelY && y <= this.panelY + this.panelH;
    }

    inContentArea(x, y) {
        const contentY = this.panelY + this.headerH;
        const contentH = this.panelH - this.headerH - this.footerH;
        return x >= this.panelX + 10 && x <= this.panelX + this.panelW - 10 &&
               y >= contentY && y <= contentY + contentH;
    }

    inCloseButton(x, y) {
        const btnX = this.panelX + this.panelW - 70;
        const btnY = this.panelY + 8;
        return x >= btnX && x <= btnX + 50 && y >= btnY && y <= btnY + 44;
    }

    inBottomCloseButton(x, y) {
        const btnW = 200;
        const btnH = 50;
        const btnX = this.panelX + (this.panelW - btnW) / 2;
        const btnY = this.panelY + this.panelH - this.footerH + (this.footerH - btnH) / 2;
        return x >= btnX && x <= btnX + btnW && y >= btnY && y <= btnY + btnH;
    }

    onTouchStart(x, y) {
        if (!this.visible) return false;

        if (this.inCloseButton(x, y)) {
            this.hide();
            return true;
        }

        if (this.inBottomCloseButton(x, y)) {
            this.hide();
            return true;
        }

        if (this.inContentArea(x, y)) {
            this.isScrolling = true;
            this.touchStartY = y;
            this.lastTouchY = y;
            return true;
        }

        if (this.contains(x, y)) {
            return true;
        }

        this.hide();
        return true;
    }

    onTouchMove(x, y) {
        if (!this.visible || !this.isScrolling) return;
        const dy = y - this.lastTouchY;
        this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY - dy));
        this.lastTouchY = y;
    }

    onTouchEnd(x, y) {
        this.isScrolling = false;
    }

    render(ctx, canvasW, canvasH, s) {
        if (!this.visible) return;

        ctx.save();

        // 半透明遮罩
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.fillRect(0, 0, canvasW, canvasH);

        const x = this.panelX;
        const y = this.panelY;
        const w = this.panelW;
        const h = this.panelH;

        // 面板背景
        ctx.fillStyle = '#1a2040';
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 16);
        ctx.fill();

        // 面板边框
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // 标题
        const titleY = y + this.headerH / 2;
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${30 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.title, x + w / 2, titleY);

        // 标题底线
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 20, y + this.headerH);
        ctx.lineTo(x + w - 20, y + this.headerH);
        ctx.stroke();

        // 关闭按钮
        const closeX = x + w - 45;
        const closeY = y + 30;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.font = `${34 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✕', closeX, closeY);

        // 底线
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 20, y + h - this.footerH);
        ctx.lineTo(x + w - 20, y + h - this.footerH);
        ctx.stroke();

        // 底部关闭按钮
        const btnW = 200;
        const btnH = 50;
        const btnX = x + (w - btnW) / 2;
        const btnY = y + h - this.footerH + (this.footerH - btnH) / 2;
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.roundRect(btnX, btnY, btnW, btnH, 10);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${34 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('关 闭', btnX + btnW / 2, btnY + btnH / 2);

        // === 可滚动内容区域 ===
        const contentX = x + this.paddingX;
        const contentY = y + this.headerH + this.paddingTop;
        const contentW = w - this.paddingX * 2;
        const contentH = h - this.headerH - this.footerH - this.paddingTop;

        // 裁剪区域
        ctx.save();
        ctx.beginPath();
        ctx.rect(x + 5, contentY, w - 10, contentH);
        ctx.clip();

        // 滚动偏移
        ctx.translate(0, -this.scrollY);

        ctx.fillStyle = '#ccd6f0';
        ctx.font = `${34 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';

        for (let i = 0; i < this.lines.length; i++) {
            const line = this.lines[i];
            const lineY = contentY + i * this.lineHeight;

            // 跳过不可见的行
            if (lineY + this.lineHeight < contentY - this.scrollY) continue;
            if (lineY > contentY + contentH - this.scrollY) continue;

            // 标题行
            if (line.startsWith('##')) {
                ctx.fillStyle = Theme.colors.primary;
                ctx.font = `bold ${27 * s}px sans-serif`;
                ctx.fillText(line.replace('##', '').trim(), contentX, lineY);
                ctx.fillStyle = '#ccd6f0';
                ctx.font = `${34 * s}px sans-serif`;
            }
            // 分隔线
            else if (line === '---') {
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(contentX, lineY + this.lineHeight / 2);
                ctx.lineTo(contentX + contentW, lineY + this.lineHeight / 2);
                ctx.stroke();
            }
            // 空行
            else if (line === '') {
                // skip
            }
            // 普通行
            else {
                ctx.fillText(line, contentX, lineY);
            }
        }

        ctx.restore();

        // 滚动条
        if (this.maxScroll > 0) {
            const barH = Math.max(40, contentH * (contentH / (contentH + this.maxScroll)));
            const barY = contentY + (contentH - barH) * (this.scrollY / this.maxScroll);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.beginPath();
            ctx.roundRect(x + w - 8, barY, 4, barH, 2);
            ctx.fill();
        }

        ctx.restore();
    }
}

const ProfileScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.infoPanel = new InfoPanel();
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // TabBar
        this.setupTabBar();
        
        // 头像区域（下移避免状态栏遮挡，增高卡片防止文字被切）
        this.avatarY = 168 * s;
        
        // 统计区域（跟随头像卡片下移，卡片增高了20s）
        this.statsY = 398 * s;
        
        // 功能菜单
        this.menuItems = [
            { icon: '👑', name: 'VIP会员', action: 'vip' },
            { icon: '🏆', name: '成就', action: 'achievements' },
            { icon: '📜', name: '交易记录', action: 'history' },
            { icon: '⚔️', name: 'PK对战', action: 'pk' },
            { icon: '📤', name: '分享', action: 'share' },
            { icon: '📋', name: '隐私政策', action: 'privacy' },
            { icon: '📄', name: '用户协议', action: 'terms' },
            { icon: 'ℹ️', name: '关于', action: 'about' },
            { icon: '⚙️', name: '设置', action: 'settings' }
        ];
        
        // 菜单区域
        this.menuY = this.statsY + 180 * s;
    }
    
    setupTabBar() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        const tabs = [
            { icon: '🏠', name: '首页' },
            { icon: '📊', name: '行情' },
            { icon: '💹', name: '交易' },
            { icon: '💼', name: '持仓' },
            { icon: '👤', name: '我的' }
        ];
        
        this.tabBar = new Components.TabBar(0, h - 100 * s, w, 100 * s, tabs, {
            defaultIndex: 4,
            onChange: (index) => this.onTabChange(index)
        });
    }
    
    update(dt) {}
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        // 渲染头像区域
        this.renderAvatar(ctx, w, s);
        
        // 渲染统计区域
        this.renderStats(ctx, w, s);
        
        // 渲染功能菜单
        this.renderMenu(ctx, w, s);
        
        // TabBar
        this.tabBar.render(ctx);
        
        // 信息面板（覆盖层）
        this.infoPanel.render(ctx, w, h, s);
    }
    
    renderAvatar(ctx, w, s) {
        const y = this.avatarY;
        
        // 背景卡片（增高至 200*s 防止段位文字被切）
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(38 * s, y, w - 54 * s, 200 * s, 16 * s);
        ctx.fill();
        
        // 头像
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.arc(w / 2, y + 70 * s, 50 * s, 0, Math.PI * 2);
        ctx.fill();
        
        // 头像文字
        ctx.fillStyle = Theme.colors.bg;
        ctx.font = `bold ${39 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👤', w / 2, y + 70 * s);
        
        // 昵称（上移）
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${31 * s}px sans-serif`;
        ctx.fillText(Store.player.nickname, w / 2, y + 140 * s);

        // 段位（加大间距，原 178s → 188s，间隙从 32s 增至 48s）
        const rank = RankSystem.getCurrentRank();
        ctx.fillStyle = RankSystem.getRankColor(Store.player.level);
        ctx.font = `${31 * s}px sans-serif`;
        ctx.fillText(`${rank.icon} ${rank.name}`, w / 2, y + 188 * s);
    }
    
    renderStats(ctx, w, s) {
        const y = this.statsY;
        const stats = [
            { label: '总资产', value: Format.money(Store.player.totalAssets), color: Theme.colors.text },
            { label: '累计收益', value: Format.profit(Store.player.totalProfit), color: Store.player.totalProfit >= 0 ? Theme.colors.up : Theme.colors.down },
            { label: '胜率', value: `${(Store.player.winRate * 100).toFixed(1)}%`, color: Theme.colors.text },
            { label: '交易次数', value: Store.player.tradeCount.toString(), color: Theme.colors.text }
        ];
        
        const itemW = (w - 60 * s) / 2;
        const rowH = 72 * s;  // 每行高度（标签+值+间距）
        
        for (let i = 0; i < stats.length; i++) {
            const stat = stats[i];
            const col = i % 2;
            const row = Math.floor(i / 2);
            const cx = 42 * s + col * itemW + itemW / 2;
            const rowY = y + row * rowH;
            
            // 标签
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${26 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText(stat.label, cx, rowY);
            
            // 值
            ctx.fillStyle = stat.color;
            ctx.font = `bold ${30 * s}px sans-serif`;
            ctx.textBaseline = 'top';
            ctx.fillText(stat.value, cx, rowY + 30 * s);
        }
    }
    
    renderMenu(ctx, w, s) {
        const y = this.menuY;
        const itemH = 106 * s;  // 增大菜单项间距
        
        for (let i = 0; i < this.menuItems.length; i++) {
            const item = this.menuItems[i];
            const itemY = y + i * itemH;
            
            // 背景
            ctx.fillStyle = Theme.colors.card;
            ctx.fillRect(38 * s, itemY, w - 54 * s, itemH - 2 * s);
            
            // 图标
            ctx.font = `${34 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(item.icon, 80 * s, itemY + itemH / 2);
            
            // 名称
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `${27 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.fillText(item.name, 142 * s, itemY + itemH / 2 + 5 * s);
            
            // 箭头
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${27 * s}px sans-serif`;
            ctx.textAlign = 'right';
            ctx.fillText('>', w - 50 * s, itemY + itemH / 2 + 5 * s);
            
            // 存储位置
            item.rect = { x: 38 * s, y: itemY, width: w - 54 * s, height: itemH - 2 * s };
        }
    }
    
    onTouchStart(x, y) {
        // 信息面板优先
        if (this.infoPanel.visible) {
            return this.infoPanel.onTouchStart(x, y);
        }
        
        // 检查TabBar
        if (this.tabBar.onTouchStart(x, y)) return true;
        
        // 检查菜单项
        for (const item of this.menuItems) {
            if (item.rect && x >= item.rect.x && x <= item.rect.x + item.rect.width &&
                y >= item.rect.y && y <= item.rect.y + item.rect.height) {
                this.onMenuTap(item.action);
                return true;
            }
        }
        
        return false;
    }
    
    onTouchMove(x, y) {
        if (this.infoPanel.visible) {
            this.infoPanel.onTouchMove(x, y);
        }
    }
    
    onTouchEnd(x, y) {
        if (this.infoPanel.visible) {
            this.infoPanel.onTouchEnd(x, y);
        }
        this.tabBar.onTouchEnd(x, y);
    }
    
    onMenuTap(action) {
        switch (action) {
            case 'vip':
                Router.switchTo('vipCenter');
                break;
            case 'achievements':
                this.showAchievements();
                break;
            case 'history':
                this.showTradeHistory();
                break;
            case 'pk':
                this.startPK();
                break;
            case 'share':
                this.share();
                break;
            case 'privacy':
                this.showPrivacy();
                break;
            case 'terms':
                this.showTerms();
                break;
            case 'about':
                this.showAbout();
                break;
            case 'settings':
                this.showSettings();
                break;
        }
    }
    
    showAchievements() {
        const all = AchievementSystem.getAllAchievements();
        const stats = AchievementSystem.getStats();
        
        const lines = [
            `已解锁 ${stats.unlocked} / ${stats.total}  (${stats.progress}%)`,
            '',
            '---',
        ];
        
        // 按分类分组
        const categories = {
            'trade': '📈 交易类',
            'learn': '📚 学习类',
            'rank': '🏅 段位类',
            'collect': '🎯 收集类',
            'social': '👥 社交类'
        };
        
        for (const [catKey, catName] of Object.entries(categories)) {
            const catAchievements = all.filter(a => a.category === catKey);
            if (catAchievements.length === 0) continue;
            
            lines.push('');
            lines.push(`##${catName}`);
            
            for (const a of catAchievements) {
                const status = a.unlocked ? '✅' : '🔒';
                const name = a.unlocked ? a.name : a.name;
                lines.push(` ${status}  ${name}`);
                lines.push(`     ${a.desc}`);
                lines.push(`     奖励: ${a.reward.gold}金币 +${a.reward.exp}经验`);
            }
        }
        
        this.infoPanel.show('成就系统', lines, this.width, this.height);
    }
    
    showTradeHistory() {
        const history = TradingSystem.getTradeHistory(20);
        
        if (history.length === 0) {
            this.infoPanel.show('交易记录', [
                '',
                '暂无交易记录',
                '',
                '前往行情页面开始你的',
                '第一笔交易吧！',
            ], this.width, this.height);
            return;
        }
        
        const lines = [
            `共 ${Store.player.tradeCount} 笔交易`,
            '',
            '---',
        ];
        
        for (const t of history) {
            const isBuy = t.type === 'buy';
            const sign = isBuy ? '+' : '-';
            const color = isBuy ? '📈' : '📉';
            const typeName = isBuy ? '买入' : '卖出';
            
            lines.push(`##${color} ${typeName}  ${t.stockName || t.stockId}`);
            lines.push(`   方向: ${typeName}`);
            lines.push(`   数量: ${t.quantity} 股`);
            lines.push(`   价格: ¥${(t.price || 0).toFixed(2)}`);
            if (t.total) {
                lines.push(`   金额: ¥${t.total.toFixed(2)}`);
            }
            lines.push('');
        }
        
        this.infoPanel.show('交易记录', lines, this.width, this.height);
    }
    
    startPK() {
        const pkStatus = SocialSystem.getPKStatus();
        
        if (pkStatus.status === 'idle') {
            const result = SocialSystem.startPKMatch(7);
            if (result.success) {
                const lines = [
                    '正在为您匹配对手...',
                    '',
                    '---',
                    '',
                    'PK规则：',
                    '• 匹配同段位玩家',
                    '• 比较指定时间内的收益率',
                    '• 收益率高者获胜',
                    '• 获胜可获得丰厚奖励',
                    '',
                    '---',
                    '',
                    '当前状态: 匹配中 ⏳',
                ];
                this.infoPanel.show('PK对战', lines, this.width, this.height);
            }
        } else {
            const progress = pkStatus.progress || 0;
            const myReturn = (pkStatus.myCurrentReturn || 0) * 100;
            
            const lines = [
                '当前PK进行中',
                '',
                '---',
                '',
                `对手: ${pkStatus.opponent?.nickname || '未知'}`,
                `我的收益率: ${myReturn.toFixed(2)}%`,
                `进度: ${progress}%`,
                '',
                '---',
                '',
                'PK规则：',
                '• 比较指定时间内的收益率',
                '• 收益率高者获胜',
                '• 获胜可获得丰厚奖励',
            ];
            this.infoPanel.show('PK对战', lines, this.width, this.height);
        }
    }
    
    share() {
        const card = SocialSystem.generateShareCard();
        
        const lines = [
            '分享你的股神战绩',
            '',
            '---',
            '',
            `昵称: ${card.nickname}`,
            `段位: ${card.levelIcon} ${card.levelName}`,
            `总资产: ¥${card.totalAssets.toFixed(2)}`,
            `收益率: ${(card.profitRate * 100).toFixed(2)}%`,
            `交易次数: ${card.tradeCount}`,
            `胜率: ${(card.winRate * 100).toFixed(1)}%`,
            '',
            '---',
            '',
            '点击右上角按钮即可',
            '分享给微信好友或群聊',
        ];
        this.infoPanel.show('分享战绩', lines, this.width, this.height);
    }
    
    showSettings() {
        const lines = [
            '游戏设置',
            '',
            '---',
            '',
            '##音效设置',
            '🔊  音效开关',
            '🎵  背景音乐',
            '',
            '##游戏数据',
            '💾  本地存档',
            '☁️  云端同步（需配置云环境）',
            '',
            '##其他',
            '🔄  重置游戏数据',
            '📋  隐私政策',
            '📄  用户协议',
            '',
            '---',
            '',
            '更多设置功能开发中...',
        ];
        this.infoPanel.show('设置', lines, this.width, this.height);
    }
    
    showPrivacy() {
        this.infoPanel.show('隐私政策', [
            '##一、信息收集',
            '1. 我们仅收集您在游戏中主动提供的',
            '   昵称和头像信息。',
            '2. 我们会自动收集游戏进度数据，',
            '   包括但不限于：资产数据、交易记录、',
            '   段位等级、任务完成情况。',
            '3. 我们不会收集您的手机号、身份证号、',
            '   银行卡号等个人敏感信息。',
            '',
            '##二、信息使用',
            '1. 收集的信息仅用于提供游戏服务，',
            '   包括：保存游戏进度、排行榜展示、',
            '   成就系统计算。',
            '2. 我们不会将您的信息出售、交易或',
            '   转让给任何第三方。',
            '3. 我们不会将您的信息用于广告推送',
            '   或商业营销。',
            '',
            '##三、信息安全',
            '1. 您的游戏数据存储在微信云开发平台，',
            '   遵循腾讯云的安全标准。',
            '2. 数据传输使用 HTTPS 加密。',
            '3. 我们采取合理的技术手段保护您的',
            '   信息安全。',
            '',
            '##四、免责声明',
            '1. 本游戏为模拟经营类游戏，所有股票',
            '   数据为虚拟模拟，与真实市场无关。',
            '2. 本游戏不提供真实证券行情、投资咨询',
            '   或任何形式的投资建议。',
            '3. 如因不可抗力或第三方原因导致数据',
            '   丢失，我们将在合理范围内尽力恢复。',
            '',
            '##五、政策更新',
            '我们可能会不时更新本隐私政策，',
            '更新后的政策将在游戏内公布。',
            '',
            '如有疑问，请联系开发者。',
        ], this.width, this.height);
    }
    
    showTerms() {
        this.infoPanel.show('用户协议', [
            '##一、服务说明',
            '1. 大师之路（以下简称"本游戏"）是',
            '   一款模拟股票交易的经营类游戏。',
            '2. 本游戏中的所有股票名称、价格、走势',
            '   均为随机虚拟生成，与真实证券市场',
            '   不存在任何关联。',
            '3. 游戏内金币为虚拟货币，不具有任何',
            '   现实货币价值，不可兑换、不可交易、',
            '   不可转让。',
            '',
            '##二、用户义务',
            '1. 用户应遵守法律法规，不得利用本游戏',
            '   进行任何违法违规活动。',
            '2. 用户不得利用游戏漏洞或使用外挂程序',
            '   获取不正当利益。',
            '3. 用户应妥善保管自己的微信账号，',
            '   因账号保管不善导致的损失由用户自行',
            '   承担。',
            '',
            '##三、免责声明',
            '⚠️ 重要提示：请务必阅读以下内容',
            '',
            '1. 本游戏不提供真实证券行情数据。',
            '2. 本游戏不提供任何投资咨询服务。',
            '3. 本游戏内容不构成任何形式的',
            '   投资建议或理财指导。',
            '4. 请理性对待游戏内容，切勿将游戏中的',
            '   虚拟交易策略应用于真实投资。',
            '5. 真实股票投资存在风险，入市需谨慎。',
            '',
            '##四、知识产权',
            '1. 本游戏的所有内容（包括但不限于代码、',
            '   界面设计、图标、文字）的知识产权归',
            '   开发者所有。',
            '2. 未经开发者书面许可，任何人不得复制、',
            '   修改、传播本游戏的任何内容。',
            '',
            '##五、协议变更',
            '我们保留随时修改本协议的权利，',
            '修改后的协议将在游戏内公布。',
            '继续使用本游戏即表示您同意修改后的',
            '协议条款。',
        ], this.width, this.height);
    }
    
    showAbout() {
        this.infoPanel.show('关于', [
            '大师之路 v1.0.0',
            '',
            '---',
            '',
            '本游戏是一款模拟股票交易的',
            '经营类微信小游戏。',
            '',
            '在虚拟的股票市场中，您可以：',
            '• 学习股票交易的基础知识',
            '• 体验买入、卖出、持仓管理',
            '• 通过段位系统逐步晋级',
            '• 完成每日任务获取奖励',
            '• 解锁成就系统收集勋章',
            '• 与好友 PK 切磋交易技巧',
            '',
            '---',
            '',
            '##⚠️ 重要声明',
            '',
            '本游戏为纯模拟经营类游戏：',
            '',
            '❌ 不提供真实证券行情',
            '❌ 不提供投资咨询服务',
            '❌ 不构成任何投资建议',
            '❌ 不涉及真实金钱交易',
            '',
            '所有股票名称、价格、走势均',
            '为随机虚拟生成，与现实世界',
            '的证券市场无任何关联。',
            '',
            '请理性对待游戏内容，切勿将',
            '虚拟交易策略应用于真实投资。',
            '真实股票投资存在重大风险，',
            '入市需格外谨慎。',
            '',
            '---',
            '',
            '##技术栈',
            '微信小游戏 + Canvas 2D',
            '纯 JavaScript 原生开发',
            '',
            '---',
            '',
            '感谢您的游玩！',
            '祝您在大师之路中玩得开心 🎉',
        ], this.width, this.height);
    }
    
    onTabChange(index) {
        const scenes = ['home', 'market', 'trade', 'portfolio', 'profile'];
        Router.switchTo(scenes[index]);
    }
};

module.exports = ProfileScene;
