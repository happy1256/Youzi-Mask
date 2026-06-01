/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 入口文件 - run.js
* */
IS_LOG = false       // 全局是否打印日志
IS_PROXY = true     // 开启 watch 代理
require('./env.js')
require('./target_code.js')

function get_info(page,time=0,offset=0){
    window.youzi_offset = offset
    window.youzi_time = time
    return window.youzi(page)
}

console.log(get_info(1,1778247949,219));




























youzi_ad = `
环境运行结束，调试或者关闭日志请在config/env.config.js 设置
 -----------------------------------------------------
`
logToConsole(Console_Color.GREEN,youzi_ad,Console_Color.RESET)