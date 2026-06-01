/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - xhr.js
* */

// ===== XMLHttpRequest =====
XMLHttpRequest = function XMLHttpRequest() {
    logCall("--XMLHttpRequest--", ...arguments)
};
// 确保 constructor 正确指向 XMLHttpRequest
XMLHttpRequest.prototype.constructor = XMLHttpRequest;

XMLHttpRequest.prototype.open = function open(f1) {
    logCall("open", ...arguments);
};
XMLHttpRequest.prototype.send = function send(f1) {
    logCall("send", ...arguments);
};
XMLHttpRequest.prototype.setRequestHeader = function setRequestHeader(f1) {
    logCall("setRequestHeader", ...arguments);
};
XMLHttpRequest.prototype.addEventListener = function addEventListener(f1) {
    logCall("addEventListener", ...arguments);
};
if (typeof safeFunction === 'function') {
    safeFunction(XMLHttpRequest);
    safeFunction(XMLHttpRequest.prototype.open);
    safeFunction(XMLHttpRequest.prototype.send);
    safeFunction(XMLHttpRequest.prototype.setRequestHeader);
    safeFunction(XMLHttpRequest.prototype.addEventListener);
}
// 注意：不对构造函数进行 watch 包装，以保持 constructor 关系正确
// XMLHttpRequest = watch(XMLHttpRequest, 'XMLHttpRequest')
