/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - storage.js
* */
// ===== sessionStorage =====
try {
    sessionStorage = watch(new Storage({
        ...window.my_sessionStorage, ...{
        name: "sessionStorage"
    }}, null, CONSTRUCTOR_TOKEN), "sessionStorage")
} catch (e) {
    console.log(e)
}
window.sessionStorage = sessionStorage;

// ===== localStorage =====
localStorage = watch(new Storage({
    ...window.my_localStorage, ...{
        name: "localStorage"
    }
}, null, CONSTRUCTOR_TOKEN), 'localStorage')
window.localStorage = localStorage;