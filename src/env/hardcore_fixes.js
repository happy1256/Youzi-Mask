/*
*  作者： AI (针对高级风控)
*  时间： 2026-05-18
*  描述： 顶级风控盲区修复 - IsHTMLDDA / DOM拓扑 / PluginArray / Iframe沙箱
*/

// ==========================================
// 👻 第一部分：document.all 的 IsHTMLDDA 魔法
// ==========================================
(function fixIsHTMLDDA() {
    if (typeof document === 'undefined') return;
    
    // 临时禁用日志，避免污染输出
    const originalIS_LOG = IS_LOG;
    IS_LOG = false;
    
    // 创建特殊的 HTMLAllCollection 实例，具有 IsHTMLDDA 内部槽
    const allCollection = document.all;
    
    // 恢复日志设置
    IS_LOG = originalIS_LOG;
    
    if (allCollection) {
        // 关键：通过 Proxy 拦截 typeof 操作
        // 在 JavaScript 中，无法直接让 typeof 返回 'undefined' 而值又不是 undefined
        // 但我们可以利用 Symbol.toPrimitive 和 valueOf 来影响布尔转换
        
        // 实际上，真正的 IsHTMLDDA 是引擎级别的特性
        // 我们需要用 Proxy 来模拟这种行为
        
        const isHTMLDDAHandler = {
            get(target, prop, receiver) {
                return Reflect.get(target, prop, receiver);
            },
            
            // 关键：valueOf 返回特殊值影响布尔转换
            getOwnPropertyDescriptor(target, prop) {
                const desc = Reflect.getOwnPropertyDescriptor(target, prop);
                return desc;
            }
        };
        
        // 注意：在 Node.js 中无法完美模拟 IsHTMLDDA
        // 但我们可以通过修改原型链来接近真实行为
        Object.defineProperty(allCollection, Symbol.toStringTag, {
            value: 'HTMLAllCollection',
            writable: false,
            enumerable: false,
            configurable: true
        });
    }
})();

// Keep document.cookie browser-like for challenge scripts: assignment writes one
// cookie, reading returns the current cookie header string.
(function fixDocumentCookieJar() {
    if (typeof Document === 'undefined' || typeof document === 'undefined') return;

    const cookieJarMap = new WeakMap();

    function getCookieJar(target) {
        let jar = cookieJarMap.get(target);
        if (!jar) {
            jar = Object.create(null);
            cookieJarMap.set(target, jar);
        }
        return jar;
    }

    function importCookieString(target, value) {
        if (value === undefined || value === null || value === '') return;

        const jar = getCookieJar(target);
        String(value).split(';').forEach(function(part) {
            const pair = part.trim();
            if (!pair) return;

            const eqIndex = pair.indexOf('=');
            if (eqIndex <= 0) return;

            const key = pair.slice(0, eqIndex).trim();
            if (!key) return;

            jar[key] = pair.slice(eqIndex + 1).trim();
        });
    }

    function isExpired(attrs) {
        return attrs.some(function(attr) {
            const item = attr.trim();
            const lower = item.toLowerCase();

            if (lower.indexOf('expires=') === 0) {
                const expires = Date.parse(item.slice(8));
                return !Number.isNaN(expires) && expires <= Date.now();
            }

            if (lower.indexOf('max-age=') === 0) {
                const maxAge = Number(item.slice(8));
                return !Number.isNaN(maxAge) && maxAge <= 0;
            }

            return false;
        });
    }

    function writeCookie(target, value) {
        const parts = String(value).split(';');
        const nameValue = (parts.shift() || '').trim();
        const eqIndex = nameValue.indexOf('=');

        if (eqIndex <= 0) return;

        const key = nameValue.slice(0, eqIndex).trim();
        if (!key) return;

        const jar = getCookieJar(target);
        if (isExpired(parts)) {
            delete jar[key];
            return;
        }

        jar[key] = nameValue.slice(eqIndex + 1);
    }

    function readCookie(target) {
        const jar = getCookieJar(target);
        return Object.keys(jar).map(function(key) {
            return key + '=' + jar[key];
        }).join('; ');
    }

    const cookieGetter = function() {
        if (typeof logCall === 'function') logCall("Document.cookie getter");
        return readCookie(this);
    };

    const cookieSetter = function(value) {
        if (typeof logCall === 'function') logCall("Document.cookie setter", value);
        writeCookie(this, value);
    };

    Object.defineProperty(cookieGetter, 'name', {
        value: 'get cookie',
        writable: false,
        enumerable: false,
        configurable: true
    });

    Object.defineProperty(cookieSetter, 'name', {
        value: 'set cookie',
        writable: false,
        enumerable: false,
        configurable: true
    });

    if (typeof safeFunction === 'function') {
        safeFunction(cookieGetter);
        safeFunction(cookieSetter);
    }

    const cookieDescriptor = {
        get: cookieGetter,
        set: cookieSetter,
        enumerable: true,
        configurable: true
    };

    const ownCookieDesc = Object.getOwnPropertyDescriptor(document, 'cookie');
    if (ownCookieDesc && 'value' in ownCookieDesc) {
        importCookieString(document, ownCookieDesc.value);
    } else {
        importCookieString(document, document.cookie);
    }

    Object.defineProperty(Document.prototype, 'cookie', cookieDescriptor);
    Object.defineProperty(document, 'cookie', cookieDescriptor);
})();

// ==========================================
// 🕸️ 第二部分：DOM 拓扑学完整实现
// ==========================================
(function fixDOMTopology() {
    if (typeof Node === 'undefined') return;
    
    // 存储 DOM 关系的 WeakMap
    const domRelations = new WeakMap();
    
    // 获取或初始化节点关系
    function getNodeRelations(node) {
        let relations = domRelations.get(node);
        if (!relations) {
            relations = {
                parentNode: null,
                childNodes: [],
                nextSibling: null,
                previousSibling: null,
                isConnected: false
            };
            domRelations.set(node, relations);
        }
        return relations;
    }
    
    // 扩展 Node.prototype
    const nodeProto = Node.prototype;
    
    // 定义 parentNode getter
    Object.defineProperty(nodeProto, 'parentNode', {
        get: function() {
            const relations = getNodeRelations(this);
            return relations.parentNode;
        },
        set: undefined,
        enumerable: true,
        configurable: true
    });
    
    // 定义 parentElement getter
    Object.defineProperty(nodeProto, 'parentElement', {
        get: function() {
            const parent = this.parentNode;
            // parentElement 只在 parent 是 Element 时返回
            return (parent && parent.nodeType === 1) ? parent : null;
        },
        set: undefined,
        enumerable: true,
        configurable: true
    });
    
    // 定义 nextSibling getter
    Object.defineProperty(nodeProto, 'nextSibling', {
        get: function() {
            const relations = getNodeRelations(this);
            return relations.nextSibling;
        },
        set: undefined,
        enumerable: true,
        configurable: true
    });
    
    // 定义 previousSibling getter
    Object.defineProperty(nodeProto, 'previousSibling', {
        get: function() {
            const relations = getNodeRelations(this);
            return relations.previousSibling;
        },
        set: undefined,
        enumerable: true,
        configurable: true
    });
    
    // 定义 isConnected getter
    Object.defineProperty(nodeProto, 'isConnected', {
        get: function() {
            const relations = getNodeRelations(this);
            return relations.isConnected;
        },
        set: undefined,
        enumerable: true,
        configurable: true
    });
    
    // 定义 childNodes getter
    Object.defineProperty(nodeProto, 'childNodes', {
        get: function() {
            const relations = getNodeRelations(this);
            // 返回一个类数组对象
            const childNodes = relations.childNodes;
            const result = {};
            childNodes.forEach((child, index) => {
                result[index] = child;
            });
            result.length = childNodes.length;
            
            // 添加 NodeList 的 toStringTag
            Object.defineProperty(result, Symbol.toStringTag, {
                value: 'NodeList',
                writable: false,
                enumerable: false,
                configurable: true
            });
            
            return result;
        },
        set: undefined,
        enumerable: true,
        configurable: true
    });
    
    // 重写 appendChild
    const originalAppendChild = nodeProto.appendChild;
    nodeProto.appendChild = function(newChild) {
        logCall("Node.appendChild", newChild);
        
        const parentRelations = getNodeRelations(this);
        const childRelations = getNodeRelations(newChild);
        
        // 如果节点已经有父节点，且不是当前节点，则从旧父节点中移除
        if (childRelations.parentNode && childRelations.parentNode !== this) {
            const oldParentRelations = getNodeRelations(childRelations.parentNode);
            const oldIndex = oldParentRelations.childNodes.indexOf(newChild);
            if (oldIndex !== -1) {
                // 直接从旧父节点的子节点列表中移除，不调用 removeChild 避免递归
                oldParentRelations.childNodes.splice(oldIndex, 1);
                
                // 更新旧兄弟节点关系
                const prevSibling = childRelations.previousSibling;
                const nextSibling = childRelations.nextSibling;
                
                if (prevSibling) {
                    const prevRelations = getNodeRelations(prevSibling);
                    prevRelations.nextSibling = nextSibling;
                }
                
                if (nextSibling) {
                    const nextRelations = getNodeRelations(nextSibling);
                    nextRelations.previousSibling = prevSibling;
                }
            }
        }
        
        // 更新子节点的父节点引用
        childRelations.parentNode = this;
        
        // 添加到父节点的子节点列表
        const siblings = parentRelations.childNodes;
        
        // 设置兄弟节点关系
        if (siblings.length > 0) {
            const lastSibling = siblings[siblings.length - 1];
            const lastSiblingRelations = getNodeRelations(lastSibling);
            lastSiblingRelations.nextSibling = newChild;
            childRelations.previousSibling = lastSibling;
        } else {
            childRelations.previousSibling = null;
        }
        
        siblings.push(newChild);
        childRelations.nextSibling = null;
        
        // 更新 isConnected
        updateConnectionStatus(newChild, this.isConnected || this === document);
        
        return newChild;
    };
    
    // 添加 removeChild 方法
    nodeProto.removeChild = function(child) {
        logCall("Node.removeChild", child);
        
        const parentRelations = getNodeRelations(this);
        const childRelations = getNodeRelations(child);
        
        // 验证 child 确实是当前节点的子节点
        const index = parentRelations.childNodes.indexOf(child);
        if (index === -1) {
            // 更宽松的处理：如果节点不属于当前父节点，直接返回节点而不抛错
            // 这样可以兼容一些边界情况
            // console.log('[Warning] removeChild: 节点不是当前节点的子节点，跳过移除');
            return child;
        }
        
        // 从子节点列表中移除
        parentRelations.childNodes.splice(index, 1);
        
        // 更新兄弟节点关系
        const prevSibling = childRelations.previousSibling;
        const nextSibling = childRelations.nextSibling;
        
        if (prevSibling) {
            const prevRelations = getNodeRelations(prevSibling);
            prevRelations.nextSibling = nextSibling;
        }
        
        if (nextSibling) {
            const nextRelations = getNodeRelations(nextSibling);
            nextRelations.previousSibling = prevSibling;
        }
        
        // 清除子节点的父节点引用
        childRelations.parentNode = null;
        childRelations.nextSibling = null;
        childRelations.previousSibling = null;
        
        // 更新 isConnected
        updateConnectionStatus(child, false);
        
        return child;
    };
    
    // 辅助函数：递归更新连接状态
    function updateConnectionStatus(node, isConnected) {
        const relations = getNodeRelations(node);
        relations.isConnected = isConnected;
        
        // 递归更新所有子节点
        relations.childNodes.forEach(child => {
            updateConnectionStatus(child, isConnected);
        });
    }
    
    // 为 createElement 创建的节点初始化关系
    const originalCreateElement = Document.prototype.createElement;
    if (originalCreateElement) {
        Document.prototype.createElement = function(tagName) {
            const element = originalCreateElement.call(this, tagName);
            // 初始化该节点的关系（默认未连接）
            getNodeRelations(element);
            return element;
        };
    }
})();

// ==========================================
// 📦 第三部分：PluginArray 只读保护
// （已在 navigator.js 中实现，此处无需额外处理）
// ==========================================

// ==========================================
// 🖼️ 第四部分：Iframe 沙箱隔离
// ==========================================
(function fixIframeSandbox() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    
    // 保存原始的 HTMLIFrameElement 构造函数引用
    const OriginalIframe = window.HTMLIFrameElement;
    
    if (!OriginalIframe) {
        // 如果没有定义，创建一个基础的
        createConstructor('HTMLIFrameElement', true, [], {}, 'HTMLElement');
    }
    
    // 扩展 HTMLIFrameElement.prototype
    const iframeProto = HTMLIFrameElement.prototype;
    
    // 定义 contentWindow getter
    Object.defineProperty(iframeProto, 'contentWindow', {
        get: function() {
            logCall("HTMLIFrameElement.contentWindow");
            
            // 注意：真实浏览器中，即使 iframe 未挂载到文档，contentWindow 也存在
            // 只有在某些特殊情况下（如 sandbox 限制）才会为 null
            
            // 创建一个新的上下文对象作为独立的 window
            // 注意：这只是模拟，真实的浏览器会为每个 iframe 创建完全不同的全局上下文
            
            // 创建一个真正独立的 Array 构造器（通过 vm 模块或新的 context）
            // 在 Node.js 中，我们可以使用 vm.createContext 来创建隔离上下文
            let isolatedArray;
            try {
                const vm = require('vm');
                const sandbox = { Array: undefined };
                vm.createContext(sandbox);
                vm.runInContext('Array', sandbox); // 这会返回 sandbox 中的 Array
                isolatedArray = sandbox.Array;
            } catch (e) {
                // 如果 vm 不可用，退而求其次：创建一个包装的 Array
                isolatedArray = function(...args) {
                    return new Array(...args);
                };
                isolatedArray.prototype = Array.prototype;
            }
            
            // 创建一个完整的独立 window 对象，包含浏览器八大对象和基础属性
            const isolatedWindow = {
                // ===== 基础构造函数 =====
                Array: isolatedArray,  // 使用独立的 Array
                Object: Object,
                String: String,
                Number: Number,
                Boolean: Boolean,
                Date: Date,
                RegExp: RegExp,
                Error: Error,
                Function: Function,
                Symbol: Symbol,
                Promise: Promise,
                Map: Map,
                Set: Set,
                WeakMap: WeakMap,
                WeakSet: WeakSet,
                Proxy: Proxy,
                Reflect: Reflect,
                
                // ===== 浏览器八大核心对象 =====
                window: null,          // 稍后循环引用
                self: null,            // 稍后循环引用
                document: this.contentDocument || null,
                navigator: typeof navigator !== 'undefined' ? navigator : null,
                location: typeof location !== 'undefined' ? location : null,
                history: typeof history !== 'undefined' ? history : null,
                screen: typeof screen !== 'undefined' ? screen : null,
                localStorage: typeof localStorage !== 'undefined' ? localStorage : null,
                sessionStorage: typeof sessionStorage !== 'undefined' ? sessionStorage : null,
                
                // ===== Window 常用属性 =====
                parent: null,          // 稍后设置为父窗口
                top: null,             // 稍后设置为顶层窗口
                frames: [],
                length: 0,
                name: '',
                closed: false,
                opener: null,
                frameElement: null,
                
                // ===== 尺寸和位置 =====
                innerWidth: typeof window !== 'undefined' ? window.innerWidth : 1519,
                innerHeight: typeof window !== 'undefined' ? window.innerHeight : 725,
                outerWidth: typeof window !== 'undefined' ? window.outerWidth : 1536,
                outerHeight: typeof window !== 'undefined' ? window.outerHeight : 824,
                screenX: 0,
                screenY: 0,
                pageXOffset: 0,
                pageYOffset: 0,
                scrollX: 0,
                scrollY: 0,
                devicePixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio : 1.25,
                
                // ===== 其他常见全局对象 =====
                console: typeof console !== 'undefined' ? console : {},
                Math: Math,
                JSON: JSON,
                Intl: typeof Intl !== 'undefined' ? Intl : {},
                performance: typeof performance !== 'undefined' ? performance : null,
                crypto: typeof crypto !== 'undefined' ? crypto : null,
                
                // ===== 定时器函数 =====
                setTimeout: typeof setTimeout !== 'undefined' ? setTimeout : function() {},
                setInterval: typeof setInterval !== 'undefined' ? setInterval : function() {},
                clearTimeout: typeof clearTimeout !== 'undefined' ? clearTimeout : function() {},
                clearInterval: typeof clearInterval !== 'undefined' ? clearInterval : function() {},
                requestAnimationFrame: typeof requestAnimationFrame !== 'undefined' ? requestAnimationFrame : function() {},
                cancelAnimationFrame: typeof cancelAnimationFrame !== 'undefined' ? cancelAnimationFrame : function() {},
                
                // ===== 事件相关 =====
                addEventListener: function() {},
                removeEventListener: function() {},
                dispatchEvent: function() { return false; },
                onload: null,
                onerror: null,
                onresize: null,
                onscroll: null,
                
                // ===== DOM 相关 =====
                customElements: typeof customElements !== 'undefined' ? customElements : null,
                Node: typeof Node !== 'undefined' ? Node : function() {},
                Element: typeof Element !== 'undefined' ? Element : function() {},
                HTMLElement: typeof HTMLElement !== 'undefined' ? HTMLElement : function() {},
                Document: typeof Document !== 'undefined' ? Document : function() {},
                Event: typeof Event !== 'undefined' ? Event : function() {},
                
                // ===== 网络相关 =====
                fetch: typeof fetch !== 'undefined' ? fetch : function() { return Promise.reject(new Error('Not implemented')); },
                XMLHttpRequest: typeof XMLHttpRequest !== 'undefined' ? XMLHttpRequest : function() {},
                WebSocket: typeof WebSocket !== 'undefined' ? WebSocket : function() {},
                
                // ===== 其他工具 =====
                atob: typeof atob !== 'undefined' ? atob : function() {},
                btoa: typeof btoa !== 'undefined' ? btoa : function() {},
                encodeURIComponent: encodeURIComponent,
                decodeURIComponent: decodeURIComponent,
                encodeURI: encodeURI,
                decodeURI: decodeURI,
                isNaN: isNaN,
                parseFloat: parseFloat,
                parseInt: parseInt,
                isFinite: isFinite
            };
            
            // 循环引用
            isolatedWindow.self = isolatedWindow;
            isolatedWindow.parent = window;  // 父窗口是当前窗口
            isolatedWindow.top = window;     // 顶层窗口也是当前窗口（简化）
            
            return isolatedWindow;
        },
        set: undefined,
        enumerable: true,
        configurable: true
    });
    
    // 定义 contentDocument getter
    Object.defineProperty(iframeProto, 'contentDocument', {
        get: function() {
            logCall("HTMLIFrameElement.contentDocument");
            
            if (false && (!this.isConnected || !this.parentNode)) {
                return null;
            }
            
            // 返回一个新的 Document 对象
            // 这里简化处理，返回一个基本的 document-like 对象
            return {
                body: document.body || null,
                head: document.head || null,
                documentElement: document.documentElement || null,
                createElement: function(tagName) {
                    return document.createElement(tagName);
                },
                hasFocus: function() {
                    return true;
                },
                hidden: false,
                visibilityState: 'visible'
            };
        },
        set: undefined,
        enumerable: true,
        configurable: true
    });
})();

// ==========================================
// ⏱️ 第五部分：Document.cookie 原生 Getter
// ==========================================
(function fixDocumentCookieGetter() {
    if (typeof Document === 'undefined') return;
    
    const docProto = Document.prototype;
    
    // 检查是否已有 cookie 的描述符
    const existingDesc = Object.getOwnPropertyDescriptor(docProto, 'cookie');
    
    if (!existingDesc || !existingDesc.get) {
        // 创建原生的 getter/setter
        // 关键：函数名必须是 "get cookie" 和 "set cookie"
        const cookieGetter = function() {
            logCall("Document.cookie getter");
            // 返回当前 document 的 cookie
            return this.cookie || '';
        };
        
        const cookieSetter = function(value) {
            logCall("Document.cookie setter", value);
            // 设置 cookie（简化处理）
            this.cookie = value;
        };
        
        // 手动设置正确的 name 属性（在 safeFunction 之前）
        Object.defineProperty(cookieGetter, 'name', {
            value: 'get cookie',
            writable: false,
            enumerable: false,
            configurable: true
        });
        
        Object.defineProperty(cookieSetter, 'name', {
            value: 'set cookie',
            writable: false,
            enumerable: false,
            configurable: true
        });
        
        // 使用 safeFunction 保护（如果可用）
        if (typeof safeFunction === 'function') {
            safeFunction(cookieGetter);
            safeFunction(cookieSetter);
        }
        
        // 定义 cookie 属性
        Object.defineProperty(docProto, 'cookie', {
            get: cookieGetter,
            set: cookieSetter,
            enumerable: true,
            configurable: true
        });
    }
})();
