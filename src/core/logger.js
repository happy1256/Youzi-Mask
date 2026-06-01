/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 核心功能模块 - logger.js
* */

// 调用日志
global.logCall = function logCall(name, ...args) {
    if (!IS_LOG)
        return
    
    // 限制输出长度，避免过长的参数导致控制台刷屏
    const limitedArgs = args.map(arg => {
        if (typeof arg === 'string') {
            // 字符串超过 MAX_LOG_LEN 时截断
            if (arg.length > MAX_LOG_LEN) {
                return `${arg.substring(0, MAX_LOG_LEN)}... (总长度: ${arg.length})`;
            }
        } else if (typeof arg === 'object' && arg !== null) {
            // 对象/数组尝试序列化并限制长度
            try {
                const str = JSON.stringify(arg);
                if (str.length > MAX_LOG_LEN * 2) {
                    return `[Object/Array] (序列化后长度: ${str.length})`;
                }
            } catch (e) {
                return `[Object/Array] (无法序列化)`;
            }
        }
        return arg;
    });
    
    console.log(`<< ${name} >> 接受的参数 ==> :`, ...limitedArgs);
}

// 处理循环引用的辅助函数
function safeStringify(obj) {
    const seen = new WeakSet();
    return JSON.stringify(obj, (key, val) => {
        if (val != null && typeof val == "object") {
            if (seen.has(val)) {
                return "[Circular]";
            }
            seen.add(val);
        }
        return val;
    });
}

// 日志函数
global.logToConsole = function () {
    if (!IS_LOG)
        return
    const args = Array.from(arguments);

    // 使用安全的 stringify 来处理循环引用
    let logStr;
    try {
        logStr = safeStringify(args);
    } catch (e) {
        // 如果仍然失败，使用简化的方式显示
        const simplifiedArgs = args.map(arg => {
            if (typeof arg === 'object' && arg !== null) {
                return '[Object with circular references]';
            }
            return arg;
        });
        logStr = JSON.stringify(simplifiedArgs);
    }

    for (const filter of LOG_FILTER) {
        if (logStr.includes(filter)) {
            return
        }
    }
    return my_origin_log(...arguments)
}