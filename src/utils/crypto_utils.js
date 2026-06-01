/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 工具函数模块 - crypto_utils.js
* */
// === 获取SHA256加密 ===
global.get_my_SHA256 = function get_my_SHA256(info) {
    return Cryptojs.SHA256(info).toString();
}

// === bash64编码 ===
global.get_my_BASE64 = function get_my_BASE64(info) {
    return Cryptojs.enc.Base64.stringify(Cryptojs.enc.Utf8.parse(info));
}

// === 获取MD5加密 ===
global.get_my_MD5 = function get_my_MD5(info) {
    return Cryptojs.MD5(info).toString();
}

// === RSA加密 ===
global.get_my_RSA = function get_my_RSA(text,publicKey) {
    //获取对象
    jsencrypt = new JSEncrypt();
    jsencrypt.setPublicKey(publicKey);
    //加密
    return jsencrypt.encrypt(text);
}

// === AES加密 ===
global.get_my_AES = function get_my_AES(key,data,iv){
    var key_parse = Cryptojs.enc.Utf8.parse(key);
    var data_parse = Cryptojs.enc.Utf8.parse(data);
    var iv_parse = Cryptojs.enc.Utf8.parse(iv);

    encrypted=Cryptojs.AES.encrypt(
        data_parse,key_parse,{
        iv:iv_parse,
        mode:Cryptojs.mode.CBC,
        padding:Cryptojs.pad.Pkcs7});
    return encrypted.toString()
}

// === encodeUtf8编码 ===
global.get_my_encodeUtf8 = function encodeUtf8(e) {
    for (var a = encodeURIComponent(e), r = [], c = 0; c < a.length; c++) {
        var d = a.charAt(c);
        if ("%" === d) {
            var s = parseInt(a.charAt(c + 1) + a.charAt(c + 2), 16);
            r.push(s),
                c += 2
        } else
            r.push(d.charCodeAt(0))
    }
    return r
}