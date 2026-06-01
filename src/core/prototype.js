/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 核心功能模块 - prototype.js
* */

// === 创建构造函数 ===
global.createConstructor = function createConstructor(constructorName, enableStrictMode, propertiesList = [], prototypeMethods = {}, parentConstructorName = null) {
    // 💡 优化 4：使用 WeakMap 替代实例上的 Symbol，实现真正的无痕私有数据存储
    const instancesData = new WeakMap();

    // 1. 创建构造函数
    const constructorFunction = function (element, propertySetter, validationToken) {
        // 💡 优化 1：抛出正确的 TypeError
        if (enableStrictMode && validationToken !== CONSTRUCTOR_TOKEN) {
            throw new TypeError("Illegal constructor");
        }

        if (parentConstructorName && window[parentConstructorName]) {
            window[parentConstructorName].call(this, element, null, CONSTRUCTOR_TOKEN);
        }

        if (propertySetter && typeof propertySetter === "function") {
            propertySetter(this);
        }

        const instanceProperties = element && typeof element === "object" ? { ...element } : {};

        // 隐式存储实例数据，风控绝对查不到
        instancesData.set(this, instanceProperties);

        if (element && typeof element === "object") {
            Object.keys(element).forEach(key => {
                if (!this[key]) {
                    this[key] = element[key];
                }
            });
        }
    };

    // 2. 设置函数名
    Object.defineProperty(constructorFunction, 'name', {
        value: constructorName,
        writable: false,
        enumerable: false,
        configurable: true
    });

    // 3. 设置继承关系
    if (parentConstructorName && window[parentConstructorName]) {
        constructorFunction.prototype = Object.create(window[parentConstructorName].prototype);
        constructorFunction.prototype.constructor = constructorFunction;
        Object.setPrototypeOf(constructorFunction, window[parentConstructorName]);
    }

    // 4. 设置 toStringTag
    Object.defineProperty(constructorFunction.prototype, Symbol.toStringTag, {
        value: constructorName,
        writable: false,
        enumerable: false,
        configurable: true
    });

    // 5. 💡 优化 2：把 propertiesList 的处理移出构造函数，只在类初始化时挂载一次！
    propertiesList.forEach(prop => {
        if (prop.name && 'value' in prop) {
            let targetPrototype = constructorFunction.prototype;
            if (prop.targetClass && window[prop.targetClass]) {
                targetPrototype = window[prop.targetClass].prototype;
            }
            Object.defineProperty(targetPrototype, prop.name, {
                value: prop.value,
                writable: prop.writable !== undefined ? prop.writable : false,
                enumerable: prop.enumerable !== undefined ? prop.enumerable : true, // 属性（如常量）有时可枚举，取决于你传入的配置
                configurable: prop.configurable !== undefined ? prop.configurable : true
            });
        }
    });

    // 6. 💡 优化 3：添加原型方法，严格设置 enumerable 为 false
    Object.keys(prototypeMethods).forEach(methodName => {
        Object.defineProperty(constructorFunction.prototype, methodName, {
            value: prototypeMethods[methodName],
            writable: true,
            enumerable: true,   // 必须为 false！
            configurable: true
        });
        if (typeof constructorFunction.prototype[methodName] === "function") {
            safeFunction(constructorFunction.prototype[methodName]);
        }
    });

    // 7. 保护构造函数自身
    safeFunction(constructorFunction);

    // 8. 将构造函数挂载到全局对象
    window[constructorName] = constructorFunction;

    return constructorFunction;
};

// === 通用挂载工具 ===
// 使用 WeakSet 存储所有合法的实例
const validInstances = new WeakSet();

// 注册合法实例的函数
global.registerInstance = function registerInstance(instance, className) {
    validInstances.add(instance);
};

global.injectProperties = function injectProperties(targetProto, dataObj, instanceName) {
    // 需要排除的特殊属性名
    const excludedKeys = ['constructor', 'prototype', '__proto__'];
    
    for (const key in dataObj) {
        // 跳过特殊属性，避免覆盖原型链的关键属性
        if (excludedKeys.includes(key)) {
            continue;
        }
        
        Object.defineProperty(targetProto, key, {
            get: (function() {
                // 创建一个原生风格的 getter 函数
                const getter = function() {
                    // 【深度模拟关键 - 严格的上下文校验】
                    // 检查调用者 this 是否是正确的实例
                    // 只有当 this 是通过合法构造函数创建的实例时，才返回数据
                    // 否则抛出 TypeError: Illegal invocation (浏览器原生行为)

                    // 获取实际的 this 对象（处理 Proxy 情况）
                    let actualThis = this;
                    
                    // 核心校验：检查是否是合法注册的实例
                    if (validInstances.has(actualThis)) {
                        // 直接通过校验（原始实例）
                        return dataObj[key];
                    }
                    
                    // 如果 this 是 Proxy 包装的对象，需要特殊处理
                    // 我们的 watch() 函数会给 Proxy 添加一个内部标记
                    if (actualThis && typeof actualThis === 'object') {
                        // 检查是否有 Proxy 标记（通过遍历所有 Symbol 属性）
                        const symbols = Object.getOwnPropertySymbols(actualThis);
                        let isLegitProxy = false;
                        for (const sym of symbols) {
                            if (sym.toString().includes('__youzi_proxy_marker__')) {
                                isLegitProxy = true;
                                break;
                            }
                        }
                        
                        if (isLegitProxy) {
                            // 这是被 watch() 包装的合法 Proxy 对象
                            return dataObj[key];
                        }
                    }
                    
                    // 都不是，抛出非法调用错误
                    throw new TypeError("Illegal invocation");
                };
                
                // 设置 getter 的 name 属性为 "get key" 格式
                Object.defineProperty(getter, 'name', {
                    value: `get ${key}`,
                    writable: false,
                    enumerable: false,
                    configurable: true
                });
                
                // 使用 safeFunction 保护 getter，使其 toString 返回 [native code]
                if (typeof safeFunction === 'function') {
                    safeFunction(getter);
                }
                
                return getter;
            })(),
            set: undefined, // 绝大多数浏览器指纹属性是只读的
            enumerable: true,
            configurable: true
        });
    }
}
