/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - location.js
* */

Location = function Location(token) {
    // 如果没有传入内部通行证，说明是外部 JS (风控代码) 尝试 new，直接抛出非法构造错误
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
};
try {
    // 修正：使用 Object.defineProperty 确保描述符权限正确
    Object.defineProperty(Location.prototype, Symbol.toStringTag, {
        value: "Location",
        writable: false,
        enumerable: false,
        configurable: true
    });
    injectProperties(Location.prototype, window.my_location, "Location");
    Location.prototype.assign = function assign(url) {
        logCall("Location.assign", url);
        if (url !== undefined) this.href = String(url);
    };
    Location.prototype.replace = function replace(url) {
        logCall("Location.replace", url);
        if (url !== undefined) this.href = String(url);
    };
    Location.prototype.reload = function reload() {
        logCall("Location.reload");
    };
    if (typeof safeFunction === 'function') {
        safeFunction(Location.prototype.assign);
        safeFunction(Location.prototype.replace);
        safeFunction(Location.prototype.reload);
    }
    location = watch(new Location(CONSTRUCTOR_TOKEN), "location")
    // Location = watch(Location, 'Location')
} catch (e) {
    console.log(e)
}
