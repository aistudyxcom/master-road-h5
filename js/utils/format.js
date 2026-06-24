/**
 * 格式化工具
 */

const Format = {
    // 格式化金额
    money(value, decimals = 2) {
        if (typeof value !== 'number') value = parseFloat(value) || 0;
        return value.toLocaleString('zh-CN', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
    },
    
    // 格式化金额(带符号)
    moneyWithSign(value, decimals = 2) {
        const sign = value >= 0 ? '+' : '';
        return sign + this.money(value, decimals);
    },
    
    // 格式化百分比
    percent(value, decimals = 2) {
        if (typeof value !== 'number') value = parseFloat(value) || 0;
        return (value * 100).toFixed(decimals) + '%';
    },
    
    // 格式化百分比(带符号)
    percentWithSign(value, decimals = 2) {
        const sign = value >= 0 ? '+' : '';
        return sign + this.percent(value, decimals);
    },
    
    // 格式化涨跌幅
    changeRate(value) {
        if (typeof value !== 'number') value = parseFloat(value) || 0;
        const sign = value >= 0 ? '+' : '';
        return sign + value.toFixed(2) + '%';
    },
    
    // 格式化股票价格
    price(value) {
        if (typeof value !== 'number') value = parseFloat(value) || 0;
        return value.toFixed(2);
    },
    
    // 格式化成交量
    volume(value) {
        if (value >= 100000000) {
            return (value / 100000000).toFixed(2) + '亿';
        } else if (value >= 10000) {
            return (value / 10000).toFixed(2) + '万';
        }
        return value.toLocaleString();
    },
    
    // 格式化日期
    date(timestamp, format = 'Y-M-D') {
        const date = new Date(timestamp);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hour = String(date.getHours()).padStart(2, '0');
        const minute = String(date.getMinutes()).padStart(2, '0');
        const second = String(date.getSeconds()).padStart(2, '0');
        
        return format
            .replace('Y', year)
            .replace('M', month)
            .replace('D', day)
            .replace('h', hour)
            .replace('m', minute)
            .replace('s', second);
    },
    
    // 格式化时间戳为相对时间
    relativeTime(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
        if (days > 0) return days + '天前';
        if (hours > 0) return hours + '小时前';
        if (minutes > 0) return minutes + '分钟前';
        return '刚刚';
    },
    
    // 格式化时长 (秒)
    duration(seconds) {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        
        if (h > 0) {
            return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        }
        return `${m}:${String(s).padStart(2, '0')}`;
    },
    
    // 格式化倒计时
    countdown(endTime) {
        const now = Date.now();
        const diff = endTime - now;
        
        if (diff <= 0) return '00:00:00';
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    },
    
    // 格式化昵称 (脱敏)
    nickname(name, showLength = 2) {
        if (!name) return '匿名';
        if (name.length <= showLength) return name;
        return name.substring(0, showLength) + '***';
    },
    
    // 格式化股票代码
    stockCode(code) {
        return code.toUpperCase();
    },
    
    // 格式化盈亏
    profit(value) {
        if (value > 0) {
            return `+${this.money(value)}`;
        } else if (value < 0) {
            return this.money(value);
        }
        return '0.00';
    },
    
    // 格式化持仓数量
    shares(quantity) {
        return quantity + '股';
    },
    
    // 格式化持仓数量(手)
    lots(quantity) {
        return (quantity / 100) + '手';
    },
    
    // 截断文本
    truncate(text, maxLength, ellipsis = '...') {
        if (!text || text.length <= maxLength) return text;
        return text.substring(0, maxLength - ellipsis.length) + ellipsis;
    },
    
    // 格式化PE
    pe(value) {
        if (!value || value <= 0) return '-';
        return value.toFixed(1);
    },
    
    // 格式化PB
    pb(value) {
        if (!value || value <= 0) return '-';
        return value.toFixed(2);
    },
    
    // 格式化股息率
    dividendYield(value) {
        if (!value || value <= 0) return '-';
        return value.toFixed(2) + '%';
    },
    
    // 格式化游戏天数
    gameDay(day) {
        return `第${day}天`;
    },
    
    // 格式化交易方向
    direction(dir) {
        if (dir === 'buy') return '买入';
        if (dir === 'sell') return '卖出';
        return dir;
    },
    
    // 格式化订单类型
    orderType(type) {
        const types = {
            market: '市价单',
            limit: '限价单',
            stop_loss: '止损单',
            take_profit: '止盈单'
        };
        return types[type] || type;
    },
    
    // 数字转中文
    toChineseNum(num) {
        const chineseNum = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
        if (num <= 10) return chineseNum[num];
        if (num < 20) return '十' + chineseNum[num - 10];
        if (num < 100) {
            const ten = Math.floor(num / 10);
            const one = num % 10;
            return chineseNum[ten] + '十' + (one > 0 ? chineseNum[one] : '');
        }
        return num.toString();
    }
};

module.exports = Format;
