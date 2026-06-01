/*
*  作者：柚子spider
*  时间：2026-05-17
*  描述：入口文件 - run.js
* */
IS_LOG = false              // 全局是否打印日志
IS_PROXY = true             // 开启 watch 代理
IS_OPEN_SERVER = true       // 开启网络服务 默认接口 127.0.0.1:3000 自动识别 get_info 构建路由
// 更多配置，参考 config/env.config.js
require('./env.js')
require('./target_code.js')


for (var u = [], m = "ZmserbBoHQtNP+wOcza/LpngG8yJq42KWYj0DSfdikx3VT16IlUAFM97hECvuRX5", w = 0, C = m.length; w < C; ++w)
    u[w] = m[w];
var crc32 = function crc32(e) {
    for (var a, s = [], u = 0; u < 256; u++) {
        a = u;
        for (var m = 0; m < 8; m++)
            a = 1 & a ? 0xedb88320 ^ a >>> 1 : a >>> 1;
        s[u] = a
    }
    for (var w = -1, C = 0; C < e.length; C++)
        w = w >>> 8 ^ s[255 & (w ^ e.charCodeAt(C))];
    return (-1 ^ w) >>> 0
};

function tripletToBase64(e) {
    return u[e >> 18 & 63] + u[e >> 12 & 63] + u[e >> 6 & 63] + u[63 & e]
}

function encodeChunk(e, a, s) {
    for (var u, m = [], w = a; w < s; w += 3)
        u = (e[w] << 16 & 0xff0000) + (e[w + 1] << 8 & 65280) + (255 & e[w + 2]),
            m.push(tripletToBase64(u));
    return m.join("")
}

function encodeUtf8(e) {
    for (var a = encodeURIComponent(e), s = [], u = 0; u < a.length; u++) {
        var m = a.charAt(u);
        if ("%" === m) {
            var w = parseInt(a.charAt(u + 1) + a.charAt(u + 2), 16);
            s.push(w),
                u += 2
        } else
            s.push(m.charCodeAt(0))
    }
    return s
}

function b64Encode(e) {
    for (var a, s = e.length, m = s % 3, w = [], C = 16383, R = 0, P = s - m; R < P; R += C)
        w.push(encodeChunk(e, R, R + C > P ? P : R + C));
    return 1 === m ? (a = e[s - 1],
        w.push(u[a >> 2] + u[a << 4 & 63] + "==")) : 2 === m && (a = (e[s - 2] << 8) + e[s - 1],
        w.push(u[a >> 10] + u[a >> 4 & 63] + u[a << 2 & 63] + "=")),
        w.join("")
}


function get_info(e, a) {
    uuu = e + JSON.stringify(a)
    m = get_my_MD5([uuu].join(""))
    w = get_my_MD5(e)
    console.log(uuu)
    console.log('w  '+w)
    console.log('m  '+m)
    s = window.mnsv2(uuu, m, w)
    console.log("s 长度"+s.length)
    f = {
        "x0": "4.3.5",
        "x1": "xhs-pc-web",
        "x2": "Windows",
        "x3": s,
        "x4": "object"
    }
    return "XYS_" + b64Encode(encodeUtf8(JSON.stringify(f)))
}



// 同步测试接口
// console.log(get_info("/api/sns/web/v1/homefeed", {
//     "cursor_score": "1.780208673930005E9",
//     "num": 35,
//     "refresh_type": 3,
//     "note_index": 99,
//     "unread_begin_note_id": "",
//     "unread_end_note_id": "",
//     "unread_note_count": 0,
//     "category": "homefeed_recommend",
//     "search_key": "",
//     "need_num": 10,
//     "image_formats": [
//         "jpg",
//         "webp",
//         "avif"
//     ],
//     "need_filter_image": false
// }));

// 异步测试接口
// call_function_async(get_info, 1)

module.exports = {
    get_info
};
require('../../src/server/1_index')