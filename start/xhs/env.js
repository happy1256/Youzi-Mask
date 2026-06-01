/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 外部环境集成 - env.js
* */

window = require('../../src/core/1_index.js').window
// ========================= 补全动态参数 =============================


my_sessionStorage = {
  "length": 1
}

my_localStorage = {
  "length": 18
}

my_history = {
  "length": 3,
  "scrollRestoration": "manual",
  "state": {"back":null,"current":"/explore","forward":null,"position":2,"replaced":true,"scroll":null}
}

my_location = {
  "href": "https://www.xiaohongshu.com/explore",
  "protocol": "https:",
  "host": "www.xiaohongshu.com",
  "hostname": "www.xiaohongshu.com",
  "port": "",
  "pathname": "/explore",
  "search": "",
  "hash": "",
  "origin": "https://www.xiaohongshu.com"
}

my_document = {
  "title": "小红书 - 你的生活兴趣社区",
  "URL": "https://www.xiaohongshu.com/explore",
  "referrer": "https://www.google.com/",
  "characterSet": "UTF-8",
  "contentType": "text/html",
  "visibilityState": "visible",
  "compatMode": "CSS1Compat",
  "dir": "",
  "domain": "www.xiaohongshu.com",
  "readyState": "complete",
  "lastModified": "05/31/2026 14:37:02",
  "cookie": "abRequestId=d97d5ed4-883d-5573-84c1-9a809d6f4834; ets=1779201724682; xsecappid=xhs-pc-web; a1=19e40afd150rnlc0cjph8ovm985b6vueazp3p1iph50000183546; webId=75b5bc0ad4b5a514bff0598e7c61c7d5; gid=yjd480idyj0qyjd480ifyuy328FI1S8SVUxYUUxlh6jY2q28DKh7dU888yYq24K8yjdKqDKW; webBuild=6.13.7; loadts=1780208630095; unread={%22ub%22:%2269f94116000000001a034394%22%2C%22ue%22:%2269f636920000000035030849%22%2C%22uc%22:41}; websectiga=9730ffafd96f2d09dc024760e253af6ab1feb0002827740b95a255ddf6847fc8; sec_poison_id=97855516-7b6a-45ff-b8e0-2eb581a30bee"
}

my_navigator = {
  "vendorSub": "",
  "productSub": "20030107",
  "vendor": "Google Inc.",
  "maxTouchPoints": 0,
  "doNotTrack": null,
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
  "deprecatedRunAdAuctionEnforcesKAnonymity": false,
  "deviceMemory": 16,
  "userAgentData": {"brands":[{"brand":"Google Chrome","version":"149"},{"brand":"Chromium","version":"149"},{"brand":"Not)A;Brand","version":"24"}],"mobile":false,"platform":"Windows"}
}






// ======================== 针对安全产品的变量埋点 ==============================

// 瑞数 content
my_Document_getElementsByTagName_meta_content = "{qqqhDDexFaTvMa0kihgqql4096qqqt1075314760lABpzq!x7z,aac,amr,asm,avi,bak,bat,bmp,bin,c,cab,css,csv,com,cpp,dat,dll,doc,dot,docx,exe,eot,fla,flc,fon,fot,font,gdb,gif,gz,gho,hlp,hpp,htc,ico,ini,inf,ins,iso,js,jar,jpg,jpeg,json,java,lib,log,mid,mp4,mpa,m4a,mp3,mpg,mkv,mod,mov,mim,mpp,msi,mpeg,obj,ocx,ogg,olb,ole,otf,py,pyc,pas,pgm,ppm,pps,ppt,pdf,pptx,png,pic,pli,psd,qif,qtx,ra,rm,ram,rmvb,reg,res,rtf,rar,so,sbl,sfx,swa,swf,svg,sys,tar,taz,tif,tiff,torrent,txt,ttf,vsd,vss,vsw,vxd,woff,woff2,wmv,wma,wav,wps,xbm,xpm,xls,xlsx,xsl,xml,z,zip,apk,plist,ipak162H8Wxte9vasdRWdl9qqJ1600407196152lEgWWqqh5XmfHRYf62oKx69ItuerNQRyYMyKX4NamAqqYJYrJJu8N5ghrCsU314Hhjqqqqqqqqqqqq~FD6ABkKTm3axUocqfMumPJmEYE0w.JCZStu2gZnkxQXpp5UsvE.ya4loEwBajBnkmAQ3B_TMoA.YYyC_NFFE7e1kAE5ShZo4b8FSwdbuZVBTxZPk6sIrZN9HAsx7B_mkmKNl7S1kUVBmXgYsv1za.vY6MQeeK2vOHsx2Cd2DmwJSenbdyMwAGd2FkQ5TR41B8UdpTf6u_VENSdKPcKMxf.ccqYFSkZmvus.eu.CdnwyyUOvbDIyaLzc55JMpezc.9hi3TBbOX8iY_NbOfIhxBBDvBJMfeXc.LhiLTPbOFYtyJNmcHUewB9oFaEE0X0oP2hLJtvmnTheYEPntcYFxVflX3QRWGqqVpKy0KoYIQVrnA6Rlw9NZXAOo30eljTuAgmeehhIUrtA;4kUyzUi8kgD7ll6J2MqFBA;qqr1MlK02KnfRx2GPpcmDEllbAcmmtVlqql3650Ddfe167qqr0k443qqr0k117qqq{Ul8GO0PUAtyf0bb1m3gGdOUcW8RYSanBDtW2O9Kcq8Ep0CUtRQNm0bPkrEZ0.96cE8xfuwoTuHDJPQ0pf3oR4FUa"




//========================= 配置固定数据 =============================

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

try {
  Object.defineProperty(global, 'process', {
    value: undefined,
    writable: true,
    enumerable: false,
    configurable: true
  });
} catch (e) {}
