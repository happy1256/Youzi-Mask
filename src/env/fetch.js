/*
*  作者： 柚子spider
*  时间： 2026-05-22
*  描述： 浏览器环境模拟模块 - fetch.js (真实网络请求实现)
* */
const my_is_log = IS_LOG
IS_LOG = false
const nodeProcessForFetch = process;

// 引入 Node.js 的 node-fetch 库来实现真实的网络请求
const nodeFetch = require('node-fetch');
const { URL } = require('url');

// ===== Headers 类实现 =====
function HeadersConstructor(init) {
    logCall("Headers constructor", init);
    this._headers = new Map();
    
    if (init) {
        if (init instanceof window.Headers) {
            init.forEach((value, key) => {
                this._headers.set(key.toLowerCase(), value);
            });
        } else if (Array.isArray(init)) {
            init.forEach(([key, value]) => {
                this._headers.set(key.toLowerCase(), value);
            });
        } else if (typeof init === 'object') {
            Object.keys(init).forEach(key => {
                this._headers.set(key.toLowerCase(), init[key]);
            });
        }
    }
}

HeadersConstructor.prototype.append = function(name, value) {
    logCall("Headers.append", name, value);
    const key = name.toLowerCase();
    const existing = this._headers.get(key);
    if (existing) {
        this._headers.set(key, existing + ', ' + value);
    } else {
        this._headers.set(key, value);
    }
};

HeadersConstructor.prototype.delete = function(name) {
    logCall("Headers.delete", name);
    this._headers.delete(name.toLowerCase());
};

HeadersConstructor.prototype.get = function(name) {
    // logCall("Headers.get", name);
    return this._headers.get(name.toLowerCase()) || null;
};

HeadersConstructor.prototype.has = function(name) {
    logCall("Headers.has", name);
    return this._headers.has(name.toLowerCase());
};

HeadersConstructor.prototype.set = function(name, value) {
    // logCall("Headers.set", name, value);
    this._headers.set(name.toLowerCase(), value);
};

HeadersConstructor.prototype.forEach = function(callback, thisArg) {
    logCall("Headers.forEach");
    this._headers.forEach((value, key) => {
        callback.call(thisArg, value, key, this);
    });
};

HeadersConstructor.prototype.entries = function() {
    return this._headers.entries();
};

HeadersConstructor.prototype.keys = function() {
    return this._headers.keys();
};

HeadersConstructor.prototype.values = function() {
    return this._headers.values();
};

HeadersConstructor.prototype[Symbol.iterator] = function() {
    return this._headers.entries();
};

// ===== Response 类实现 =====
function ResponseConstructor(body, init) {
    logCall("Response constructor", init);
    this.body = body;
    this.bodyUsed = false;
    this.ok = init && init.status >= 200 && init.status < 300;
    this.redirected = false;
    this.status = (init && init.status) || 200;
    this.statusText = (init && init.statusText) || 'OK';
    this.type = 'basic';
    this.url = (init && init.url) || '';
    this.headers = new window.Headers(init && init.headers);
}

ResponseConstructor.prototype.text = async function() {
    logCall("Response.text");
    this.bodyUsed = true;
    if (this.body instanceof Buffer) {
        return this.body.toString('utf-8');
    }
    return String(this.body || '');
};

ResponseConstructor.prototype.json = async function() {
    logCall("Response.json");
    this.bodyUsed = true;
    const text = await this.text();
    return JSON.parse(text);
};

ResponseConstructor.prototype.blob = async function() {
    logCall("Response.blob");
    this.bodyUsed = true;
    return this.body;
};

ResponseConstructor.prototype.arrayBuffer = async function() {
    logCall("Response.arrayBuffer");
    this.bodyUsed = true;
    if (this.body instanceof Buffer) {
        return this.body.buffer.slice(
            this.body.byteOffset,
            this.body.byteOffset + this.body.byteLength
        );
    }
    const encoder = new TextEncoder();
    return encoder.encode(String(this.body || '')).buffer;
};

ResponseConstructor.prototype.clone = function() {
    logCall("Response.clone");
    return new window.Response(this.body, {
        status: this.status,
        statusText: this.statusText,
        headers: this.headers,
        url: this.url
    });
};

// ===== Request 类实现 =====
function RequestConstructor(input, init) {
    logCall("Request constructor", input, init);
    
    if (typeof input === 'string') {
        this.url = input;
    } else if (input instanceof window.Request) {
        this.url = input.url;
        this.method = input.method;
        this.headers = input.headers;
        this.body = input.body;
    } else {
        this.url = input.toString();
    }
    
    this.method = (init && init.method) || 'GET';
    this.headers = new window.Headers((init && init.headers) || {});
    this.body = (init && init.body) || null;
    this.mode = (init && init.mode) || 'cors';
    this.credentials = (init && init.credentials) || 'same-origin';
    this.cache = (init && init.cache) || 'default';
    this.redirect = (init && init.redirect) || 'follow';
    this.referrer = (init && init.referrer) || 'about:client';
}

RequestConstructor.prototype.clone = function() {
    logCall("Request.clone");
    return new window.Request(this.url, {
        method: this.method,
        headers: this.headers,
        body: this.body,
        mode: this.mode,
        credentials: this.credentials,
        cache: this.cache,
        redirect: this.redirect,
        referrer: this.referrer
    });
};

// ===== 真正的 fetch 实现 =====
async function realFetch(url, options) {
    logCall("fetch", url, options);
    
    try {
        // 确保 options 是一个对象
        if (!options || typeof options !== 'object') {
            options = {};
        }
        
        // 转换 options 为 node-fetch 格式
        const fetchOptions = {
            method: options.method || 'GET',
            headers: {},
            body: options.body || undefined,
            redirect: options.redirect || 'follow',
        };
        
        // 处理 headers
        if (options.headers) {
            if (options.headers instanceof Headers) {
                options.headers.forEach((value, key) => {
                    fetchOptions.headers[key] = value;
                });
            } else if (typeof options.headers === 'object') {
                fetchOptions.headers = options.headers;
            }
        }
        
        // 添加默认 headers
        if (!fetchOptions.headers['User-Agent']) {
            fetchOptions.headers['User-Agent'] = my_navigator.userAgent || 
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36';
        }
        
        // logToConsole(Console_Color.BLUE, `[Fetch Request] ${fetchOptions.method} ${url}`, Console_Color.RESET);
        // logToConsole(Console_Color.BLUE, `[Fetch Headers]`, JSON.stringify(fetchOptions.headers, null, 2), Console_Color.RESET);
        
        // 使用 node-fetch 发送真实请求
        const hiddenProcess = global.process;
        global.process = nodeProcessForFetch;
        let response;
        try {
            response = await nodeFetch(url, fetchOptions);
        } finally {
            global.process = hiddenProcess;
        }
        
        // 获取响应体
        const buffer = await response.buffer();
        
        // 创建浏览器环境的 Response 对象
        const browserResponse = new Response(buffer, {
            status: response.status,
            statusText: response.statusText,
            headers: {},
            url: response.url
        });
        
        // 复制 headers
        response.headers.forEach((value, key) => {
            browserResponse.headers.set(key, value);
        });
        
        // logToConsole(Console_Color.GREEN, `[Fetch Response] Status: ${response.status} ${response.statusText}`, Console_Color.RESET);
        
        return browserResponse;
        
    } catch (error) {
        logToConsole(Console_Color.RED, `[Fetch Error] ${error.message}`, Console_Color.RESET);
        logToConsole(Console_Color.RED, `[Fetch Error Stack] ${error.stack}`, Console_Color.RESET);
        throw error;
    }
}

// ===== 导出到全局 =====
// 直接设置到 window，不使用 createConstructor
window.Headers = HeadersConstructor;
window.Response = ResponseConstructor;
window.Request = RequestConstructor;
window.fetch = realFetch;

// 确保构造函数名称和原型链正确
Object.defineProperty(HeadersConstructor, 'name', { value: 'Headers' });
Object.defineProperty(ResponseConstructor, 'name', { value: 'Response' });
Object.defineProperty(RequestConstructor, 'name', { value: 'Request' });

HeadersConstructor.prototype.constructor = HeadersConstructor;
ResponseConstructor.prototype.constructor = ResponseConstructor;
RequestConstructor.prototype.constructor = RequestConstructor;

// logToConsole(Console_Color.GREEN, '[✓] Fetch environment initialized with real network capability', Console_Color.RESET);

IS_LOG = my_is_log
