/*
*  作者： 柚子spider
*  时间： 2026-05-19
*  描述： IndexedDB & Notification API 环境模拟 - storage_advanced.js
* */
let my_origin_log = IS_LOG
IS_LOG = false;

// ==========================================
// IDBFactory (indexedDB)
// ==========================================
IDBFactory = function IDBFactory(token) {
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'IDBFactory');
    }
};

IDBFactory.prototype.constructor = IDBFactory;
Object.defineProperty(IDBFactory.prototype, Symbol.toStringTag, {
    value: "IDBFactory",
    writable: false,
    enumerable: false,
    configurable: true
});

// open 方法
IDBFactory.prototype.open = function open(name, version) {
    logCall("IDBFactory.open", name, version);
    // 返回一个模拟的 IDBOpenDBRequest
    return {
        onsuccess: null,
        onerror: null,
        onblocked: null,
        onupgradeneeded: null,
        result: null,
        error: null,
        transaction: null,
        readyState: 'pending'
    };
};

// deleteDatabase 方法
IDBFactory.prototype.deleteDatabase = function deleteDatabase(name) {
    logCall("IDBFactory.deleteDatabase", name);
    return {
        onsuccess: null,
        onerror: null,
        onblocked: null
    };
};

// databases 方法
IDBFactory.prototype.databases = function databases() {
    logCall("IDBFactory.databases");
    return Promise.resolve([]);
};

// cmp 方法
IDBFactory.prototype.cmp = function cmp(first, second) {
    logCall("IDBFactory.cmp", first, second);
    if (first < second) return -1;
    if (first > second) return 1;
    return 0;
};

// 创建全局 indexedDB 实例
try {
    const idbFactoryInstance = new IDBFactory(CONSTRUCTOR_TOKEN);
    
    Object.defineProperty(idbFactoryInstance, Symbol.toStringTag, {
        value: "IDBFactory",
        writable: false,
        enumerable: false,
        configurable: true
    });
    
    indexedDB = watch(idbFactoryInstance, 'indexedDB');
    
    if (typeof window !== 'undefined') {
        window.indexedDB = indexedDB;
    }
} catch (e) {
    console.log('[IDBFactory] 初始化失败:', e.message);
}

// ==========================================
// Notification
// ==========================================
Notification = function Notification(title, options) {
    // Notification 需要至少一个参数（title）
    if (arguments.length < 1) {
        throw new TypeError("Failed to construct 'Notification': 1 argument required, but only 0 present.");
    }
    
    if (!(this instanceof Notification)) {
        throw new TypeError("Failed to construct 'Notification': Please use the 'new' operator, this DOM object constructor cannot be called as a function.");
    }
    
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'Notification');
    }
    
    this.title = title;
    this.body = (options && options.body) || '';
    this.icon = (options && options.icon) || '';
    this.tag = (options && options.tag) || '';
    this.silent = (options && options.silent) || false;
    this.timestamp = (options && options.timestamp) || Date.now();
};

Notification.prototype.constructor = Notification;
Object.defineProperty(Notification.prototype, Symbol.toStringTag, {
    value: "Notification",
    writable: false,
    enumerable: false,
    configurable: true
});

// 静态属性 - permission
Object.defineProperty(Notification, 'permission', {
    value: 'default',
    writable: false,
    enumerable: true,
    configurable: false
});

// 静态方法 - requestPermission
Notification.requestPermission = function requestPermission(callback) {
    logCall("Notification.requestPermission");
    const promise = Promise.resolve('default');
    if (typeof callback === 'function') {
        promise.then(callback);
    }
    return promise;
};

// 实例方法 - close
Notification.prototype.close = function close() {
    logCall("Notification.close");
};

// 事件处理器
Notification.prototype.onclick = null;
Notification.prototype.onclose = null;
Notification.prototype.onerror = null;
Notification.prototype.onshow = null;

// 导出到全局
if (typeof window !== 'undefined') {
    window.Notification = Notification;
}

IS_LOG = my_origin_log