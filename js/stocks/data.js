/**
 * 30只股票定义
 */

const Config = require('../config.js');

const StockData = {
    // 科技股 (8只) - 高波动、高增长
    TECH_STOCKS: [
        { id: 'tech001', name: '创新科技', sector: 'TECH', basePrice: 88.50, pe: 45.2, pb: 6.8, dividend: 0.3 },
        { id: 'tech002', name: '智能互联', sector: 'TECH', basePrice: 156.80, pe: 52.1, pb: 8.5, dividend: 0.2 },
        { id: 'tech003', name: '云端数据', sector: 'TECH', basePrice: 42.30, pe: 68.5, pb: 12.3, dividend: 0.1 },
        { id: 'tech004', name: '芯片先锋', sector: 'TECH', basePrice: 235.60, pe: 75.8, pb: 15.2, dividend: 0.15 },
        { id: 'tech005', name: '软件帝国', sector: 'TECH', basePrice: 67.90, pe: 38.6, pb: 7.2, dividend: 0.5 },
        { id: 'tech006', name: '人工智能', sector: 'TECH', basePrice: 128.40, pe: 95.3, pb: 18.6, dividend: 0.1 },
        { id: 'tech007', name: '网络安全', sector: 'TECH', basePrice: 34.20, pe: 55.8, pb: 9.4, dividend: 0.25 },
        { id: 'tech008', name: '万物互联', sector: 'TECH', basePrice: 78.60, pe: 42.7, pb: 6.9, dividend: 0.4 }
    ],
    
    // 金融股 (6只) - 中波动、分红稳
    FINANCE_STOCKS: [
        { id: 'fin001', name: '华夏银行', sector: 'FINANCE', basePrice: 8.25, pe: 6.2, pb: 0.8, dividend: 4.2 },
        { id: 'fin002', name: '保险龙头', sector: 'FINANCE', basePrice: 45.80, pe: 12.5, pb: 1.8, dividend: 3.5 },
        { id: 'fin003', name: '券商先锋', sector: 'FINANCE', basePrice: 22.40, pe: 18.6, pb: 2.1, dividend: 1.8 },
        { id: 'fin004', name: '信托控股', sector: 'FINANCE', basePrice: 15.60, pe: 8.9, pb: 1.2, dividend: 3.2 },
        { id: 'fin005', name: '互联网金融', sector: 'FINANCE', basePrice: 12.80, pe: 25.4, pb: 3.5, dividend: 0.8 },
        { id: 'fin006', name: '财富管理', sector: 'FINANCE', basePrice: 28.90, pe: 15.2, pb: 2.6, dividend: 2.5 }
    ],
    
    // 消费股 (6只) - 中低波动、抗跌
    CONSUMER_STOCKS: [
        { id: 'con001', name: '食品饮料', sector: 'CONSUMER', basePrice: 68.50, pe: 32.5, pb: 8.2, dividend: 1.2 },
        { id: 'con002', name: '家电龙头', sector: 'CONSUMER', basePrice: 42.30, pe: 18.9, pb: 3.5, dividend: 2.8 },
        { id: 'con003', name: '服装品牌', sector: 'CONSUMER', basePrice: 15.80, pe: 22.4, pb: 4.2, dividend: 1.5 },
        { id: 'con004', name: '零售巨头', sector: 'CONSUMER', basePrice: 25.60, pe: 15.8, pb: 2.8, dividend: 2.2 },
        { id: 'con005', name: '新能源汽车', sector: 'CONSUMER', basePrice: 185.40, pe: 65.8, pb: 12.5, dividend: 0.3 },
        { id: 'con006', name: '旅游休闲', sector: 'CONSUMER', basePrice: 38.20, pe: 28.6, pb: 5.4, dividend: 1.8 }
    ],
    
    // 能源股 (5只) - 周期性波动
    ENERGY_STOCKS: [
        { id: 'ene001', name: '石油巨头', sector: 'ENERGY', basePrice: 6.85, pe: 8.5, pb: 1.2, dividend: 5.2 },
        { id: 'ene002', name: '电力龙头', sector: 'ENERGY', basePrice: 4.25, pe: 12.8, pb: 1.5, dividend: 4.5 },
        { id: 'ene003', name: '煤炭先锋', sector: 'ENERGY', basePrice: 12.40, pe: 6.5, pb: 1.1, dividend: 6.8 },
        { id: 'ene004', name: '光伏能源', sector: 'ENERGY', basePrice: 28.60, pe: 35.8, pb: 4.8, dividend: 1.2 },
        { id: 'ene005', name: '氢能源', sector: 'ENERGY', basePrice: 45.80, pe: 88.5, pb: 8.5, dividend: 0.2 }
    ],
    
    // 医药股 (5只) - 事件驱动型
    MEDICAL_STOCKS: [
        { id: 'med001', name: '创新药企', sector: 'MEDICAL', basePrice: 125.60, pe: 85.5, pb: 12.8, dividend: 0.5 },
        { id: 'med002', name: '医疗器械', sector: 'MEDICAL', basePrice: 68.40, pe: 45.8, pb: 8.5, dividend: 1.2 },
        { id: 'med003', name: '中药老字号', sector: 'MEDICAL', basePrice: 35.80, pe: 28.6, pb: 5.2, dividend: 2.5 },
        { id: 'med004', name: '疫苗龙头', sector: 'MEDICAL', basePrice: 85.20, pe: 55.8, pb: 9.8, dividend: 0.8 },
        { id: 'med005', name: '医疗服务', sector: 'MEDICAL', basePrice: 52.40, pe: 62.5, pb: 11.2, dividend: 0.6 }
    ],
    
    // 获取所有股票
    getAllStocks() {
        return [
            ...this.TECH_STOCKS,
            ...this.FINANCE_STOCKS,
            ...this.CONSUMER_STOCKS,
            ...this.ENERGY_STOCKS,
            ...this.MEDICAL_STOCKS
        ];
    },
    
    // 根据ID获取股票
    getStockById(id) {
        const all = this.getAllStocks();
        return all.find(s => s.id === id);
    },
    
    // 根据板块获取股票
    getStocksBySector(sector) {
        const all = this.getAllStocks();
        return all.filter(s => s.sector === sector);
    },
    
    // 获取解锁的股票 (根据段位)
    getUnlockedStocks(level) {
        const all = this.getAllStocks();
        return all.filter(s => s.unlockLevel <= level);
    },
    
    // 初始化股票数据 (添加运行时属性)
    initStocks() {
        const stocks = {};
        const all = this.getAllStocks();
        const sectors = Object.keys(Config.SECTORS);
        
        all.forEach((stock, index) => {
            // 根据段位设置解锁等级
            const sectorIndex = sectors.indexOf(stock.sector);
            if (sectorIndex === 0) stock.unlockLevel = 1;  // 科技 青铜
            else if (sectorIndex === 1) stock.unlockLevel = 2;  // 金融 白银
            else if (sectorIndex === 2) stock.unlockLevel = 2;  // 消费 白银
            else if (sectorIndex === 3) stock.unlockLevel = 3;  // 能源 黄金
            else if (sectorIndex === 4) stock.unlockLevel = 4;  // 医药 铂金
            
            stocks[stock.id] = {
                ...stock,
                currentPrice: stock.basePrice,
                previousClose: stock.basePrice,
                openPrice: stock.basePrice,
                highPrice: stock.basePrice,
                lowPrice: stock.basePrice,
                change: 0,
                changeRate: 0,
                volume: Math.floor(Math.random() * 10000000) + 1000000,
                prices: [stock.basePrice],
                trendPhase: ['bull', 'bear', 'sideways'][Math.floor(Math.random() * 3)],
                trendStrength: Math.random() * 0.5 + 0.5,
                eventCooldown: 0,
                lastPrice: stock.basePrice
            };
        });
        
        return stocks;
    }
};

module.exports = StockData;
