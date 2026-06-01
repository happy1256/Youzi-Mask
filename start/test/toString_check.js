// 导入环境
require('./env.js')

!(function testAdvancedMechanisms() {
    const results = [];
    let passed = 0;
    let total = 0;

    function assert(name, condition, expected, actual) {
        total++;
        const isPass = !!condition;
        if (isPass) passed++;
        results.push({
            "检测项": name,
            "状态": isPass ? "✅ 通过" : "❌ 失败",
            "预期值": expected,
            "实际值": actual !== undefined ? String(actual) : (isPass ? String(expected) : "报错或未定义")
        });
    }

    // ==========================================
    // ⚔️ 第一部分：toNative 终极检测 (Function.prototype.toString)
    // ==========================================

    try {
        // 1. 检查 toString 自身的伪装 (套娃检测)
        // 风控最喜欢执行: Function.prototype.toString.toString()
        // 如果你只劫持了别人的函数，没保护 toString 自己，这里就会暴露你的劫持源码
        const tsStr = Function.prototype.toString.toString();
        // 注意：不同浏览器略有区别，但标准必须是 function toString() { [native code] }
        assert("toString 自身的套娃伪装 (.toString.toString)",
            tsStr === "function toString() { [native code] }",
            "function toString() { [native code] }",
            tsStr);

        // 2. 检查原生函数是否被破坏
        const maxStr = Math.max.toString();
        assert("原生函数是否能正常 toString",
            maxStr === "function max() { [native code] }",
            "function max() { [native code] }",
            maxStr);

        // 3. 检查 toString 的 name 属性是否被保护
        const tsName = Function.prototype.toString.name;
        assert("toString 的 name 属性",
            tsName === "toString",
            "toString",
            tsName);

        // 4. 检查抛错行为检测 (对非函数调用 toString)
        let throwCorrectError = false;
        let errMessage = "";
        try {
            Function.prototype.toString.call({});
        } catch (e) {
            errMessage = e.name + ": " + e.message;
            if (e instanceof TypeError && e.message.includes('Function.prototype.toString')) {
                throwCorrectError = true;
            }
        }
        assert("非法调用 toString 应当抛出 TypeError",
            throwCorrectError,
            "TypeError: Function.prototype.toString...",
            errMessage || "未抛出错误");

    } catch (e) {
        console.error("toNative 检测期间发生严重异常:", e);
    }


    // ==========================================
    // 🏷️ 第二部分：Symbol.toStringTag 批量挂载检测
    // ==========================================

    try {
        // 1. 核心对象的 Tag 输出检测
        const tagTests = [
            { obj: typeof navigator !== 'undefined' ? navigator : null, expected: '[object Navigator]', name: 'navigator' },
            { obj: typeof window !== 'undefined' ? window : null, expected: '[object Window]', name: 'window' },
            { obj: typeof location !== 'undefined' ? location : null, expected: '[object Location]', name: 'location' },
            { obj: typeof screen !== 'undefined' ? screen : null, expected: '[object Screen]', name: 'screen' },
            { obj: typeof history !== 'undefined' ? history : null, expected: '[object History]', name: 'history' }
        ];

        tagTests.forEach(t => {
            if (t.obj) {
                const actual = Object.prototype.toString.call(t.obj);
                assert(`${t.name} 的 Object.toString 输出`,
                    actual === t.expected,
                    t.expected,
                    actual);
            }
        });

        // 2. DOM 对象的特殊 Tag 检测 (如果存在)
        if (typeof document !== 'undefined') {
            const docTag = Object.prototype.toString.call(document);
            // 真实浏览器中，document 通常是 [object HTMLDocument]，极少数规范或场景是 [object Document]
            assert("document 的 Object.toString 输出",
                docTag === '[object HTMLDocument]' || docTag === '[object Document]',
                "[object HTMLDocument]",
                docTag);
        }

        // 3. 极其重要的：属性描述符 (Descriptor) 检测
        // 风控不光看结果，还会检查原型链上的 Symbol.toStringTag 到底是怎么挂的！
        const tagDesc = Object.getOwnPropertyDescriptor(Navigator.prototype, Symbol.toStringTag);
        if (tagDesc) {
            const isDescPass = tagDesc.configurable === true &&
                               tagDesc.enumerable === false &&
                               tagDesc.writable === false; // 多数浏览器标准中只读
            assert("Navigator 的 toStringTag 描述符权限校验",
                isDescPass,
                "configurable:true, enumerable:false, writable:false",
                `c:${tagDesc.configurable}, e:${tagDesc.enumerable}, w:${tagDesc.writable}`);
        } else {
            assert("Navigator 的 toStringTag 描述符权限校验", false, "应存在属性描述符", "未找到");
        }

    } catch (e) {
        console.error("toStringTag 检测期间发生严重异常:", e);
    }

    // 打印结果报表
    console.table(results);
    console.log(`\n📊 专项检测评分: ${passed} / ${total} ( ${(passed/total*100).toFixed(2)}% )`);
    if (passed === total) {
        console.log("🎉 完美！你的 toNative 和 toStringTag 机制无懈可击！可以去挑战 Akamai 和 DataDome 了！");
    } else {
        console.log("⚠️ 存在破绽，请根据【实际值】和【预期值】的差异进行修复。");
    }
})();