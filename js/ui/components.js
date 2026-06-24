/**
 * UI组件库
 */
const Theme = require('./theme.js');   // ← 加这一行

const Components = {
    /**
     * 按钮组件
     */
    Button: class Button {
        constructor(x, y, width, height, text, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.text = text;
            this.bgColor = options.bgColor || Theme.colors.primary;
            this.textColor = options.textColor || '#FFFFFF';
            this.borderRadius = options.borderRadius || 10;
            this.fontSize = options.fontSize || 28;
            this.disabled = options.disabled || false;
            this.pressed = false;
            this.onTap = options.onTap || null;
        }
        
        contains(x, y) {
            return x >= this.x && x <= this.x + this.width &&
                   y >= this.y && y <= this.y + this.height;
        }
        
        onTouchStart(x, y) {
            if (this.disabled) return;
            if (this.contains(x, y)) {
                this.pressed = true;
                return true;
            }
            return false;
        }
        
        onTouchEnd(x, y) {
            if (this.pressed && this.contains(x, y)) {
                if (this.onTap) {
                    this.onTap();
                }
            }
            this.pressed = false;
        }
        
        render(ctx) {
            ctx.save();
            
            // 按钮背景
            ctx.fillStyle = this.disabled ? '#666666' : (this.pressed ? this.darken(this.bgColor) : this.bgColor);
            this.roundRect(ctx, this.x, this.y, this.width, this.height, this.borderRadius);
            ctx.fill();
            
            // 按钮文字
            ctx.fillStyle = this.textColor;
            ctx.font = `bold ${this.fontSize}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.text, this.x + this.width / 2, this.y + this.height / 2);
            
            ctx.restore();
        }
        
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
        }
        
        darken(color) {
            const rgb = this.hexToRgb(color);
            return `rgb(${Math.floor(rgb.r * 0.8)}, ${Math.floor(rgb.g * 0.8)}, ${Math.floor(rgb.b * 0.8)})`;
        }
        
        hexToRgb(hex) {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : { r: 0, g: 0, b: 0 };
        }
    },
    
    /**
     * 卡片组件
     */
    Card: class Card {
        constructor(x, y, width, height, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.bgColor = options.bgColor || Theme.colors.card;
            this.borderColor = options.borderColor || Theme.colors.border;
            this.borderWidth = options.borderWidth || 1;
            this.borderRadius = options.borderRadius || 15;
            this.padding = options.padding || 20;
            this.onTap = options.onTap || null;
            this.pressed = false;
        }
        
        contains(x, y) {
            return x >= this.x && x <= this.x + this.width &&
                   y >= this.y && y <= this.y + this.height;
        }
        
        onTouchStart(x, y) {
            if (this.onTap && this.contains(x, y)) {
                this.pressed = true;
                return true;
            }
            return false;
        }
        
        onTouchEnd(x, y) {
            if (this.pressed && this.contains(x, y)) {
                if (this.onTap) {
                    this.onTap();
                }
            }
            this.pressed = false;
        }
        
        render(ctx) {
            ctx.save();
            
            const scale = this.pressed ? 0.98 : 1;
            const offsetX = (1 - scale) * this.width / 2;
            const offsetY = (1 - scale) * this.height / 2;
            
            ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
            ctx.scale(scale, scale);
            ctx.translate(-this.width / 2, -this.height / 2);
            
            // 卡片背景
            ctx.fillStyle = this.pressed ? this.darken(this.bgColor) : this.bgColor;
            this.roundRect(ctx, 0, 0, this.width, this.height, this.borderRadius);
            ctx.fill();
            
            // 边框
            if (this.borderWidth > 0) {
                ctx.strokeStyle = this.borderColor;
                ctx.lineWidth = this.borderWidth;
                ctx.stroke();
            }
            
            ctx.restore();
        }
        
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
        }
        
        darken(color) {
            const rgb = this.hexToRgb(color);
            return `rgb(${Math.floor(rgb.r * 0.9)}, ${Math.floor(rgb.g * 0.9)}, ${Math.floor(rgb.b * 0.9)})`;
        }
        
        hexToRgb(hex) {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : { r: 22, g: 33, b: 62 };
        }
    },
    
    /**
     * 列表组件
     */
    ListView: class ListView {
        constructor(x, y, width, height, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.items = options.items || [];
            this.itemHeight = options.itemHeight || 80;
            this.renderItem = options.renderItem || this.defaultRenderItem;
            this.onItemTap = options.onItemTap || null;
            this.scrollY = 0;
            this.maxScroll = 0;
            this.lastTouchY = 0;
            this.velocity = 0;
            this.friction = 0.95;
            this.bouncing = true;
            
            this.updateScroll();
        }
        
        updateScroll() {
            const contentHeight = this.items.length * this.itemHeight;
            this.maxScroll = Math.max(0, contentHeight - this.height);
        }
        
        setItems(items) {
            this.items = items;
            this.scrollY = 0;
            this.updateScroll();
        }
        
        onTouchStart(x, y) {
            if (x >= this.x && x <= this.x + this.width &&
                y >= this.y && y <= this.y + this.height) {
                this.lastTouchY = y;
                this.touchStartX = x;
                this.touchStartY = y;
                this.velocity = 0;
                return true;
            }
            return false;
        }
        
        onTouchMove(x, y) {
            const deltaY = y - this.lastTouchY;
            this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY - deltaY));
            this.velocity = -deltaY;
            this.lastTouchY = y;
        }
        
        onTouchEnd(x, y) {
            // 惯性滚动
            if (this.velocity > 0.1 && this.maxScroll > 0) return;
            
            // 检测点击（移动距离小 = 点击而非滑动）
            if (this.touchStartX !== undefined && this.touchStartY !== undefined && this.onItemTap) {
                const dx = Math.abs((x || this.touchStartX) - this.touchStartX);
                const dy = Math.abs((y || this.touchStartY) - this.touchStartY);
                if (dx < 10 && dy < 10) {
                    const tapY = this.touchStartY - this.y + this.scrollY;
                    const index = Math.floor(tapY / this.itemHeight);
                    if (index >= 0 && index < this.items.length) {
                        this.onItemTap(this.items[index], index);
                    }
                }
                this.touchStartX = undefined;
                this.touchStartY = undefined;
            }
        }
        
        update(dt) {
            if (Math.abs(this.velocity) > 0.1) {
                this.velocity *= this.friction;
                this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollY + this.velocity));
            } else {
                this.velocity = 0;
            }
            
            // 弹性效果
            if (this.bouncing && this.scrollY > this.maxScroll) {
                this.scrollY = this.maxScroll + (this.scrollY - this.maxScroll) * 0.1;
            }
        }
        
        render(ctx) {
            ctx.save();
            
            // 裁剪区域
            ctx.beginPath();
            ctx.rect(this.x, this.y, this.width, this.height);
            ctx.clip();
            
            // 渲染可见项
            const startIndex = Math.floor(this.scrollY / this.itemHeight);
            const endIndex = Math.min(this.items.length, startIndex + Math.ceil(this.height / this.itemHeight) + 1);
            
            for (let i = startIndex; i < endIndex; i++) {
                const itemY = this.y + i * this.itemHeight - this.scrollY;
                if (itemY + this.itemHeight < this.y || itemY > this.y + this.height) continue;
                
                this.renderItem(ctx, this.items[i], this.x, itemY, this.width, this.itemHeight, i);
            }
            
            // 滚动条
            if (this.maxScroll > 0) {
                const scrollBarHeight = Math.max(20, this.height * (this.height / (this.items.length * this.itemHeight)));
                const scrollBarY = this.y + (this.height - scrollBarHeight) * (this.scrollY / this.maxScroll);
                
                ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.fillRect(this.x + this.width - 4, scrollBarY, 4, scrollBarHeight);
            }
            
            ctx.restore();
        }
        
        defaultRenderItem(ctx, item, x, y, w, h, index) {
            ctx.fillStyle = Theme.colors.card;
            ctx.fillRect(x, y, w, h - 1);
            ctx.fillStyle = Theme.colors.text;
            ctx.font = '36px sans-serif';
            ctx.textBaseline = 'middle';
            ctx.fillText(item.name || item, x + 20, y + h / 2);
        }
    },
    
    /**
     * 标签栏组件
     */
    TabBar: class TabBar {
        constructor(x, y, width, height, tabs, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.tabs = tabs;
            this.selectedIndex = options.defaultIndex || 0;
            this.bgColor = options.bgColor || Theme.colors.card;
            this.activeColor = options.activeColor || Theme.colors.primary;
            this.inactiveColor = options.inactiveColor || Theme.colors.textSecondary;
            this.onChange = options.onChange || null;
            this.tabsWidth = width / tabs.length;
        }
        
        onTouchStart(x, y) {
            if (y >= this.y && y <= this.y + this.height) {
                const index = Math.floor((x - this.x) / this.tabsWidth);
                console.log('[TabBar] touch at (' + x.toFixed(0) + ',' + y.toFixed(0) + '), barY=' + this.y.toFixed(0) + '-' + (this.y+this.height).toFixed(0) + ', index=' + index + ', sel=' + this.selectedIndex);
                if (index >= 0 && index < this.tabs.length && index !== this.selectedIndex) {
                    this.selectedIndex = index;
                    console.log('[TabBar] switching to tab ' + index + ' (' + this.tabs[index].name + ')');
                    if (this.onChange) {
                        this.onChange(index);
                    }
                    return true;
                }
                console.log('[TabBar] no action (same tab or invalid)');
            }
            return false;
        }
        
        onTouchEnd(x, y) {
            // TabBar 的触摸结束处理，当前无需额外操作
        }
        
        render(ctx) {
            ctx.save();
            
            // 背景
            ctx.fillStyle = this.bgColor;
            ctx.fillRect(this.x, this.y, this.width, this.height);
            
            // 顶部边框
            ctx.strokeStyle = Theme.colors.border;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.width, this.y);
            ctx.stroke();
            
            // 标签
            for (let i = 0; i < this.tabs.length; i++) {
                const tab = this.tabs[i];
                const tabX = this.x + i * this.tabsWidth + this.tabsWidth / 2;
                const tabY = this.y + this.height / 2;
                
                // 图标
                ctx.fillStyle = i === this.selectedIndex ? this.activeColor : this.inactiveColor;
                ctx.font = '44px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(tab.icon, tabX, tabY - 22);
                
                // 文字
                ctx.fillStyle = i === this.selectedIndex ? this.activeColor : this.inactiveColor;
                ctx.font = '28px sans-serif';
                ctx.fillText(tab.name, tabX, tabY + 26);
                
                // 选中指示器
                if (i === this.selectedIndex) {
                    ctx.fillStyle = this.activeColor;
                    ctx.fillRect(tabX - 15, this.y + this.height - 4, 30, 3);
                }
            }
            
            ctx.restore();
        }
    },
    
    /**
     * 弹窗组件
     */
    Modal: class Modal {
        constructor(options = {}) {
            this.title = options.title || '';
            this.content = options.content || '';
            this.buttons = options.buttons || [{ text: '确定', onTap: () => {} }];
            this.width = options.width || 560;
            this.height = options.height || 400;
            this.visible = false;
            this.onClose = options.onClose || null;
        }
        
        show() {
            this.visible = true;
        }
        
        hide() {
            this.visible = false;
            if (this.onClose) {
                this.onClose();
            }
        }
        
        render(ctx, canvasWidth, canvasHeight) {
            if (!this.visible) return;
            
            ctx.save();
            
            // 半透明遮罩
            ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
            ctx.fillRect(0, 0, canvasWidth, canvasHeight);
            
            // 弹窗居中
            const x = (canvasWidth - this.width) / 2;
            const y = (canvasHeight - this.height) / 2;
            
            // 弹窗背景
            ctx.fillStyle = Theme.colors.card;
            this.roundRect(ctx, x, y, this.width, this.height, 20);
            ctx.fill();
            
            // 标题
            if (this.title) {
                ctx.fillStyle = Theme.colors.text;
                ctx.font = 'bold 42px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'top';
                ctx.fillText(this.title, canvasWidth / 2, y + 30);
            }
            
            // 内容
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = '36px sans-serif';
            ctx.fillText(this.content, canvasWidth / 2, y + 90, this.width - 40);
            
            // 按钮
            const buttonWidth = 200;
            const buttonHeight = 70;
            const buttonY = y + this.height - buttonHeight - 30;
            const totalButtonWidth = this.buttons.length * buttonWidth + (this.buttons.length - 1) * 20;
            let buttonX = (canvasWidth - totalButtonWidth) / 2;
            
            for (const button of this.buttons) {
                ctx.fillStyle = Theme.colors.primary;
                this.roundRect(ctx, buttonX, buttonY, buttonWidth, buttonHeight, 10);
                ctx.fill();
                
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 36px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(button.text, buttonX + buttonWidth / 2, buttonY + buttonHeight / 2);
                
                buttonX += buttonWidth + 20;
            }
            
            ctx.restore();
        }
        
        onTouchStart(x, y, canvasWidth, canvasHeight) {
            if (!this.visible) return false;
            
            const buttonWidth = 200;
            const buttonHeight = 70;
            const buttonY = (canvasHeight - this.height) / 2 + this.height - buttonHeight - 30;
            const totalButtonWidth = this.buttons.length * buttonWidth + (this.buttons.length - 1) * 20;
            let buttonX = (canvasWidth - totalButtonWidth) / 2;
            
            for (let i = 0; i < this.buttons.length; i++) {
                if (x >= buttonX && x <= buttonX + buttonWidth && y >= buttonY && y <= buttonY + buttonHeight) {
                    if (this.buttons[i].onTap) {
                        this.buttons[i].onTap();
                    }
                    return true;
                }
                buttonX += buttonWidth + 20;
            }
            
            return true;
        }
        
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
        }
    },
    
    /**
     * Toast轻提示
     */
    Toast: class Toast {
        constructor(message, duration = 2000) {
            this.message = message;
            this.duration = duration;
            this.visible = false;
            this.alpha = 0;
            this.y = 0;
        }
        
        show() {
            this.visible = true;
            this.alpha = 0;
            this.y = 0;
            
            // 淡入
            const fadeIn = () => {
                if (this.alpha < 1) {
                    this.alpha += 0.1;
                    this.y = -20 * (1 - this.alpha);
                    setTimeout(fadeIn, 30);
                }
            };
            fadeIn();
            
            // 自动隐藏
            setTimeout(() => {
                this.hide();
            }, this.duration);
        }
        
        hide() {
            this.visible = false;
        }
        
        render(ctx, canvasWidth, canvasHeight) {
            if (!this.visible) return;
            
            ctx.save();
            
            const width = Math.min(500, ctx.measureText(this.message).width + 60);
            const height = 70;
            const x = (canvasWidth - width) / 2;
            const y = canvasHeight / 2 - 100 + this.y;
            
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
            ctx.fillRect(x, y, width, height);
            
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '36px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.message, canvasWidth / 2, y + height / 2);
            
            ctx.restore();
        }
    },
    
    /**
     * 进度条组件
     */
    ProgressBar: class ProgressBar {
        constructor(x, y, width, height, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.progress = options.progress || 0;
            this.bgColor = options.bgColor || 'rgba(255, 255, 255, 0.2)';
            this.fillColor = options.fillColor || Theme.colors.primary;
            this.borderRadius = options.borderRadius || height / 2;
            this.showText = options.showText !== false;
            this.textColor = options.textColor || '#FFFFFF';
            this.animated = options.animated !== false;
            this.targetProgress = this.progress;
        }
        
        setProgress(value) {
            this.targetProgress = Math.max(0, Math.min(100, value));
            if (!this.animated) {
                this.progress = this.targetProgress;
            }
        }
        
        update(dt) {
            if (this.animated && Math.abs(this.progress - this.targetProgress) > 0.1) {
                this.progress += (this.targetProgress - this.progress) * 0.1;
            } else {
                this.progress = this.targetProgress;
            }
        }
        
        render(ctx) {
            ctx.save();
            
            // 背景
            ctx.fillStyle = this.bgColor;
            ctx.beginPath();
            ctx.roundRect(this.x, this.y, this.width, this.height, this.borderRadius);
            ctx.fill();
            
            // 填充
            if (this.progress > 0) {
                const fillWidth = (this.width - 4) * (this.progress / 100);
                ctx.fillStyle = this.fillColor;
                ctx.beginPath();
                ctx.roundRect(this.x + 2, this.y + 2, fillWidth, this.height - 4, this.borderRadius - 2);
                ctx.fill();
            }
            
            // 文字
            if (this.showText) {
                ctx.fillStyle = this.textColor;
                ctx.font = `${this.height * 0.6}px sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(`${Math.floor(this.progress)}%`, this.x + this.width / 2, this.y + this.height / 2);
            }
            
            ctx.restore();
        }
    },
    
    /**
     * K线图组件 — 蜡烛图(OHLC) + 成交量 + MACD 三区联动
     */
    KlineChart: class KlineChart {
        constructor(x, y, width, height, options = {}) {
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.data = null;
            this.candles = [];
            this.volumes = [];
            this.ma5 = [];
            this.ma20 = [];
            this.macd = null;
            this.scrollX = 0;
            this.colors = {
                up: '#26A69A',          // 阳线绿（A股习惯）
                down: '#EF5350',        // 阴线红
                ma5: '#FFD700',
                ma20: '#4FC3F7',
                grid: 'rgba(255, 255, 255, 0.06)',
                text: Theme.colors.textSecondary,
                dif: '#FF9800',         // DIF线
                dea: '#2196F3',         // DEA线
                macdUp: '#26A69A',
                macdDown: '#EF5350'
            };
            
            // 三区比例：K线60% | 成交量18% | MACD 22%
            this.mainRatio = 0.58;
            this.volRatio = 0.17;
            this.macdRatio = 0.25;
            
            this.padding = { top: 8, right: 40, bottom: 4, left: 4 };
            
            // 可见蜡烛数
            this.visibleCount = Math.floor(this.width / 10);
            this.candleWidth = Math.max(4, this.width / this.visibleCount * 0.7);
            this.candleGap = this.width / this.visibleCount * 0.3;
        }
        
        setData(klineData) {
            if (!klineData) return;
            this.candles = klineData.candles || [];
            this.volumes = klineData.volumes || [];
            this.ma5 = klineData.ma5 || [];
            this.ma20 = klineData.ma20 || [];
            this.macd = klineData.macd || null;
            
            // 自动滚动到最新
            this.scrollX = Math.max(0, this.candles.length - this.visibleCount);
        }
        
        render(ctx) {
            if (!this.candles || this.candles.length < 2) {
                // 无数据时显示提示
                ctx.save();
                ctx.fillStyle = Theme.colors.textSecondary;
                ctx.font = '28px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('正在加载K线数据...', this.x + this.width / 2, this.y + this.height / 2);
                ctx.restore();
                return;
            }
            
            ctx.save();
            
            const w = this.width;
            
            // 可见范围
            const startIdx = Math.max(0, this.scrollX);
            const endIdx = Math.min(this.candles.length, startIdx + this.visibleCount);
            const visibleCandles = this.candles.slice(startIdx, endIdx);
            
            // 计算各分区高度
            const mainH = this.height * this.mainRatio;
            const volH = this.height * this.volRatio;
            const macdH = this.height * this.macdRatio;
            
            const mainY = this.y;
            const volY = mainY + mainH;
            const macdY = volY + volH;
            
            // === 渲染主图(K线 + MA) ===
            this.renderMainChart(ctx, visibleCandles, startIdx, endIdx, mainY, mainH, w);
            
            // === 渲染成交量 ===
            this.renderVolume(ctx, visibleCandles, startIdx, endIdx, volY, volH, w);
            
            // === 渲染MACD ===
            if (this.macd) {
                this.renderMACD(ctx, startIdx, endIdx, macdY, macdH, w);
            }
            
            ctx.restore();
        }
        
        // ========== 主图：蜡烛 + MA ==========
        renderMainChart(ctx, visibleCandles, startIdx, endIdx, y, height, w) {
            const pt = this.padding;
            
            // 裁剪区域
            ctx.save();
            ctx.beginPath();
            ctx.rect(this.x, y, w, height);
            ctx.clip();
            
            // 计算价格范围
            let minPrice = Infinity, maxPrice = -Infinity;
            for (const c of visibleCandles) {
                if (c.low < minPrice) minPrice = c.low;
                if (c.high > maxPrice) maxPrice = c.high;
            }
            // 包含MA范围
            for (let i = startIdx; i < endIdx; i++) {
                if (this.ma5[i] !== null && this.ma5[i] !== undefined) {
                    if (this.ma5[i] < minPrice) minPrice = this.ma5[i];
                    if (this.ma5[i] > maxPrice) maxPrice = this.ma5[i];
                }
                if (this.ma20[i] !== null && this.ma20[i] !== undefined) {
                    if (this.ma20[i] < minPrice) minPrice = this.ma20[i];
                    if (this.ma20[i] > maxPrice) maxPrice = this.ma20[i];
                }
            }
            
            if (minPrice === Infinity) { ctx.restore(); return; }
            const priceRange = maxPrice - minPrice || 1;
            const chartH = height - pt.top - pt.bottom;
            const chartW = w - pt.left - pt.right;
            
            // 坐标转换
            const toX = (i) => this.x + pt.left + i * (chartW / this.visibleCount);
            const toY = (p) => y + pt.top + chartH - ((p - minPrice) / priceRange) * chartH;
            
            // 网格线
            ctx.strokeStyle = this.colors.grid;
            ctx.lineWidth = 0.5;
            for (let i = 0; i <= 4; i++) {
                const gy = y + pt.top + (chartH / 4) * i;
                const price = maxPrice - (priceRange / 4) * i;
                ctx.beginPath();
                ctx.moveTo(this.x, gy);
                ctx.lineTo(this.x + w, gy);
                ctx.stroke();
                
                // 价格标签
                ctx.fillStyle = this.colors.text;
                ctx.font = '14px sans-serif';
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                ctx.fillText(price.toFixed(2), this.x + w - 2, gy);
            }
            
            // 绘制蜡烛
            const cw = this.candleWidth;
            const cg = this.candleGap;
            const slotW = cw + cg;
            
            for (let i = 0; i < visibleCandles.length; i++) {
                const candle = visibleCandles[i];
                const cx = toX(i) + slotW / 2;
                
                const openY = toY(candle.open);
                const closeY = toY(candle.close);
                const highY = toY(candle.high);
                const lowY = toY(candle.low);
                
                const isUp = candle.close >= candle.open;
                const bodyColor = isUp ? this.colors.up : this.colors.down;
                const bodyH = Math.max(1, Math.abs(closeY - openY));
                const bodyTop = isUp ? closeY : openY;
                
                // 影线（wick）
                ctx.strokeStyle = bodyColor;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(cx, highY);
                ctx.lineTo(cx, lowY);
                ctx.stroke();
                
                // 实体（body）
                ctx.fillStyle = bodyColor;
                ctx.fillRect(cx - cw / 2, bodyTop, cw, bodyH);
            }
            
            // 绘制MA线
            this._drawMALine(ctx, this.ma5, this.colors.ma5, startIdx, endIdx, toX, toY, 1.5);
            this._drawMALine(ctx, this.ma20, this.colors.ma20, startIdx, endIdx, toX, toY, 1.5);
            
            // 图例
            ctx.font = '11px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            
            // MA5图例
            ctx.fillStyle = this.colors.ma5;
            ctx.fillRect(this.x + 6, y + 4, 20, 3);
            ctx.fillText('MA5', this.x + 30, y + 1);
            
            // MA20图例
            ctx.fillStyle = this.colors.ma20;
            ctx.fillRect(this.x + 80, y + 4, 20, 3);
            ctx.fillText('MA20', this.x + 104, y + 1);
            
            ctx.restore();
        }
        
        _drawMALine(ctx, maData, color, startIdx, endIdx, toX, toY, lineWidth) {
            ctx.strokeStyle = color;
            ctx.lineWidth = lineWidth;
            ctx.beginPath();
            let started = false;
            
            for (let i = startIdx; i < endIdx; i++) {
                const val = maData[i];
                if (val === null || val === undefined) { started = false; continue; }
                
                const px = toX(i - startIdx) + (this.candleWidth + this.candleGap) / 2;
                const py = toY(val);
                
                if (!started) { ctx.moveTo(px, py); started = true; }
                else { ctx.lineTo(px, py); }
            }
            ctx.stroke();
        }
        
        // ========== 成交量子图 ==========
        renderVolume(ctx, visibleCandles, startIdx, endIdx, y, height, w) {
            const pt = this.padding;
            
            ctx.save();
            ctx.beginPath();
            ctx.rect(this.x, y, w, height);
            ctx.clip();
            
            if (visibleCandles.length === 0) { ctx.restore(); return; }
            
            const chartH = height - pt.top - pt.bottom;
            const chartW = w - pt.left - pt.right;
            
            // 成交量范围
            let maxVol = 0;
            for (const c of visibleCandles) {
                if (c.volume > maxVol) maxVol = c.volume;
            }
            maxVol = maxVol || 1;
            
            const toX = (i) => this.x + pt.left + i * (chartW / this.visibleCount);
            const cw = this.candleWidth;
            const slotW = cw + this.candleGap;
            
            // 成交量柱子
            for (let i = 0; i < visibleCandles.length; i++) {
                const candle = visibleCandles[i];
                const isUp = candle.close >= candle.open;
                const barH = (candle.volume / maxVol) * chartH * 0.9;
                const barX = toX(i) + slotW / 2 - cw / 2;
                const barY = y + height - pt.bottom - barH;
                
                ctx.fillStyle = isUp ? this.colors.up : this.colors.down;
                ctx.globalAlpha = 0.7;
                ctx.fillRect(barX, barY, cw, barH);
                ctx.globalAlpha = 1;
            }
            
            // VOL标签
            ctx.fillStyle = this.colors.text;
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText('VOL', this.x + 6, y + 2);
            
            ctx.restore();
        }
        
        // ========== MACD子图 ==========
        renderMACD(ctx, startIdx, endIdx, y, height, w) {
            if (!this.macd) return;
            
            const pt = this.padding;
            
            ctx.save();
            ctx.beginPath();
            ctx.rect(this.x, y, w, height);
            ctx.clip();
            
            const chartH = height - pt.top - pt.bottom;
            const chartW = w - pt.left - pt.right;
            
            // MACD数据范围
            const dif = this.macd.dif;
            const dea = this.macd.dea;
            const macd = this.macd.macd;
            
            let minVal = Infinity, maxVal = -Infinity;
            for (let i = startIdx; i < Math.min(endIdx, dif.length); i++) {
                if (dif[i] !== undefined) { if (dif[i] < minVal) minVal = dif[i]; if (dif[i] > maxVal) maxVal = dif[i]; }
                if (dea[i] !== undefined) { if (dea[i] < minVal) minVal = dea[i]; if (dea[i] > maxVal) maxVal = dea[i]; }
            }
            if (minVal === Infinity) { ctx.restore(); return; }
            const range = (maxVal - minVal) || 1;
            
            const toX = (i) => this.x + pt.left + (i - startIdx) * (chartW / this.visibleCount);
            const toY = (v) => y + pt.top + chartH / 2 - (v / range) * (chartH / 2);
            
            const zeroY = toY(0);
            const slotW = (this.candleWidth + this.candleGap);
            
            // 零轴
            ctx.strokeStyle = 'rgba(255,255,255,0.15)';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(this.x, zeroY);
            ctx.lineTo(this.x + w, zeroY);
            ctx.stroke();
            
            // MACD柱状图
            for (let i = startIdx; i < Math.min(endIdx, macd.length); i++) {
                const val = macd[i];
                if (val === undefined || val === null) continue;
                
                const cx = toX(i) + slotW / 2;
                const barH = Math.max(1, Math.abs(toY(val) - zeroY));
                const barY = val >= 0 ? toY(val) : zeroY;
                
                ctx.fillStyle = val >= 0 ? this.colors.macdUp : this.colors.macdDown;
                ctx.globalAlpha = 0.6;
                ctx.fillRect(cx - slotW * 0.35, barY, slotW * 0.7, barH);
                ctx.globalAlpha = 1;
            }
            
            // DIF线
            ctx.strokeStyle = this.colors.dif;
            ctx.lineWidth = 1;
            ctx.beginPath();
            let startedDif = false;
            for (let i = startIdx; i < Math.min(endIdx, dif.length); i++) {
                const v = dif[i];
                if (v === undefined || v === null) { startedDif = false; continue; }
                const px = toX(i) + slotW / 2;
                const py = toY(v);
                if (!startedDif) { ctx.moveTo(px, py); startedDif = true; }
                else { ctx.lineTo(px, py); }
            }
            ctx.stroke();
            
            // DEA线
            ctx.strokeStyle = this.colors.dea;
            ctx.lineWidth = 1;
            ctx.beginPath();
            let startedDea = false;
            for (let i = startIdx; i < Math.min(endIdx, dea.length); i++) {
                const v = dea[i];
                if (v === undefined || v === null) { startedDea = false; continue; }
                const px = toX(i) + slotW / 2;
                const py = toY(v);
                if (!startedDea) { ctx.moveTo(px, py); startedDea = true; }
                else { ctx.lineTo(px, py); }
            }
            ctx.stroke();
            
            // MACD图例
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            
            ctx.fillStyle = this.colors.dif;
            ctx.fillRect(this.x + 6, y + 2, 16, 2);
            ctx.fillText('DIF', this.x + 26, y + 1);
            
            ctx.fillStyle = this.colors.dea;
            ctx.fillRect(this.x + 60, y + 2, 16, 2);
            ctx.fillText('DEA', this.x + 80, y + 1);
            
            ctx.restore();
        }
    },
    
    /**
     * 数字滚动动画
     */
    NumberRoll: class NumberRoll {
        constructor(x, y, options = {}) {
            this.x = x;
            this.y = y;
            this.value = options.value || 0;
            this.targetValue = this.value;
            this.fontSize = options.fontSize || 32;
            this.color = options.color || Theme.colors.text;
            this.prefix = options.prefix || '';
            this.suffix = options.suffix || '';
            this.decimals = options.decimals || 2;
            this.animated = options.animated !== false;
        }
        
        setValue(value) {
            this.targetValue = value;
            if (!this.animated) {
                this.value = value;
            }
        }
        
        update(dt) {
            if (this.animated && Math.abs(this.value - this.targetValue) > 0.01) {
                this.value += (this.targetValue - this.value) * 0.2;
            } else {
                this.value = this.targetValue;
            }
        }
        
        render(ctx) {
            const text = this.prefix + this.value.toFixed(this.decimals) + this.suffix;
            
            ctx.fillStyle = this.color;
            ctx.font = `bold ${this.fontSize}px sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(text, this.x, this.y);
        }
    }
};

module.exports = Components;
