/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - htmlElements.js
* */

// 定义一个私有的 WeakMap,它的作用是：把事件监听器存到内存里，而不是挂在 DOM 对象上，做到绝对隐身！
const eventListenersStorage = new WeakMap();

// 获取/初始化当前对象的事件队列工具函数
function getListenersMap(target) {
    let listeners = eventListenersStorage.get(target);
    if (!listeners) {
        listeners = {};
        eventListenersStorage.set(target, listeners);
    }
    return listeners;
}

// ===== 原型绑定 =====
createConstructor('EventTarget', true, [], {

    addEventListener: function (type, listener, options) {
        logCall("EventTarget.addEventListener", type);
        if (!type || !listener) return;

        // 获取当前实例（this）的事件队列
        const listenersMap = getListenersMap(this);
        if (!listenersMap[type]) {
            listenersMap[type] = [];
        }

        // 真实浏览器机制：同一个函数的同一种事件，不能重复添加
        const isExist = listenersMap[type].find(l => l.listener === listener);
        if (!isExist) {
            listenersMap[type].push({listener, options});
        }
    },

    removeEventListener: function (type, listener, options) {
        logCall("EventTarget.removeEventListener", type);
        if (!type || !listener) return;

        const listenersMap = getListenersMap(this);
        if (listenersMap[type]) {
            // 找到并删除对应的监听器
            const index = listenersMap[type].findIndex(l => l.listener === listener);
            if (index !== -1) {
                listenersMap[type].splice(index, 1);
            }
        }
    },

    dispatchEvent: function (event) {
        logCall("EventTarget.dispatchEvent", event ? event.type : 'undefined');

        // 浏览器标准规范：参数不足需要抛错
        if (!event || !event.type) {
            throw new TypeError("Failed to execute 'dispatchEvent' on 'EventTarget': 1 argument required, but only 0 present.");
        }

        const listenersMap = getListenersMap(this);
        const typeListeners = listenersMap[event.type];

        // 如果没有注册对应的事件，直接返回 true
        if (!typeListeners || typeListeners.length === 0) {
            return true;
        }

        // 【极其重要】：必须对数组进行浅拷贝！
        // 因为在执行回调时，回调函数内部可能会再次调用 addEventListener/removeEventListener
        // 直接遍历原数组会导致死循环或越界崩溃
        const listenersCopy = [...typeListeners];

        for (let i = 0; i < listenersCopy.length; i++) {
            const {listener} = listenersCopy[i];
            try {
                // 【核心防御：修复测试失败 10】强制将 this 指向触发对象本身
                if (typeof listener === 'function') {
                    // 情况1：回调是一个普通函数
                    listener.call(this, event);
                } else if (listener && typeof listener.handleEvent === 'function') {
                    // 情况2：高级用法，回调是一个对象，且具有 handleEvent 方法
                    listener.handleEvent.call(this, event);
                }
            } catch (e) {
                // 真实浏览器中，一个事件回调报错，不会阻断其他回调执行
                console.error("Event executing error:", e);
            }
        }

        // 简化的返回值，真实环境还会判断 event.preventDefault() 是否被调用
        return true;
    }
}, null)
createConstructor('Node', true, [], {
    appendChild: function (arg) {
        logCall("appendChild", arg);
        this.childNodes.push(arg);
        return watch(new Node({
            name: "Node"
        }, null, CONSTRUCTOR_TOKEN), 'Node');
    },
    // removeChild: function (arg) {}
}, 'EventTarget')
createConstructor('Element', true, [], {}, 'Node')
createConstructor('HTMLElement', true, [], {
    remove: function remove() {
        logCall("HTMLElement.remove");
        if (this.parentNode && this.parentNode.removeChild) {
            return this.parentNode.removeChild(this);
        }
    },
    setAttribute: function (arg) {
        logCall("setAttribute", arg);
    },
    getAttribute: function (arg) {
        logCall("HTMLElement.getAttribute", arg);
        if (arg === 'r') {
            return 'm'
        }
        return null;
    }
}, 'Element')
createConstructor('Storage', true, [], {
    setItem: function (arg, value) {
        logCall("localStorage.setItem", arg, value);
        const key = String(arg);
        const val = value === undefined ? 'undefined' : String(value);
        window.youzi_data[key] = val;
        this[key] = val;
    },
    getItem: function (arg) {
        logCall("localStorage.getItem", arg);
        const key = String(arg);
        return Object.prototype.hasOwnProperty.call(this, key) ? this[key] : null;
    },
    removeItem: function (arg) {
        logCall("localStorage.removeItem", arg);
        const key = String(arg);
        delete window.youzi_data[key];
        delete this[key];
    },
    clear: function () {
        logCall("localStorage.clear");
        Object.keys(this).forEach(function(key) {
            if (key !== 'name' && key !== 'length') delete this[key];
        }, this);
    }
}, {})
createConstructor('NetworkInformation', true, [], {}, 'EventTarget')


// ===== 标签 =====
createConstructor('HTMLDivElement', true, [], {
    'getElementsByTagName': function (arg) {
        logCall("div.getElementsByTagName", arg);
        if (arg === 'i') {
            return watch({
                0: '',
                length: 0
            }, 'div.getElementsByTagName.i')
        }
        return '';
    }
}, 'HTMLElement')
createConstructor('HTMLScriptElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLHeadElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLCanvasElement', true, [], {
    getContext: function (arg) {
        logCall("getContext", arg);
        if(arg==='webgl'){
            return watch({
            }, 'HTMLCanvasElement.getContext.webgl')
        }
        return {};
    }
}, 'HTMLElement')
createConstructor('HTMLBodyElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLHtmlElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLAllCollection', true, [
    name = "HTMLAllCollection",
    length = 0,
], {}, {})
createConstructor('HTMLCollection', true, [], {}, {})
createConstructor('CSSStyleDeclaration', true, [], {}, {})
createConstructor('NodeList', true, [], {}, {})
createConstructor('DocumentFragment', true, [], {}, 'Node')
createConstructor('HTMLInputElement', true, [], {}, 'HTMLElement')
createConstructor('meta', true, [], {}, {})
createConstructor('HTMLAnchorElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLUnknownElement', true, [], {}, 'HTMLElement')


// 添加常见的 HTML 元素构造函数
createConstructor('HTMLParagraphElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLIFrameElement', true, [], {}, 'HTMLElement')
createConstructor('Document', true, [], {
    createElement: function (arg) {
        logCall("Document.createElement", arg)
        if (arg === "div") {
            return watch(new HTMLDivElement({
                name: "div",
                id: "",
                className: "",
                tagName: "DIV",
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.div');
        }
        if (arg === "span") {
            return watch(new HTMLDivElement({
                name: "Span",
                id: "",
                className: "",
                tagName: "SPAN",
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.span');
        }
        if (arg === "script") {
            return watch(new HTMLScriptElement({
                name: "Script",
                id: "",
                classList: [],
                tagName: "SCRIPT",
                readyState: undefined,
                parentNode: watch(new HTMLHeadElement({
                    removeChild: function (arg) {
                        logCall("Document.parentNode.removeChild", arg);
                    },
                }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.Script.parentNode'),
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.script');
        }
        if (arg === "head") {
            return watch(new HTMLHeadElement({
                name: "Head",
                id: "",
                className: "",
                tagName: "HEAD",
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.head');
        }
        if (arg === "canvas") {
            return watch(new HTMLCanvasElement({
                name: "Canvas",
                tagName: "CANVAS",
                getContext: function (arg) {
                    if (arg === "2d") {
                        return CanvasRenderingContext2D
                    }
                },
                toDataURL: function () {
                    return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAACWCAYAAABkW7XSAAAAAXNSR0IArs4c6QAABGJJREFUeF7t1AEJAAAMAsHZv/RyPNwSyDncOQIECEQEFskpJgECBM5geQICBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAgQdWMQCX4yW9owAAAABJRU5ErkJggg=='
                },
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.canvas');
        }
        if (arg === "a") {
            return watch(new HTMLAnchorElement({
                name: "a",
                id: "",
                className: "",
                tagName: "A",
                // 下面可变
                protocol: "https:",
                host: "match.yuanrenxue.cn",
                hostname: "match.yuanrenxue.cn",
                port: "",
                pathname: "/match/10",
                search: "",
                hash: "",
                origin: "https://match.yuanrenxue.cn"
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.a');
        }
        if (arg === "input") {
            return watch(new HTMLInputElement({
                name: "input",
                id: "",
                className: "",
                tagName: "INPUT",
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.input');
        }
        if (arg === "p") {
            return watch(new HTMLParagraphElement({
                name: "p",
                id: "",
                className: "",
                tagName: "P",
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.p');
        }
        if (arg === "iframe") {
            return watch(new HTMLIFrameElement({
                name: "iframe",
                id: "",
                className: "",
                tagName: "IFRAME",
                style: {
                    width: '100%',
                    height: '100%'
                }
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.iframe');
        } else {
            logToConsole(Console_Color.RED, "注意，出现未处理的 " + arg + " 标签，请特别关注，暂时做HTMLUnknownElement标签处理", Console_Color.RESET)
            return watch(new HTMLUnknownElement({
                id: "",
                className: "",
                name: arg,
                tagName: arg.toUpperCase(),
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.HTMLUnknownElement');
        }
    },
    getElementById: function (arg) {
        logCall("Document.getElementById", arg);
        if (arg === "a") {
            return watch(new {
                name: "a",
            }, 'Document.getElementById.a');
        }
        if (arg === "challenge-running"||arg==="challenge-spinner"||arg==="challenge-body-text"||arg==="challenge-success"||arg==="challenge-stage"||arg==="safeSplider"){
            return watch({
                "style":{
                    "display":"none"
                }
            }, 'Document.getElementById.challenge-running')
        }
        return {};
    },
    querySelector: function (arg) {
        logCall("Document.querySelector", arg);
        if (arg === 'script[src*="ctct_bundle"]'){
            return watch(new HTMLScriptElement({
                src:'http://www.jxyy.gov.cn/ctct_bundle_3d52400f.js'
            }, null, CONSTRUCTOR_TOKEN), 'Document.querySelector.script[src*="ctct_bundle"]')
        }
    },
    getElementsByTagName: function (arg) {
        logCall("document.getElementsByTagName", arg);
        if (arg === "head") {
            return watch(new HTMLCollection({
                0: watch(new HTMLHeadElement({
                    name: "Head",
                    appendChild: function (arg) {
                        logCall("document.getElementsByTagName.head.appendChild", arg);
                        this.childNodes.push(arg);
                        return arg
                    }
                }, null, CONSTRUCTOR_TOKEN), 'document.getElementsByTagName.head'),
            }, null, CONSTRUCTOR_TOKEN), "document.getElementsByTagName.head")
        }
        if (arg === "*") {
            return [
                {"tagName": "html"},
                {"tagName": "head"},
                {"tagName": "script"},
                {"tagName": "meta"},
                {"tagName": "link"},
                {"tagName": "style"},
                {"tagName": "title"},
                {"tagName": "body"},
                {"tagName": "div"},
                {"tagName": "svg"},
                {"tagName": "defs"},
                {"tagName": "clippath"},
                {"tagName": "rect"},
                {"tagName": "path"},
                {"tagName": "symbol"},
                {"tagName": "circle"},
                {"tagName": "g"},
                {"tagName": "header"},
                {"tagName": "a"},
                {"tagName": "img"},
                {"tagName": "input"},
                {"tagName": "use"},
                {"tagName": "button"},
                {"tagName": "span"},
                {"tagName": "ul"},
                {"tagName": "li"},
                {"tagName": "picture"},
                {"tagName": "i"},
                {"tagName": "p"},
                {"tagName": "section"},
                {"tagName": "iframe"}
            ]
        }
        if (arg === "base") {
            return watch(new HTMLCollection({length: 0}, null, CONSTRUCTOR_TOKEN), 'document.getElementsByTagName.base')
        }
        if (arg === "script") {
            // 创建一个包含11个空对象的类数组对象
            const result = {};
            for (let i = 0; i < 11; i++) {
                result[i] = {
                    getAttribute: function (arg) {
                        logCall("document.getElementsByTagName.script.getAttribute", arg);
                        if (arg === "r") {
                            return "m"
                        }
                    },
                    parentElement: watch(new HTMLScriptElement({
                        name: "script",
                        removeChild: function (arg) {
                            logCall("document.getElementsByTagName.script.parentElement.removeChild", arg);
                        }
                    }, null, CONSTRUCTOR_TOKEN), 'document.getElementsByTagName.script.parentElement')
                };
            }
            result.length = 11;
            return watch(new HTMLCollection(result, null, CONSTRUCTOR_TOKEN), 'Document.getElementsByTagName.script')
        }
        if (arg === "meta") {
            return watch(new meta({
                name: "meta",
                content: window.my_Document_getElementsByTagName_meta_content,
                parentNode: watch(new HTMLHeadElement({
                    name: "Head",
                    appendChild: function (arg) {
                        logCall("document.getElementsByTagName.meta.appendChild", arg);
                        this.childNodes.push(arg);
                        return arg
                    },
                    removeChild: function (arg) {
                        logCall("document.getElementsByTagName.meta.removeChild", arg);
                    }
                }, null, CONSTRUCTOR_TOKEN), 'document.getElementsByTagName.meta'),
            }, null, CONSTRUCTOR_TOKEN), 'Document.getElementsByTagName.meta')
        }
    },
    createEvent: function (arg) {
        logCall("Document.createEvent", arg);
        return {};
    },
    removeChild: function (arg) {
        logCall("Document.removeChild", arg);
    },
    createDocumentFragment: function (arg) {
        logCall("Document.createDocumentFragment", arg)
        return watch(new DocumentFragment({
            appendChild: function (arg) {
                logCall("Document.createDocumentFragment.appendChild", arg);
                this.childNodes.push(arg);
                return arg
            },
            setAttribute: function (arg, arg2) {
                logCall("Document.createDocumentFragment.setAttribute", arg, arg2);
            },
        }, null, CONSTRUCTOR_TOKEN), 'Document.createDocumentFragment')
    },
    cloneNode: function (arg) {
        logCall("Document.cloneNode", arg);
        return {};
    },
    scrollingElement:function (arg){
      logCall("Document.scrollingElement",arg)
    },
    characterSet: 'UTF-8',
    charset: 'UTF-8'
}, 'Node')
createConstructor('HTMLDocument', true, [], {}, 'Document')
createConstructor('WindowProperties', true, [], {}, 'EventTarget')
createConstructor('Window', true, [], {}, 'WindowProperties')
createConstructor('SVGElement', true, [], {}, 'Element')
createConstructor('SVGGraphicsElement', true, [], {}, 'SVGElement')
createConstructor('SVGImageElement', true, [], {}, 'SVGGraphicsElement')
createConstructor('StyleSheetList', true, [], {}, 'HTMLElement')
createConstructor('HTMLImageElement', true, [], {
    width: 0,
    height: 0,
    naturalWidth: 0,
    naturalHeight: 0,
    complete: false,
    currentSrc: '',
    src: '',
    alt: '',
    crossOrigin: null,
    referrerPolicy: '',
    decoding: 'auto',
    loading: 'lazy',
    fetchPriority: 'auto',
    isMap: false,
    useMap: '',
    sizes: '',
    srcset: '',
    name: '',
    lowsrc: '',
    align: '',
    hspace: 0,
    vspace: 0,
    longDesc: '',
    border: '',
    x: 0,
    y: 0,
    decode: function () {
        logCall("HTMLImageElement.decode");
        return Promise.resolve();
    },
    onload: null,
    onerror: null,
}, 'HTMLElement')




