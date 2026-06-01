/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 外部环境集成 - env.js
* */

window = require('../../src/core/1_index').window

// =========================补全动态参数=============================


my_sessionStorage = {
    'length': 11,
    "AntiDebug_Breaker": "{\"www.mashangpa.com\":[\"hook_table\"]}",
    "hexin-v": "QXdnVEFybFItNmlaUlJuTkpTS0JwM2lJMlgwZnNXeTdUaFZBUDhLNVZBTjJuYWFqYXNFOFM1NGxFTTBSMTc2ODA1MjYxOTE3Mg==",
    "JDst_behavior_report_flag": "{}",
    "JDst_behavior_flag": "[{\"t\":1768111927592,\"e\":3600,\"v\":\"Fn\"}]",
    "WQ_dy1_vk": "{\"5.0\":{\"b5216\":{\"e\":31536000,\"v\":\"s9wwp339xacrdpq1\",\"t\":1768110085048}}}",
    "Hm_lvt_0d2227abf9548feda3b9cb6fddee26c0": "1799652998772|1767851940,1767919838,1768046905,1768109419",
    "JDst_rac_last_update": "{\"v\":1768111502619}",
    "WQ_gather_wgl1": "{\"v\":\"e6c56dde8711e88dfb61dae0b29a2395\",\"t\":1768110085104,\"e\":31536000}",
    "_nano_fp": "Xpmjl0gaX5UxXqXYX9_9Di_N1EOpcZqZi0IBVoP4",
    "WQ_gather_cv1": "{\"v\":\"c7def5db117f6139d5ee8f43fe9d5cc3\",\"t\":1768110085087,\"e\":31536000}",
    "WQ_dy1_tk_algo": "{\"s9wwp339xacrdpq1\":{\"b5216\":{\"v\":\"eyJ0ayI6InRrMDN3YTkwYTFjODcxOG5pcUlpUkR3TGFiS3VfbTM5cjIxXzBXeDJwQWlCeGxOSjg0LUllMVFDSmw4S25yeEdOYVcybWFlenF4aUFlWG91cERoVFFLYW5ZcUUyIiwiYWxnbyI6ImZ1bmN0aW9uIHRlc3QodGssZnAsdHMsYWksYWxnbyl7dmFyIHJkPSdVYXJPdmN0NlBNbHQnO3ZhciBzdHI9XCJcIi5jb25jYXQodGspLmNvbmNhdChmcCkuY29uY2F0KHRzKS5jb25jYXQoYWkpLmNvbmNhdChyZCk7cmV0dXJuIGFsZ28uTUQ1KHN0cik7fSJ9\",\"e\":86400,\"t\":1768110085466}}}"
}

my_localStorage = {
  length: 2
}

my_history = {
  length: 12,
  scrollRestoration: "auto",
  state: null
}

my_location = {
  href: "https://www.mashangpa.com/problem-detail/18/",
  protocol: "https:",
  host: "www.mashangpa.com",
  hostname: "www.mashangpa.com",
  port: "",
  pathname: "/problem-detail/18/",
  search: "",
  hash: "",
  origin: "https://www.mashangpa.com"
}

my_navigator = {
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
  appCodeName: "Mozilla",
  appName: "Netscape",
  appVersion: "5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
  platform: "Win32",
  product: "Gecko",
  vendor: "Google Inc.",
  vendorSub: "",
  language: "zh-CN",
  languages: ["zh-CN","zh"],
  cookieEnabled: true,
  onLine: true,
  hardwareConcurrency: 12,
  maxTouchPoints: 10,
  webdriver: false,
  deviceMemory: 8,
  plugins: {"0":{"0":{},"1":{}},"1":{"0":{},"1":{}},"2":{"0":{},"1":{}},"3":{"0":{},"1":{}},"4":{"0":{},"1":{}}},
  userAgentData: {"brands":[{"brand":"Google Chrome","version":"143"},{"brand":"Chromium","version":"143"},{"brand":"Not A(Brand","version":"24"}],"mobile":false,"platform":"Windows"}
}

my_document = {
  title: "题十八：模拟大厂加密算法 - 码上爬",
  URL: "https://www.mashangpa.com/problem-detail/18/",
  referrer: "https://www.mashangpa.com/",
  characterSet: "UTF-8",
  contentType: "text/html",
  visibilityState: "visible",
  compatMode: "CSS1Compat",
  dir: "",
  head: {},
  documentElement: {},
  cookie: "v=QXdnVEFybFItNmlaUlJuTkpTS0JwM2lJMlgwZnNXeTdUaFZBUDhLNVZBTjJuYWFqYXNFOFM1NGxFTTBSMTc2ODA1MjYxOTE3Mg==; Hm_lvt_0d2227abf9548feda3b9cb6fddee26c0=1767851940,1767919838,1768046905,1768109419; HMACCOUNT=A83FCE81517CA4A1; Hm_lpvt_0d2227abf9548feda3b9cb6fddee26c0=1768112924; _nano_fp=Xpmjl0gaX5UxXqXYX9_9Di_N1EOpcZqZi0IBVoP4"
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
    name : "",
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

