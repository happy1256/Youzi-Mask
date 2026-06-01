/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - Jquery.js
* */

// ===== jQuery =====
!(function (win) {

    function JQ(selector) {
        const obj = {
            selector: selector,
            length: 0,

            on(type, cb) {
                // 不做真实事件绑定
                return obj;
            },

            val(v) {
                return v === undefined ? "" : obj;
            },

            text(v) {
                return v === undefined ? "" : obj;
            },

            css() {
                return obj;
            },

            append() {
                return obj;
            },

            attr() {
                return obj;
            }
        };

        return obj;
    }

    // jQuery 主函数
    function $(selector) {
        return JQ(selector);
    }

    // extend 扩展
    $.extend = function (target, source) {
        for (let k in source) target[k] = source[k];
        return target;
    };

    // ajaxSettings 作为对象
    $.ajaxSettings = {
        beforeSend: function (xhr) {
            xhr.setRequestHeader('x-xhs-appid', 'xhs-pc-web');
        }
    };

    // get / post 兼容
    $.get = $.post = function (url, data, cb) {
        // 假装异步但不执行
        cb && cb({});
    };

    $.ajax = function (opt) {
        // 假装异步
        opt && opt.success && opt.success({});
    };

    win.jQuery = win.$ = $;

})(window);