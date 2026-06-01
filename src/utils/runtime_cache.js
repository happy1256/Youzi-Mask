/*
*  作者：柚子spider
*  时间：2026-05-29
*  描述：缓存工具函数 - runtime_cache.js
* */



/**
 * 1. 通用 LocalStorage 清理工具
 * @param {boolean | string | string[] | RegExp} target
 * - true: 清空全部
 * - 字符串: 删除单个 key
 * - 数组: 删除多个 key
 * - 正则: 删除正则匹配上的 key (如 /^CT_/)
 */
function clearStorage(target) {
    if (target === true) {
        try { localStorage.clear(); } catch (e) {}
        return;
    }

    const keysToRemove = [];

    if (Array.isArray(target)) {
        keysToRemove.push(...target);
    } else if (typeof target === 'string') {
        keysToRemove.push(target);
    } else if (target instanceof RegExp) {
        // 遍历找到所有匹配正则的 key
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (target.test(key)) keysToRemove.push(key);
        }
    }

    // 执行删除
    keysToRemove.forEach(key => {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            try { delete localStorage[key]; } catch (e) {}
        }
    });
}

/**
 * 2. 通用 Cookie 清理工具
 * @param {boolean | string | string[] | RegExp} target
 * 传参规则同 clearStorage
 */
function clearCookies(target) {
    // 提取当前环境下所有的 cookie 键名
    const existingKeys = [];
    String(document.cookie || '').split(';').forEach(item => {
        const pair = item.trim();
        const index = pair.indexOf('=');
        if (index > 0) existingKeys.push(pair.slice(0, index));
        else if (pair.length > 0) existingKeys.push(pair);
    });

    let keysToRemove = [];

    if (target === true) {
        keysToRemove = existingKeys; // 匹配全部
    } else if (Array.isArray(target)) {
        keysToRemove = target;       // 指定批量
    } else if (typeof target === 'string') {
        keysToRemove = [target];     // 指定单个
    } else if (target instanceof RegExp) {
        keysToRemove = existingKeys.filter(key => target.test(key)); // 正则匹配
    }

    // 执行清除 (设置过期)
    keysToRemove.forEach(key => {
        document.cookie = `${key}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    });
}

/**
 * 3. 通用 Node.js 模块重载工具
 * @param {string | string[]} target - 模块路径，或模块路径数组
 */
function reloadModules(target) {
    if (!target) return;
    const modules = Array.isArray(target) ? target : [target];

    // 清除缓存
    modules.forEach(file => {
        try {
            delete require.cache[require.resolve(file)];
        } catch (e) {}
    });

    // 重新引入
    modules.forEach(file => {
        try {
            require(file);
        } catch (e) {
            console.error(`Failed to reload module: ${file}`, e);
        }
    });
}

global.my_clearAllCache = function () {
    clearStorage(true);
    clearCookies(true);
    logToConsole("已清理所有缓存");
};

global.my_reloadModules = reloadModules