/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - navigator.js
* */
const my_is_log = IS_LOG;
IS_LOG = false;

Navigator = function Navigator(token) {
    // 如果没有传入内部通行证，说明是外部 JS (风控代码) 尝试 new，直接抛出非法构造错误
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
    
    // 注册合法实例，用于上下文校验
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'Navigator');
    }
};
// 确保 constructor 正确指向 Navigator
Navigator.prototype.constructor = Navigator;

function PermissionStatus() {
    this.state = "prompt";
    this.onchange = null;
}
PermissionStatus.prototype.constructor = PermissionStatus;
Object.defineProperty(PermissionStatus.prototype, Symbol.toStringTag, {
    value: "PermissionStatus",
    writable: false,
    enumerable: false,
    configurable: true
});

function Permissions(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) {
        throw new TypeError("Illegal constructor");
    }
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'Permissions');
    }
}
Permissions.prototype.constructor = Permissions;
Permissions.prototype.query = function query(permissionDesc) {
    logCall("Permissions.query", permissionDesc);
    const status = new PermissionStatus();
    if (permissionDesc && permissionDesc.name) {
        // 常见权限默认返回 prompt (询问状态)
        status.state = "prompt";
    }
    return Promise.resolve(status);
};
if (typeof safeFunction === 'function') {
    safeFunction(Permissions.prototype.query);
}
Object.defineProperty(Permissions.prototype, Symbol.toStringTag, {
    value: "Permissions",
    writable: false,
    enumerable: false,
    configurable: true
});
Navigator.prototype.permissions = watch(new Permissions(CONSTRUCTOR_TOKEN), 'navigator.permissions');
Navigator.prototype.connection = watch(new NetworkInformation(null, null, CONSTRUCTOR_TOKEN), 'navigator.connection')

// Plugin 构造函数
function Plugin(token) {
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'Plugin');
    }
}
Plugin.prototype.constructor = Plugin;
Object.defineProperty(Plugin.prototype, Symbol.toStringTag, {
    value: "Plugin",
    writable: false,
    enumerable: false,
    configurable: true
});

// MimeType 构造函数
function MimeType(token) {
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'MimeType');
    }
}
MimeType.prototype.constructor = MimeType;
Object.defineProperty(MimeType.prototype, Symbol.toStringTag, {
    value: "MimeType",
    writable: false,
    enumerable: false,
    configurable: true
});

// PluginArray 构造函数
function PluginArray(token) {
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'PluginArray');
    }
}
PluginArray.prototype.constructor = PluginArray;
Object.defineProperty(PluginArray.prototype, Symbol.toStringTag, {
    value: "PluginArray",
    writable: false,
    enumerable: false,
    configurable: true
});

// MimeTypeArray 构造函数
function MimeTypeArray(token) {
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'MimeTypeArray');
    }
}
MimeTypeArray.prototype.constructor = MimeTypeArray;
Object.defineProperty(MimeTypeArray.prototype, Symbol.toStringTag, {
    value: "MimeTypeArray",
    writable: false,
    enumerable: false,
    configurable: true
});

// --- Scheduling ---
function Scheduling(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'Scheduling');
}
Scheduling.prototype.constructor = Scheduling;
Object.defineProperty(Scheduling.prototype, Symbol.toStringTag, { value: "Scheduling", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'scheduling', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get scheduling');
        const inst = new Scheduling(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.scheduling') : inst;
    },
    enumerable: true, configurable: true
});

// --- UserActivation ---
function UserActivation(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'UserActivation');
}
UserActivation.prototype.constructor = UserActivation;
Object.defineProperty(UserActivation.prototype, Symbol.toStringTag, { value: "UserActivation", writable: false, enumerable: false, configurable: true });
Object.defineProperty(UserActivation.prototype, 'hasBeenActive', { value: true, writable: false, enumerable: true, configurable: true });
Object.defineProperty(UserActivation.prototype, 'isActive', { value: false, writable: false, enumerable: true, configurable: true });
Object.defineProperty(Navigator.prototype, 'userActivation', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get userActivation');
        const inst = new UserActivation(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.userActivation') : inst;
    },
    enumerable: true, configurable: true
});

// --- Geolocation ---
function Geolocation(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'Geolocation');
}
Geolocation.prototype.constructor = Geolocation;
Object.defineProperty(Geolocation.prototype, Symbol.toStringTag, { value: "Geolocation", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'geolocation', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get geolocation');
        const inst = new Geolocation(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.geolocation') : inst;
    },
    enumerable: true, configurable: true
});

// --- DeprecatedStorageQuota (用于 webkitTemporaryStorage 和 webkitPersistentStorage) ---
function DeprecatedStorageQuota(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'DeprecatedStorageQuota');
}
DeprecatedStorageQuota.prototype.constructor = DeprecatedStorageQuota;
Object.defineProperty(DeprecatedStorageQuota.prototype, Symbol.toStringTag, { value: "DeprecatedStorageQuota", writable: false, enumerable: false, configurable: true });

Object.defineProperty(Navigator.prototype, 'webkitTemporaryStorage', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get webkitTemporaryStorage');
        const inst = new DeprecatedStorageQuota(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.webkitTemporaryStorage') : inst;
    },
    enumerable: true, configurable: true
});

Object.defineProperty(Navigator.prototype, 'webkitPersistentStorage', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get webkitPersistentStorage');
        const inst = new DeprecatedStorageQuota(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.webkitPersistentStorage') : inst;
    },
    enumerable: true, configurable: true
});

// --- ProtectedAudience ---
function ProtectedAudience(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'ProtectedAudience');
}
ProtectedAudience.prototype.constructor = ProtectedAudience;
Object.defineProperty(ProtectedAudience.prototype, Symbol.toStringTag, { value: "ProtectedAudience", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'protectedAudience', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get protectedAudience');
        const inst = new ProtectedAudience(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.protectedAudience') : inst;
    },
    enumerable: true, configurable: true
});

// --- Bluetooth ---
function Bluetooth(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'Bluetooth');
}
Bluetooth.prototype.constructor = Bluetooth;
Object.defineProperty(Bluetooth.prototype, Symbol.toStringTag, { value: "Bluetooth", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'bluetooth', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get bluetooth');
        const inst = new Bluetooth(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.bluetooth') : inst;
    },
    enumerable: true, configurable: true
});

// --- Clipboard ---
function Clipboard(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'Clipboard');
}
Clipboard.prototype.constructor = Clipboard;
Object.defineProperty(Clipboard.prototype, Symbol.toStringTag, { value: "Clipboard", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'clipboard', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get clipboard');
        const inst = new Clipboard(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.clipboard') : inst;
    },
    enumerable: true, configurable: true
});

// --- CredentialsContainer ---
function CredentialsContainer(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'CredentialsContainer');
}
CredentialsContainer.prototype.constructor = CredentialsContainer;
Object.defineProperty(CredentialsContainer.prototype, Symbol.toStringTag, { value: "CredentialsContainer", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'credentials', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get credentials');
        const inst = new CredentialsContainer(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.credentials') : inst;
    },
    enumerable: true, configurable: true
});

// --- Keyboard ---
function Keyboard(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'Keyboard');
}
Keyboard.prototype.constructor = Keyboard;
Object.defineProperty(Keyboard.prototype, Symbol.toStringTag, { value: "Keyboard", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'keyboard', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get keyboard');
        const inst = new Keyboard(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.keyboard') : inst;
    },
    enumerable: true, configurable: true
});

// --- NavigatorManagedData ---
function NavigatorManagedData(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'NavigatorManagedData');
}
NavigatorManagedData.prototype.constructor = NavigatorManagedData;
Object.defineProperty(NavigatorManagedData.prototype, Symbol.toStringTag, { value: "NavigatorManagedData", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'managed', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get managed');
        const inst = new NavigatorManagedData(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.managed') : inst;
    },
    enumerable: true, configurable: true
});

// --- MediaDevices ---
function MediaDevices(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'MediaDevices');
}
MediaDevices.prototype.constructor = MediaDevices;
Object.defineProperty(MediaDevices.prototype, Symbol.toStringTag, { value: "MediaDevices", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'mediaDevices', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get mediaDevices');
        const inst = new MediaDevices(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.mediaDevices') : inst;
    },
    enumerable: true, configurable: true
});

// --- StorageManager ---
function StorageManager(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'StorageManager');
}
StorageManager.prototype.constructor = StorageManager;
Object.defineProperty(StorageManager.prototype, Symbol.toStringTag, { value: "StorageManager", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'storage', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get storage');
        const inst = new StorageManager(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.storage') : inst;
    },
    enumerable: true, configurable: true
});

// --- ServiceWorkerContainer ---
function ServiceWorkerContainer(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'ServiceWorkerContainer');
}
ServiceWorkerContainer.prototype.constructor = ServiceWorkerContainer;
Object.defineProperty(ServiceWorkerContainer.prototype, Symbol.toStringTag, { value: "ServiceWorkerContainer", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'serviceWorker', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get serviceWorker');
        const inst = new ServiceWorkerContainer(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.serviceWorker') : inst;
    },
    enumerable: true, configurable: true
});

// --- VirtualKeyboard ---
function VirtualKeyboard(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'VirtualKeyboard');
}
VirtualKeyboard.prototype.constructor = VirtualKeyboard;
Object.defineProperty(VirtualKeyboard.prototype, Symbol.toStringTag, { value: "VirtualKeyboard", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'virtualKeyboard', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get virtualKeyboard');
        const inst = new VirtualKeyboard(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.virtualKeyboard') : inst;
    },
    enumerable: true, configurable: true
});

// --- WakeLock ---
function WakeLock(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'WakeLock');
}
WakeLock.prototype.constructor = WakeLock;
Object.defineProperty(WakeLock.prototype, Symbol.toStringTag, { value: "WakeLock", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'wakeLock', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get wakeLock');
        const inst = new WakeLock(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.wakeLock') : inst;
    },
    enumerable: true, configurable: true
});

// --- LockManager ---
function LockManager(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'LockManager');
}
LockManager.prototype.constructor = LockManager;
Object.defineProperty(LockManager.prototype, Symbol.toStringTag, { value: "LockManager", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'locks', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get locks');
        const inst = new LockManager(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.locks') : inst;
    },
    enumerable: true, configurable: true
});

// --- NavigatorLogin ---
function NavigatorLogin(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'NavigatorLogin');
}
NavigatorLogin.prototype.constructor = NavigatorLogin;
Object.defineProperty(NavigatorLogin.prototype, Symbol.toStringTag, { value: "NavigatorLogin", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'login', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get login');
        const inst = new NavigatorLogin(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.login') : inst;
    },
    enumerable: true, configurable: true
});

// --- Ink ---
function Ink(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'Ink');
}
Ink.prototype.constructor = Ink;
Object.defineProperty(Ink.prototype, Symbol.toStringTag, { value: "Ink", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'ink', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get ink');
        const inst = new Ink(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.ink') : inst;
    },
    enumerable: true, configurable: true
});

// --- MediaCapabilities ---
function MediaCapabilities(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'MediaCapabilities');
}
MediaCapabilities.prototype.constructor = MediaCapabilities;
Object.defineProperty(MediaCapabilities.prototype, Symbol.toStringTag, { value: "MediaCapabilities", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'mediaCapabilities', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get mediaCapabilities');
        const inst = new MediaCapabilities(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.mediaCapabilities') : inst;
    },
    enumerable: true, configurable: true
});

// --- DevicePosture ---
function DevicePosture(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'DevicePosture');
}
DevicePosture.prototype.constructor = DevicePosture;
Object.defineProperty(DevicePosture.prototype, Symbol.toStringTag, { value: "DevicePosture", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'devicePosture', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get devicePosture');
        const inst = new DevicePosture(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.devicePosture') : inst;
    },
    enumerable: true, configurable: true
});

// --- HID ---
function HID(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'HID');
}
HID.prototype.constructor = HID;
Object.defineProperty(HID.prototype, Symbol.toStringTag, { value: "HID", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'hid', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get hid');
        const inst = new HID(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.hid') : inst;
    },
    enumerable: true, configurable: true
});

// --- MediaSession ---
function MediaSession(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'MediaSession');
}
MediaSession.prototype.constructor = MediaSession;
Object.defineProperty(MediaSession.prototype, Symbol.toStringTag, { value: "MediaSession", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'mediaSession', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get mediaSession');
        const inst = new MediaSession(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.mediaSession') : inst;
    },
    enumerable: true, configurable: true
});

// --- Presentation ---
function Presentation(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'Presentation');
}
Presentation.prototype.constructor = Presentation;
Object.defineProperty(Presentation.prototype, Symbol.toStringTag, { value: "Presentation", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'presentation', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get presentation');
        const inst = new Presentation(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.presentation') : inst;
    },
    enumerable: true, configurable: true
});

// --- Serial ---
function Serial(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'Serial');
}
Serial.prototype.constructor = Serial;
Object.defineProperty(Serial.prototype, Symbol.toStringTag, { value: "Serial", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'serial', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get serial');
        const inst = new Serial(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.serial') : inst;
    },
    enumerable: true, configurable: true
});

// --- GPU ---
function GPU(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'GPU');
}
GPU.prototype.constructor = GPU;
Object.defineProperty(GPU.prototype, Symbol.toStringTag, { value: "GPU", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'gpu', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get gpu');
        const inst = new GPU(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.gpu') : inst;
    },
    enumerable: true, configurable: true
});

// --- USB ---
function USB(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'USB');
}
USB.prototype.constructor = USB;
Object.defineProperty(USB.prototype, Symbol.toStringTag, { value: "USB", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'usb', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get usb');
        const inst = new USB(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.usb') : inst;
    },
    enumerable: true, configurable: true
});

// --- XRSystem ---
function XRSystem(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'XRSystem');
}
XRSystem.prototype.constructor = XRSystem;
Object.defineProperty(XRSystem.prototype, Symbol.toStringTag, { value: "XRSystem", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'xr', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get xr');
        const inst = new XRSystem(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.xr') : inst;
    },
    enumerable: true, configurable: true
});

// --- StorageBucketManager ---
function StorageBucketManager(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'StorageBucketManager');
}
StorageBucketManager.prototype.constructor = StorageBucketManager;
Object.defineProperty(StorageBucketManager.prototype, Symbol.toStringTag, { value: "StorageBucketManager", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'storageBuckets', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get storageBuckets');
        const inst = new StorageBucketManager(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.storageBuckets') : inst;
    },
    enumerable: true, configurable: true
});

// --- AdAuctionComponents ---
function AdAuctionComponents(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'AdAuctionComponents');
}
AdAuctionComponents.prototype.constructor = AdAuctionComponents;
Object.defineProperty(AdAuctionComponents.prototype, Symbol.toStringTag, { value: "AdAuctionComponents", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'adAuctionComponents', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get adAuctionComponents');
        const inst = new AdAuctionComponents(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.adAuctionComponents') : inst;
    },
    enumerable: true, configurable: true
});

// --- WindowControlsOverlay ---
function WindowControlsOverlay(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'WindowControlsOverlay');
}
WindowControlsOverlay.prototype.constructor = WindowControlsOverlay;
Object.defineProperty(WindowControlsOverlay.prototype, Symbol.toStringTag, { value: "WindowControlsOverlay", writable: false, enumerable: false, configurable: true });
Object.defineProperty(Navigator.prototype, 'windowControlsOverlay', {
    get: function() {
        if (typeof validateThisInternalField === 'function') validateThisInternalField(this, 'Navigator');
        if (typeof logCall === 'function') logCall('Navigator.get windowControlsOverlay');
        const inst = new WindowControlsOverlay(CONSTRUCTOR_TOKEN);
        return typeof watch === 'function' ? watch(inst, 'navigator.windowControlsOverlay') : inst;
    },
    enumerable: true, configurable: true
});

function NavigatorUAData(token) {
    if (token !== CONSTRUCTOR_TOKEN && token !== undefined) throw new TypeError("Illegal constructor");
    if (typeof registerInstance === 'function') registerInstance(this, 'NavigatorUAData');
    Object.defineProperty(this, 'brands', {
        value: [
            { brand: "Google Chrome", version: "149" },
            { brand: "Chromium", version: "149" },
            { brand: "Not A(Brand", version: "24" }
        ],
        writable: false,
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(this, 'mobile', { value: false, writable: false, enumerable: true, configurable: true });
    Object.defineProperty(this, 'platform', { value: "Windows", writable: false, enumerable: true, configurable: true });
}
NavigatorUAData.prototype.constructor = NavigatorUAData;
NavigatorUAData.prototype.getHighEntropyValues = function getHighEntropyValues(hints) {
    const result = {
        brands: this.brands,
        mobile: this.mobile,
        platform: this.platform,
        architecture: "x86",
        bitness: "64",
        model: "",
        platformVersion: "19.0.0",
        uaFullVersion: "149.0.0.0",
        fullVersionList: [
            { brand: "Google Chrome", version: "149.0.0.0" },
            { brand: "Chromium", version: "149.0.0.0" },
            { brand: "Not A(Brand", version: "24.0.0.0" }
        ]
    };
    if (Array.isArray(hints) && hints.length) {
        const picked = {};
        hints.forEach(function (key) {
            if (key in result) picked[key] = result[key];
        });
        picked.brands = result.brands;
        picked.mobile = result.mobile;
        picked.platform = result.platform;
        return Promise.resolve(picked);
    }
    return Promise.resolve(result);
};
NavigatorUAData.prototype.toJSON = function toJSON() {
    return {
        brands: this.brands,
        mobile: this.mobile,
        platform: this.platform
    };
};
Object.defineProperty(NavigatorUAData.prototype, Symbol.toStringTag, {
    value: "NavigatorUAData",
    writable: false,
    enumerable: false,
    configurable: true
});
if (typeof safeFunction === 'function') {
    safeFunction(NavigatorUAData);
    safeFunction(NavigatorUAData.prototype.getHighEntropyValues);
    safeFunction(NavigatorUAData.prototype.toJSON);
}
window.NavigatorUAData = NavigatorUAData;

function makeNavigatorNativeFunction(name, impl) {
    const fn = function () {
        if (typeof logCall === 'function') logCall("Navigator." + name, ...arguments);
        return impl ? impl.apply(this, arguments) : undefined;
    };
    Object.defineProperty(fn, 'name', {
        value: name,
        writable: false,
        enumerable: false,
        configurable: true
    });
    if (typeof safeFunction === 'function') safeFunction(fn);
    return fn;
}

function defineNavigatorValue(name, value) {
    Object.defineProperty(Navigator.prototype, name, {
        value: value,
        writable: true,
        enumerable: true,
        configurable: true
    });
}

function defineNavigatorGetter(name, getter) {
    Object.defineProperty(Navigator.prototype, name, {
        get: getter,
        set: undefined,
        enumerable: true,
        configurable: true
    });
}

defineNavigatorGetter('deviceMemory', function () { return 8; });
defineNavigatorGetter('deprecatedRunAdAuctionEnforcesKAnonymity', function () { return false; });
defineNavigatorGetter('userAgentData', function () {
    const inst = new NavigatorUAData(CONSTRUCTOR_TOKEN);
    return typeof watch === 'function' ? watch(inst, 'navigator.userAgentData') : inst;
});

const navigatorFunctionDefaults = {
    adAuctionComponents: function () { return []; },
    getGamepads: function () { return []; },
    javaEnabled: function () { return false; },
    sendBeacon: function () { return true; },
    vibrate: function () { return false; },
    runAdAuction: function () { return Promise.resolve(null); },
    canLoadAdAuctionFencedFrame: function () { return false; },
    canShare: function () { return false; },
    share: function () { return Promise.resolve(); },
    clearAppBadge: function () { return Promise.resolve(); },
    getBattery: function () { return Promise.resolve({ charging: true, chargingTime: 0, dischargingTime: Infinity, level: 1 }); },
    getUserMedia: function () {},
    requestMIDIAccess: function () { return Promise.reject(new DOMException("Permission denied", "NotAllowedError")); },
    requestMediaKeySystemAccess: function () { return Promise.reject(new DOMException("Unsupported keySystem", "NotSupportedError")); },
    setAppBadge: function () { return Promise.resolve(); },
    webkitGetUserMedia: function () {},
    clearOriginJoinedAdInterestGroups: function () { return Promise.resolve(); },
    createAuctionNonce: function () { return ""; },
    joinAdInterestGroup: function () { return Promise.resolve(); },
    leaveAdInterestGroup: function () { return Promise.resolve(); },
    updateAdInterestGroups: function () { return Promise.resolve(); },
    deprecatedReplaceInURN: function () {},
    deprecatedURNToURL: function () { return Promise.resolve(null); },
    getInstalledRelatedApps: function () { return Promise.resolve([]); },
    getInterestGroupAdAuctionData: function () { return Promise.resolve({}); },
    registerProtocolHandler: function () {},
    unregisterProtocolHandler: function () {}
};

Object.keys(navigatorFunctionDefaults).forEach(function (name) {
    defineNavigatorValue(name, makeNavigatorNativeFunction(name, navigatorFunctionDefaults[name]));
});

// ===== 注入原始数据 ====
try {
    // 删除 Node.js 内置的 navigator 对象
    if (global.navigator) {
        delete global.navigator;
    }

    Navigator.prototype[Symbol.toStringTag] = "Navigator";
    // 修正：使用 Object.defineProperty 确保描述符权限正确
    Object.defineProperty(Navigator.prototype, Symbol.toStringTag, {
        value: "Navigator",
        writable: false,
        enumerable: false,
        configurable: true
    });

    // 添加属性
    window.my_navigator.online = true;
    window.my_navigator.onLine = true;

    // 处理 plugins 和 mimeTypes，将它们转换为真正的 PluginArray 和 MimeTypeArray 实例
    const processedNavigatorData = { ...window.my_navigator };
    [
        'scheduling',
        'userActivation',
        'geolocation',
        'webkitTemporaryStorage',
        'webkitPersistentStorage',
        'connection',
        'windowControlsOverlay',
        'ink',
        'mediaCapabilities',
        'permissions',
        'mediaSession',
        'deviceMemory',
        'deprecatedRunAdAuctionEnforcesKAnonymity',
        'userAgentData'
    ].forEach(function (key) {
        delete processedNavigatorData[key];
    });
    Object.keys(navigatorFunctionDefaults).forEach(function (key) {
        delete processedNavigatorData[key];
    });
    
    // 创建 PluginArray 实例
    if (processedNavigatorData.plugins && Array.isArray(processedNavigatorData.plugins)) {
        const pluginArrayInstance = new PluginArray(CONSTRUCTOR_TOKEN);
        const pluginsData = processedNavigatorData.plugins;
        
        // 将插件数据添加到 PluginArray 实例
        pluginsData.forEach((pluginData, index) => {
            // 创建 Plugin 实例
            const pluginInstance = new Plugin(CONSTRUCTOR_TOKEN);
            
            // 设置 Plugin 属性
            Object.keys(pluginData).forEach(key => {
                if (key !== 'mimes') {
                    Object.defineProperty(pluginInstance, key, {
                        value: pluginData[key],
                        writable: false,
                        enumerable: true,
                        configurable: true
                    });
                }
            });
            
            // 处理 mimes（MimeTypeArray）
            if (pluginData.mimes && Array.isArray(pluginData.mimes)) {
                const mimeTypeArrayInstance = new MimeTypeArray(CONSTRUCTOR_TOKEN);
                pluginData.mimes.forEach((mimeData, mimeIndex) => {
                    const mimeInstance = new MimeType(CONSTRUCTOR_TOKEN);
                    Object.keys(mimeData).forEach(key => {
                        Object.defineProperty(mimeInstance, key, {
                            value: mimeData[key],
                            writable: false,
                            enumerable: true,
                            configurable: true
                        });
                    });
                    Object.defineProperty(mimeTypeArrayInstance, mimeIndex, {
                        value: mimeInstance,
                        writable: false,
                        enumerable: true,
                        configurable: true
                    });
                });
                Object.defineProperty(mimeTypeArrayInstance, 'length', {
                    value: pluginData.mimes.length,
                    writable: false,
                    enumerable: false,
                    configurable: false
                });
                Object.defineProperty(pluginInstance, 'mimes', {
                    value: mimeTypeArrayInstance,
                    writable: false,
                    enumerable: true,
                    configurable: true
                });
            }
            
            // 将 Plugin 添加到 PluginArray
            Object.defineProperty(pluginArrayInstance, index, {
                value: pluginInstance,
                writable: false,
                enumerable: true,
                configurable: true
            });
            
            // 通过名称索引
            if (pluginData.name) {
                Object.defineProperty(pluginArrayInstance, pluginData.name, {
                    value: pluginInstance,
                    writable: false,
                    enumerable: false,
                    configurable: true
                });
            }
        });
        
        // 设置 PluginArray 长度
        Object.defineProperty(pluginArrayInstance, 'length', {
            value: pluginsData.length,
            writable: false,
            enumerable: false,
            configurable: false
        });
        
        processedNavigatorData.plugins = pluginArrayInstance;
    }
    
    // 创建 MimeTypeArray 实例
    if (processedNavigatorData.mimeTypes && Array.isArray(processedNavigatorData.mimeTypes)) {
        const mimeTypeArrayInstance = new MimeTypeArray(CONSTRUCTOR_TOKEN);
        const mimeTypesData = processedNavigatorData.mimeTypes;
        
        mimeTypesData.forEach((mimeData, index) => {
            const mimeInstance = new MimeType(CONSTRUCTOR_TOKEN);
            Object.keys(mimeData).forEach(key => {
                Object.defineProperty(mimeInstance, key, {
                    value: mimeData[key],
                    writable: false,
                    enumerable: true,
                    configurable: true
                });
            });
            
            Object.defineProperty(mimeTypeArrayInstance, index, {
                value: mimeInstance,
                writable: false,
                enumerable: true,
                configurable: true
            });
            
            // 通过类型索引
            if (mimeData.type) {
                Object.defineProperty(mimeTypeArrayInstance, mimeData.type, {
                    value: mimeInstance,
                    writable: false,
                    enumerable: false,
                    configurable: true
                });
            }
        });
        
        Object.defineProperty(mimeTypeArrayInstance, 'length', {
            value: mimeTypesData.length,
            writable: false,
            enumerable: false,
            configurable: false
        });
        
        processedNavigatorData.mimeTypes = mimeTypeArrayInstance;
    }
    
    injectProperties(Navigator.prototype, processedNavigatorData, "Navigator");
    
    // 创建 navigator 实例
    const navigatorInstance = new Navigator(CONSTRUCTOR_TOKEN);
    
    // 确保实例也有正确的 Symbol.toStringTag（在 watch 之前设置）
    Object.defineProperty(navigatorInstance, Symbol.toStringTag, {
        value: "Navigator",
        writable: false,
        enumerable: false,
        configurable: true
    });
    
    // 使用 watch 包装并挂载到全局
    navigator = watch(navigatorInstance, "navigator");
    
    // 注意：不对构造函数进行 watch 包装，以保持 constructor 关系正确
    // Navigator = watch(Navigator, 'Navigator')
} catch (e) {
    console.log(e)
}
IS_LOG = my_is_log
