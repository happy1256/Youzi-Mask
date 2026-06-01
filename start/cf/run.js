/*
*  作者：柚子spider
*  时间：2026-05-17
*  描述：入口文件 - run.js
* */
IS_LOG = false              // 全局是否打印日志
MY_SERVER_PORT = 3000
IS_OPEN_SERVER = true       // 开启网络服务 默认接口 127.0.0.1:3000 自动识别 get_info 构建路由
// 更多配置，参考 config/env.config.js

require('./env.js')
// require('./target_code.js')
// require('./target_code_2.js')

async function get_info(){
    // 清空缓存
    my_clearAllCache()
    // 重新加载模块代码，适应于ck生成
    my_reloadModules([
    require.resolve('./target_code.js'),
    require.resolve('./target_code_2.js')
    ]);
    // 休眠函数
    await window._sleep(1)
    console.log(document.cookie)
    // 返回结果
    return document.cookie
}

// 同步测试接口
// console.log(get_info());

// 异步测试接口
// call_function_async(get_info, 1)












module.exports = {
    get_info
};
require('../../src/server/1_index')
