/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 核心功能模块 - tostring.js
* */

// === toString保护列表 ===
const native_methods = new Set([
    // ================= 1. JS 核心内置对象与构造函数 =================
    'Object', 'Function', 'Array', 'String', 'Number', 'Boolean',
    'Symbol', 'BigInt', 'Date', 'RegExp', 'Error', 'EvalError',
    'RangeError', 'ReferenceError', 'SyntaxError', 'TypeError', 'URIError',
    'Math', 'JSON', 'Promise', 'Proxy', 'Reflect', 'Map', 'Set',
    'WeakMap', 'WeakSet', 'ArrayBuffer', 'SharedArrayBuffer', 'DataView',
    'Atomics', 'WebAssembly','performance',

    // ================= 2. 核心原生原型方法 (极易被风控检测) =================
    // Object/Function 原型方法
    'toString', 'toLocaleString', 'valueOf', 'hasOwnProperty',
    'isPrototypeOf', 'propertyIsEnumerable', 'apply', 'call', 'bind',
    'defineProperty', 'defineProperties', 'getOwnPropertyDescriptor',
    'getOwnPropertyDescriptors', 'getOwnPropertyNames', 'getOwnPropertySymbols',
    'getPrototypeOf', 'setPrototypeOf', 'assign', 'create', 'freeze',
    'seal', 'preventExtensions', 'isExtensible', 'isFrozen', 'isSealed',
    'keys', 'values', 'entries', 'fromEntries',

    // Array/String 原型方法
    'push', 'pop', 'shift', 'unshift', 'splice', 'slice', 'concat',
    'join', 'reverse', 'sort', 'forEach', 'map', 'filter', 'reduce',
    'reduceRight', 'some', 'every', 'find', 'findIndex', 'indexOf',
    'lastIndexOf', 'includes', 'split', 'replace', 'match', 'matchAll',
    'search', 'substring', 'substr', 'charAt', 'charCodeAt', 'padStart',
    'padEnd', 'trim', 'trimStart', 'trimEnd',

    // ================= 3. BOM (浏览器对象模型) 构造函数 =================
    'Window', 'Document', 'Location', 'Navigator', 'History', 'Screen',
    'Storage', 'EventTarget', 'Event', 'CustomEvent', 'MessageEvent',
    'XMLHttpRequest', 'WebSocket', 'Worker', 'SharedWorker', 'ServiceWorker',
    'Blob', 'File', 'FileReader', 'FileList', 'FormData', 'Headers',
    'Request', 'Response', 'URL', 'URLSearchParams', 'DOMParser',
    'XMLSerializer', 'MutationObserver', 'IntersectionObserver',
    'ResizeObserver', 'Performance', 'PerformanceObserver', 'Crypto',
    'SubtleCrypto', 'NavigatorUAData',

    // ================= 4. BOM (浏览器对象模型) 核心方法 =================
    'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval',
    'requestAnimationFrame', 'cancelAnimationFrame', 'fetch', 'btoa', 'atob',
    'postMessage', 'getComputedStyle', 'matchMedia', 'open', 'close',
    'moveTo', 'resizeTo', 'scroll', 'scrollBy', 'focus', 'blur', 'print',
    'alert', 'confirm', 'prompt', 'getSelection', 'queueMicrotask',

    // ================= 5. DOM (文档对象模型) 构造函数 =================
    'Node', 'Element', 'HTMLElement', 'HTMLHtmlElement', 'HTMLBodyElement',
    'HTMLHeadElement', 'HTMLDivElement', 'HTMLCanvasElement', 'HTMLImageElement',
    'HTMLAudioElement', 'HTMLVideoElement', 'HTMLIFrameElement', 'HTMLFormElement',
    'HTMLInputElement', 'HTMLScriptElement', 'HTMLStyleElement', 'HTMLAnchorElement',

    // ================= 6. DOM 核心操作方法 =================
    'createElement', 'createElementNS', 'createTextNode', 'createDocumentFragment',
    'getElementById', 'getElementsByTagName', 'getElementsByTagNameNS',
    'getElementsByClassName', 'getElementsByName', 'querySelector', 'querySelectorAll',
    'appendChild', 'removeChild', 'remove', 'insertBefore', 'replaceChild', 'cloneNode',
    'importNode', 'write', 'hasFocus', 'hasChildNodes', 'setAttribute', 'getAttribute', 'removeAttribute',
    'hasAttribute', 'addEventListener', 'removeEventListener', 'dispatchEvent',
    'attachShadow', 'getBoundingClientRect', 'getClientRects', 'getRootNode',

    // ================= 7. 指纹提取重灾区：Canvas / WebGL =================
    'getContext', 'toDataURL', 'toBlob', 'getImageData', 'putImageData',
    'fillText', 'strokeText', 'measureText', 'createLinearGradient',
    'createRadialGradient', 'createPattern', 'arc', 'rect', 'fillRect',
    'clearRect', 'beginPath', 'closePath', 'fill', 'stroke', 'clip', 'VideoFrame',
    // WebGL
    'getParameter', 'getExtension', 'readPixels', 'bufferData',
    'drawArrays', 'drawElements', 'createShader', 'compileShader',
    'createProgram', 'linkProgram', 'useProgram', 'getShaderPrecisionFormat',

    // ================= 8. 指纹提取重灾区：WebRTC / Audio / 硬件设备 =================
    'RTCPeerConnection', 'RTCDataChannel', 'RTCSessionDescription',
    'createOffer', 'createAnswer', 'setLocalDescription', 'setRemoteDescription',
    'AudioContext', 'OfflineAudioContext', 'OscillatorNode', 'AnalyserNode',
    'GainNode', 'DynamicsCompressorNode', 'getChannelData', 'getFloatFrequencyData',
    'getBattery', 'getGamepads', 'enumerateDevices', 'getUserMedia',
    'requestMediaKeySystemAccess', 'getRandomValues', 'randomUUID',

    // ================= 9. console 日志方法 (防止拦截被发现) =================
    'log', 'info', 'warn', 'error', 'debug', 'dir', 'dirxml', 'table',
    'trace', 'group', 'groupCollapsed', 'groupEnd', 'clear', 'count',
    'countReset', 'assert', 'profile', 'profileEnd', 'time', 'timeLog', 'timeEnd'
]);

// 保存原始的 Object.prototype.toString 和 Function.prototype.toString 方法
const originalToString = Object.prototype.toString;
const originalFunctionToString = Function.prototype.toString;

// 修改 Object.prototype.toString 方法
Object.prototype.toString = function () {
    'use strict';
    const v = this;
    const standardResult = originalToString.call(v);
    if (standardResult === '[object global]') {
        return '[object Window]';
    }
    return standardResult;
};

//修改 Function.prototype.toString 方法
Function.prototype.toString = function () {
    const v = this;
    const functionName = v.name || '';
    if (functionName && native_methods.has(functionName)) {
        return `function ${functionName}() { [native code] }`;
    }
    return originalFunctionToString.call(v);
};

// === 内置tostring保护 ===
global.safeFunction = (function () {
    let initialized = false;
    let myFunction_toString_symbol;

    const set_native = function set_native(func, key, value) {
        Object.defineProperty(func, key, {
            "enumerable": false,
            "configurable": true,
            "writable": true,
            "value": value
        });
    };

    return function safeFunction(func) {
        if (!initialized) {
            Function.prototype.$call = Function.prototype.call;
            const $toString = originalFunctionToString;
            myFunction_toString_symbol = Symbol('functionToString');

            const myToString = function toString() {
                if (typeof this === 'function') {
                    if (this[myFunction_toString_symbol]) {
                        return this[myFunction_toString_symbol];
                    }
                    const functionName = this.name || '';
                    if (functionName && native_methods.has(functionName)) {
                        return `function ${functionName}() { [native code] }`;
                    }
                }
                return $toString.$call(this);
            };

            delete Function.prototype.toString;
            set_native(Function.prototype, "toString", myToString);
            set_native(Function.prototype.toString, myFunction_toString_symbol, "function toString() { [native code] }");

            initialized = true;
        }
        // 避免重复添加
        if (!func.hasOwnProperty(myFunction_toString_symbol)) {
            set_native(func, myFunction_toString_symbol, `function ${func.name || ''}() { [native code] }`);
        }

        return func;
    };
})();
