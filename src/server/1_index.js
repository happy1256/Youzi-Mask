/*
*  作者：柚子spider
*  时间：2026-05-28
*  描述：服务器开关入口 - 1_index.js
* */
if (typeof IS_OPEN_SERVER !== 'undefined' && IS_OPEN_SERVER) {
    const nativeProcess = require('process');
    const hiddenProcess = global.process;

    try {
        Object.defineProperty(global, 'process', {
            value: nativeProcess,
            writable: true,
            enumerable: false,
            configurable: true
        });

        const { start_server } = require('./app');
        global.__YOUZI_SERVER__ = start_server({
            parentModule: module.parent,
            port: typeof MY_SERVER_PORT !== 'undefined' ? MY_SERVER_PORT : 3000
        });
    } finally {
        Object.defineProperty(global, 'process', {
            value: hiddenProcess,
            writable: true,
            enumerable: false,
            configurable: true
        });
    }
}


youzi_ad = `
环境运行结束，调试或者关闭日志请在config/env.config.js 设置
 -----------------------------------------------------
`
logToConsole(Console_Color.GREEN, youzi_ad, Console_Color.RESET)
