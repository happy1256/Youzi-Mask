/*
*  作者： AI (针对高级风控)
*  时间： 2026-05-18
*  描述： 顶级商业风控盲区测试 - IsHTMLDDA / DOM拓扑 / Iframe沙箱 / 非法构造
* */

require('./env.js');

const Color = typeof Console_Color !== 'undefined' ? Console_Color : { BLUE: '\x1b[34m', GREEN: '\x1b[32m', RED: '\x1b[31m', RESET: '\x1b[0m' };

console.log(Color.BLUE, "=== 开始 [顶级风控盲区] 深度测试 ===", Color.RESET);

!(function runHardcoreTests() {
    const results = [];
    let passed = 0;
    let total = 0;

    function assert(name, condition, expected, actual) {
        total++;
        const isPass = !!condition;
        if (isPass) passed++;
        results.push({
            "盲区检测项": name,
            "状态": isPass ? "✅ 通关" : "❌ 致命暴露",
            "预期": String(expected).slice(0, 40),
            "实际": actual !== undefined ? String(actual).slice(0, 40) : (isPass ? String(expected) : "抛错或缺失")
        });
    }

    // ==========================================
    // 👻 第一部分：document.all 的 IsHTMLDDA 魔法
    // (DataDome / Akamai 极度偏爱)
    // ==========================================
    try {
        if (typeof document !== 'undefined') {
            // document.all 在规范中具有内部槽 [[IsHTMLDDA]]
            const isUndefinedType = typeof document.all === 'undefined';
            const isNotNull = document.all !== undefined; // 严格不等于 undefined
            const isFalsy = !document.all;

            assert("1. document.all typeof 表现",
                isUndefinedType === true, "undefined", typeof document.all);

            assert("2. document.all 严格全等判定",
                isNotNull === true, "true (!== undefined)", isNotNull);

            assert("3. document.all 布尔转换",
                isFalsy === true, "true (转布尔为false)", isFalsy);
        } else {
            console.log(Color.RED, "跳过 document.all 测试", Color.RESET);
        }
    } catch (e) {
        console.error("IsHTMLDDA 测试崩溃:", e.message);
    }

    // ==========================================
    // 🚫 第二部分：Illegal Constructor (非法构造函数)
    // ==========================================
    try {
        let throwCount = 0;
        let errMsg = "";

        const targets = [
            typeof Navigator !== 'undefined' ? Navigator : null,
            typeof Document !== 'undefined' ? Document : null,
            typeof Location !== 'undefined' ? Location : null,
            typeof HTMLElement !== 'undefined' ? HTMLElement : null
        ];

        targets.forEach(Target => {
            if (Target) {
                try {
                    new Target(); // 真实环境必定抛出 TypeError: Illegal constructor
                } catch (e) {
                    if (e instanceof TypeError && e.message.includes('Illegal constructor')) {
                        throwCount++;
                        errMsg = e.message;
                    }
                }
            }
        });

        const validTargets = targets.filter(t => t !== null).length;
        assert(`4. 核心对象禁止直接 New 实例化 (${throwCount}/${validTargets})`,
            throwCount === validTargets && validTargets > 0,
            "全部抛出 Illegal constructor",
            errMsg || "未抛出正确异常");
    } catch (e) {
        console.error("构造函数测试崩溃:", e.message);
    }

    // ==========================================
    // 🕸️ 第三部分：DOM 拓扑学与双向链表连通性
    // ==========================================
    try {
        if (typeof document !== 'undefined') {
            const parent = document.createElement('div');
            const child1 = document.createElement('span');
            const child2 = document.createElement('p');

            parent.appendChild(child1);
            parent.appendChild(child2);

            assert("5. DOM 拓扑: parentNode 自动绑定",
                child1.parentNode === parent && child2.parentNode === parent,
                "正确的 parent 引用",
                "参考值: " + (child1.parentNode?.tagName || 'null'));

            assert("6. DOM 拓扑: 兄弟节点关联 (nextSibling)",
                child1.nextSibling === child2 && child2.previousSibling === child1,
                "正确的 Sibling 引用",
                child1.nextSibling === child2 ? "通过" : "断链");

            // isConnected 测试 (如果节点不在 document 体内，应为 false)
            assert("7. DOM 节点 isConnected 属性",
                child1.isConnected === false,
                "false (未挂载到DOM树)",
                child1.isConnected);

            // 真实DOM中，删除节点后拓扑关系应解绑
            parent.removeChild(child1);
            assert("8. DOM 拓扑: removeChild 后解绑",
                child1.parentNode === null && parent.childNodes.length === 1,
                "parentNode 为 null",
                child1.parentNode === null ? "null" : "未解绑");
        }
    } catch (e) {
        console.error("DOM 拓扑测试崩溃:", e.message);
    }

    // ==========================================
    // 📦 第四部分：PluginArray 与只读集合特性
    // ==========================================
    try {
        if (typeof navigator !== 'undefined' && navigator.plugins) {
            const plugins = navigator.plugins;

            // 尝试篡改 plugins
            let isReadonly = false;
            try {
                plugins.length = 999;
                if (plugins.length !== 999) isReadonly = true; // 严格模式下通常抛错，非严格模式下静默失败(不变)
            } catch (e) {
                isReadonly = true;
            }

            assert("9. PluginArray 不可篡改长度",
                isReadonly,
                "长度锁定",
                plugins.length === 999 ? "被篡改" : "已锁定");

            assert("10. PluginArray 实例类型",
                Object.prototype.toString.call(plugins) === '[object PluginArray]',
                "[object PluginArray]",
                Object.prototype.toString.call(plugins));
        }
    } catch (e) {
        console.error("PluginArray 测试崩溃:", e.message);
    }

    // ==========================================
    // 🖼️ 第五部分：Iframe 沙箱与上下文隔离 (终极风控)
    // ==========================================
    try {
        if (typeof document !== 'undefined') {
            // 风控通常会创建一个 iframe，并对比 iframe 内部的方法是否与外部是不同的引用
            const iframe = document.createElement('iframe');
            if (document.body) {
                document.body.appendChild(iframe);

                const cw = iframe.contentWindow;
                if (cw) {
                    assert("11. Iframe 拥有独立的 Window",
                        cw !== window,
                        "独立引用 (cw !== window)",
                        cw === window ? "引用相同(致命)" : "引用不同");

                    assert("12. Iframe 拥有独立的 Array 构造器",
                        cw.Array !== Array,
                        "cw.Array !== Array",
                        cw.Array === Array ? "相同 Array(被秒杀)" : "不同的 Array");
                } else {
                    assert("11. Iframe contentWindow 存在", false, "应该存在 contentWindow", "null");
                }
                document.body.removeChild(iframe);
            } else {
                console.log(Color.RED, "[提示] 未检测到 document.body，跳过 Iframe 测试", Color.RESET);
            }
        }
    } catch (e) {
        console.error("Iframe 沙箱测试崩溃:", e.message);
    }

    // ==========================================
    // ⏱️ 第六部分：Getter / Setter 原生描述符验证
    // ==========================================
    try {
        if (typeof document !== 'undefined') {
            const cookieDesc = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie');
            if (cookieDesc) {
                assert("13. 原生 Getter 原型挂载 (document.cookie)",
                    typeof cookieDesc.get === 'function' && cookieDesc.get.name === 'get cookie',
                    "get cookie (原生函数)",
                    cookieDesc.get ? cookieDesc.get.name : "缺失");

                assert("14. 原生 Getter toString 检测",
                    cookieDesc.get.toString() === 'function get cookie() { [native code] }' ||
                    cookieDesc.get.toString() === 'function cookie() { [native code] }', // 取决于具体浏览器版本
                    "包含 [native code]",
                    cookieDesc.get.toString());
            } else {
                assert("13. 原生 Getter 挂载", false, "存在 cookie 的 Descriptor", "Undefined");
            }
        }
    } catch (e) {
        console.error("Getter 测试崩溃:", e.message);
    }

    console.log("\n");
    console.table(results);

    console.log(Color.GREEN, `\n🎯 骨灰级盲区评分: ${passed} / ${total} ( ${(passed/total*100).toFixed(2)}% )`, Color.RESET);
    if (passed === total) {
        console.log(Color.BLUE, "\n🏆 评价：天衣无缝！你的框架已经完美攻克了最难的底层隔离和 DOM 魔法，具备对抗顶级反爬的硬实力！", Color.RESET);
    } else {
        console.log(Color.RED, "\n⚠️ 评价：在底层环境隔离和语言魔术特性上存在致命破绽。风控引擎可以通过这些细节轻易判定环境是 Node.js 伪造的。请重点针对报错项修复！", Color.RESET);
    }
})();