/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - 定时器.js (异步虚拟队列版)
* */

!(function () {
    // 保存原函数，以防其他地方需要用到真正的定时器
    const _setTimeout = setTimeout;
    const _setInterval = setInterval;
    const _clearTimeout = clearTimeout;
    const _clearInterval = clearInterval;

    // 虚拟异步队列池
    let taskQueue = [];
    let timerIdCounter = 1;      // 模拟返回的定时器ID
    let isFlushing = false;      // 防止重复触发队列清空
    let insertOrderCounter = 0;  // 记录插入先后顺序

    // 核心：消费队列（模拟事件循环）
    function flushQueue() {
        if (isFlushing) return;
        isFlushing = true;

        // 使用 Promise 创建微任务。确保当前同步代码全部执行完毕后，再执行定时器代码，实现真正的"异步"
        Promise.resolve().then(() => {
            // 保证先后顺序：先按设置的延迟时间(delay)从小到大排序
            // 如果延迟时间相同，则按照代码插入的先后顺序执行
            taskQueue.sort((a, b) => {
                if (a.delay !== b.delay) return a.delay - b.delay;
                return a.order - b.order;
            });

            // 依次执行并清空队列
            while (taskQueue.length > 0) {
                const task = taskQueue.shift();
                try {
                    if (typeof task.callback === 'function') {
                        // 正常函数回调，带入原本的参数
                        task.callback(...task.args);
                    } else if (typeof task.callback === 'string') {
                        // 兼容 setTimeout("console.log(1)", 1000) 的情况，很多混淆JS会这样用
                        eval(task.callback);
                    }
                } catch (e) {
                    // logToConsole("定时器执行内部报错:", e);
                }
            }
            isFlushing = false;
        });
    }

    // ===== Interval =====
    setInterval = function (callback, delay, ...args) {
        // logToConsole("--setInterval-- 被调用", delay);
        const id = timerIdCounter++;

        // 核心改造：将其等同于 setTimeout 压入队列，不再循环。
        // 这样不仅解决了异步问题，也完美处理了爬虫中恶心的"死定时器"防线。
        taskQueue.push({
            id,
            callback,
            delay: Number(delay) || 0,
            args,
            order: insertOrderCounter++
        });

        flushQueue(); // 触发异步执行
        return id;
    };
    setInterval.toString = function () {
        // logToConsole("有函数正在检测setInterval是否被hook");
        return "function setInterval() { [native code] }";
    };

    // ===== Timeout =====
    setTimeout = function (callback, delay, ...args) {
        // logToConsole("--setTimeout-- 被调用", delay);
        const id = timerIdCounter++;

        taskQueue.push({
            id,
            callback,
            delay: Number(delay) || 0,
            args,
            order: insertOrderCounter++
        });

        flushQueue(); // 触发异步执行
        return id;
    };
    setTimeout.toString = function () {
        // logToConsole("有函数正在检测setTimeout是否被hook");
        return "function setTimeout() { [native code] }";
    };

    // ===== ClearTimeout & ClearInterval =====
    // 注意：既然接管了生成，清除函数也必须接管，防止JS本身取消了定时器但我们的队列里还在执行
    clearTimeout = clearInterval = function (id) {
        const index = taskQueue.findIndex(t => t.id === id);
        if (index !== -1) {
            taskQueue.splice(index, 1); // 从队列中移除未执行的任务
        }
    };
    clearTimeout.toString = function () {
        return "function clearTimeout() { [native code] }";
    };
    clearInterval.toString = function () {
        return "function clearInterval() { [native code] }";
    };


    /**
     * 暴露给框架外部使用的 sleep 函数
     * @param {number} seconds - 休眠的秒数 (例如传入 1 代表 1秒)
     * @returns {Promise}
     */
    window._sleep = function (seconds) {
        return new Promise(resolve => {
            // 使用原生的 _setTimeout 才能真实地经过时间
            _setTimeout(resolve, seconds * 1000);
        });
    };

    async function call_function_async(callback, seconds, ...args) {
        // 1. 容错处理优化：抛出错误而不是直接结束进程
        if (typeof seconds === "undefined") {
            throw new Error("[框架报错] call_function_async 请传入时间参数");
        }
        if (typeof callback !== "function") {
            throw new Error("[框架报错] call_function_async 第一个参数必须是函数");
        }
        await window._sleep(seconds)
        try {
            return await callback(...args);
        } catch (e) {
            console.error("[框架报错] callback 执行内部出现异常:", e);
        }
    }

    window.call_function_async = call_function_async;
})();


// ===== Interval =====
// !(function () {
//     setInterval_ = setInterval;
//     // logToConsole("原函数已被重命名为setInterval_")
//     setInterval = function (v1, v2) {
//         // logToConsole("--setInterval--", ...arguments)
//         v1()
//     }
//     setInterval.toString = function () {
//         logToConsole("有函数正在检测setInterval是否被hook");
//         return "function setInterval() { [native code] }"
//     };
// })();
// // ===== Timeout =====
// !(function () {
//     setTimeout_ = setTimeout;
//     // logToConsole("原函数已被重命名为setTimeout_")
//     setTimeout = function (v1, v2) {
//         // logToConsole("--setTimeout--", ...arguments)
//         v1()
//     }
//     setTimeout.toString = function () {
//         logToConsole("有函数正在检测setTimeout是否被hook");
//         return "function setTimeout() { [native code] }";
//     };
// })();