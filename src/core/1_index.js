/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 依赖模块
* */
// 导入必要window环境
my_origin_log = console.log;
window = globalThis
window = global
window.self = window
window.globalThis = window
window.parent = window
window.top = window

Console_Color = {
    GREEN: "\x1b[32m",
    BLUE: "\x1b[34m",
    YELLOW: "\x1b[33m",
    RED: "\x1b[31m",
    RESET: "\x1b[0m"
};

// 构造器严格模式校验
CONSTRUCTOR_TOKEN = "youzi_token";


delete root;
delete __filename;
delete __dirname;
// delete globalThis.process;   // 不建议删除，会报错
// window.process = undefined;  //
// delete Buffer;               // 删除这个会让express 报错


// === 引入工具函数需要模块 ====
Cryptojs = require('crypto-js')
JSEncrypt = require("jsencrypt");
crypto = require('crypto');

require('../../config/env.config')
require('./../core/logger')
require('./../core/prototype')
require('./../core/proxy')
require('./../core/tostring')
require('./../utils/crypto_utils')
require('./../utils/runtime_cache')
require('./../core/Error_Stack')


// === 用window 挂载===
window.watch = watch
window.createConstructor = createConstructor
window.injectProperties = injectProperties
window.logToConsole = logToConsole
window.logCall = logCall
window.get_my_SHA256 = get_my_SHA256
window.deep_watch = deep_watch
window.get_my_BASE64 = get_my_BASE64;
window.get_my_MD5 = get_my_MD5;
window.get_my_RSA = get_my_RSA;
window.get_my_AES = get_my_AES;
window.get_my_encodeUtf8 = get_my_encodeUtf8;


// === 暴露全局对象 ===
module.exports = {
    window,
};

