/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 外部环境集成 - env.js
* */

window = require('../../src/core/1_index').window

// =========================补全动态参数=============================


my_sessionStorage = {
  "length": 1
}

my_localStorage = {
  "length": 10
}

my_history = {
  "length": 2,
  "scrollRestoration": "auto",
  "state": null
}

my_location = {
  "href": "http://www.jxyy.gov.cn/yyxfgw/pzfwxx/yyzwgk_xxgklist.shtml",
  "protocol": "http:",
  "host": "www.jxyy.gov.cn",
  "hostname": "www.jxyy.gov.cn",
  "port": "",
  "pathname": "/yyxfgw/pzfwxx/yyzwgk_xxgklist.shtml",
  "search": "",
  "hash": "",
  "origin": "http://www.jxyy.gov.cn"
}

my_document = {
  "title": "批准服务信息_弋阳县人民政府-发展和改革委员会",
  "URL": "http://www.jxyy.gov.cn/yyxfgw/pzfwxx/yyzwgk_xxgklist.shtml",
  "referrer": "http://www.jxyy.gov.cn/yyxfgw/pzfwxx/yyzwgk_xxgklist.shtml",
  "characterSet": "UTF-8",
  "contentType": "text/html",
  "visibilityState": "visible",
  "compatMode": "CSS1Compat",
  "dir": "",
  "domain": "www.jxyy.gov.cn",
  "readyState": "complete",
  "lastModified": "05/23/2026 15:23:06",
  "cookie": "CT_1f7ba0eb8=b344334994de4b2a3c47af396701102bedbd; CT_1e6tzab00=omxKh7zXtZOUx06kipyIuOu3KuD9vA0+xlIXldVaMgDdBMAVaZqdYiwhiq7MEmQjog9PrTnwuz6oyvxaoR3s8bgQnVX0PXDmqTCvHwQS4cs=; arialoadData=true; ariawapChangeViewPort=true; CT_1g9aa1ec2=00052f0-108MbC0l-f1f2-49c7-bf4c-7cbec2675247; HWWAFSESID=da32e73b4e00485104; HWWAFSESTIME=1779514665040; ariauseGraymode=false; CT_1rqu7ab01=GDJ1KKbArlvD4ZjgCNY987xv2JnOrcWm7kjPk4TxEMePvUCy6T0C0uIjwQCghoUyadP9R8RTaoexH1rnYofX1w==; CT_16eadf26c=o7Hs5ePgUpIF7ro7Lx9kiUZ7IZKwurfJ8iuZl32KwXrFuOh3mqTFwZOMyuNMqvmi"
}

my_navigator = {
  "vendorSub": "",
  "productSub": "20030107",
  "vendor": "Google Inc.",
  "maxTouchPoints": 0,
  "scheduling": {},
  "userActivation": {},
  "geolocation": {},
  "doNotTrack": null,
  "webkitTemporaryStorage": {},
  "webkitPersistentStorage": {},
  "windowControlsOverlay": {},
  "hardwareConcurrency": 32,
  "cookieEnabled": true,
  "appCodeName": "Mozilla",
  "appName": "Netscape",
  "appVersion": "5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36",
  "platform": "Win32",
  "product": "Gecko",
  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36",
  "language": "zh-CN",
  "languages": ["zh-CN","zh"],
  "webdriver": false,
  "plugins": [
  {
    "name": "PDF Viewer",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  },
  {
    "name": "Chrome PDF Viewer",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  },
  {
    "name": "Chromium PDF Viewer",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  },
  {
    "name": "Microsoft Edge PDF Viewer",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  },
  {
    "name": "WebKit built-in PDF",
    "filename": "internal-pdf-viewer",
    "description": "Portable Document Format",
    "mimes": [
      {
        "type": "application/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      },
      {
        "type": "text/pdf",
        "suffixes": "pdf",
        "description": "Portable Document Format"
      }
    ]
  }
],
  "mimeTypes": [
  {
    "type": "application/pdf",
    "suffixes": "pdf",
    "description": "Portable Document Format"
  },
  {
    "type": "text/pdf",
    "suffixes": "pdf",
    "description": "Portable Document Format"
  }
],
  "pdfViewerEnabled": true,
  "connection": {},
  "getGamepads": "function getGamepads()",
  "javaEnabled": "function javaEnabled()",
  "sendBeacon": "function sendBeacon()",
  "vibrate": "function vibrate()",
  "constructor": "function Navigator()",
  "ink": {},
  "mediaCapabilities": {},
  "permissions": {},
  "mediaSession": {}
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

