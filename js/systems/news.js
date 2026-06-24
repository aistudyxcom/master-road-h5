/**
 * 市场新闻事件播报系统
 * 生成新闻事件，影响市场行情，并在首页滚动播报
 */

const Config = require('../config.js');

const NewsSystem = {
    // 新闻队列（滚动播报用）
    queue: [],
    maxQueue: 20,
    
    // 事件冷却
    lastEventTime: 0,
    eventCooldown: 8000, // 8秒冷却
    
    // 新闻模板库
    templates: {
        // 利好消息
        positive: [
            { text: '【重磅】{sector}板块迎来政策利好，行业前景看好', impact: 0.03, scope: 'sector' },
            { text: '机构集体看好{stock}，目标价上调20%', impact: 0.04, scope: 'stock' },
            { text: '{stock}发布超预期季报，营收同比增长35%', impact: 0.05, scope: 'stock' },
            { text: '外资大规模流入{sector}板块，市场情绪高涨', impact: 0.03, scope: 'sector' },
            { text: '{stock}获重大技术突破，行业格局或将改变', impact: 0.06, scope: 'stock' },
            { text: '央行释放流动性，{sector}板块受提振', impact: 0.025, scope: 'sector' },
            { text: '{stock}签订百亿级大单，未来三年业绩锁定', impact: 0.05, scope: 'stock' },
            { text: '全球经济复苏预期升温，{sector}需求激增', impact: 0.03, scope: 'sector' },
            { text: '{stock}获知名投资机构增持至5%', impact: 0.035, scope: 'stock' },
            { text: '行业整合加速，{sector}龙头市场份额扩大', impact: 0.03, scope: 'sector' },
        ],
        
        // 利空消息
        negative: [
            { text: '【预警】{sector}板块面临监管收紧，短期承压', impact: -0.03, scope: 'sector' },
            { text: '{stock}遭遇做空报告，股价大幅波动', impact: -0.05, scope: 'stock' },
            { text: '行业产能过剩担忧，{sector}板块集体下挫', impact: -0.03, scope: 'sector' },
            { text: '{stock}大股东计划减持2%股份', impact: -0.04, scope: 'stock' },
            { text: '国际油价剧烈波动，{sector}板块受冲击', impact: -0.03, scope: 'sector' },
            { text: '{stock}被下调评级至"减持"', impact: -0.04, scope: 'stock' },
            { text: '贸易摩擦升级，{sector}出口前景堪忧', impact: -0.035, scope: 'sector' },
            { text: '{stock}业绩预告不及预期，投资者信心受挫', impact: -0.05, scope: 'stock' },
            { text: '地缘政治风险上升，{sector}面临不确定性', impact: -0.03, scope: 'sector' },
        ],
        
        // 中性/综合消息
        neutral: [
            { text: '市场热点轮动，{sector}板块今日成交活跃', impact: 0.01, scope: 'sector' },
            { text: '{stock}召开股东大会，市场关注分红方案', impact: 0.015, scope: 'stock' },
            { text: '分析师：{sector}板块估值处于历史中位', impact: 0.005, scope: 'sector' },
        ],
    },
    
    // 板块名称映射
    sectorNames: {
        'TECH': '科技',
        'FINANCE': '金融',
        'CONSUMER': '消费',
        'ENERGY': '能源',
        'MEDICAL': '医药'
    },
    
    // 初始化
    init() {
        this.queue = [];
        this.lastEventTime = 0;
    },
    
    // 随机选择一只股票
    _pickStock(stocks) {
        const stockArr = Object.values(stocks);
        if (stockArr.length === 0) return null;
        return stockArr[Math.floor(Math.random() * stockArr.length)];
    },
    
    // 随机选择一只特定板块的股票
    _pickStockBySector(stocks, sector) {
        const filtered = Object.values(stocks).filter(s => s.sector === sector);
        if (filtered.length === 0) return this._pickStock(stocks);
        return filtered[Math.floor(Math.random() * filtered.length)];
    },
    
    // 生成新闻事件
    generateEvent(stocks) {
        const now = Date.now();
        if (now - this.lastEventTime < this.eventCooldown) return null;
        
        // 大概率(70%)触发新闻
        if (Math.random() > 0.7) return null;
        
        this.lastEventTime = now;
        
        // 55% 利好, 35% 利空, 10% 中性
        const roll = Math.random();
        let category, template;
        if (roll < 0.55) {
            category = 'positive';
            template = this.templates.positive[Math.floor(Math.random() * this.templates.positive.length)];
        } else if (roll < 0.9) {
            category = 'negative';
            template = this.templates.negative[Math.floor(Math.random() * this.templates.negative.length)];
        } else {
            category = 'neutral';
            template = this.templates.neutral[Math.floor(Math.random() * this.templates.neutral.length)];
        }
        
        // 选择目标
        let sector, stock;
        if (template.scope === 'sector') {
            const sectors = Object.keys(this.sectorNames);
            sector = sectors[Math.floor(Math.random() * sectors.length)];
            stock = this._pickStockBySector(stocks, sector);
        } else {
            stock = this._pickStock(stocks);
            if (stock) sector = stock.sector;
            else {
                const sectors = Object.keys(this.sectorNames);
                sector = sectors[Math.floor(Math.random() * sectors.length)];
            }
        }
        
        // 替换模板
        let text = template.text
            .replace('{sector}', this.sectorNames[sector] || sector)
            .replace('{stock}', stock ? stock.name : '某公司');
        
        const event = {
            id: now,
            text: text,
            category: category,
            impact: template.impact,
            scope: template.scope,
            sector: sector,
            stockId: stock ? stock.id : null,
            time: now,
            ttl: 15000 // 15秒显示
        };
        
        // 加入队列
        this.queue.unshift(event);
        if (this.queue.length > this.maxQueue) this.queue.pop();
        
        // 应用市场影响
        this._applyImpact(event, stocks);
        
        return event;
    },
    
    // 应用新闻对市场的影响
    _applyImpact(event, stocks) {
        if (event.scope === 'sector') {
            // 影响整个板块
            for (const stockId in stocks) {
                const s = stocks[stockId];
                if (s.sector === event.sector) {
                    const jitter = 1 + (Math.random() - 0.5) * 0.5; // ±25%随机性
                    s.currentPrice *= (1 + event.impact * jitter);
                    s.currentPrice = parseFloat(Math.max(0.01, s.currentPrice).toFixed(2));
                    // 更新蜡烛追踪数据
                    if (s._currentCandle) {
                        if (s.currentPrice > s._currentCandle.high) s._currentCandle.high = s.currentPrice;
                        if (s.currentPrice < s._currentCandle.low) s._currentCandle.low = s.currentPrice;
                        s._currentCandle.close = s.currentPrice;
                    }
                }
            }
        } else if (event.scope === 'stock' && event.stockId && stocks[event.stockId]) {
            const s = stocks[event.stockId];
            s.currentPrice *= (1 + event.impact);
            s.currentPrice = parseFloat(Math.max(0.01, s.currentPrice).toFixed(2));
            if (s._currentCandle) {
                if (s.currentPrice > s._currentCandle.high) s._currentCandle.high = s.currentPrice;
                if (s.currentPrice < s._currentCandle.low) s._currentCandle.low = s.currentPrice;
                s._currentCandle.close = s.currentPrice;
            }
        }
    },
    
    // 获取当前滚动新闻文本
    getTickerText() {
        if (this.queue.length === 0) return '欢迎来到大师之路 | 虚拟模拟，不构成投资建议';
        return this.queue[0].text;
    },
    
    // 获取最近的新闻（用于列表展示）
    getRecent(count = 5) {
        return this.queue.slice(0, count);
    },
    
    // 清理过期新闻
    update(dt) {
        const now = Date.now();
        this.queue = this.queue.filter(e => (now - e.time) < e.ttl);
    },
};

module.exports = NewsSystem;
