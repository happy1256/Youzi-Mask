/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - window.js
* */

// ===== window原型绑定 =====
Object.setPrototypeOf(window, Window.prototype)
Object.assign(window, my_window)
window.document = document;
window.ActiveXObject = undefined
window.$_38aee177 = undefined
window.attachEvent = undefined
window.shenjian = undefined
window.DOMParser = function () {
    console.log("--DOMParser--", ...arguments)
}
window.open = function () {
    console.log("--window.open--", ...arguments)
}
window.chrome = {
    "app": {
        "isInstalled": false,
        "InstallState": {
            "DISABLED": "disabled",
            "INSTALLED": "installed",
            "NOT_INSTALLED": "not_installed"
        },
        "RunningState": {
            "CANNOT_RUN": "cannot_run",
            "READY_TO_RUN": "ready_to_run",
            "RUNNING": "running"
        }
    }
};
window.loadts = new Date().getTime();
window.MouseEvent = function MouseEvent() {
};
window.xsecappid = 'xhs-pc-web'
window.addRequestInterceptor = function () {
    console.warn("addRequestInterceptor called but ignored");
};
window.DeviceMotionEvent = function DeviceMotionEvent() {
};
window.DeviceOrientationEvent = function DeviceOrientationEvent() {
}
window.requestAnimationFrame = function requestAnimationFrame() {
};
window.requestIdleCallback = function requestIdleCallback() {
};
window.HTMLFormElement = function () {
    this.init();
    return this.json;
}
window.Request = watch({}, 'Request')
window.monitor = watch({}, 'monitor')
window.unmonitor = watch({}, 'unmonitor')
const schedulerPostTask = function postTask(callback) {
    logCall("scheduler.postTask", callback);
    return Promise.resolve(typeof callback === 'function' ? callback() : undefined);
};
const schedulerYield = function () {
    logCall("scheduler.yield");
    return Promise.resolve();
};
Object.defineProperty(schedulerYield, 'name', {
    value: 'yield',
    writable: false,
    enumerable: false,
    configurable: true
});
if (typeof safeFunction === 'function') {
    safeFunction(schedulerPostTask);
    safeFunction(schedulerYield);
}
window.scheduler = watch({
    postTask: schedulerPostTask,
    yield: schedulerYield
}, 'scheduler')
window.RTCPeerConnection = function RTCPeerConnection() {
};
window.webkitRTCPeerConnection = function webkitRTCPeerConnection() {
};
window.MediaStreamTrack = function MediaStreamTrack() {
};
window.webkitRequestFileSystem = function webkitRequestFileSystem() {
};
window.VideoFrame = function VideoFrame() {
};
window.AudioData = function AudioData() {
};
const NativeURL = global.URL;
window.URL = function URL(url, base) {
    try {
        return new NativeURL(url, base);
    } catch (e) {
        return new NativeURL(String(url || ''), base || (window.location && window.location.href) || 'http://www.jxyy.gov.cn/');
    }
};
Object.setPrototypeOf(window.URL, NativeURL);
window.URL.prototype = NativeURL.prototype;
global.URL = window.URL;
window.structuredClone = function structuredClone(value) {
    if (value === null || typeof value !== 'object') {
        return value;
    }
    try {
        return JSON.parse(JSON.stringify(value));
    } catch (e) {
        return value;
    }
};
if (typeof safeFunction === 'function') {
    safeFunction(window.URL);
    safeFunction(window.VideoFrame);
    safeFunction(window.AudioData);
    safeFunction(window.structuredClone);
}
// 针对小红书
window.xhsFingerprintV3 = {
    r6: function () {
        logToConsole("--xhsFingerprintV3--", ...arguments)
    }
}
// Image
window.Image = function Image(width, height) {
    logCall("Image constructor", width, height);
    const img = new HTMLImageElement(undefined, null, CONSTRUCTOR_TOKEN);
    if (width !== undefined) img.width = width;
    if (height !== undefined) img.height = height;
    return watch(img, 'Image');
};
window.Image.prototype = HTMLImageElement.prototype;
window.Image.constructor = HTMLImageElement;
// 自用收集参数
window.youzi_data = {}
window.alert = function alert() {
    console.log("--window.alert--", ...arguments);
};
window.confirm = function confirm() {
    console.log("--window.confirm--", ...arguments);
    return true; // 模拟用户点击了确定
};
window.prompt = function prompt() {
    console.log("--window.prompt--", ...arguments);
    return ""; // 模拟用户输入了空字符串
};
window.close = function close() {
    console.log("--window.close--", ...arguments);
};
window.moveTo = function moveTo() {
    console.log("--window.moveTo--", ...arguments);
};
window.resizeTo = function resizeTo() {
    console.log("--window.resizeTo--", ...arguments);
};
window.scroll = function scroll() {
    console.log("--window.scroll--", ...arguments);
};
window.scrollBy = function scrollBy() {
    console.log("--window.scrollBy--", ...arguments);
};
window.focus = function focus() {
    console.log("--window.focus--", ...arguments);
};
window.blur = function blur() {
    console.log("--window.blur--", ...arguments);
};
window.print = function print() {
    console.log("--window.print--", ...arguments);
};
window.find = function find() {
    console.log("--window.find--", ...arguments);
    return false; // 模拟未查找到内容
};



window = watch(window, 'window')
