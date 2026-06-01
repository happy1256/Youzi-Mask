/*
*  作者：柚子spider
*  时间：2026-05-28
*  描述：服务器相关模块 - app.js
* */
const nodeProcess = process;
const express = require('express');
const create_routes = require('./routes');
const get_function_args = create_routes.get_function_args;


function find_get_info(options) {
    if (options && typeof options.get_info === 'function') return options.get_info;
    if (global && typeof global.get_info === 'function') return global.get_info;

    if (options && options.parentModule && options.parentModule.exports) {
        const parentExports = options.parentModule.exports;
        if (typeof parentExports === 'function') return parentExports;
        if (typeof parentExports.get_info === 'function') return parentExports.get_info;
    }

    return null;
}

function create_app(options) {
    const appOptions = options || {};
    const get_info = find_get_info(appOptions);

    if (typeof get_info !== 'function') {
        throw new Error('没有找到 get_info，请在 run.js 中设置 global.get_info = get_info 或 module.exports = { get_info }');
    }

    const app = express();
    app.use(express.json({ limit: appOptions.limit || '2mb' }));
    app.use(express.urlencoded({ extended: true }));
    app.use('/', create_routes({
        get_info: get_info
    }));
    app.locals.youziServer = {
        getInfoArgs: get_function_args(get_info)
    };

    return app;
}

function build_payload(args) {
    const payload = {};
    args.forEach(function (name) {
        payload[name] = name === 'page' ? 1 : '';
    });
    return JSON.stringify(payload);
}

function print_server_tips(baseUrl, argNames) {
    const hasArgs = argNames.length > 0;
    const method = hasArgs ? 'POST' : 'GET';
    const payload = build_payload(argNames);

    console.log('----------------------------------------');
    console.log('[Youzi Server] 智能识别 get_info 接口');
    console.log('[Youzi Server] get_info 参数: ' + (hasArgs ? argNames.join(', ') : '无参'));
    console.log('[Youzi Server] 推荐请求方式: ' + method);
    console.log('[Youzi Server] 同步接口: ' + method + ' ' + baseUrl + '/get_info');
    console.log('[Youzi Server] 异步接口: ' + method + ' ' + baseUrl + '/get_info_async');
    console.log('----------------------------------------');
    if (hasArgs) {
        console.log('[Youzi Server] Python 同步调用:');
        console.log('res = requests.post("' + baseUrl + '/get_info", json=' + payload + ').json()["data"]["value"]');
        console.log()
        console.log('[Youzi Server] Python 异步调用:');
        console.log('requests.post("' + baseUrl + '/get_info_async", json=' + payload.replace(/}$/, ',"wait":0}') + ').json()["data"]["value"]');
    } else {
        console.log('[Youzi Server] Python 同步调用:');
        console.log('res = requests.get("' + baseUrl + '/get_info").json()["data"]["value"]');
        console.log()
        console.log('[Youzi Server] Python 异步调用:');
        console.log('res = requests.get("' + baseUrl + '/get_info_async?wait=0").json()["data"]["value"]');
    }
    console.log()
    console.log('[Youzi Server] 响应格式: {"status":0,"message":"ok","data":{"value":...}}');
    console.log('----------------------------------------');
}

function start_server(options) {
    const serverOptions = options || {};
    const portValue = serverOptions.port !== undefined ? serverOptions.port : (MY_SERVER_PORT || 3000);
    const port = Number(portValue);
    const app = serverOptions.app || create_app(serverOptions);

    const server = app.listen(port, function () {
        const address = server.address();
        const actualPort = address && address.port ? address.port : port;
        const baseUrl = 'http://127.0.0.1:' + actualPort;
        const meta = app.locals && app.locals.youziServer ? app.locals.youziServer : {};
        console.log('express server running at ' + baseUrl);
        print_server_tips(baseUrl, meta.getInfoArgs || []);
    });

    return server;
}

module.exports = {
    create_app,
    start_server,
    find_get_info
};
