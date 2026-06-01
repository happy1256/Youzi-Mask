/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 深度原型链关系测试案例 - 强壮隔离版
* */

// 导入环境
require('./env.js');

// 兼容颜色输出（防止 Console_Color 未定义导致中断）
const Color = typeof Console_Color !== 'undefined' ? Console_Color : { BLUE: '', GREEN: '', RED: '', RESET: '' };

console.log(Color.BLUE, "=== 开始深度原型链关系测试 ===", Color.RESET);

function deepPrototypeTest() {

    // --- 1. 测试 Navigator 完整原型链 ---
    try {
        console.log(Color.GREEN, "\n--- 1. 测试 Navigator 完整原型链 ---", Color.RESET);
        let currentProto = navigator;
        let level = 0;
        while (currentProto !== null && level < 5) {
            console.log(`Level ${level}:`, currentProto.constructor?.name || 'Object');
            console.log(`  Prototype:`, currentProto.__proto__?.constructor?.name || (currentProto.__proto__ ? 'Unnamed Prototype' : 'null'));
            currentProto = Object.getPrototypeOf(currentProto);
            level++;
        }
    } catch (e) { console.error("阶段 1 报错:", e.message); }

    // --- 2. 测试构造函数与实例关系 ---
    try {
        console.log(Color.GREEN, "\n--- 2. 测试构造函数与实例关系 ---", Color.RESET);
        console.log("navigator.constructor === Navigator:", navigator.constructor === Navigator);
        console.log("Navigator.prototype.constructor === Navigator:", Navigator.prototype.constructor === Navigator);
        console.log("navigator.hasOwnProperty('userAgent'):", navigator.hasOwnProperty('userAgent'));
        console.log("'userAgent' in navigator:", 'userAgent' in navigator);
        console.log("Navigator.prototype.hasOwnProperty('userAgent'):", Navigator.prototype.hasOwnProperty('userAgent'));
    } catch (e) { console.error("阶段 2 报错:", e.message); }

    // --- 3. 测试 Window 原型链 ---
    try {
        console.log(Color.GREEN, "\n--- 3. 测试 Window 原型链 ---", Color.RESET);
        if (typeof window !== 'undefined') {
            console.log("window.constructor.name:", window.constructor?.name);
            console.log("window.__proto__.constructor.name:", window.__proto__?.constructor?.name);

            if (typeof Window !== 'undefined') {
                console.log("window instanceof Window:", window instanceof Window);
                console.log("Window.prototype.isPrototypeOf(window):", Window.prototype.isPrototypeOf(window));

                let winProto = window;
                let winLevel = 0;
                while (winProto !== null && winLevel < 5) {
                    console.log(`Window Level ${winLevel}:`, winProto.constructor?.name || 'Object');
                    winProto = Object.getPrototypeOf(winProto);
                    winLevel++;
                }
            }
        } else {
            console.log("环境未定义 window");
        }
    } catch (e) { console.error("阶段 3 报错:", e.message); }

    // --- 4. 测试 Document 原型链 ---
    try {
        console.log(Color.GREEN, "\n--- 4. 测试 Document 原型链 ---", Color.RESET);
        if (typeof document !== 'undefined') {
            console.log("document.constructor.name:", document.constructor?.name);
            console.log("document instanceof Document:", document instanceof Document);
            console.log("Document.prototype.isPrototypeOf(document):", Document.prototype.isPrototypeOf(document));

            let docProto = document;
            let docLevel = 0;
            while (docProto !== null && docLevel < 5) {
                console.log(`Document Level ${docLevel}:`, docProto.constructor?.name || 'Object');
                docProto = Object.getPrototypeOf(docProto);
                docLevel++;
            }
        } else {
            console.log("环境未定义 document");
        }
    } catch (e) { console.error("阶段 4 报错:", e.message); }

    // --- 5. 测试属性访问控制 ---
    try {
        console.log(Color.GREEN, "\n--- 5. 测试属性访问控制 ---", Color.RESET);
        const userAgentDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'userAgent');
        console.log("userAgent descriptor:", userAgentDescriptor ? "Exists" : "Undefined");

        try {
            const fakeObj = {};
            Object.setPrototypeOf(fakeObj, Navigator.prototype);
            console.log("Attempting to access userAgent on fake object...");
            const result = fakeObj.userAgent; // 这里应该抛错
            console.log("❌ 危险: 未拦截非法调用! 得到结果:", result);
        } catch (e) {
            console.log("✅ 成功拦截非法调用 (Expected error):", e.message);
        }
    } catch (e) { console.error("阶段 5 报错:", e.message); }

    // --- 6. 测试 Symbol.toStringTag ---
    try {
        console.log(Color.GREEN, "\n--- 6. 测试 Symbol.toStringTag ---", Color.RESET);
        console.log("Object.prototype.toString.call(navigator):", Object.prototype.toString.call(navigator));
        console.log("navigator[Symbol.toStringTag]:", navigator[Symbol.toStringTag]);

        if (typeof document !== 'undefined') {
            console.log("Object.prototype.toString.call(document):", Object.prototype.toString.call(document));
        }
        if (typeof location !== 'undefined') {
            console.log("Object.prototype.toString.call(location):", Object.prototype.toString.call(location));
        }
    } catch (e) { console.error("阶段 6 报错:", e.message); }

    // --- 7. 测试原型链完整性 ---
    try {
        console.log(Color.GREEN, "\n--- 7. 测试原型链完整性 ---", Color.RESET);
        console.log("Navigator.prototype is instance of Object:", Navigator.prototype instanceof Object);
        console.log("Object.getPrototypeOf(Navigator.prototype) === Object.prototype:",
                    Object.getPrototypeOf(Navigator.prototype) === Object.prototype);

        function checkPrototypeChain(obj, name) {
            let proto = Object.getPrototypeOf(obj);
            let chain = [name];
            while (proto !== null) {
                chain.push(proto.constructor?.name || 'Object');
                proto = Object.getPrototypeOf(proto);
            }
            console.log(`${name} prototype chain:`, chain.join(' -> '));
            return chain;
        }

        checkPrototypeChain(navigator, 'navigator');
        if (typeof document !== 'undefined') checkPrototypeChain(document, 'document');
        if (typeof location !== 'undefined') checkPrototypeChain(location, 'location');
    } catch (e) { console.error("阶段 7 报错:", e.message); }

    // --- 8. 测试继承和方法共享 ---
    try {
        console.log(Color.GREEN, "\n--- 8. 测试继承和方法共享 ---", Color.RESET);

        // 修复：不要使用 new Navigator()，因为合格的框架应该抛出 Illegal Constructor
        // 我们通过 Object.create 直接创建没有初始化的实例来验证方法共享
        const nav1 = Object.create(Navigator.prototype);
        const nav2 = Object.create(Navigator.prototype);

        console.log("nav1 and nav2 share same prototype:", Object.getPrototypeOf(nav1) === Object.getPrototypeOf(nav2));

        // 如果之前配置了 permissions 方法，此处应能共享
        if (nav1.permissions && nav2.permissions) {
            console.log("nav1.permissions === nav2.permissions:", nav1.permissions === nav2.permissions);
        } else {
            console.log("注意: permissions 方法未定义在 Navigator.prototype 上");
        }
    } catch (e) { console.error("阶段 8 报错:", e.message); }

    console.log(Color.GREEN, "\n=== 深度原型链关系测试完成 ===", Color.RESET);
}

// 运行测试
deepPrototypeTest();

// 输出结束信息
const youzi_ad = `
深度原型链测试运行结束，调试或者关闭日志请在config/env.config.js 设置
 -----------------------------------------------------
`;
console.log(Color.GREEN, youzi_ad, Color.RESET);