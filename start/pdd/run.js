/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 入口文件 - run.js
* */
IS_LOG = false       // 全局是否打印日志
IS_PROXY = true     // 开启 watch 代理
require('./env.js')
require('./target_code.js')

// 基本步骤
// 1,拿基础对象，在env编辑
// 2,拿源码，window导出
// 3,运行run.js

function get_info(){
    info = {
        'serverTime':new Date().getTime(),
    }
    m = window.anti(4)(info)['messagePack']()+get_my_BASE64('luoge'+info.serverTime)
    return {
        t: info.serverTime,
        m: m
    }
}

console.log(get_info());





























youzi_ad = `
环境运行结束，调试或者关闭日志请在config/env.config.js 设置
 -----------------------------------------------------
`
logToConsole(Console_Color.GREEN,youzi_ad,Console_Color.RESET)