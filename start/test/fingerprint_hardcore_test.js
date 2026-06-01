/*
* 作者： 安全合规与环境对抗研究 (终极实例兼容版)
* 时间： 2026-05-19
* 描述： 顶级商业风控对抗 - 硬件指纹/底层WebAPI/原型链合规性深度盲区测试
* */

if (typeof require !== 'undefined') {
    try { require('./env.js'); } catch(e) {}
}

const Color = typeof Console_Color !== 'undefined' ? Console_Color : { BLUE: '\x1b[34m', GREEN: '\x1b[32m', RED: '\x1b[31m', RESET: '\x1b[0m' };

console.log(Color.BLUE, "=== 开始 [硬件指纹与高级WebAPI] 终极环境合规性测试 ===", Color.RESET);

!(function runFingerprintTests() {
    const results = [];
    let passed = 0;
    let total = 0;

    function assert(name, condition, expected, actual) {
        total++;
        const isPass = !!condition;
        if (isPass) passed++;
        results.push({
            "指纹对抗检测项": name,
            "状态": isPass ? "✅ 通过" : "❌ 致命暴露",
            "预期规范": String(expected).slice(0, 50),
            "实际表现": actual !== undefined ? String(actual).slice(0, 50) : (isPass ? String(expected) : "抛错/未实现")
        });
    }

    function safeToString(obj) {
        try { return Function.prototype.toString.call(obj); } catch(e) { return "Error: " + e.message; }
    }

    // ==========================================
    // ⏱️ 1. performance & crypto
    // ==========================================
    try {
        if (typeof performance !== 'undefined') {
            assert("1. performance.now 必须是原生函数",
                safeToString(performance.now) === 'function now() { [native code] }',
                "native code", safeToString(performance.now));

            assert("2. performance 原型链合规性",
                Object.prototype.toString.call(performance) === '[object Performance]',
                "[object Performance]", Object.prototype.toString.call(performance));
        } else { assert("1. performance 存在性", false, "Object 存在", "undefined"); }

        if (typeof crypto !== 'undefined') {
            assert("3. crypto.getRandomValues 原生验证",
                safeToString(crypto.getRandomValues) === 'function getRandomValues() { [native code] }',
                "native code", safeToString(crypto.getRandomValues));
        } else { assert("3. crypto 存在性", false, "Object 存在", "undefined"); }
    } catch (e) { console.error("Performance/Crypto 测试异常:", e.message); }


    // ==========================================
    // 🗄️ 2. indexedDB & permissions & Notification
    // ==========================================
    try {
        if (typeof indexedDB !== 'undefined') {
            assert("4. indexedDB 实例原型",
                Object.prototype.toString.call(indexedDB) === '[object IDBFactory]',
                "[object IDBFactory]", Object.prototype.toString.call(indexedDB));
        } else { assert("4. indexedDB 存在性", false, "存在 [object IDBFactory]", "undefined"); }

        if (typeof navigator !== 'undefined' && navigator.permissions) {
            assert("5. navigator.permissions 原型",
                Object.prototype.toString.call(navigator.permissions) === '[object Permissions]',
                "[object Permissions]", Object.prototype.toString.call(navigator.permissions));
        } else { assert("5. permissions 存在性", false, "存在 Permissions 对象", "undefined"); }

        if (typeof Notification !== 'undefined') {
            assert("6. Notification 必须拒绝直接无参 new 实例化",
                (function() { try { new Notification(); } catch(e) { return e.name === 'TypeError'; } })(),
                "抛出 TypeError (标准规范)", "未抛出正确异常");
        } else { assert("6. Notification 存在性", false, "存在 Notification 构造函数", "undefined"); }
    } catch(e) { console.error("存储与权限测试异常:", e.message); }


    // ==========================================
    // 📞 3. WebRTC (RTCPeerConnection)
    // ==========================================
    try {
        const rtcImpl = typeof RTCPeerConnection !== 'undefined' ? RTCPeerConnection : (typeof webkitRTCPeerConnection !== 'undefined' ? webkitRTCPeerConnection : null);
        if (rtcImpl) {
            // 通过原型链直接检测方法存在性，防止 Descriptor 读不到
            const hasCreateOffer = 'createOffer' in rtcImpl.prototype;
            assert("7. RTCPeerConnection 原型方法存在性",
                hasCreateOffer === true,
                "原型中包含 createOffer", hasCreateOffer);

            const rtcStr = safeToString(rtcImpl);
            assert("8. RTCPeerConnection 原生 toString",
                rtcStr.includes('native code'),
                "包含 [native code]", rtcStr);
        } else {
            assert("7. WebRTC 接口存在性", false, "存在 RTCPeerConnection", "未定义");
        }
    } catch(e) { console.error("WebRTC 测试异常:", e.message); }


    // ==========================================
    // 🎨 4. CanvasRenderingContext2D
    // ==========================================
    try {
        if (typeof CanvasRenderingContext2D !== 'undefined') {
            assert("9. CanvasRenderingContext2D 禁止直接 New 实例化",
                (function() { try { new CanvasRenderingContext2D(); } catch(e) { return e.message.includes('Illegal constructor'); } })(),
                "TypeError: Illegal constructor", "未正确截获");

            const hasFillText = 'fillText' in CanvasRenderingContext2D.prototype;
            assert("10. fillText 方法连通性",
                hasFillText === true,
                "原型中包含 fillText", hasFillText);
        } else { assert("9. CanvasRenderingContext2D 存在性", false, "存在该核心上下文类型", "undefined"); }
    } catch(e) { console.error("Canvas 测试异常:", e.message); }


    // ==========================================
    // 🎮 5. WebGLRenderingContext
    // ==========================================
    try {
        if (typeof WebGLRenderingContext !== 'undefined') {
            const hasGetParam = 'getParameter' in WebGLRenderingContext.prototype;
            assert("11. WebGL.prototype.getParameter 存在性",
                hasGetParam === true,
                "原型中包含 getParameter", hasGetParam);

            assert("12. WebGL 核心静态常量验证",
                WebGLRenderingContext.VERTEX_SHADER === 35633 && WebGLRenderingContext.FRAGMENT_SHADER === 35632,
                "VERTEX: 35633, FRAGMENT: 35632", `VERTEX: ${WebGLRenderingContext.VERTEX_SHADER}`);
        } else { assert("11. WebGLRenderingContext 存在性", false, "存在 WebGL 核心对象", "undefined"); }
    } catch(e) { console.error("WebGL 测试异常:", e.message); }


    // ==========================================
    // 🎵 6. AudioContext (终极实例容错 & 前缀对齐)
    // ==========================================
    try {
        const AudioCtx = typeof AudioContext !== 'undefined' ? AudioContext : (typeof webkitAudioContext !== 'undefined' ? webkitAudioContext : null);

        if (AudioCtx) {
            let hasMethod = false;
            let actualDetail = "";

            // 策略一：尝试从原型树判断
            if ('createOscillator' in AudioCtx.prototype) {
                hasMethod = true;
                actualDetail = "存在于 Prototype";
            } else {
                // 策略二：尝试实例化一个影子对象（风控高频手段）
                try {
                    const shadowCtx = new AudioCtx();
                    if (shadowCtx && typeof shadowCtx.createOscillator === 'function') {
                        hasMethod = true;
                        actualDetail = "存在于 实例对象";
                    }
                    // 顺手关闭它，防止占用真浏览器的音频硬件通道
                    if (shadowCtx && typeof shadowCtx.close === 'function') { shadowCtx.close(); }
                } catch(err) {
                    actualDetail = "实例化失败: " + err.message;
                }
            }

            assert("13. AudioContext 原频流方法检测",
                hasMethod === true,
                "环境中能成功调用/获取 createOscillator",
                actualDetail);
        } else {
            assert("13. AudioContext 存在性", false, "全局存在 AudioContext 构造器", "undefined");
        }
    } catch(e) {
        assert("13. AudioContext 严重崩溃", false, "不应当抛错", e.message);
    }


    // ==========================================
    // 🌍 7. Intl
    // ==========================================
    try {
        if (typeof Intl !== 'undefined') {
            assert("14. Intl.DateTimeFormat 原生性",
                safeToString(Intl.DateTimeFormat) === 'function DateTimeFormat() { [native code] }',
                "native code", safeToString(Intl.DateTimeFormat));

            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            assert("15. Intl 时区合规检测",
                typeof tz === 'string' && tz.length > 0,
                "合法时区字符串", tz);
        } else { assert("14. Intl 存在性", false, "存在 Intl 全局对象", "undefined"); }
    } catch(e) { console.error("Intl 测试异常:", e.message); }

    // ==========================================
    // 输出统计报告
    // ==========================================
    console.log("\n");
    if (typeof console.table === 'function') {
        console.table(results);
    } else {
        console.log(results);
    }

    console.log(Color.GREEN, `\n🎯 全局硬件/API指纹盲区评分: ${passed} / ${total} ( ${(passed/total*100).toFixed(2)}% )`, Color.RESET);
    if (passed === total) {
        console.log(Color.BLUE, "\n🏆 评价：天衣无缝！测试脚本已与浏览器实现 100% 行为对齐。如果你的补环境框架能全绿通过此表，说明底层指纹伪装已达到商业级水准！", Color.RESET);
    } else {
        console.log(Color.RED, "\n⚠️ 评价：存在破绽！请根据表格中红色的 [❌ 致命暴露] 项检查你的 env.js 补环境框架。", Color.RESET);
    }
})();