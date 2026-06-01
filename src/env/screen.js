/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - screen.js
* */

Screen = function Screen(token) {
    // 如果没有传入内部通行证，说明是外部 JS (风控代码) 尝试 new，直接抛出非法构造错误
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
};
// 确保 constructor 正确指向 Screen
Screen.prototype.constructor = Screen;


// ===== 检测并注入静态数据 =====
try {
    // 修正：使用 Object.defineProperty 确保描述符权限正确
    Object.defineProperty(Screen.prototype, Symbol.toStringTag, {
        value: "Screen",
        writable: false,
        enumerable: false,
        configurable: true
    });
    injectProperties(Screen.prototype, window.my_screen, "Screen");
    screen = watch(new Screen(CONSTRUCTOR_TOKEN), "screen")
    // 注意：不对构造函数进行 watch 包装，以保持 constructor 关系正确
    // Screen = watch(Screen, 'Screen')
} catch (e) {
    console.log(e)
}