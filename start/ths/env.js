/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 站点配置文件 - env.js
* */

window = require('../../src/core/1_index').window

// =========================补全动态参数=============================


my_sessionStorage = {
    length: 3
}

my_localStorage = {
    length: 3
}

my_history = {
    length: 2,
    scrollRestoration: "auto",
    state: null
}

my_location = {
    href: "https://q.10jqka.com.cn/",
    protocol: "https:",
    host: "q.10jqka.com.cn",
    hostname: "q.10jqka.com.cn",
    port: "",
    pathname: "/",
    search: "",
    hash: "",
    origin: "https://q.10jqka.com.cn"
}

my_navigator = {
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",
    appCodeName: "Mozilla",
    appName: "Netscape",
    appVersion: "5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",
    platform: "Win32",
    product: "Gecko",
    vendor: "Google Inc.",
    vendorSub: "",
    language: "zh-CN",
    languages: ["zh-CN", "zh"],
    cookieEnabled: true,
    onLine: true,
    hardwareConcurrency: 32,
    maxTouchPoints: 0,
    webdriver: false,
    deviceMemory: 16,
    plugins: {
        "0": {"0": {}, "1": {}},
        "1": {"0": {}, "1": {}},
        "2": {"0": {}, "1": {}},
        "3": {"0": {}, "1": {}},
        "4": {"0": {}, "1": {}}
    },
    userAgentData: {
        "brands": [{"brand": "Chromium", "version": "148"}, {
            "brand": "Google Chrome",
            "version": "148"
        }, {"brand": "Not/A)Brand", "version": "99"}], "mobile": false, "platform": "Windows"
    }
}

my_document = {
    title: "A股市场_同花顺行情中心_同花顺财经网",
    URL: "https://q.10jqka.com.cn/",
    referrer: "",
    characterSet: "GBK",
    contentType: "text/html",
    visibilityState: "visible",
    compatMode: "CSS1Compat",
    dir: "",
    head: {},
    documentElement: {},
    cookie: "undefined"
}


//=========================配置固定数据=============================

my_screen = {
    width: 1536,
    height: 864,

    availWidth: 1536,
    availHeight: 824,

    colorDepth: 24,
    pixelDepth: 24,

    availLeft: 0,
    availTop: 0,

    isExtended: false,

    orientation: {
        angle: 0,
        type: "landscape-primary",

        onchange: null
    }
};

my_window = {
    name: "",
    devicePixelRatio: 1.25,

    innerWidth: 1519,
    innerHeight: 725,

    outerWidth: 1536,
    outerHeight: 824,

    screenX: 0,
    screenY: 0,

    pageXOffset: 0,
    pageYOffset: 0,

    scrollX: 0,
    scrollY: 0,

    visualViewport: {
        width: 1519,
        height: 725,
        scale: 1,

        offsetLeft: 0,
        offsetTop: 0,

        pageLeft: 0,
        pageTop: 0
    }
};

// ==========================原型环境=============================
require('../../src/env/1_index.js')