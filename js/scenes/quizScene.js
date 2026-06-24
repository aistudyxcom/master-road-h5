/**
 * 知识考核场景
 */
const { BaseScene } = require('./base.js');
const Theme = require('../ui/theme.js');
const Router = require('../router.js');
const Config = require('../config.js');
const Store = require('../store.js');
const Format = require('../utils/format.js');
const QuizSystem = require('../systems/quiz.js');
const RankSystem = require('../systems/rank.js');

const QuizScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.status = 'select'; // select, quiz, result
        this.selectedLevel = 0;
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮（下移至状态栏安全区下方，增大触摸区域）
        this.addButton(20, 52, 90, 70, '←', {
            fontSize: 34,
            bgColor: 'transparent',
            onTap: () => {
                if (this.status === 'quiz') {
                    this.status = 'select';
                } else {
                    Router.switchTo('home');
                }
            }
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
        
        switch (this.status) {
            case 'select':
                this.renderSelect(ctx, w, h, s);
                break;
            case 'quiz':
                this.renderQuiz(ctx, w, h, s);
                break;
            case 'result':
                this.renderResult(ctx, w, h, s);
                break;
        }
        
        // 渲染按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
    }
    
    renderSelect(ctx, w, h, s) {
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${38 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('知识考核', w / 2, 90 * s);
        
        // 说明
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${28 * s}px sans-serif`;
        ctx.fillText('通过考核可解锁更高级功能', w / 2, 145 * s);
        
        // 考核选择
        const quizStatus = QuizSystem.getQuizStatus();
        
        // 可考核的段位（从青铜开始，所有已解锁段位都可考核）
        const levels = Config.RANKS
            .map((r, idx) => idx + 1)
            .filter(level => level <= Store.player.level + 1);

        // 重置触摸区域数组
        this.levelCards = [];
        
        for (let i = 0; i < levels.length; i++) {
            const level = levels[i];
            const x = 30 * s;
            const y = 205 * s + i * 200 * s;
            const cardW = w - 78 * s;
            const cardH = 170 * s;
            
            const rank = Config.RANKS[level - 1];
            const isPassed = quizStatus.availableLevels.find(l => l.level === level)?.passed;
            const canStart = QuizSystem.canStartQuiz(level);
            
            // 卡片背景
            ctx.fillStyle = Theme.colors.card;
            ctx.beginPath();
            ctx.roundRect(x, y, cardW, cardH, 16 * s);
            ctx.fill();
            
            // 段位图标
            ctx.font = `${56 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(rank.icon, x + 80 * s, y + 85 * s);
            
            // 段位名称（左上）
            ctx.fillStyle = RankSystem.getRankColor(level);
            ctx.font = `bold ${34 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(rank.name + '考核', x + 160 * s, y + 52 * s);
            
            // 描述文字（下方，避开右侧状态）
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${26 * s}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText('答对4题以上通过', x + 160 * s, y + 120 * s);
            
            // 状态（右侧居中，与图标同高）
            if (isPassed) {
                ctx.fillStyle = Theme.colors.down;
                ctx.font = `${27 * s}px sans-serif`;
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                ctx.fillText('✓ 已通过', x + cardW - 30 * s, y + 85 * s);
                
                this.levelCards.push({ x, y, width: cardW, height: cardH, level, action: 'replay' });
            } else if (!canStart.can) {
                ctx.fillStyle = Theme.colors.textSecondary;
                ctx.font = `${22 * s}px sans-serif`;
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                ctx.fillText(canStart.reason, x + cardW - 25 * s, y + 85 * s);
            } else {
                // 开始按钮（右侧居中）
                ctx.fillStyle = Theme.colors.primary;
                ctx.beginPath();
                ctx.roundRect(x + cardW - 166 * s, y + 85 * s - 30 * s, 138 * s, 60 * s, 10 * s);
                ctx.fill();
                
                ctx.fillStyle = Theme.colors.bg;
                ctx.font = `bold ${30 * s}px sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('开始', x + cardW - 90 * s, y + 85 * s);
                
                this.levelCards = this.levelCards || [];
                this.levelCards.push({ x: x + cardW - 166 * s, y: y + 85 * s - 30 * s, width: 138 * s, height: 60 * s, level, action: 'start' });
            }
        }
        
        if (!this.levelCards) this.levelCards = [];
    }
    
    renderQuiz(ctx, w, h, s) {
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${34 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`第${QuizSystem.currentQuiz.currentIndex + 1}/${QuizSystem.currentQuiz.questions.length}题`, w / 2, 85 * s);
        
        // 进度条
        const progressW = w - 78 * s;
        const progressH = 10 * s;
        const progressX = 30 * s;
        const progressY = 130 * s;
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        ctx.roundRect(progressX, progressY, progressW, progressH, 5 * s);
        ctx.fill();
        
        const fillW = progressW * ((QuizSystem.currentQuiz.currentIndex) / QuizSystem.currentQuiz.questions.length);
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.roundRect(progressX, progressY, fillW, progressH, 5 * s);
        ctx.fill();
        
        // 当前题目
        const question = QuizSystem.getCurrentQuestion();
        if (!question) {
            this.finishQuiz();
            return;
        }
        
        // 题目标题
        const questionY = 200 * s;
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${27 * s}px sans-serif`;
        ctx.textAlign = 'left';
        
        // 换行显示长题目
        const questionText = question.question;
        const maxWidth = w - 78 * s;
        const lineHeight = 54 * s;
        
        this.wrapText(ctx, questionText, 30 * s, questionY, maxWidth, lineHeight);
        
        // 选项
        const optionY = questionY + 166 * s;
        
        this.optionRects = [];
        
        for (let i = 0; i < question.options.length; i++) {
            const option = question.options[i];
            const y = optionY + i * 100 * s;
            
            // 选项背景
            ctx.fillStyle = Theme.colors.card;
            ctx.beginPath();
            ctx.roundRect(30 * s, y, w - 78 * s, 80 * s, 12 * s);
            ctx.fill();
            
            // 选项字母
            const letters = ['A', 'B', 'C', 'D'];
            ctx.fillStyle = Theme.colors.primary;
            ctx.font = `bold ${27 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(letters[i], 70 * s, y + 45 * s);
            
            // 选项内容
            ctx.fillStyle = Theme.colors.text;
            ctx.font = `${34 * s}px sans-serif`;
            ctx.textAlign = 'left';
            this.wrapText(ctx, option, 110 * s, y + 35 * s, w - 178 * s, 35 * s);
            
            this.optionRects.push({ x: 30 * s, y, width: w - 78 * s, height: 80 * s, index: i });
        }
    }
    
    wrapText(ctx, text, x, y, maxWidth, lineHeight) {
        const chars = text.split('');
        let line = '';
        let currentY = y;
        
        for (const char of chars) {
            const testLine = line + char;
            const metrics = ctx.measureText(testLine);
            
            if (metrics.width > maxWidth && line !== '') {
                ctx.fillText(line, x, currentY);
                line = char;
                currentY += lineHeight;
            } else {
                line = testLine;
            }
        }
        
        if (line) {
            ctx.fillText(line, x, currentY);
        }
    }
    
    renderResult(ctx, w, h, s) {
        // 标题
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${39 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.quizResult.passed ? '🎉 考核通过!' : '😢 考核未通过', w / 2, 160 * s);
        
        // 结果卡片
        const cardY = 220 * s;
        const cardW = w - 78 * s;
        const cardH = 400 * s;
        
        ctx.fillStyle = Theme.colors.card;
        ctx.beginPath();
        ctx.roundRect(30 * s, cardY, cardW, cardH, 38 * s);
        ctx.fill();
        
        // 正确率
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${27 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('正确率', w / 2, cardY + 78 * s);
        
        ctx.fillStyle = this.quizResult.passed ? Theme.colors.up : Theme.colors.down;
        ctx.font = `bold ${63 * s}px sans-serif`;
        ctx.fillText(`${this.quizResult.correctRate}%`, w / 2, cardY + 166 * s);
        
        // 正确题数
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `${34 * s}px sans-serif`;
        ctx.fillText(`答对 ${this.quizResult.correctCount} / ${this.quizResult.totalQuestions} 题`, w / 2, cardY + 238 * s);
        
        // 用时
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.fillText(`用时 ${Format.duration(this.quizResult.timeSpent)}`, w / 2, cardY + 280 * s);
        
        // 提示
        if (!this.quizResult.passed) {
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${31 * s}px sans-serif`;
            ctx.fillText('再接再厉，需要答对80%才能通过', w / 2, cardY + 354 * s);
        }
        
        // 返回按钮
        const btnY = cardY + cardH + 30 * s;
        const btnW = cardW;
        const btnH = 80 * s;
        
        ctx.fillStyle = Theme.colors.primary;
        ctx.beginPath();
        ctx.roundRect(30 * s, btnY, btnW, btnH, 15 * s);
        ctx.fill();
        
        ctx.fillStyle = Theme.colors.bg;
        ctx.font = `bold ${31 * s}px sans-serif`;
        ctx.fillText('返回', w / 2, btnY + btnH / 2);
        
        this.returnBtn = { x: 30 * s, y: btnY, width: btnW, height: btnH };
    }
    
    finishQuiz() {
        this.quizResult = QuizSystem.finishQuiz();
        this.status = 'result';
    }
    
    onTouchStart(x, y) {
        // 优先让基类/Button组件处理返回按钮触摸
        if (super.onTouchStart(x, y)) return true;
        
        if (this.status === 'select') {
            // 检查段位卡片
            if (this.levelCards) {
                for (const card of this.levelCards) {
                    if (x >= card.x && x <= card.x + card.width &&
                        y >= card.y && y <= card.y + card.height) {
                        if (card.action === 'start') {
                            const result = QuizSystem.startQuiz(card.level);
                            if (result.success) {
                                this.status = 'quiz';
                            } else {
                                this.showToast(result.message);
                            }
                        } else if (card.action === 'replay') {
                            const result = QuizSystem.startQuiz(card.level);
                            if (result.success) {
                                this.status = 'quiz';
                            }
                        }
                        return true;
                    }
                }
            }
        }
        
        if (this.status === 'quiz') {
            // 检查选项
            if (this.optionRects) {
                for (const rect of this.optionRects) {
                    if (x >= rect.x && x <= rect.x + rect.width &&
                        y >= rect.y && y <= rect.y + rect.height) {
                        const result = QuizSystem.answer(QuizSystem.currentQuiz.currentIndex, rect.index);
                        if (result.isLastQuestion) {
                            this.finishQuiz();
                        }
                        return true;
                    }
                }
            }
        }
        
        if (this.status === 'result') {
            // 检查返回按钮
            if (this.returnBtn && x >= this.returnBtn.x && x <= this.returnBtn.x + this.returnBtn.width &&
                y >= this.returnBtn.y && y <= this.returnBtn.y + this.returnBtn.height) {
                this.status = 'select';
                return true;
            }
        }
        
        return false;
    }
};

module.exports = QuizScene;
