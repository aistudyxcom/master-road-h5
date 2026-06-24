/**
 * 数学工具
 */

const MathUtils = {
    // 随机数
    random(min, max) {
        return Math.random() * (max - min) + min;
    },
    
    // 随机整数
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    // 正态分布随机数 (Box-Muller)
    normalRandom(mean = 0, stdDev = 1) {
        let u = 0, v = 0;
        while (u === 0) u = Math.random();
        while (v === 0) v = Math.random();
        const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
        return z * stdDev + mean;
    },
    
    // clamp限制范围
    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    },
    
    // 线性插值
    lerp(a, b, t) {
        return a + (b - a) * t;
    },
    
    // 角度转弧度
    degToRad(deg) {
        return deg * Math.PI / 180;
    },
    
    // 弧度转角度
    radToDeg(rad) {
        return rad * 180 / Math.PI;
    },
    
    // 两点距离
    distance(x1, y1, x2, y2) {
        return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    },
    
    // 是否在圆内
    isInCircle(px, py, cx, cy, r) {
        return this.distance(px, py, cx, cy) <= r;
    },
    
    // 是否在矩形内
    isInRect(px, py, rx, ry, rw, rh) {
        return px >= rx && px <= rx + rw && py >= ry && py <= ry + rh;
    },
    
    // 计算百分比
    percent(value, total) {
        if (total === 0) return 0;
        return (value / total) * 100;
    },
    
    // 计算涨跌百分比
    changePercent(oldValue, newValue) {
        if (oldValue === 0) return 0;
        return ((newValue - oldValue) / oldValue) * 100;
    },
    
    // 数组求和
    sum(arr) {
        return arr.reduce((a, b) => a + b, 0);
    },
    
    // 数组平均值
    average(arr) {
        if (arr.length === 0) return 0;
        return this.sum(arr) / arr.length;
    },
    
    // 数组最大值
    max(arr) {
        return Math.max(...arr);
    },
    
    // 数组最小值
    min(arr) {
        return Math.min(...arr);
    },
    
    // 计算标准差
    stdDev(arr) {
        if (arr.length === 0) return 0;
        const avg = this.average(arr);
        const squareDiffs = arr.map(v => (v - avg) ** 2);
        return Math.sqrt(this.average(squareDiffs));
    },
    
    // 计算移动平均
    movingAverage(arr, period) {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            if (i < period - 1) {
                result.push(null);
            } else {
                const sum = arr.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
                result.push(sum / period);
            }
        }
        return result;
    },
    
    // 计算指数移动平均 (EMA)
    exponentialMovingAverage(arr, period) {
        const result = [];
        const k = 2 / (period + 1);
        
        for (let i = 0; i < arr.length; i++) {
            if (i === 0) {
                result.push(arr[i]);
            } else if (i < period - 1) {
                // SMA for initial values
                const sum = arr.slice(0, i + 1).reduce((a, b) => a + b, 0);
                result.push(sum / (i + 1));
            } else if (i === period - 1) {
                // First EMA is SMA
                const sum = arr.slice(0, period).reduce((a, b) => a + b, 0);
                result.push(sum / period);
            } else {
                result.push(arr[i] * k + result[i - 1] * (1 - k));
            }
        }
        return result;
    },
    
    // 计算MACD
    calculateMACD(prices, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
        const fastEMA = this.exponentialMovingAverage(prices, fastPeriod);
        const slowEMA = this.exponentialMovingAverage(prices, slowPeriod);
        
        const dif = [];
        for (let i = 0; i < prices.length; i++) {
            dif.push(fastEMA[i] - slowEMA[i]);
        }
        
        const dea = this.exponentialMovingAverage(dif, signalPeriod);
        
        const macd = [];
        for (let i = 0; i < dif.length; i++) {
            macd.push((dif[i] - dea[i]) * 2);
        }
        
        return { dif, dea, macd };
    },
    
    // 计算RSI
    calculateRSI(prices, period = 14) {
        const changes = [];
        for (let i = 1; i < prices.length; i++) {
            changes.push(prices[i] - prices[i - 1]);
        }
        
        const rsi = [];
        let avgGain = 0;
        let avgLoss = 0;
        
        for (let i = 0; i < changes.length; i++) {
            if (i < period) {
                const change = changes[i];
                if (change > 0) avgGain += change;
                else avgLoss -= change;
                
                if (i === period - 1) {
                    avgGain /= period;
                    avgLoss /= period;
                }
                
                rsi.push(null);
            } else if (i === period) {
                const change = changes[i];
                if (change > 0) avgGain = (avgGain * (period - 1) + change) / period;
                else avgLoss = (avgLoss * (period - 1) - change) / period;
                
                const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
                rsi.push(100 - (100 / (1 + rs)));
            } else {
                const change = changes[i];
                const gain = change > 0 ? change : 0;
                const loss = change < 0 ? -change : 0;
                
                avgGain = (avgGain * (period - 1) + gain) / period;
                avgLoss = (avgLoss * (period - 1) + loss) / period;
                
                const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
                rsi.push(100 - (100 / (1 + rs)));
            }
        }
        
        return rsi;
    },
    
    // 四舍五入到指定位数
    round(value, decimals = 2) {
        return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
    },
    
    // 格式化大数字 (如10000 -> 1万)
    formatLargeNumber(num) {
        if (num >= 100000000) {
            return (num / 100000000).toFixed(1) + '亿';
        } else if (num >= 10000) {
            return (num / 10000).toFixed(1) + '万';
        }
        return num.toString();
    }
};

module.exports = MathUtils;
