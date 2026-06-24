/**
 * 行情列表场景
 */
const { BaseScene } = require('./base.js');
const Theme = require('../ui/theme.js');
const Store = require('../store.js');
const Components = require('../ui/components.js');
const Router = require('../router.js');
const Config = require('../config.js');
const Format = require('../utils/format.js');
const RankSystem = require('../systems/rank.js');
const TaskSystem = require('../systems/task.js');

const MarketScene = class extends BaseScene {
    constructor(ctx, canvas, scale) {
        super(ctx, canvas, scale);
        this.selectedSector = 'ALL';
        this.sortType = 'change'; // change, volume, name
        this.searchText = '';
        this.searchMode = false;
        this.setupUI();
    }
    
    setupUI() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 返回按钮
        this.addButton(20, 55, 80, 60, '←', {
            fontSize: 32,
            bgColor: 'transparent',
            onTap: () => Router.switchTo('home')
        });
        
        // 搜索框
        this.searchCard = this.addCard(110, 60, 550, 50, {
            bgColor: 'rgba(255, 255, 255, 0.1)'
        });
        
        // 板块筛选
        this.sectors = ['ALL', 'TECH', 'FINANCE', 'CONSUMER', 'ENERGY', 'MEDICAL'];
        this.sectorButtons = [];
        
        // 排序按钮
        this.sortButton = this.addButton(580, 60, 120, 50, '涨跌幅', {
            fontSize: 24,
            bgColor: Theme.colors.primary,
            onTap: () => this.cycleSortType()
        });
        
        // 列表
        this.listView = new Components.ListView(0, 220 * s, w, h - 260 * s, {
            itemHeight: 170 * s,
            renderItem: (ctx, item, x, y, w, h, index) => this.renderListItem(ctx, item, x, y, w, h, index),
            onItemTap: (item, index) => this.onItemTap(item)
        });
        
        // TabBar
        this.setupTabBar();
        
        this.updateList();
    }
    
    setupTabBar() {
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        const tabs = [
            { icon: '🏠', name: '首页' },
            { icon: '📊', name: '行情' },
            { icon: '💹', name: '交易' },
            { icon: '💼', name: '持仓' },
            { icon: '👤', name: '我的' }
        ];
        
        this.tabBar = new Components.TabBar(0, h - 100 * s, w, 100 * s, tabs, {
            defaultIndex: 1,
            onChange: (index) => this.onTabChange(index)
        });
    }
    
    // 每次进入行情页记录一次"关注行情"任务进度
    onEnter() {
        TaskSystem.onViewMarket();
    }
    
    cycleSortType() {
        const types = ['change', 'volume', 'name'];
        const currentIndex = types.indexOf(this.sortType);
        this.sortType = types[(currentIndex + 1) % types.length];
        this.updateList();
    }
    
    updateList() {
        let stocks = Object.values(Store.stocks);
        
        // 筛选板块
        if (this.selectedSector !== 'ALL') {
            stocks = stocks.filter(s => s.sector === this.selectedSector);
        }
        
        // 筛选搜索
        if (this.searchText) {
            stocks = stocks.filter(s => 
                s.name.includes(this.searchText) || s.id.toLowerCase().includes(this.searchText.toLowerCase())
            );
        }
        
        // 排序
        switch (this.sortType) {
            case 'change':
                stocks.sort((a, b) => b.changeRate - a.changeRate);
                break;
            case 'volume':
                stocks.sort((a, b) => b.volume - a.volume);
                break;
            case 'name':
                stocks.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }
        
        this.stockList = stocks;
        this.listView.setItems(stocks);
    }
    
    renderListItem(ctx, item, x, y, w, h, index) {
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = index % 2 === 0 ? Theme.colors.bg : Theme.colors.card;
        ctx.fillRect(x, y, w, h - 1 * s);
        
        // ── 第一行 ──
        // 股票名称
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.name, x + 30 * s, y + 40 * s);
        
        // 价格（第一行右侧）
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText(Format.price(item.currentPrice), x + w - 30 * s, y + 40 * s);
        
        // ── 第二行 ──
        const row2Y = y + 110 * s;
        
        // 股票代码
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${24 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.id.toUpperCase(), x + 30 * s, row2Y);
        
        // 板块标签
        const sectorColor = Theme.getSectorColor(item.sector);
        const sectorName = Config.SECTORS[item.sector]?.name || item.sector;
        ctx.fillStyle = sectorColor;
        ctx.font = `${22 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText(sectorName, x + 160 * s, row2Y);
        
        // 涨跌条（第二行右侧，涨跌幅左边）
        const changeColor = Theme.getChangeColor(item.changeRate);
        const barWidth = 80 * s;
        const barHeight = 6 * s;
        const barX = x + w - barWidth - 190 * s;
        const barCenterY = row2Y;
        
        // 涨跌幅文字
        ctx.fillStyle = changeColor;
        ctx.font = `bold ${28 * s}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText(Format.changeRate(item.changeRate), x + w - 30 * s, row2Y);
        
        // 绘制涨跌条（在涨跌幅左侧）
        const barY = row2Y - 3 * s;
        
        // 背景条
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        ctx.roundRect(barX, barY, barWidth, barHeight, 3 * s);
        ctx.fill();
        
        // 涨跌条
        const changeWidth = barWidth * Math.min(1, Math.abs(item.changeRate) / 10);
        if (changeWidth > 0) {
            ctx.fillStyle = changeColor;
            ctx.beginPath();
            ctx.roundRect(barX, barY, changeWidth, barHeight, 3 * s);
            ctx.fill();
        }
        
        // 解锁状态
        if (item.unlockLevel > Store.player.level) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(x, y, w, h);
            
            ctx.fillStyle = Theme.colors.textSecondary;
            ctx.font = `${27 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(`🔒 ${RankSystem.getRankName(item.unlockLevel)}解锁`, x + w / 2, y + h / 2);
        }
    }
    
    onItemTap(item) {
        // 点击查看股票详情计入"关注行情"任务
        TaskSystem.onViewMarket();
        
        if (item.unlockLevel <= Store.player.level) {
            Store.selectedStock = item;
            Router.switchTo('trade');
        } else {
            this.showToast(`需要达到${RankSystem.getRankName(item.unlockLevel)}段位`);
        }
    }
    
    update(dt) {
        this.listView.update(dt);
        this.updateList(); // 实时更新数据
    }
    
    render() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const s = this.scale;
        
        // 背景
        ctx.fillStyle = Theme.colors.bg;
        ctx.fillRect(0, 0, w, h);
        
        // 标题栏
        ctx.fillStyle = Theme.colors.bgDark;
        ctx.fillRect(0, 0, w, 120 * s);
        
        ctx.fillStyle = Theme.colors.text;
        ctx.font = `bold ${40 * s}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('行情中心', w / 2, 68 * s);
        
        // 搜索图标
        ctx.font = `${34 * s}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('🔍', 130 * s, 85 * s);
        
        // 搜索占位符
        ctx.fillStyle = Theme.colors.textSecondary;
        ctx.font = `${42 * s}px sans-serif`;
        ctx.fillText('搜索股票名称/代码', 175 * s, 85 * s);
        
        // 板块筛选
        this.renderSectorFilter(ctx, s);
        
        // 列表
        this.listView.render(ctx);
        
        // TabBar
        this.tabBar.render(ctx);
        
        // 渲染按钮
        for (const button of this.buttons) {
            button.render(ctx);
        }
    }
    
    renderSectorFilter(ctx, s) {
        const startX = 30 * s;
        const y = 140 * s;
        const filterH = 50 * s;
        
        const sectorNames = {
            'ALL': '全部',
            'TECH': '科技',
            'FINANCE': '金融',
            'CONSUMER': '消费',
            'ENERGY': '能源',
            'MEDICAL': '医药'
        };
        
        let x = startX;
        
        for (const sector of this.sectors) {
            const name = sectorNames[sector];
            const width = 90 * s;
            const isSelected = this.selectedSector === sector;
            
            // 背景
            ctx.fillStyle = isSelected ? Theme.colors.primary : 'rgba(255, 255, 255, 0.1)';
            ctx.beginPath();
            ctx.roundRect(x, y, width, filterH, 8 * s);
            ctx.fill();
            
            // 文字
            ctx.fillStyle = isSelected ? Theme.colors.bg : Theme.colors.text;
            ctx.font = `${24 * s}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(name, x + width / 2, y + filterH / 2);
            
            // 存储位置用于点击检测
            if (!this.sectorButtons[sector]) {
                this.sectorButtons[sector] = { x, y, width, height: filterH };
            } else {
                this.sectorButtons[sector] = { x, y, width, height: filterH };
            }
            
            x += width + 10 * s;
        }
    }
    
    onTouchStart(x, y) {
        // 检查TabBar
        if (this.tabBar.onTouchStart(x, y)) return true;
        
        // 检查板块筛选
        for (const sector in this.sectorButtons) {
            const btn = this.sectorButtons[sector];
            if (x >= btn.x && x <= btn.x + btn.width &&
                y >= btn.y && y <= btn.y + btn.height) {
                this.selectedSector = sector;
                this.updateList();
                return true;
            }
        }
        
        // 检查列表
        if (this.listView.onTouchStart(x, y)) return true;
        
        // 检查按钮
        for (const button of this.buttons) {
            if (button.onTouchStart(x, y)) return true;
        }
        
        return false;
    }
    
    onTouchMove(x, y) {
        this.listView.onTouchMove(x, y);
    }
    
    onTouchEnd(x, y) {
        this.listView.onTouchEnd(x, y);
        
        for (const button of this.buttons) {
            button.onTouchEnd(x, y);
        }
    }
    
    onTabChange(index) {
        const scenes = ['home', 'market', 'trade', 'portfolio', 'profile'];
        Router.switchTo(scenes[index]);
    }
};

module.exports = MarketScene;
