/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 外部环境集成 - env.js
* */

window = require('../../src/core/1_index').window
// ========================= 补全动态参数 =============================


// >>>>>>>>>>>>>>> 此处粘贴浏览器动态参数 <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<
// >>>>>>>>>>>>>>> 使用 utils/grab.js 脚本在网页控制台获取 <<<<<<<<<<<<<<
// >>>>>>>>>>>>>>> 此处粘贴浏览器动态参数 <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<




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