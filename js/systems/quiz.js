/**
 * 知识考核系统
 */

const Store = require('../store.js');
const Config = require('../config.js');
const AchievementSystem = require('./achievement.js');
const RankSystem = require('./rank.js');
const TaskSystem = require('./task.js');

const QuizSystem = {
    // 题目类型
    QUESTION_TYPES: {
        KLINE: 'kline',      // K线识别
        INDICATOR: 'indicator', // 指标理解
        FUNDAMENTAL: 'fundamental', // 基本面
        RISK: 'risk'         // 风险管理
    },
    
    // 题库 (按段位分级)
    QUESTION_BANKS: {
        1: [ // 青铜（新手入门）
            {
                type: 'risk',
                question: '股票是什么？',
                options: ['一种债券', '公司所有权凭证', '一种存款', '一种保险'],
                answer: 1
            },
            {
                type: 'risk',
                question: '买入股票后，股价上涨卖出可以？',
                options: ['赚取差价', '获得利息', '获得分红', '退还本金'],
                answer: 0
            },
            {
                type: 'risk',
                question: '以下哪个是A股的代码格式？',
                options: ['AAPL', '600519', 'GOOG', 'NKE'],
                answer: 1
            },
            {
                type: 'risk',
                question: '股票价格实时波动是由于什么？',
                options: ['公司决定', '买卖供需关系', '政府规定', '随机变化'],
                answer: 1
            },
            {
                type: 'risk',
                question: '买入100股，每股10元，总共需要多少钱？',
                options: ['10元', '100元', '1000元', '10000元'],
                answer: 2
            },
            {
                type: 'risk',
                question: '止损是指什么？',
                options: ['锁定利润', '限制亏损', '提高收益', '降低成本'],
                answer: 1
            },
            {
                type: 'kline',
                question: 'K线图中，红色通常表示？',
                options: ['价格下跌', '价格上涨', '价格不变', '停牌'],
                answer: 1
            },
            {
                type: 'kline',
                question: '一只股票昨天收盘10元，今天收盘11元，今天收的是什么线？',
                options: ['阴线', '阳线', '十字星', '无含义'],
                answer: 1
            },
            {
                type: 'risk',
                question: '分散投资的主要目的是？',
                options: ['提高收益', '降低风险', '降低成本', '简化操作'],
                answer: 1
            },
            {
                type: 'risk',
                question: '市盈率(PE)是什么？',
                options: ['价格÷收益', '收益÷价格', '价格÷分红', '分红÷价格'],
                answer: 0
            },
            {
                type: 'risk',
                question: '股息是指什么？',
                options: ['股票差价', '公司分给股东的利润', '手续费', '印花税'],
                answer: 1
            },
            {
                type: 'risk',
                question: '以下哪个行为属于"追涨"？',
                options: ['股价涨了买入', '股价跌了买入', '长期持有', '分散投资'],
                answer: 0
            },
            {
                type: 'risk',
                question: '模拟炒股的目的是？',
                options: ['赚取真实利润', '学习投资技巧', '逃避风险', '快速致富'],
                answer: 1
            },
            {
                type: 'kline',
                question: 'K线由哪几个价格组成？',
                options: ['仅开盘价', '开盘/收盘/最高/最低', '仅收盘价', '仅最高最低'],
                answer: 1
            },
            {
                type: 'risk',
                question: '初学者最适合哪种投资方式？',
                options: ['满仓一只股', '分散投资', '频繁交易', '追涨杀跌'],
                answer: 1
            }
        ],
        2: [ // 白银
            {
                type: 'kline',
                question: 'K线图中，阳线表示什么？',
                options: ['价格上涨', '价格下跌', '价格不变', '交易量增加'],
                answer: 0
            },
            {
                type: 'kline',
                question: '光头阳线是指？',
                options: ['有上下影线', '只有下影线', '没有上影线', '开盘价等于收盘价'],
                answer: 2
            },
            {
                type: 'kline',
                question: '黄昏之星通常预示着什么？',
                options: ['继续上涨', '见顶回落', '横盘整理', '大幅波动'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'MA5表示什么？',
                options: ['5日均线', '5周均线', '5月均线', '5分钟均线'],
                answer: 0
            },
            {
                type: 'indicator',
                question: 'MACD中的DIF线代表什么？',
                options: ['快速移动平均线', '慢速移动平均线', '信号线', '柱状线'],
                answer: 0
            },
            {
                type: 'indicator',
                question: 'KDJ指标中，K值超买区域是？',
                options: ['低于20', '20-80', '高于80', '等于50'],
                answer: 2
            },
            {
                type: 'fundamental',
                question: '市盈率(PE)越低通常意味着？',
                options: ['估值越高', '估值越低', '风险越大', '收益越高'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '市净率(PB)主要用于评估什么？',
                options: ['成长性', '盈利能力', '净资产价值', '股息率'],
                answer: 2
            },
            {
                type: 'risk',
                question: '止损的作用是什么？',
                options: ['锁定利润', '限制亏损', '提高收益', '降低成本'],
                answer: 1
            },
            {
                type: 'risk',
                question: '分散投资的主要目的是？',
                options: ['提高收益', '降低风险', '降低成本', '简化管理'],
                answer: 1
            },
            {
                type: 'kline',
                question: '十字星K线通常表示？',
                options: ['强势上涨', '强势下跌', '多空平衡', '成交量放大'],
                answer: 2
            },
            {
                type: 'indicator',
                question: '成交量放大但价格不涨，可能意味着什么？',
                options: ['继续看涨', '抛压较大', '主力吸筹', '市场冷淡'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '高股息率通常适合什么类型的投资者？',
                options: ['追求高增长', '追求稳定收益', '激进型', '投机者'],
                answer: 1
            },
            {
                type: 'risk',
                question: '金字塔式加仓的缺点是？',
                options: ['成本越来越高', '成本越来越低', '风险不变', '操作复杂'],
                answer: 0
            },
            {
                type: 'kline',
                question: '早晨之星通常出现在什么位置？',
                options: ['顶部', '底部', '任意位置', '盘整中'],
                answer: 1
            }
        ],
        3: [ // 黄金
            {
                type: 'indicator',
                question: 'MACD金叉通常被视为？',
                options: ['卖出信号', '买入信号', '观望信号', '不确定'],
                answer: 1
            },
            {
                type: 'indicator',
                question: '乖离率(BIAS)主要用于判断什么？',
                options: ['趋势方向', '价格偏离程度', '成交量', '波动率'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: 'ROE是指什么财务指标？',
                options: ['资产收益率', '净资产收益率', '销售利润率', '毛利率'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '资产负债率过高可能带来什么风险？',
                options: ['流动性风险', '经营风险', '市场风险', '操作风险'],
                answer: 0
            },
            {
                type: 'risk',
                question: '"不要把所有鸡蛋放在一个篮子里"说的是？',
                options: ['集中投资', '分散投资', '长期投资', '定投'],
                answer: 1
            },
            {
                type: 'risk',
                question: '最大回撤描述的是什么？',
                options: ['最高收益', '最大亏损', '平均收益', '波动幅度'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'boll指标中，股价触及上轨可能意味着？',
                options: ['严重超买', '超卖', '低估', '横盘'],
                answer: 0
            },
            {
                type: 'fundamental',
                question: '现金流折现模型(DCF)主要评估什么？',
                options: ['当前盈利能力', '内在价值', '市场情绪', '技术趋势'],
                answer: 1
            },
            {
                type: 'risk',
                question: '仓位管理的核心原则是？',
                options: ['满仓操作', '合理控制仓位', '频繁交易', '追涨杀跌'],
                answer: 1
            },
            {
                type: 'kline',
                question: '顶背离现象通常预示着什么？',
                options: ['继续上涨', '见顶回落', '横盘整理', '无法判断'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'RSI指标中，超卖区域通常是？',
                options: ['高于70', '低于30', '50附近', '80以上'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '商誉减值会直接影响什么？',
                options: ['营业收入', '净利润', '现金流', '负债率'],
                answer: 1
            },
            {
                type: 'risk',
                question: '"截断亏损，让利润奔跑"是指？',
                options: ['止损持盈', '止损持亏', '追涨杀跌', '频繁交易'],
                answer: 0
            },
            {
                type: 'kline',
                question: '底部放量通常被视为什么信号？',
                options: ['出货信号', '吸筹信号', '盘整信号', '下跌信号'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'VOL-TDX成交量指标中，红柱表示什么？',
                options: ['价格下跌量', '价格上涨量', '持平量', '不确定'],
                answer: 1
            }
        ],
        4: [ // 铂金
            {
                type: 'fundamental',
                question: '自由现金流(Free Cash Flow)是指？',
                options: ['经营现金流', '扣除资本支出后的现金流', '融资现金流', '投资现金流'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: 'PEG指标大于1通常意味着？',
                options: ['低估', '合理', '高估', '无法判断'],
                answer: 2
            },
            {
                type: 'risk',
                question: '系统性风险和非系统性风险的主要区别是？',
                options: ['无法分散/可以分散', '可以分散/无法分散', '都是可以分散', '都是无法分散'],
                answer: 0
            },
            {
                type: 'indicator',
                question: '缠论中的"笔"是指什么？',
                options: ['单根K线', '至少5根K线', '任意K线', '成交量的单位'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '杜邦分析法的核心公式是？',
                options: ['ROE=净利率×资产周转率×权益乘数', 'ROE=毛利率×周转率', 'ROE=收入/成本', 'ROE=利润/收入'],
                answer: 0
            },
            {
                type: 'risk',
                question: '凯利公式用于计算什么？',
                options: ['选股策略', '最优仓位', '止损位置', '止盈位置'],
                answer: 1
            },
            {
                type: 'indicator',
                question: '波浪理论中，一个完整循环包含多少浪？',
                options: ['3浪', '5浪', '8浪', '10浪'],
                answer: 2
            },
            {
                type: 'fundamental',
                question: '戴维斯双击效应是指？',
                options: ['估值和利润同时下降', '估值和利润同时上升', '估值上升利润下降', '估值下降利润上升'],
                answer: 1
            },
            {
                type: 'risk',
                question: '尾部风险(Tail Risk)是指？',
                options: ['普通风险', '极端小概率事件风险', '日常波动', '可控风险'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'ATR指标主要用于衡量什么？',
                options: ['趋势强度', '波动率', '成交量', '动量'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '经济周期中的"衰退期"特征是？',
                options: ['GDP增长放缓或负增长', 'GDP高速增长', '通胀上升', '就业增加'],
                answer: 0
            },
            {
                type: 'risk',
                question: '"黑天鹅"事件的特点是？',
                options: ['可预测且影响小', '不可预测且影响大', '可预测且影响大', '不可预测但影响小'],
                answer: 1
            },
            {
                type: 'indicator',
                question: 'MACD的顶背离和底背离主要用于？',
                options: ['选股', '判断顶底', '计算估值', '分析基本面'],
                answer: 1
            },
            {
                type: 'fundamental',
                question: '企业估值中，EV/EBITDA指标的含义是？',
                options: ['市销率', '企业价值倍数', '市盈率', '市净率'],
                answer: 1
            },
            {
                type: 'risk',
                question: '"模糊的正确优于精确的错误"这句话的含义是？',
                options: ['不要太精确', '方向比精确更重要', '计算不重要', '不需要分析'],
                answer: 1
            }
        ]
    },
    
    // 当前考核状态
    currentQuiz: {
        level: 0,
        questions: [],
        currentIndex: 0,
        correctCount: 0,
        answers: [],
        startTime: 0,
        endTime: 0
    },
    
    // 开始考核
    startQuiz(level) {
        const bank = this.QUESTION_BANKS[level];
        if (!bank) {
            return { success: false, message: '该段位暂无考核题目' };
        }
        
        // 检查是否已通过
        if (Store.achievementProgress[`quiz_${level}`]) {
            return { success: false, message: '您已通过该段位考核' };
        }
        
        // 随机抽取5题
        const shuffled = [...bank].sort(() => Math.random() - 0.5);
        const questions = shuffled.slice(0, Config.QUIZ.questionsPerLevel);
        
        this.currentQuiz = {
            level,
            questions,
            currentIndex: 0,
            correctCount: 0,
            answers: [],
            startTime: Date.now(),
            endTime: 0
        };
        
        return { success: true, questions };
    },
    
    // 回答问题
    answer(questionIndex, answerIndex) {
        if (questionIndex !== this.currentQuiz.currentIndex) {
            return { success: false, message: '题目序号错误' };
        }
        
        const question = this.currentQuiz.questions[questionIndex];
        const isCorrect = answerIndex === question.answer;
        
        this.currentQuiz.answers.push({
            questionIndex,
            selectedAnswer: answerIndex,
            correctAnswer: question.answer,
            isCorrect
        });
        
        if (isCorrect) {
            this.currentQuiz.correctCount++;
        }
        
        // 触发"学习知识"每日任务
        TaskSystem.onQuizComplete();
        
        // 移动到下一题
        this.currentQuiz.currentIndex++;
        
        return {
            success: true,
            isCorrect,
            correctAnswer: question.answer,
            isLastQuestion: this.currentQuiz.currentIndex >= this.currentQuiz.questions.length
        };
    },
    
    // 结束考核
    finishQuiz() {
        this.currentQuiz.endTime = Date.now();
        
        const totalQuestions = this.currentQuiz.questions.length;
        const correctRate = this.currentQuiz.correctCount / totalQuestions;
        const passed = correctRate >= Config.QUIZ.passCorrectRate;
        
        if (passed) {
            Store.achievementProgress[`quiz_${this.currentQuiz.level}`] = true;
            AchievementSystem.onQuizPass(this.currentQuiz.level);
            Store.savePlayerData();
        }
        
        const result = {
            level: this.currentQuiz.level,
            totalQuestions,
            correctCount: this.currentQuiz.correctCount,
            correctRate: Math.floor(correctRate * 100),
            passed,
            answers: this.currentQuiz.answers,
            timeSpent: Math.floor((this.currentQuiz.endTime - this.currentQuiz.startTime) / 1000)
        };
        
        // 重置当前考核
        this.currentQuiz = {
            level: 0,
            questions: [],
            currentIndex: 0,
            correctCount: 0,
            answers: [],
            startTime: 0,
            endTime: 0
        };
        
        return result;
    },
    
    // 获取当前题目
    getCurrentQuestion() {
        if (this.currentQuiz.currentIndex >= this.currentQuiz.questions.length) {
            return null;
        }
        
        const question = this.currentQuiz.questions[this.currentQuiz.currentIndex];
        return {
            index: this.currentQuiz.currentIndex,
            total: this.currentQuiz.questions.length,
            question: question.question,
            options: question.options,
            type: question.type,
            progress: Math.floor((this.currentQuiz.currentIndex / this.currentQuiz.questions.length) * 100)
        };
    },
    
    // 获取考核状态
    getQuizStatus() {
        const availableLevels = [];
        
        for (const level in this.QUESTION_BANKS) {
            availableLevels.push({
                level: parseInt(level),
                name: RankSystem.getRankName(parseInt(level)),
                passed: !!Store.achievementProgress[`quiz_${level}`]
            });
        }
        
        return {
            currentQuiz: this.currentQuiz.currentIndex > 0 ? this.currentQuiz : null,
            availableLevels,
            canStartQuiz: this.currentQuiz.currentIndex === 0
        };
    },
    
    // 初始化（由 boot.js 调用，暂无需要初始化的内容）
    init() {
        // QuizSystem 无需初始化操作
    },
    
    // 检查是否可以开始考核
    canStartQuiz(level) {
        // 必须达到对应段位（青铜考核对青铜及以上开放）
        if (Store.player.level < level) {
            return { can: false, reason: `需要达到${RankSystem.getRankName(level)}段位` };
        }

        // 检查交易次数（至少交易10笔）
        if (Store.player.tradeCount < 10) {
            return { can: false, reason: `还需交易 ${10 - Store.player.tradeCount} 笔才能参加考核（当前 ${Store.player.tradeCount} 笔）` };
        }

        // 高一级考核需要先通过当前段位考核（青铜无需前置）
        if (level > 1 && !Store.achievementProgress[`quiz_${level - 1}`]) {
            return { can: false, reason: `需要先通过${RankSystem.getRankName(level - 1)}段位考核` };
        }

        return { can: true };
    }
};

module.exports = QuizSystem;
