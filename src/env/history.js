/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - history.js
* */

History = function History(token) {
    // 如果没有传入内部通行证，说明是外部 JS (风控代码) 尝试 new，直接抛出非法构造错误
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
};
// 确保 constructor 正确指向 History
History.prototype.constructor = History;

History.prototype.back = function back() {
};
History.prototype.forward = function forward() {
};
History.prototype.go = function go() {
};
History.prototype.pushState = function pushState() {
};
History.prototype.replaceState = function replaceState() {
};

// ===== 检测并注入静态数据 =====
try {
    // 修正：使用 Object.defineProperty 确保描述符权限正确
    Object.defineProperty(History.prototype, Symbol.toStringTag, {
        value: "History",
        writable: false,
        enumerable: false,
        configurable: true
    });
    injectProperties(History.prototype, window.my_history, "History");
    history = watch(new History(CONSTRUCTOR_TOKEN), "history")
    // 注意：不对构造函数进行 watch 包装，以保持 constructor 关系正确
    // History = watch(History, 'History')
} catch (e) {
    console.log(e)
}