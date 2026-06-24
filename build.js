/**
 * 简易打包器 — 将所有 JS 文件打包成浏览器可用的单文件
 * 用法: node build.js
 * 输出: bundle.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;

// 收集所有 js 文件
function collectFiles(dir, base) {
    const files = {};
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
        const full = path.join(dir, e.name);
        const rel = path.relative(ROOT, full).replace(/\\/g, '/');
        if (e.isDirectory()) {
            Object.assign(files, collectFiles(full, base));
        } else if (e.name.endsWith('.js') && e.name !== 'build.js' && !e.name.startsWith('bundle')) {
            files[rel] = fs.readFileSync(full, 'utf-8');
        }
    }
    return files;
}

console.log('Collecting JS files...');
const sources = collectFiles(ROOT);
console.log('Found', Object.keys(sources).length, 'files');

// 构建依赖图和拓扑排序
function parseDeps(source, currentFile) {
    const deps = [];
    const re = /require\(['"]([^'"]+)['"]\)/g;
    let m;
    while ((m = re.exec(source)) !== null) {
        let p = m[1];
        if (p.startsWith('.') || p.startsWith('/')) {
            const resolved = path.resolve(path.dirname(currentFile), p);
            let rel = path.relative(ROOT, resolved).replace(/\\/g, '/');
            if (!path.extname(rel)) rel += '.js';
            deps.push(rel);
        }
    }
    return deps;
}

// 构建依赖图
const depsMap = {};
for (const file of Object.keys(sources)) {
    depsMap[file] = parseDeps(sources[file], file);
}

// 拓扑排序（保证依赖在前）
const visited = new Set();
const visiting = new Set();
const sorted = [];

function visit(file) {
    if (visited.has(file)) return;
    if (visiting.has(file)) {
        console.warn('Circular dep detected:', file);
        return;
    }
    visiting.add(file);
    const deps = depsMap[file] || [];
    for (const dep of deps) {
        if (sources[dep]) visit(dep);
    }
    visiting.delete(file);
    visited.add(file);
    sorted.push(file);
}

// 先处理入口
visit('game.js');
// 再处理其余文件
for (const file of Object.keys(sources)) {
    visit(file);
}

console.log('Topological order:', sorted.length, 'files');

// 生成 bundle
const lines = [];
lines.push('// 大师之路 H5 Bundle — ' + sorted.length + ' modules');
lines.push('(function(){');
lines.push('var __modules = {};');
lines.push('var __exports = {};');
lines.push('');
lines.push('function __require(id) {');
lines.push('  if (__exports.hasOwnProperty(id)) return __exports[id];');
lines.push('  var m = __modules[id];');
lines.push('  if (!m) throw new Error("Module not found: "+id);');
lines.push('  var e = {};');
lines.push('  __exports[id] = e;');
lines.push('  var ret = m.call(e, e, __require);');
lines.push('  if (ret !== undefined) __exports[id] = ret;');
lines.push('  return __exports[id];');
lines.push('}');
lines.push('');

// 包裹每个文件
for (const file of sorted) {
    let code = sources[file];
    
    // 将 require() 替换为 r()（bundle 内部的 __require），并规范化路径
    code = code.replace(/\brequire\(/g, 'r(');
    code = code.replace(/r\(['"]([^'"]+)['"]\)/g, (full, p) => {
        if (p.startsWith('.') || p.startsWith('/')) {
            const resolved = path.resolve(path.dirname(file), p);
            let rel = path.relative(ROOT, resolved).replace(/\\/g, '/');
            if (!path.extname(rel)) rel += '.js';
            return 'r("' + rel + '")';
        }
        return full;
    });
    
    // 处理 module.exports = xxx → 函数 return
    // exports.xxx = yyy → 保持不变（通过参数 exports 传递）
    code = code.replace(/\bexports\.([a-zA-Z_$][\w$]*)\s*=/g, 'e.$1 =');
    code = code.replace(/module\.exports\.([a-zA-Z_$][\w$]*)\s*=/g, 'e.$1 =');
    code = code.replace(/module\.exports\s*=\s*/g, 'return ');
    
    // 如果有 module，把 module.ex... 清理掉
    // （已经被替换了）
    
    lines.push('__modules[' + JSON.stringify(file) + ']=function(e,r){');
    lines.push(code);
    lines.push('};');
    lines.push('');
}

// 入口
lines.push('__require("game.js");');
lines.push('})();');

const bundle = lines.join('\n');
const outPath = path.join(ROOT, 'bundle.js');
try { fs.writeFileSync(outPath, bundle, 'utf-8'); } catch(e) { const os=require('os'); const alt=path.join(os.tmpdir(),'bundle_master.js'); fs.writeFileSync(alt,bundle,'utf-8'); console.log('Bundle written to temp: '+alt); }
console.log('Bundle written to bundle.js (' + (Buffer.byteLength(bundle) / 1024).toFixed(1) + ' KB)');
