/**
 * 主题配色
 */

const Theme = {
    // 颜色
    colors: {
        // 背景
        bg: '#1A1A2E',
        bgDark: '#12121F',
        card: '#16213E',
        cardLight: '#1F2B4D',
        
        // 主色
        primary: '#FFD700',
        primaryDark: '#CC9900',
        primaryLight: '#FFDF33',
        
        // 涨跌
        up: '#FF4757',
        down: '#2ED573',
        flat: '#A0A0B0',
        
        // 文字
        text: '#FFFFFF',
        textSecondary: '#A0A0B0',
        textMuted: '#6C6C80',
        
        // 边框
        border: 'rgba(255, 255, 255, 0.1)',
        borderLight: 'rgba(255, 255, 255, 0.2)',
        
        // 渐变
        gradientGold: ['#FFD700', '#FFA500'],
        gradientUp: ['#FF4757', '#FF6B7A'],
        gradientDown: ['#2ED573', '#5AE592'],
        
        // 板块颜色
        sector: {
            TECH: '#4FC3F7',
            FINANCE: '#FFD54F',
            CONSUMER: '#81C784',
            ENERGY: '#FF8A65',
            MEDICAL: '#BA68C8'
        }
    },
    
    // 阴影
    shadows: {
        card: {
            offsetX: 0,
            offsetY: 4,
            blur: 12,
            color: 'rgba(0, 0, 0, 0.3)'
        },
        button: {
            offsetX: 0,
            offsetY: 2,
            blur: 8,
            color: 'rgba(0, 0, 0, 0.2)'
        }
    },
    
    // 字体大小
    fontSize: {
        xs: 20,
        sm: 24,
        md: 28,
        lg: 32,
        xl: 40,
        xxl: 56
    },
    
    // 间距
    spacing: {
        xs: 10,
        sm: 15,
        md: 20,
        lg: 30,
        xl: 40
    },
    
    // 圆角
    borderRadius: {
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        full: 999
    },
    
    // 获取板块颜色
    getSectorColor(sector) {
        return this.colors.sector[sector] || this.colors.textSecondary;
    },
    
    // 获取涨跌颜色
    getChangeColor(change) {
        if (change > 0) return this.colors.up;
        if (change < 0) return this.colors.down;
        return this.colors.flat;
    },
    
    // 创建渐变
    createGradient(ctx, x1, y1, x2, y2, colors) {
        const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
        colors.forEach((color, index) => {
            gradient.addColorStop(index / (colors.length - 1), color);
        });
        return gradient;
    },
    
    // 绘制圆角矩形
    roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    },
    
    // 绘制圆形头像背景
    circleAvatar(ctx, x, y, r, bgColor) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = bgColor;
        ctx.fill();
    }
};

module.exports = Theme;
