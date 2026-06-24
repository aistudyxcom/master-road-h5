/**
 * 本地存储封装 — Web 版 (localStorage)
 */

const Storage = {
    prefix: 'stock_master_',
    
    set(key, value) {
        try {
            localStorage.setItem(this.prefix + key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Storage.set error:', e);
            return false;
        }
    },
    
    get(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(this.prefix + key);
            if (data) return JSON.parse(data);
            return defaultValue;
        } catch (e) {
            console.error('Storage.get error:', e);
            return defaultValue;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(this.prefix + key);
            return true;
        } catch (e) {
            console.error('Storage.remove error:', e);
            return false;
        }
    },
    
    clear() {
        try {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.startsWith(this.prefix)) keys.push(k);
            }
            keys.forEach(k => localStorage.removeItem(k));
            return true;
        } catch (e) {
            console.error('Storage.clear error:', e);
            return false;
        }
    },
    
    getAllKeys() {
        try {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.startsWith(this.prefix)) {
                    keys.push(k.replace(this.prefix, ''));
                }
            }
            return keys;
        } catch (e) {
            console.error('Storage.getAllKeys error:', e);
            return [];
        }
    },
    
    // ═══ 业务数据方法 ═══
    savePlayerData(data)     { return this.set('player_data', data); },
    loadPlayerData()         { return this.get('player_data'); },
    savePortfolio(portfolio) { return this.set('portfolio', portfolio); },
    loadPortfolio()          { return this.get('portfolio', []); },
    
    saveStockData(stocks) {
        const data = {};
        for (const id in stocks) {
            data[id] = { prices: stocks[id].prices, currentPrice: stocks[id].currentPrice };
        }
        return this.set('stock_data', data);
    },
    loadStockData() { return this.get('stock_data'); },
    
    saveSettings(s)     { return this.set('settings', s); },
    loadSettings()      { return this.get('settings', {}); },
    saveDailyTasks(t)   { return this.set('daily_tasks', t); },
    loadDailyTasks()    { return this.get('daily_tasks', {}); },
    saveAchievements(a) { return this.set('achievements', a); },
    loadAchievements()  { return this.get('achievements', []); }
};

module.exports = Storage;
