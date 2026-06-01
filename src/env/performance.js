/*
 * Performance API mock.
 */
let my_origin_log = IS_LOG;
IS_LOG = false;

const __performanceTimeOrigin = Date.now() - 128;

Performance = function Performance(token) {
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'Performance');
    }
};

Performance.prototype.constructor = Performance;
Object.defineProperty(Performance.prototype, Symbol.toStringTag, {
    value: "Performance",
    writable: false,
    enumerable: false,
    configurable: true
});

const perfProto = Performance.prototype;

perfProto.now = function now() {
    if (typeof validateThisInternalField === 'function') {
        validateThisInternalField(this, 'Performance');
    }
    return Date.now() - __performanceTimeOrigin;
};

if (typeof safeFunction === 'function') {
    safeFunction(perfProto.now);
}

Object.defineProperty(perfProto, 'timeOrigin', {
    get: function () {
        return __performanceTimeOrigin;
    },
    enumerable: true,
    configurable: true
});

Object.defineProperty(perfProto, 'timing', {
    get: function () {
        const now = Date.now();
        const start = __performanceTimeOrigin;
        return {
            navigationStart: start,
            unloadEventStart: 0,
            unloadEventEnd: 0,
            redirectStart: 0,
            redirectEnd: 0,
            fetchStart: start,
            domainLookupStart: start + 1,
            domainLookupEnd: start + 2,
            connectStart: start + 2,
            connectEnd: start + 4,
            secureConnectionStart: 0,
            requestStart: start + 5,
            responseStart: start + 20,
            responseEnd: start + 30,
            domLoading: start + 35,
            domInteractive: start + 55,
            domContentLoadedEventStart: start + 60,
            domContentLoadedEventEnd: start + 68,
            domComplete: now,
            loadEventStart: now,
            loadEventEnd: now
        };
    },
    enumerable: true,
    configurable: true
});

Object.defineProperty(perfProto, 'navigation', {
    get: function () {
        return {
            type: 0,
            redirectCount: 0
        };
    },
    enumerable: true,
    configurable: true
});

Object.defineProperty(perfProto, 'memory', {
    get: function () {
        return {
            jsHeapSizeLimit: 2172649472,
            totalJSHeapSize: 10485760,
            usedJSHeapSize: 8388608
        };
    },
    enumerable: true,
    configurable: true
});

try {
    const performanceInstance = new Performance(CONSTRUCTOR_TOKEN);
    Object.defineProperty(performanceInstance, Symbol.toStringTag, {
        value: "Performance",
        writable: false,
        enumerable: false,
        configurable: true
    });

    performance = watch(performanceInstance, 'performance');

    if (typeof window !== 'undefined') {
        window.performance = performance;
    }
} catch (e) {
    console.log('[Performance] init failed', e.message);
}

IS_LOG = my_origin_log;
