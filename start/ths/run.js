/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 站点配置文件 - run.js
* */

require('./env.js')
require('./target_code.js')

// 基本步骤
// 1,拿基础对象，在env编辑
// 2,拿源码，window导出
// 3,运行run.js

// 例如：
function get_info(){
    return window.youzi();
}
console.log(get_info());


























youzi_ad = `
环境运行结束，调试或者关闭日志请在config/env.config.js 设置
 -----------------------------------------------------
`
logToConsole(Console_Color.GREEN,youzi_ad,Console_Color.RESET)