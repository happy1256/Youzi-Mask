/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - websocket.js
* */

// ===== websock =====
WebSocket = function WebSocket() {
    logCall("--WebSocket--", ...arguments)
};
// 确保 constructor 正确指向 WebSocket
WebSocket.prototype.constructor = WebSocket;

// 注意：不对构造函数进行 watch 包装，以保持 constructor 关系正确
// WebSocket = watch(WebSocket, 'WebSocket')
window.WebSocket = WebSocket