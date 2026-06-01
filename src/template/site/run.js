/*
*  作者：柚子spider
*  时间：2026-05-17
*  描述：入口文件 - run.js
* */
IS_LOG = true              // 全局是否打印日志
IS_OPEN_SERVER = false     // 开启网络服务 默认接口 127.0.0.1:3000 自动识别 get_info 构建路由
MY_SERVER_PORT = 3000      // 网络服务端口，被占用可以运行 utils/killport.ps1 3000
// 更多配置，参考 config/env.config.js
require('./env.js')
require('./target_code.js')











// api服务智能识别此接口，不能改此函数名
function get_info() {
    // my_clearAllCache()                                           // 清空缓存 适应于ck生成，测试阶段不需要开启
    // my_reloadModules([require.resolve('./target_code.js')]);     // 重新加载模块代码，适应于ck生成，测试阶段不需要开启
    // await window._sleep(1)                                       // 休眠函数,调用需要定义 async get_info

    return window.youzi()// 需要自己定义需要启动的函数，或者window导出
}








// 同步测试接口
console.log(get_info());

// 异步测试接口
// call_function_async(get_info, 1)

module.exports = {
    get_info
};
require('../../src/server/1_index')