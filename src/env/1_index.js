/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - 1_index.js
* */

try {
    if (my_document) {
    }
} catch (e) {
    console.log(Console_Color.RED,"请先使用吐环境脚本去网页控制台里面抓取基础数据",Console_Color.RESET)
    console.log(Console_Color.RED,"吐环境脚本脚本位置 utils/grab.js",Console_Color.RESET)
    console.log(Console_Color.RED,"然后把输出结果粘贴到 start/项目/env.js 相应位置中",Console_Color.RESET)
    process.exit(1);
}
// ===== 递归代理监听目标 =====
proxy_array = [
    'window',
    'document',
    'location',
    'navigator',
    'history',
    'screen',
    'XMLHttpRequest',
    'globalThis',
    'Window',
]

require('./htmlElements.js')
require('./location.js')
require('./document.js')
require('./navigator.js')
require('./history.js')
require('./screen.js')
require('./xhr.js')
require('./websocket.js')
require('./Jquery.js')
require('./定时器.js')
require('./storage.js')
require('./canvas.js')
require('./window.js')
require('./webrtc.js')
require('./audio.js')
require('./performance.js')
require('./graphics_api.js')
require('./storage_advanced.js')
require('./hardcore_fixes.js')
require('./fetch.js')


// js hook
require('./../js_hook/1_index')
// v8 hook
require('./../v8_hook/1_index')















if (IS_RECURSION_PROXY) {
    IS_LOG = false;
    deep_watch(proxy_array)
}
youzi_ad =
`   ██╗   ██╗ ██████╗ ██╗   ██╗███████╗██╗     ███╗   ███╗ █████╗ ███████╗██╗  ██╗
    ╚██╗ ██╔╝██╔═══██╗██║   ██║╚══███╔╝██║     ████╗ ████║██╔══██╗██╔════╝██║ ██╔╝
     ╚████╔╝ ██║   ██║██║   ██║  ███╔╝ ██║     ██╔████╔██║███████║███████╗█████╔╝ 
      ╚██╔╝  ██║   ██║██║   ██║ ███╔╝  ██║     ██║╚██╔╝██║██╔══██║╚════██║██╔═██╗ 
       ██║   ╚██████╔╝╚██████╔╝███████╗██║     ██║ ╚═╝ ██║██║  ██║███████║██║  ██╗
       ╚═╝    ╚═════╝  ╚═════╝ ╚══════╝╚═╝     ╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝

[ + ] Process: Masked Environment Activated
[ + ] Identity: Youzi-Mask
[ + ] Author: YouziSpider
[ > ] Version: 1.0.0 | Status: Stealth Mode
---------------------------------------------------------------------------------
`
logToConsole(Console_Color.GREEN,youzi_ad,Console_Color.RESET)