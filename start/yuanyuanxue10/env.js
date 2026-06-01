/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 外部环境集成 - env.js
* */

window = require('../../src/core/1_index').window

// =========================补全动态参数=============================


my_sessionStorage = {
  length: 0
}

my_localStorage ={
    "FSSBB16": "493931:ZBLXH5BnpSSJy_46xgEsnAq",
    "AntiDebug_Breaker": "{\"match.yuanrenxue.cn\":[\"Bypass_Debugger\",\"hook_clear\",\"hook_log\",\"hook_table\",\"hook_close\",\"Hook_CryptoJS\",\"Fixed_window_size\",\"Hook_JSEncrypt_SMcrypto\"]}",
    "$_JQnh": "0TWfRAq",
    "Hm_lvt_f80b2b389f44bbfb3bfe1704817d44e0": "1809762785702|1778153755,1778154109,1778207082,1778220792",
    "__#classType": "localStorage",
    "$_ck": "4096",
    "FSSBB2": "493931:ZdU08uBqEZkhiLVbBM0KrAq",
    "$_f1": "1Ec5ZLAX6vcVCDLT82n7F.W4eMW",
    "$_f0": "ZaIfXJ26wcLysNE0TJIbMKlp0gV",
    "$_fb": "BmQ2u_obYjevzy.SK3W8ihkf.dKG8GKit6bbGOgFBKxFys3T9aSPdHCkRrfQQ1QR",
    "FSSBB15": "493931:2",
    "$_YWTU": "JYrJJu8N5ghrCsU314Hhj",
    "FSSBB18": "493931:IowACrMCbuJwTP1hkGcjaqq",
    "FSSBB3": "493951:wr_IDRO5qd0WMNIastZqPqq",
    "FSSBB17": "493931:f79URgzFAN28UPRQuDOyBGq",
    "$_fh0": "s0iY3l6CA15sts1kjQWcwyPv9jA",
    "$_vJTp": "WsQ6ikEnJOQgJuVTWGq",
    "$_cDro": "0"
}

my_history = {
  length: 2,
  scrollRestoration: "auto",
  state: null
}

my_location = {
  href: "https://match.yuanrenxue.cn/match/10",
  protocol: "https:",
  host: "match.yuanrenxue.cn",
  hostname: "match.yuanrenxue.cn",
  port: "",
  pathname: "/match/10",
  search: "",
  hash: "",
  origin: "https://match.yuanrenxue.cn"
}

my_navigator = {
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  appCodeName: "Mozilla",
  appName: "Netscape",
  appVersion: "5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  platform: "Win32",
  product: "Gecko",
  vendor: "Google Inc.",
  vendorSub: "",
  language: "zh-CN",
  languages: ["zh-CN","zh"],
  cookieEnabled: true,
  onLine: true,
  hardwareConcurrency: 32,
  maxTouchPoints: 0,
  webdriver: false,
  deviceMemory: 16,
  plugins: {"0":{"0":{},"1":{}},"1":{"0":{},"1":{}},"2":{"0":{},"1":{}},"3":{"0":{},"1":{}},"4":{"0":{},"1":{}}},
  userAgentData: {"brands":[{"brand":"Google Chrome","version":"147"},{"brand":"Not.A/Brand","version":"8"},{"brand":"Chromium","version":"147"}],"mobile":false,"platform":"Windows"}
}

my_document = {
  title: "第十题 js混淆 重放攻击对抗 - 猿人学爬虫逆向练习平台",
  URL: "https://match.yuanrenxue.cn/match/10",
  referrer: "",
  characterSet: "UTF-8",
  contentType: "text/html",
  visibilityState: "hidden",
  compatMode: "CSS1Compat",
  dir: "",
  head: {},
  documentElement: {},
  cookie: "sessionid=len8k3j1gpl7vg7bsmg2a8o6e8d6ow5y; Hm_lvt_f80b2b389f44bbfb3bfe1704817d44e0=1778153755,1778154109,1778207082,1778220792; HMACCOUNT=461F97BBAE153DBF; Hm_lpvt_f80b2b389f44bbfb3bfe1704817d44e0=1778220836; m=pua"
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

