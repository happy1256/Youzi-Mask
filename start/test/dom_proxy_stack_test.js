/*
*  作者： 柚子spider
*  时间： 2026-05-18
*  描述： 骨灰级风控测试 - DOM行为、Proxy暴露、错误堆栈泄露检测
* */

require('./env.js');

const Color = typeof Console_Color !== 'undefined' ? Console_Color : { BLUE: '\x1b[34m', GREEN: '\x1b[32m', RED: '\x1b[31m', RESET: '\x1b[0m' };

console.log(Color.BLUE, "=== 开始 [DOM/Proxy/堆栈] 深度测试 ===", Color.RESET);

function advancedBotDetectionTest() {
    let passed = 0;
    let total = 0;
    const results = [];

    function assert(name, condition, expected, actual) {
        total++;
        const isPass = !!condition;
        if (isPass) passed++;
        results.push({
            "检测项": name,
            "状态": isPass ? "✅ 通过" : "❌ 失败",
            "预期值": String(expected).slice(0, 50),
            "实际值": actual !== undefined ? String(actual).slice(0, 50) : (isPass ? String(expected) : "报错或未定义")
        });
    }

    // ==========================================
    // 🧱 第一部分：DOM 元素生成与行为特征
    // ==========================================
    try {
        if (typeof document !== 'undefined') {
            const div = document.createElement('div');
            const a = document.createElement('a');
            const unknown = document.createElement('youzispider');

            assert("1. createElement('div') 的实例类型",
                div instanceof HTMLDivElement && div instanceof HTMLElement,
                "HTMLDivElement",
                div.constructor ? div.constructor.name : "undefined");

            assert("2. createElement('a') 的实例类型",
                a instanceof HTMLAnchorElement,
                "HTMLAnchorElement",
                a.constructor ? a.constructor.name : "undefined");

            assert("3. 未知标签应返回 HTMLUnknownElement",
                unknown instanceof HTMLUnknownElement,
                "HTMLUnknownElement",
                unknown.constructor ? unknown.constructor.name : "undefined");

            assert("4. 默认 tagName 必须是大写",
                div.tagName === 'DIV' && a.tagName === 'A',
                "DIV / A",
                `${div.tagName} / ${a.tagName}`);

            assert("5. DOM 默认属性初始值 (id, className)",
                div.id === '' && div.className === '',
                "空字符串",
                `id:'${div.id}', class:'${div.className}'`);
        } else {
            console.log(Color.RED, "跳过 DOM 测试：document 未定义", Color.RESET);
        }
    } catch (e) {
        console.error("DOM 测试崩溃:", e.message);
    }

    // ==========================================
    // 🛡️ 第二部分：Proxy 代理痕迹检测
    // ==========================================
    try {
        // 风控常用手段 1：通过 Object.getOwnPropertyDescriptors 触发大面积 getOwnPropertyDescriptor 拦截
        let proxyLeak = false;
        try {
            Object.getOwnPropertyDescriptors(navigator);
            Object.getOwnPropertyDescriptors(document);
        } catch (e) {
            // 如果 Proxy 代理拦截不完整或违反了 Proxy Invariants，引擎会报错
            proxyLeak = true;
            console.log("Proxy 泄露拦截失败:", e.message);
        }
        assert("6. 批量读取描述符不引发 Proxy 异常", !proxyLeak, "不抛错", proxyLeak ? "触发拦截异常" : "未抛错");

        // 风控常用手段 2：检测是否有多余的、本不该存在的属性被 Proxy 默认放行了
        assert("7. navigator 不应该存在随机乱码属性",
            !('youzi_random_xyz' in navigator),
            "false",
            'youzi_random_xyz' in navigator);

    } catch (e) {
        console.error("Proxy 测试崩溃:", e.message);
    }

    // ==========================================
    // 💥 第三部分：错误堆栈 (Error Stack) 脱壳检测
    // ==========================================
    try {
        // 诱发一个正常的抛错（例如非法调用）
        let stackStr = "";
        let isNodeLeak = false;
        try {
            const fakeObj = {};
            Object.setPrototypeOf(fakeObj, Navigator.prototype);
            const _ = fakeObj.userAgent; // 这里应该抛出 TypeError: Illegal invocation
        } catch (e) {
            stackStr = e.stack || "";
        }

        // 检查堆栈里有没有暴露 Node.js 的内部路径或补环境框架的名字
        const riskyKeywords = ['node_modules', 'vm.js', 'internal/', 'youzi', 'env.js', 'Object.get'];
        const foundKeywords = riskyKeywords.filter(k => stackStr.includes(k));

        if (foundKeywords.length > 0) {
            isNodeLeak = true;
        }

        assert("8. 错误堆栈不泄露本地/Node运行环境",
            !isNodeLeak && stackStr !== "",
            "纯净的 Error Stack",
            isNodeLeak ? `泄露关键词: ${foundKeywords.join(',')}` : "纯净堆栈");

        // 如果泄露了，打印出来看看长什么样
        if (isNodeLeak) {
            console.log(Color.RED, "\n[警告] 错误堆栈泄露了本地环境信息，风控提取 stack 就会被秒杀:\n" + stackStr, Color.RESET);
        }

    } catch (e) {
        console.error("Error Stack 测试崩溃:", e.message);
    }

    // ==========================================
    // 🪝 第四部分：原生事件系统 (EventTarget) 检测
    // ==========================================
    try {
        if (typeof window !== 'undefined' && typeof Event !== 'undefined') {
            let eventTriggered = false;
            let triggerContext = null;

            const handler = function(e) {
                eventTriggered = true;
                triggerContext = this;
            };

            window.addEventListener('youzi_test_event', handler);

            // 补环境通常会漏掉 dispatchEvent 的实现
            const ev = new Event('youzi_test_event');
            window.dispatchEvent(ev);

            window.removeEventListener('youzi_test_event', handler);

            assert("9. Window 具备原生事件派发能力 (dispatchEvent)",
                eventTriggered,
                "true",
                eventTriggered);

            assert("10. EventListener 中 this 指向触发对象 (window)",
                triggerContext === window,
                "window",
                triggerContext === window ? "window" : "错误上下文");
        }
    } catch (e) {
        console.error("Event 测试崩溃:", e.message);
    }

    // 打印结果报表
    console.log("\n");
    console.table(results);
    console.log(Color.GREEN, `\n📊 综合评分: ${passed} / ${total} ( ${(passed/total*100).toFixed(2)}% )`, Color.RESET);
}

advancedBotDetectionTest();

console.log(Color.BLUE, "\n[ > ] 测试完成，等待后续操作...", Color.RESET);