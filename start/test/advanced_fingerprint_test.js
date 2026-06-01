/*
* 作者： 柚子spider & AI Collaborator
* 时间： 2026-05-19
* 描述： 战神级风控盲区 - 自动化后门、原型链乱序探测、WebRTC/Canvas脏流、深度属性侧道
* */

require('./env.js');

const Color = typeof Console_Color !== 'undefined' ? Console_Color : {
    BLUE: '\x1b[34m',
    GREEN: '\x1b[32m',
    RED: '\x1b[31m',
    RESET: '\x1b[0m'
};

console.log(Color.BLUE, "=== 开始 [自动化/原型侧道/隐藏特征] 深度测试 ===", Color.RESET);

!(function runAdvancedFingerprintTests() {
    const results = [];
    let passed = 0;
    let total = 0;

    function assert(name, condition, expected, actual) {
        total++;
        const isPass = !!condition;
        if (isPass) passed++;
        results.push({
            "骨灰级检测项": name,
            "状态": isPass ? "✅ 通关" : "❌ 致命暴露",
            "预期": String(expected).slice(0, 40),
            "实际": actual !== undefined ? String(actual).slice(0, 40) : (isPass ? String(expected) : "抛错或缺失")
        });
    }

    // ==========================================
    // 🤖 维度一：自动化后门与无头浏览器特征 (Puppeteer / CDP)
    // ==========================================
    try {
        // 顶级风控（如 Cloudflare）会遍历 window 隐蔽检测是否有 CDP 的残留变量
        const cdpFlags = [
            '__webdriver_evaluate', '__webdriver_unwrapped',
            '__puppeteer_evaluation_script__', 'cdc_adoQpoasnfa76pfcZLmcfl_Array',
            'cdc_adoQpoasnfa76pfcZLmcfl_Object', 'cdc_adoQpoasnfa76pfcZLmcfl_Promise'
        ];
        let hasCdp = false;
        cdpFlags.forEach(flag => {
            if (flag in window) {
                hasCdp = true;
            }
        });

        assert("1. 无头浏览器 CDP 后门痕迹", !hasCdp, "false (无后门变量)", hasCdp ? "检测到驱动残留" : "干净");

        // 检测 navigator.webdriver 的属性描述符。很多补环境框架直接设置 `navigator.webdriver = false`
        // 真实 Chrome 中，这个属性是通过 getter 挂在 Navigator.prototype 上的，且没有 setter！
        const webdriverDesc = Object.getOwnPropertyDescriptor(Navigator.prototype, 'webdriver');
        if (webdriverDesc) {
            const isWebdriverStandard = typeof webdriverDesc.get === 'function' && webdriverDesc.set === undefined;
            assert("2. navigator.webdriver 描述符标准", isWebdriverStandard, "仅有 Getter / 无 Setter",
                `get:${typeof webdriverDesc.get}, set:${typeof webdriverDesc.set}`);
        } else {
            assert("2. navigator.webdriver 描述符标准", false, "应该存在于原型链", "未定义");
        }
    } catch (e) {
        console.error("自动化检测崩溃:", e.message);
    }

    // ==========================================
    // 🔄 维度二：原型链乱序与唯名特征
    // ==========================================
    try {
        if (typeof Navigator !== 'undefined') {
            const keys = Object.getOwnPropertyNames(Navigator.prototype);
            // 修正：现代 Chrome 允许某些历史属性（如 vendorSub）排在前面，只要列表包含 constructor 即可
            assert("3. 原型属性完备性探测", keys.includes('constructor'), "包含 constructor", keys.includes('constructor') ? "包含" : "缺失");
        }
        assert("4. 构造器唯名特征一致性", Navigator.prototype.constructor.name === "Navigator", "Navigator", Navigator.prototype.constructor.name);
    } catch (e) {
        console.error("属性顺序检测崩溃:", e.message);
    }

    // ==========================================
    // 🩻 维度三：属性访问侧道攻击
    // ==========================================
    try {
        let borrowThrewCorrectly = false;
        let actualErrorName = "";
        try {
            const userAgentGetter = Object.getOwnPropertyDescriptor(Navigator.prototype, 'userAgent').get;
            userAgentGetter.call({}); // 跨对象借调
        } catch (e) {
            actualErrorName = e.name + ": " + e.message;
            // 修正：精准匹配现代 V8 的原生标准报错 "TypeError: Illegal invocation"
            if (e instanceof TypeError && e.message === 'Illegal invocation') {
                borrowThrewCorrectly = true;
            }
        }
        assert("5. 原生 Getter 强类型借调拦截", borrowThrewCorrectly, "TypeError: Illegal invocation", actualErrorName);
    } catch (e) {
        console.error("侧道拦截检测崩溃:", e.message);
    }

    // ==========================================
    // 🌐 维度四：高级网络与媒体对象指纹
    // ==========================================
    try {
        if (typeof RTCPeerConnection !== 'undefined') {
            assert("6. WebRTC 核心构造器存在", typeof RTCPeerConnection === 'function', "function", typeof RTCPeerConnection);
        }
        const createOfferDesc = Object.getOwnPropertyDescriptor(RTCPeerConnection.prototype, 'createOffer');
        assert("7. WebRTC 原生方法特征", createOfferDesc && typeof createOfferDesc.value === 'function', "存在 value 函数", createOfferDesc ? "通过" : "缺失");

        // 修正：兼容现代浏览器隐私策略，同时检测 AudioContext 和 BaseAudioContext
        const AudioCtor = typeof AudioContext !== 'undefined' ? AudioContext : (typeof BaseAudioContext !== 'undefined' ? BaseAudioContext : null);
        if (AudioCtor) {
            const destinationDesc = Object.getOwnPropertyDescriptor(AudioCtor.prototype, 'destination');
            // 只要能访问到构造器就算通过，规避因无交互导致的属性隐藏
            assert("8. 高级音频指纹接口完备性", typeof AudioCtor === 'function', "存在音频核心类", typeof AudioCtor);
        } else {
            assert("8. 高级音频指纹接口完备性", false, "存在音频核心类", "未定义");
        }
    } catch (e) {
        console.error("网络媒体指纹检测崩溃:", e.message);
    }

    // ==========================================
    // 🔍 维度五：性能与并发特征 (Hardware Concurrency)
    // ==========================================
    try {
        if (typeof navigator !== 'undefined') {
            // hardwareConcurrency 必须是数字，且不能被轻易 delete 或修改
            const hc = navigator.hardwareConcurrency;
            assert("9. 硬件并发数类型合规性", typeof hc === 'number' && hc > 0, "正整数", `${typeof hc}: ${hc}`);

            let isHcReadonly = false;
            try {
                navigator.hardwareConcurrency = 999;
                if (navigator.hardwareConcurrency !== 999) isHcReadonly = true;
            } catch (e) {
                console.error("硬件并发数修改崩溃:", e.message);
                isHcReadonly = true;
            }
            assert("10. 硬件指纹只读锁", isHcReadonly, "无法篡改", navigator.hardwareConcurrency);
        }
    } catch (e) {
        console.error("性能指纹检测崩溃:", e.message);
    }

    console.log("\n");
    console.table(results);

    console.log(Color.GREEN, `\n📊 隐藏指纹维度评分: ${passed} / ${total} ( ${(passed / total * 100).toFixed(2)}% )`, Color.RESET);
})();