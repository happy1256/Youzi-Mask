/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 配置文件 - env.config.js
* */

/*
整理 by youzi_spider
这里会配置全局参数,比如是否只打印 undefined 返回值
对于其他的可支配操作,建议还是定义在这里
 */

// watch 只打印 undefined 数据
if (typeof IS_ONLY_LOG_UNDEFINED === 'undefined') {
    IS_ONLY_LOG_UNDEFINED = true
}

// 全局是否打印日志
if (typeof IS_LOG === 'undefined') {
    IS_LOG = true
}

// 过滤日志打印关键词
if (typeof LOG_FILTER === 'undefined') {
    LOG_FILTER = []
}

// watch 最大日志打印长度
if (typeof MAX_LOG_LEN === 'undefined') {
    MAX_LOG_LEN = 100;
}

// 开启 watch 代理
if (typeof IS_PROXY === 'undefined') {
    IS_PROXY = true
}

// 开启 网络服务
if (typeof IS_OPEN_SERVER === 'undefined') {
    IS_OPEN_SERVER = false
}

// 网络服务端口
if (typeof MY_SERVER_PORT  === 'undefined') {
    MY_SERVER_PORT = 3000
}

// Hook 错误堆栈，默认关闭，生产环境建议打开
if (typeof Hook_Error_Stack === 'undefined') {
    Hook_Error_Stack = true
}

// watch 打印设置值
if (typeof IS_LOG_SETTING === 'undefined') {
    IS_LOG_SETTING = false
}

// 开启递归代理,同时关闭一级代理
if (typeof IS_RECURSION_PROXY === 'undefined') {
    IS_RECURSION_PROXY = false
}

// 递归代理只打印 undefined 数据
if (typeof IS_ONLY_LOG_UNDEFINED_DEEP === 'undefined') {
    IS_ONLY_LOG_UNDEFINED_DEEP = false
}

// 递归代理 debug 模式 ,联调时使用
if (typeof IS_DEBUG_DEEP === 'undefined') {
    IS_DEBUG_DEEP = false
}