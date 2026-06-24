/**
 * 场景路由管理
 */
const Store = require('./store.js');

const Router = {
    scenes: {},
    currentScene: null,
    canvas: null,
    ctx: null,
    scale: 1,
    
    // 注册场景
    register(name, SceneClass) {
        this.scenes[name] = SceneClass;
    },
    
    // 初始化路由
    init(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        // 确保 router 的 ctx 也有 roundRect（与 game.js 同策略）
        if (!this.ctx.roundRect) {
            this.ctx.roundRect = function(x, y, w, h, radii) {
                var r = typeof radii === 'number' ? [radii, radii, radii, radii] : (radii || [0, 0, 0, 0]);
                var tl = Math.max(0, Math.min(r[0] || 0, w / 2, h / 2));
                var tr = Math.max(0, Math.min(r[1] || 0, w / 2, h / 2));
                var br = Math.max(0, Math.min(r[2] || 0, w / 2, h / 2));
                var bl = Math.max(0, Math.min(r[3] || 0, w / 2, h / 2));
                this.beginPath();
                this.moveTo(x + tl, y);
                this.lineTo(x + w - tr, y);
                if (tr > 0) this.arcTo(x + w, y, x + w, y + tr, tr);
                this.lineTo(x + w, y + h - br);
                if (br > 0) this.arcTo(x + w, y + h, x + w - br, y + h, br);
                this.lineTo(x + bl, y + h);
                if (bl > 0) this.arcTo(x, y + h, x, y + h - bl, bl);
                this.lineTo(x, y + tl);
                if (tl > 0) this.arcTo(x, y, x + tl, y, tl);
                this.closePath();
                return this;
            };
        }
        this.scale = canvas.width / 750;
    },
    
    // 切换场景
    switchTo(sceneName, options = {}) {
        if (this.currentScene) {
            this.currentScene.onExit();
        }
        
        const SceneClass = this.scenes[sceneName];
        if (!SceneClass) {
            console.error(`Scene not found: ${sceneName}`);
            return;
        }
        
        try {
            this.currentScene = new SceneClass(this.ctx, this.canvas, this.scale, options);
            this.currentScene.onEnter();
        } catch (err) {
            console.error(`Scene '${sceneName}' 创建失败:`, err.message, err.stack);
            return;
        }
        
        Store.ui.currentScene = sceneName;
    },
    
    // 返回上一个场景
    goBack() {
        if (Store.ui.previousScene) {
            this.switchTo(Store.ui.previousScene);
        }
    },
    
    // 更新当前场景
    update(dt) {
        if (this.currentScene) {
            this.currentScene.update(dt);
        }
    },
    
    // 渲染当前场景
    render() {
        if (this.currentScene) {
            this.currentScene.render();
        }
    },
    
    // 处理触摸开始
    onTouchStart(x, y) {
        if (this.currentScene && this.currentScene.onTouchStart) {
            this.currentScene.onTouchStart(x, y);
        }
    },
    
    // 处理触摸移动
    onTouchMove(x, y) {
        if (this.currentScene && this.currentScene.onTouchMove) {
            this.currentScene.onTouchMove(x, y);
        }
    },
    
    // 处理触摸结束
    onTouchEnd(x, y) {
        if (this.currentScene && this.currentScene.onTouchEnd) {
            this.currentScene.onTouchEnd(x, y);
        }
    },
    
    // 处理滚轮事件（PC端翻页滚动）
    onWheel(x, y, deltaY) {
        if (this.currentScene && this.currentScene.onWheel) {
            this.currentScene.onWheel(x, y, deltaY);
        }
    },

    // 处理键盘事件（PC端上下键翻页）
    onKeyDown(key) {
        if (this.currentScene && this.currentScene.onKeyDown) {
            this.currentScene.onKeyDown(key);
        }
    },
    
    // 获取当前场景
    getCurrentScene() {
        return this.currentScene;
    }
};

module.exports = Router;
