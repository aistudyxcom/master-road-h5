/**
 * 通知系统
 */

const Components = require('../ui/components.js');

const NotificationSystem = {
    notifications: [],
    
    // 显示通知
    show(message, type = 'info', duration = 2000) {
        this.notifications.push({
            id: Date.now(),
            message,
            type,
            duration,
            startTime: Date.now(),
            alpha: 0,
            y: 0
        });
        
        // 自动移除
        setTimeout(() => {
            this.remove(message);
        }, duration + 500);
    },
    
    // 移除通知
    remove(id) {
        const index = this.notifications.findIndex(n => n.id === id);
        if (index > -1) {
            this.notifications.splice(index, 1);
        }
    },
    
    // 更新通知
    update() {
        const now = Date.now();
        
        for (const notif of this.notifications) {
            const elapsed = now - notif.startTime;
            
            // 淡入
            if (elapsed < 200) {
                notif.alpha = elapsed / 200;
                notif.y = -20 * (1 - notif.alpha);
            }
            // 正常显示
            else if (elapsed < notif.duration) {
                notif.alpha = 1;
                notif.y = 0;
            }
            // 淡出
            else {
                const fadeOut = elapsed - notif.duration;
                notif.alpha = Math.max(0, 1 - fadeOut / 300);
                notif.y = -20 * notif.alpha;
            }
        }
    },
    
    // 渲染通知
    render(ctx, canvasWidth, s = 1) {
        let offsetY = 0;
        
        for (const notif of this.notifications) {
            const sw = s || 1;
            const width = Math.min(500 * sw, canvasWidth - 40 * sw);
            const height = 60 * sw;
            const x = (canvasWidth - width) / 2;
            const y = 120 * sw + offsetY + notif.y * sw;
            
            ctx.save();
            ctx.globalAlpha = notif.alpha;
            
            // 背景
            const colors = {
                info: 'rgba(50, 50, 50, 0.9)',
                success: 'rgba(46, 213, 115, 0.9)',
                error: 'rgba(255, 71, 87, 0.9)',
                warning: 'rgba(255, 215, 0, 0.9)'
            };
            
            ctx.fillStyle = colors[notif.type] || colors.info;
            ctx.beginPath();
            ctx.roundRect(x, y, width, height, 10 * sw);
            ctx.fill();
            
            // 文字
            ctx.fillStyle = '#FFFFFF';
            ctx.font = `${28 * sw}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(notif.message, canvasWidth / 2, y + height / 2);
            
            ctx.restore();
            
            offsetY += height + 10 * sw;
        }
    },
    
    // 清空所有通知
    clear() {
        this.notifications = [];
    }
};

// 场景基类
class BaseScene {
    constructor(ctx, canvas, scale, options = {}) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.scale = scale;
        this.options = options;
        this.width = canvas.width;
        this.height = canvas.height;
        this.buttons = [];
        this.cards = [];
        this.animations = [];
        this.touchHandlers = {};
    }
    
    onEnter() {}
    onExit() {}
    update(dt) {}
    render() {}
    
    // 添加按钮
    addButton(x, y, width, height, text, options = {}) {
        const button = new Components.Button(
            x * this.scale,
            y * this.scale,
            width * this.scale,
            height * this.scale,
            text,
            {
                ...options,
                fontSize: (options.fontSize || 36) * this.scale
            }
        );
        this.buttons.push(button);
        return button;
    }
    
    // 添加卡片
    addCard(x, y, width, height, options = {}) {
        const card = new Components.Card(
            x * this.scale,
            y * this.scale,
            width * this.scale,
            height * this.scale,
            options
        );
        this.cards.push(card);
        return card;
    }
    
    onTouchStart(x, y) {
        for (const button of this.buttons) {
            if (button.onTouchStart(x, y)) return true;
        }
        for (const card of this.cards) {
            if (card.onTouchStart(x, y)) return true;
        }
        if (this.touchHandlers.start) {
            return this.touchHandlers.start(x, y);
        }
        return false;
    }
    
    onTouchMove(x, y) {
        if (this.touchHandlers.move) {
            this.touchHandlers.move(x, y);
        }
    }
    
    onTouchEnd(x, y) {
        for (const button of this.buttons) {
            button.onTouchEnd(x, y);
        }
        for (const card of this.cards) {
            card.onTouchEnd(x, y);
        }
        if (this.touchHandlers.end) {
            this.touchHandlers.end(x, y);
        }
    }
    
    // 显示Toast
    showToast(message, duration) {
        NotificationSystem.show(message, 'info', duration);
    }
    
    // 显示成功提示
    showSuccess(message) {
        NotificationSystem.show(message, 'success');
    }
    
    // 显示错误提示
    showError(message) {
        NotificationSystem.show(message, 'error');
    }
}

module.exports = { NotificationSystem, BaseScene };
