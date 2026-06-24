/**
 * 云端服务 — Web 版 (纯本地模式)
 * H5 版本无微信云开发，所有功能降级为本地操作
 */

const Cloud = {
    enabled: false,
    autoSyncInterval: null,
    
    init() {
        console.log('[Cloud] Web 模式：云端服务不可用，使用纯本地存储');
        this.enabled = false;
    },
    
    isAvailable() { return false; },
    
    // 所有云方法返回 null，调用方会 fallback 到本地
    async syncPlayerData()  { return null; },
    async loadPlayerData()  { return null; },
    async saveSnapshot()    { return null; },
    async getLeaderboard()  { return null; },
    async submitScore()     { return null; },
    async getRank()         { return null; },
    
    startAutoSync() {},
    stopAutoSync()  {},
    
    isOnline() { return navigator.onLine; }
};

module.exports = Cloud;
