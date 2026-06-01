/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 入口文件 - run.js
* */

require('./env.js')





// 这是从你的日志中提取出来的全量 navigator 属性测试列表
const targetProps = [
    "hardwareConcurrency", "platform", "vendorSub", "productSub", "vendor",
    "maxTouchPoints", "scheduling", "userActivation", "geolocation", "doNotTrack",
    "plugins", "mimeTypes", "pdfViewerEnabled", "webkitTemporaryStorage",
    "webkitPersistentStorage", "cookieEnabled", "appCodeName", "appName",
    "product", "language", "languages", "onLine", "webdriver", "connection",
    "getGamepads", "javaEnabled", "sendBeacon", "vibrate", "windowControlsOverlay",
    "deprecatedRunAdAuctionEnforcesKAnonymity", "protectedAudience", "bluetooth",
    "clipboard", "credentials", "keyboard", "managed", "mediaDevices", "storage",
    "serviceWorker", "virtualKeyboard", "wakeLock", "deviceMemory", "userAgentData",
    "locks", "login", "ink", "mediaCapabilities", "devicePosture", "hid",
    "mediaSession", "permissions", "presentation", "serial", "gpu", "usb", "xr",
    "storageBuckets", "adAuctionComponents", "runAdAuction", "canLoadAdAuctionFencedFrame",
    "canShare", "share", "clearAppBadge", "getBattery", "getUserMedia",
    "requestMIDIAccess", "requestMediaKeySystemAccess", "setAppBadge",
    "webkitGetUserMedia", "clearOriginJoinedAdInterestGroups", "createAuctionNonce",
    "joinAdInterestGroup", "leaveAdInterestGroup", "updateAdInterestGroups",
    "deprecatedReplaceInURN", "deprecatedURNToURL", "getInstalledRelatedApps",
    "getInterestGroupAdAuctionData", "registerProtocolHandler", "unregisterProtocolHandler"
];

console.log("=================== 🕵️ 真实 Chrome Navigator 探测 ===================");

let resultTable = [];
let missing = [];

targetProps.forEach(prop => {
    if (prop in navigator) {
        let typeStr = "unknown";
        let valPreview = "";
        try {
            const val = navigator[prop];
            typeStr = typeof val;

            // 如果是基本类型，截取预览一下值
            if (typeStr === 'string' || typeStr === 'number' || typeStr === 'boolean') {
                valPreview = String(val);
            } else if (typeStr === 'function') {
                valPreview = "[Function]";
            } else if (typeStr === 'object') {
                valPreview = val === null ? "null" : `[Object ${val.constructor?.name || ''}]`;
            } else if (typeStr === 'undefined') {
                valPreview = "undefined";
            }
        } catch (e) {
            typeStr = "Getter Exception";
            valPreview = e.message;
        }

        resultTable.push({
            "属性名": prop,
            "存在": "✅ 是",
            "类型 (typeof)": typeStr,
            "值预览": valPreview
        });
    } else {
        missing.push(prop);
    }
});

// 使用 console.table 打印，极其直观
console.table(resultTable);

if (missing.length > 0) {
    console.log("❌ 当前浏览器不存在以下属性 (可能是版本不同):");
    console.log(missing.join(", "));
} else {
    console.log("🎉 当前浏览器包含了你列表中的所有属性！");
}












youzi_ad = `
环境运行结束，调试或者关闭日志请在config/env.config.js 设置
 -----------------------------------------------------
`
console.log(Console_Color.GREEN,youzi_ad,Console_Color.RESET)