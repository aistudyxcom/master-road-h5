/**
 * 动画效果
 */

const Theme = require('./theme.js');

const Animations = {
    // 缓动函数
    easing: {
        // 线性
        linear: t => t,
        
        // 二次方缓动
        easeInQuad: t => t * t,
        easeOutQuad: t => t * (2 - t),
        easeInOutQuad: t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
        
        // 三次方缓动
        easeInCubic: t => t * t * t,
        easeOutCubic: t => (--t) * t * t + 1,
        easeInOutCubic: t => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
        
        // 弹性
        easeOutElastic: t => {
            const p = 0.3;
            return Math.pow(2, -10 * t) * Math.sin((t - p / 4) * (2 * Math.PI) / p) + 1;
        },
        
        // 回弹
        easeOutBounce: t => {
            if (t < 1 / 2.75) {
                return 7.5625 * t * t;
            } else if (t < 2 / 2.75) {
                t -= 1.5 / 2.75;
                return 7.5625 * t * t + 0.75;
            } else if (t < 2.5 / 2.75) {
                t -= 2.25 / 2.75;
                return 7.5625 * t * t + 0.9375;
            } else {
                t -= 2.625 / 2.75;
                return 7.5625 * t * t + 0.984375;
            }
        }
    },
    
    // 动画对象池
    pool: [],
    
    // 创建动画
    create(options) {
        const anim = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            target: options.target || {},
            from: options.from || {},
            to: options.to || {},
            duration: options.duration || 1000,
            delay: options.delay || 0,
            easing: options.easing || this.easing.easeOutQuad,
            onUpdate: options.onUpdate || null,
            onComplete: options.onComplete || null,
            startTime: 0,
            ended: false
        };
        
        this.pool.push(anim);
        return anim;
    },
    
    // 创建数字滚动动画
    createNumberRoll(target, property, from, to, duration, onUpdate) {
        return this.create({
            target,
            from: { [property]: from },
            to: { [property]: to },
            duration,
            easing: this.easing.easeOutQuad,
            onUpdate: (values) => {
                target[property] = values[property];
                if (onUpdate) onUpdate(values[property]);
            }
        });
    },
    
    // 创建闪烁动画
    createFlicker(target, property, from, to, duration, onComplete) {
        return this.create({
            target,
            from: { [property]: from },
            to: { [property]: to },
            duration,
            easing: this.easing.easeInOutQuad,
            onComplete
        });
    },
    
    // 创建位置动画
    createPosition(target, x, y, duration, easing, onComplete) {
        const fromX = target.x;
        const fromY = target.y;
        
        return this.create({
            target,
            from: { progress: 0 },
            to: { progress: 1 },
            duration,
            easing: easing || this.easing.easeOutQuad,
            onUpdate: (values) => {
                target.x = fromX + (x - fromX) * values.progress;
                target.y = fromY + (y - fromY) * values.progress;
            },
            onComplete
        });
    },
    
    // 创建缩放动画
    createScale(target, fromScale, toScale, duration, easing, onComplete) {
        target.scale = fromScale;
        
        return this.create({
            target,
            from: { progress: 0 },
            to: { progress: 1 },
            duration,
            easing: easing || this.easing.easeOutElastic,
            onUpdate: (values) => {
                target.scale = fromScale + (toScale - fromScale) * values.progress;
            },
            onComplete
        });
    },
    
    // 创建透明度动画
    createAlpha(target, fromAlpha, toAlpha, duration, easing, onComplete) {
        target.alpha = fromAlpha;
        
        return this.create({
            target,
            from: { progress: 0 },
            to: { progress: 1 },
            duration,
            easing: easing || this.easing.easeOutQuad,
            onUpdate: (values) => {
                target.alpha = fromAlpha + (toAlpha - fromAlpha) * values.progress;
            },
            onComplete
        });
    },
    
    // 创建组合动画
    createSequence(animations, onComplete) {
        let index = 0;
        
        const runNext = () => {
            if (index < animations.length) {
                const anim = animations[index]();
                const originalComplete = anim.onComplete;
                anim.onComplete = () => {
                    index++;
                    runNext();
                    if (originalComplete) originalComplete();
                };
            } else {
                if (onComplete) onComplete();
            }
        };
        
        runNext();
    },
    
    // 创建并行动画
    createParallel(animations, onComplete) {
        let completed = 0;
        
        animations.forEach((anim, index) => {
            const originalComplete = anim.onComplete;
            anim.onComplete = () => {
                completed++;
                if (originalComplete) originalComplete();
                if (completed >= animations.length && onComplete) {
                    onComplete();
                }
            };
        });
    },
    
    // 更新所有动画
    update(currentTime) {
        const toRemove = [];
        
        for (let i = 0; i < this.pool.length; i++) {
            const anim = this.pool[i];
            
            if (anim.ended) {
                toRemove.push(i);
                continue;
            }
            
            if (anim.delay > 0 && anim.startTime === 0) {
                anim.startTime = currentTime;
                continue;
            }
            
            if (anim.startTime === 0) {
                anim.startTime = currentTime;
            }
            
            const elapsed = currentTime - anim.startTime - anim.delay;
            
            if (elapsed < 0) continue;
            
            let progress = Math.min(1, elapsed / anim.duration);
            const values = {};
            
            for (const key in anim.from) {
                if (key === 'progress') {
                    values[key] = anim.easing(progress);
                } else {
                    values[key] = anim.from[key] + (anim.to[key] - anim.from[key]) * anim.easing(progress);
                }
            }
            
            if (anim.onUpdate) {
                anim.onUpdate(values);
            }
            
            if (progress >= 1) {
                anim.ended = true;
                if (anim.onComplete) {
                    anim.onComplete();
                }
                toRemove.push(i);
            }
        }
        
        // 移除已结束的动画
        for (let i = toRemove.length - 1; i >= 0; i--) {
            this.pool.splice(toRemove[i], 1);
        }
    },
    
    // 清理所有动画
    clear() {
        this.pool = [];
    },
    
    // 停止指定动画
    stop(animId) {
        const index = this.pool.findIndex(a => a.id === animId);
        if (index > -1) {
            this.pool[index].ended = true;
            this.pool.splice(index, 1);
        }
    },
    
    // 粒子效果
    Particles: class {
        constructor(options = {}) {
            this.particles = [];
            this.x = options.x || 0;
            this.y = options.y || 0;
            this.count = options.count || 20;
            this.colors = options.colors || ['#FFD700', '#FFA500', '#FF6B00'];
            this.gravity = options.gravity || 0.1;
            this.friction = options.friction || 0.99;
            this.life = options.life || 60;
            this.active = false;
        }
        
        emit() {
            this.active = true;
            
            for (let i = 0; i < this.count; i++) {
                const angle = (Math.PI * 2 / this.count) * i + Math.random() * 0.5;
                const speed = 3 + Math.random() * 5;
                
                this.particles.push({
                    x: this.x,
                    y: this.y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 2,
                    size: 3 + Math.random() * 4,
                    color: this.colors[Math.floor(Math.random() * this.colors.length)],
                    life: this.life,
                    maxLife: this.life,
                    alpha: 1
                });
            }
        }
        
        update() {
            if (!this.active) return;
            
            for (let i = this.particles.length - 1; i >= 0; i--) {
                const p = this.particles[i];
                
                p.x += p.vx;
                p.y += p.vy;
                p.vy += this.gravity;
                p.vx *= this.friction;
                p.vy *= this.friction;
                p.life--;
                p.alpha = p.life / p.maxLife;
                
                if (p.life <= 0) {
                    this.particles.splice(i, 1);
                }
            }
            
            if (this.particles.length === 0) {
                this.active = false;
            }
        }
        
        render(ctx) {
            if (!this.active) return;
            
            for (const p of this.particles) {
                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }
    },
    
    // 数字滚动效果
    NumberRollEffect: class {
        constructor(x, y, startValue, endValue, options = {}) {
            this.x = x;
            this.y = y;
            this.value = startValue;
            this.startValue = startValue;
            this.endValue = endValue;
            this.duration = options.duration || 500;
            this.easing = options.easing || Animations.easing.easeOutQuad;
            this.formatter = options.formatter || (v => v.toFixed(2));
            this.color = options.color || Theme.colors.text;
            this.fontSize = options.fontSize || 32;
            this.active = false;
            this.startTime = 0;
        }
        
        start() {
            this.active = true;
            this.startTime = Date.now();
        }
        
        update() {
            if (!this.active) return;
            
            const elapsed = Date.now() - this.startTime;
            const progress = Math.min(1, elapsed / this.duration);
            const easedProgress = this.easing(progress);
            
            this.value = this.startValue + (this.endValue - this.startValue) * easedProgress;
            
            if (progress >= 1) {
                this.active = false;
            }
        }
        
        render(ctx) {
            if (!this.active && this.value === this.endValue) return;
            
            ctx.fillStyle = this.color;
            ctx.font = `bold ${this.fontSize}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.formatter(this.value), this.x, this.y);
        }
        
        isActive() {
            return this.active;
        }
    }
};

module.exports = Animations;
