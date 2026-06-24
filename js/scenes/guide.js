/**
 * 新手指南 / 攻略场景
 */
const { BaseScene } = require('./base.js');
const Theme = require('../ui/theme.js');
const Components = require('../ui/components.js');
const Router = require('../router.js');

const GuideScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.scrollY = 0;
        this.maxScroll = 0;
        this.lastTouchY = 0;
        this.velocity = 0;
        this.touchStartY = 0;
        this.setupUI();
    }

    setupUI() {
        const s = this.scale;
        
        // 返回按钮（下移至状态栏安全区下方）
        this.addButton(20, 52, 90, 70, '←', {
            fontSize: 34,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('home')
        });
        
        // 初始内容高度估算（会在 render 中海动态修正）
        this.contentHeight = 4000 * s;
        this.maxScroll = Math.max(0, this.contentHeight - this.height);
    }
    
    update(dt) {
        if (Math.abs(this.velocity) > 0.1) {
            this.velocity *= 0.92;
            this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY + this.velocity));
        } else {
            this.velocity = 0;
        }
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
        const headerH = 100 * s;
        ctx.fillStyle = Theme.colors.bgDark;
        ctx.fillRect(0, 0, w, headerH);

        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${40 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('📖 新手指南', w / 2, 54 * s);

        // 返回按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }

        // 内容区域（可滚动）
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, headerH, w, h - headerH);
        ctx.clip();

        const contentY = headerH - this.scrollY;
        const finalY = this.renderContent(ctx, w, s, contentY);

        // 根据渲染结果动态修正内容总高度
        // totalContentH = finalY - startY + 底部留白
        const totalContentH = finalY - contentY + 120 * s;
        this.contentHeight = totalContentH;
        this.maxScroll = Math.max(0, this.contentHeight - this.height);
        if (this.scrollY > this.maxScroll) this.scrollY = this.maxScroll;

        ctx.restore();

        // 底部渐变提示
        if (this.scrollY < this.maxScroll - 40 * s) {
            const gradH = 40 * s;
            const gradY = h - gradH;
            const gradient = ctx.createLinearGradient(0, gradY, 0, h);
            gradient.addColorStop(0, 'rgba(26, 26, 46, 0)');
            gradient.addColorStop(1, Theme.colors.bg);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, gradY, w, gradH);
        }
    }

    renderContent(ctx, w, s, startY) {
        let y = startY + 30 * s;

        // ═══════ 欢迎标题 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🎮 欢迎来到大师之路！');
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${23 * s}px sans-serif`;
        y = this.drawWrappedText(ctx,
            '你是一名策略竞技新手，手握10万元初始资金，从「青铜」段位起步，通过市场博弈、学习知识、完成挑战，一步步登上「大师」之位！',
            40 * s, y, w - 80 * s, 28 * s);
        y += 24 * s;

        // ═══════ 快速上手 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🚀 快速上手（3步入门）');
        const steps = [
            { num: '1', title: '查看行情，买入第一只股票', desc: '进入「行情」页面，浏览科技板块的5只初始股票，选一只看涨的，点击进入交易页，用「市价单」买入100股。', icon: '📊' },
            { num: '2', title: '关注持仓，等待盈利', desc: '在「持仓」页面查看你的股票涨跌。股价实时波动，耐心持有等它上涨。盈利了就卖出，赚取差价！', icon: '💼' },
            { num: '3', title: '完成每日任务，积累金币', desc: '进入「任务中心」页面，每天完成5个每日任务最多可得460金币。金币累积后可开通VIP会员，享受更多游戏权益。', icon: '🎯' }
        ];
        for (const step of steps) {
            y = this.drawStepCard(ctx, w, s, y, step);
        }

        // ═══════ 每日任务 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🎯 每日任务（每日最多460金币）');
        y = this.drawInfoCard(ctx, w, s, y, '📋 5个每日任务详情',
            '每天0点自动刷新，完成后点击领取按钮：',
            [
                '每日登录：+100金币（打开游戏即触发）',
                '完成交易：+50金币（完成至少1笔买入或卖出）',
                '关注行情：+30金币（进入行情中心查看行情3次）',
                '学习知识：+80金币（在知识考核中回答至少1道题）',
                '盈利目标：+200金币（当日总资产收益率超过 +2%）',
                '盈利任务基于实时总资产计算，持仓浮盈也计入'
            ]);

        // ═══════ 段位任务 ═══════
        y = this.drawInfoCard(ctx, w, s, y, '📌 段位进阶任务',
            '段位任务随你的段位自动升级，完成后奖励更丰厚：',
            [
                '交易达人：完成10/50/100笔交易（奖励200~2000金币）',
                '盈利挑战：累计盈利率达10%/30%/60%（奖励300~3000金币）',
                '胜率提升：交易胜率达50%/60%/70%（奖励200~2000金币）',
                '段位任务完成后需手动点击领取，奖励入账金币账户'
            ]);

        // ═══════ 成就系统 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🏆 成就系统（一次性大额奖励）');
        y = this.drawInfoCard(ctx, w, s, y, '🎖️ 交易类成就',
            '达成交易里程碑自动解锁，奖励一次性发放：',
            [
                '初露锋芒：首次完成交易 → +100金币',
                '小试牛刀：累计完成10笔交易 → +200金币',
                '交易老手：累计完成100笔交易 → +1000金币',
                '首战告捷：首次实现盈利 → +150金币',
                '连胜将军：连续7天盈利 → +500金币',
                '长期主义：持有同一股票超30天 → +300金币',
                '分散投资：同时持有5只股票 → +400金币'
            ]);
        y = this.drawInfoCard(ctx, w, s, y, '📚 学习与段位成就',
            '知识考核和段位晋升各有独立奖励：',
            [
                '通过青铜考核 → +300金币',
                '通过白银考核 → +500金币',
                '通过黄金考核 → +800金币',
                '通过铂金考核 → +1200金币',
                '晋升白银段位 → +500金币',
                '晋升黄金段位 → +800金币',
                '晋升铂金段位 → +1500金币'
            ]);
        y = this.drawInfoCard(ctx, w, s, y, '⚔️ PK对战成就',
            'PK赛获胜也有专项奖励：',
            [
                '初战告捷：首次PK获胜 → +500金币',
                '常胜将军：PK连胜5场 → +2000金币',
                '邀请达人：成功邀请3位好友 → +300金币'
            ]);

        // ═══════ 金币获取汇总 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🪙 金币获取汇总');
        y = this.drawInfoCard(ctx, w, s, y, '💰 快速攒到1000金币（开通白银VIP）',
            '当前账户金币为0？以下是最快路线：',
            [
                '第1天：完成全部5个每日任务 → +460金币',
                '同时解锁「初露锋芒」成就 → +100金币（首次交易）',
                '同时解锁「首战告捷」成就 → +150金币（如果盈利）',
                '第1天合计可达 ~710金币',
                '第2天：再做任务 → +460金币，累计超1000金币',
                '加速方式：多笔交易解锁更多成就，通过知识考核'
            ]);

        // ═══════ VIP会员 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '👑 VIP会员体系');
        y = this.drawInfoCard(ctx, w, s, y, '🎖️ 4个会员等级（金币购买，30天有效）',
            '会员全部用游戏金币购买，不需要人民币：',
            [
                '免费版：手续费0.1%，每日PK 3次，无每日金币',
                '白银VIP（1,000金币/30天）：手续费0%，PK不限次',
                '黄金VIP（5,000金币/30天）：+每日50金币福利',
                '钻石VIP（20,000金币/30天）：+每日500金币福利',
                '会员到期后自动回到免费版，不影响已有资产',
                '在首页点击「👑 VIP会员」卡片即可查看和购买'
            ]);

        // ═══════ 段位系统 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '📈 段位系统');
        y = this.drawInfoCard(ctx, w, s, y, '🏅 7个段位全解析',
            '从青铜到股神，每个段位对应不同的股票池和功能：',
            [
                '🥉 青铜（起步）：5只科技股，市价单，10万初始资金',
                '🥈 白银（+10%收益）：10只股票，解锁限价单',
                '🥇 黄金（+30%收益）：20只股票，解锁止损止盈',
                '💎 铂金（+60%收益）：30只股票，解锁融资融券',
                '👑 钻石（+100%收益）：解锁衍生品交易',
                '🏆 大师（+200%收益）：解锁量化策略',
                '⭐ 股神（+500%收益）：专属称号，顶级玩家'
            ]);
        y = this.drawInfoCard(ctx, w, s, y, '⬆️ 晋升机制',
            '满足条件后会开启晋级赛窗口：',
            [
                '晋升条件：达到对应累计收益率 + 完成足够笔数交易',
                '晋级赛：7天内与虚拟对手比拼收益，胜者晋升',
                '段位晋升看「累计收益率」，不是看当前账户余额',
                '亏损不会降段，只要累计盈利达标就可晋级'
            ]);

        // ═══════ 交易系统 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '💹 交易系统');
        y = this.drawInfoCard(ctx, w, s, y, '📑 订单类型说明',
            '随段位逐步解锁更多交易方式：',
            [
                '市价单（青铜解锁）：立即按当前价成交，最简单',
                '限价单（白银解锁）：设定价格，到达后自动成交',
                '止损单（黄金解锁）：跌破设定价自动卖出，防止大亏',
                '止盈单（黄金解锁）：涨到设定价自动卖出，锁定利润',
                '最小交易单位：1手 = 100股',
                '手续费：免费版0.1%，白银及以上VIP会员0%'
            ]);
        y = this.drawInfoCard(ctx, w, s, y, '📊 5大板块特性',
            '不同板块波动幅度不同，选适合自己的：',
            [
                '🔵 科技板块：波动较大（±2.5%/轮），适合短线',
                '🟡 金融板块：波动较小（±1.5%/轮），稳健型',
                '🟢 消费板块：波动最小（±1.2%/轮），防御型',
                '🟠 能源板块：波动中等（±2.0%/轮），周期型',
                '🟣 医药板块：波动中等（±1.8%/轮），成长型',
                '新手建议先玩科技+消费，组合分散风险'
            ]);

        // ═══════ 知识考核 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '📚 知识考核');
        y = this.drawInfoCard(ctx, w, s, y, '🧪 考核规则',
            '每个段位有对应知识测试，通过后永久有效：',
            [
                '白银考核：K线识别、均线、量价关系',
                '黄金考核：MACD、KDJ、RSI等技术指标',
                '铂金考核：PE、PB、ROE等基本面分析',
                '每次随机抽5道题，答对4题通过（正确率≥80%）',
                '每答对1题得80金币（作为学习激励）',
                '通过考核后不可重考，一次性成就奖励另外发放'
            ]);

        // ═══════ PK对战 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '⚔️ PK对战');
        y = this.drawInfoCard(ctx, w, s, y, '🥊 PK赛规则',
            '与随机匹配的对手实时比拼投资收益：',
            [
                '免费版每天最多参加3场PK',
                '白银及以上VIP会员不限次数',
                '比拼指定时间内的投资收益率',
                '获胜方获得金币奖励，连胜有额外加成',
                '在「社交」页面点击「发起PK」即可匹配'
            ]);

        // ═══════ 新手技巧 ═══════
        y = this.drawSectionTitle(ctx, w, s, y, '🧠 新手技巧');
        const tips = [
            '💡 每天做满5个任务 —— 460金币/天是最稳定的金币来源，2天就能攒够白银VIP',
            '💡 先买科技股练手 —— 青铜只能买科技板块，波动大，容易触发+2%盈利任务',
            '💡 别全仓一只 —— 分散持有2~3只，降低单股暴跌风险',
            '💡 涨了适时锁利 —— 新手建议盈利5%~10%就卖，避免追高后亏损',
            '💡 关注行情中心 —— 涨幅榜可以找到今天最强势的股票',
            '💡 知识考核边学边赚 —— 每道题答对有80金币，学知识的同时快速攒币',
            '💡 成就是隐藏宝藏 —— 首次交易+首次盈利+通过考核，第一天就能解锁数百金币'
        ];
        for (const tip of tips) {
            const tipLineCount = this.measureTextLines(ctx, tip, w - 100 * s);
            const tipLineH = 30 * s;
            const tipCardH = 20 * s + tipLineCount * tipLineH + 20 * s;
            ctx.fillStyle = Theme.colors.card;
            ctx.beginPath();
            ctx.roundRect(30 * s, y, w - 60 * s, tipCardH, 10 * s);
            ctx.fill();
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `${25 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            this.drawWrappedText(ctx, tip, 50 * s, y + 20 * s, w - 100 * s, tipLineH);
            y += tipCardH + 10 * s;
        }

        y += 30 * s;
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('📈 祝你早日晋升股神，财富自由！🎉', w / 2, y);

        y += 80 * s;
        return y;
    }

    // 辅助：计算文本在指定宽度内会换成几行
    measureTextLines(ctx, text, maxWidth) {
        const chars = text.split('');
        let line = '';
        let lineCount = 1;
        for (const char of chars) {
            const testLine = line + char;
            if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
                lineCount++;
                line = char;
            } else {
                line = testLine;
            }
        }
        return lineCount;
    }

    // ═══════ 绘制辅助方法 ═══════

    drawSectionTitle(ctx, w, s, y, title) {
        y += 20 * s;
        ctx.fillStyle = Theme.colors.primary;
        ctx.font = `bold ${32 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(title, 30 * s, y);
        y += 48 * s;
        return y;
    }

    drawStepCard(ctx, w, s, y, step) {
        const cardX = 30 * s;
        const cardW = w - 60 * s;

        // 先测量描述文字有几行
        const descLineCount = this.measureTextLines(ctx, step.desc, cardW - 115 * s);
        const descLineH = 30 * s;
        const descActualH = descLineCount * descLineH;

        // 动态卡片高度：图标区(80s) + 描述实际高度 + 上下padding
        const cardH = 90 * s + descActualH + 20 * s;

        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(cardX, y, cardW, cardH, 14 * s);
        ctx.fill();

        // 步骤编号圆圈
        const circleX = cardX + 40 * s;
        const circleY = y + 45 * s;
        const circleR = 28 * s;
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.arc(circleX, circleY, circleR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = Theme.colors.bg;
        ctx.font = `bold ${32 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(step.num, circleX, circleY);

        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`${step.icon} ${step.title}`, cardX + 85 * s, y + 20 * s);

        // 描述（可能多行）
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        this.drawWrappedText(ctx, step.desc, cardX + 85 * s, y + 58 * s, cardW - 115 * s, descLineH);

        return y + cardH + 16 * s;
    }

    drawInfoCard(ctx, w, s, y, title, subtitle, items) {
        const cardX = 30 * s;
        const cardW = w - 60 * s;
        const itemH = 36 * s;
        const padding = 28 * s;

        // 先测量副标题实际占用高度
        const subLineCount = this.measureTextLines(ctx, subtitle, cardW - 48 * s);
        const subLineH = 28 * s; // drawWrappedText 用的 lineHeight
        const subActualH = subLineCount * subLineH;

        // 动态计算卡片高度
        const titleH = 36 * s;   // 标题字体实际占用
        const cardH = padding + titleH + 12 * s + subActualH + 16 * s + items.length * itemH + padding;

        // 绘制卡片背景
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(cardX, y, cardW, cardH, 14 * s);
        ctx.fill();

        let cy = y + padding;

        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(title, cardX + 24 * s, cy);
        cy += titleH + 12 * s;

        // 副标题（可能多行）
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${23 * s}px sans-serif`;
        cy = this.drawWrappedText(ctx, subtitle, cardX + 24 * s, cy, cardW - 48 * s, subLineH);
        cy += 16 * s;

        // 列表项
        for (const item of items) {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${23 * s}px sans-serif`;
            ctx.fillText('• ' + item, cardX + 32 * s, cy);
            cy += itemH;
        }

        return y + cardH + 20 * s;
    }

    drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
        ctx.textBaseline = 'top';
        const chars = text.split('');
        let line = '';
        let cy = y;

        for (let i = 0; i < chars.length; i++) {
            const testLine = line + chars[i];
            const metrics = ctx.measureText(testLine);

            if (metrics.width > maxWidth && line.length > 0) {
                ctx.fillText(line, x, cy);
                line = chars[i];
                cy += lineHeight;
            } else {
                line = testLine;
            }
        }
        if (line.length > 0) {
            ctx.fillText(line, x, cy);
        }
        return cy + lineHeight; // 返回文字结束位置的下一行
    }

    onTouchStart(x, y) {
        // 返回按钮
        for (const button of this.buttons) {
            if (button.onTouchStart(x, y)) return true;
        }
        
        this.lastTouchY = y;
        this.touchStartY = y;
        this.velocity = 0;
        return true;
    }

    onTouchMove(x, y) {
        const deltaY = y - this.lastTouchY;
        this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY - deltaY));
        this.velocity = -deltaY;
        this.lastTouchY = y;
    }

    onTouchEnd(x, y) {
        for (const button of this.buttons) {
            button.onTouchEnd(x, y);
        }
    }

    // 滚轮滚动（PC端）
    onWheel(x, y, deltaY) {
        // deltaY > 0 向下滚 → 内容上移
        this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY + deltaY));
    }

    // 键盘上下键翻页（PC端）
    onKeyDown(key) {
        const step = 60; // 每按一次滚动 60px
        if (key === 'ArrowDown') {
            this.scrollY = Math.min(this.maxScroll, this.scrollY + step);
        } else if (key === 'ArrowUp') {
            this.scrollY = Math.max(0, this.scrollY - step);
        }
    }
};

module.exports = GuideScene;
