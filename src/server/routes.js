/*
*  作者：柚子spider
*  时间：2026-05-28
*  描述：服务器相关模块 - routes.js
* */
const express = require('express');
const nodeSetTimeout = require('timers').setTimeout;


function get_function_args(fn) {
    const code = Function.prototype.toString.call(fn)
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');

    let args = '';
    const normal = code.match(/^[\s\S]*?\(([^)]*)\)/);
    const arrow = code.match(/^\s*([^=()\s,]+)\s*=>/);

    if (normal) args = normal[1];
    if (!args && arrow) args = arrow[1];

    return args.split(',')
        .map(function (item) {
            return item.trim().replace(/=.*$/, '').trim();
        })
        .filter(Boolean);
}

function sleep(seconds) {
    return new Promise(function (resolve) {
        nodeSetTimeout(resolve, Number(seconds || 0) * 1000);
    });
}

function pick_params(req, argNames) {
    const source = Object.assign({}, req.query || {}, req.body || {});

    if (Array.isArray(source.args)) {
        return source.args;
    }

    if (typeof source.args === 'string') {
        try {
            const args = JSON.parse(source.args);
            if (Array.isArray(args)) return args;
        } catch (e) {}
    }

    return argNames.map(function (name) {
        return source[name];
    });
}

function wrap_value(value) {
    return {
        value: value
    };
}

function ok(res, value) {
    return res.json({
        status: 0,
        message: 'ok',
        data: wrap_value(value)
    });
}

function fail(res, statusCode, message) {
    return res.status(statusCode || 500).json({
        status: 1,
        message: 'error',
        error: message && message.message ? message.message : String(message)
    });
}

function create_routes(options) {
    const router = express.Router();
    const get_info = options && options.get_info;

    if (typeof get_info !== 'function') {
        throw new Error('server routes need get_info function');
    }

    const argNames = get_function_args(get_info);

    function check_get_method(req, res) {
        if (argNames.length === 0) return true;

        fail(res, 400, 'get_info has args: ' + argNames.join(', ') + ', please use POST json payload');
        return false;
    }

    async function call_get_info(req) {
        const args = pick_params(req, argNames);
        return await get_info.apply(null, args);
    }

    router.get('/', function (req, res) {
        return res.json({
            status: 0,
            message: 'ok',
            data: {
                value: {
                    name: 'Youzi-Mask server',
                    method: argNames.length ? 'POST' : 'GET',
                    params: argNames,
                    routes: [
                        '/get_info',
                        '/get_info_async'
                    ]
                }
            }
        });
    });

    router.get('/get_info', async function (req, res) {
        try {
            if (!check_get_method(req, res)) return;
            return ok(res, await call_get_info(req));
        } catch (error) {
            return fail(res, 500, error);
        }
    });

    router.post('/get_info', async function (req, res) {
        try {
            return ok(res, await call_get_info(req));
        } catch (error) {
            return fail(res, 500, error);
        }
    });

    router.get('/get_info_async', async function (req, res) {
        try {
            if (!check_get_method(req, res)) return;
            if (get_info.constructor.name !== 'AsyncFunction') {
                await sleep(req.query && req.query.wait !== undefined ? req.query.wait : 1);
            }
            return ok(res, await call_get_info(req));
        } catch (error) {
            return fail(res, 500, error);
        }
    });

    router.post('/get_info_async', async function (req, res) {
        try {
            if (get_info.constructor.name !== 'AsyncFunction') {
                const wait = req.body && req.body.wait !== undefined ? req.body.wait : 1;
                await sleep(wait);
            }
            return ok(res, await call_get_info(req));
        } catch (error) {
            return fail(res, 500, error);
        }
    });

    return router;
}

module.exports = create_routes;
module.exports.get_function_args = get_function_args;
