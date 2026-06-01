/*
*  作者： 柚子spider
*  时间： 2026-05-19
*  描述： WebRTC 环境模拟 - webrtc.js
* */
let my_origin_log = IS_LOG
IS_LOG = false;

// RTCPeerConnection 构造器
function RTCPeerConnection(configuration) {
    // 模拟原生行为
    if (!(this instanceof RTCPeerConnection)) {
        throw new TypeError("Failed to construct 'RTCPeerConnection': Please use the 'new' operator, this DOM object constructor cannot be called as a function.");
    }
    
    // 初始化内部状态
    this._configuration = configuration || {};
    this._localDescription = null;
    this._remoteDescription = null;
    this._connectionState = 'new';
    this._iceConnectionState = 'new';
    this._signalingState = 'stable';
}

// 设置原型链
RTCPeerConnection.prototype = {
    constructor: RTCPeerConnection,
    
    // createOffer 方法 - 必须存在于 prototype 上且有 value
    createOffer: function(options) {
        return Promise.resolve({
            type: 'offer',
            sdp: 'v=0\r\no=- 0 0 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\n'
        });
    },
    
    // createAnswer 方法
    createAnswer: function(options) {
        return Promise.resolve({
            type: 'answer',
            sdp: 'v=0\r\no=- 0 0 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\n'
        });
    },
    
    // setLocalDescription 方法
    setLocalDescription: function(description) {
        this._localDescription = description;
        return Promise.resolve();
    },
    
    // setRemoteDescription 方法
    setRemoteDescription: function(description) {
        this._remoteDescription = description;
        return Promise.resolve();
    },
    
    // addIceCandidate 方法
    addIceCandidate: function(candidate) {
        return Promise.resolve();
    },
    
    // close 方法
    close: function() {
        this._connectionState = 'closed';
        this._iceConnectionState = 'closed';
        this._signalingState = 'closed';
    },
    
    // 其他常用属性和方法
    getConfiguration: function() {
        return this._configuration;
    },
    
    getLocalStreams: function() {
        return [];
    },
    
    getRemoteStreams: function() {
        return [];
    },
    
    getSenders: function() {
        return [];
    },
    
    getReceivers: function() {
        return [];
    },
    
    getTransceivers: function() {
        return [];
    },
    
    addTrack: function(track, ...streams) {
        return { track: track, streams: streams };
    },
    
    removeTrack: function(sender) {
        // no-op
    },
    
    addStream: function(stream) {
        // deprecated but still supported
    },
    
    removeStream: function(stream) {
        // deprecated but still supported
    },
    
    createDataChannel: function(label, options) {
        return {
            label: label,
            readyState: 'connecting',
            bufferedAmount: 0,
            onopen: null,
            onclose: null,
            onmessage: null,
            send: function(data) {},
            close: function() {}
        };
    },
    
    restartIce: function() {
        // no-op
    },
    
    getStats: function(selector) {
        return Promise.resolve(new Map());
    },
    
    setConfiguration: function(configuration) {
        this._configuration = configuration;
    }
};

// 定义只读属性（通过 getter）
Object.defineProperties(RTCPeerConnection.prototype, {
    localDescription: {
        get: function() { return this._localDescription; },
        enumerable: true,
        configurable: true
    },
    remoteDescription: {
        get: function() { return this._remoteDescription; },
        enumerable: true,
        configurable: true
    },
    signalingState: {
        get: function() { return this._signalingState; },
        enumerable: true,
        configurable: true
    },
    iceConnectionState: {
        get: function() { return this._iceConnectionState; },
        enumerable: true,
        configurable: true
    },
    connectionState: {
        get: function() { return this._connectionState; },
        enumerable: true,
        configurable: true
    },
    canTrickleIceCandidates: {
        get: function() { return null; },
        enumerable: true,
        configurable: true
    },
    onnegotiationneeded: {
        get: function() { return this._onnegotiationneeded || null; },
        set: function(val) { this._onnegotiationneeded = val; },
        enumerable: true,
        configurable: true
    },
    onicecandidate: {
        get: function() { return this._onicecandidate || null; },
        set: function(val) { this._onicecandidate = val; },
        enumerable: true,
        configurable: true
    },
    onicecandidateerror: {
        get: function() { return this._onicecandidateerror || null; },
        set: function(val) { this._onicecandidateerror = val; },
        enumerable: true,
        configurable: true
    },
    onsignalingstatechange: {
        get: function() { return this._onsignalingstatechange || null; },
        set: function(val) { this._onsignalingstatechange = val; },
        enumerable: true,
        configurable: true
    },
    oniceconnectionstatechange: {
        get: function() { return this._oniceconnectionstatechange || null; },
        set: function(val) { this._oniceconnectionstatechange = val; },
        enumerable: true,
        configurable: true
    },
    onconnectionstatechange: {
        get: function() { return this._onconnectionstatechange || null; },
        set: function(val) { this._onconnectionstatechange = val; },
        enumerable: true,
        configurable: true
    }
});

// 静态方法
RTCPeerConnection.generateCertificate = function(keyAlgorithm) {
    return Promise.reject(new DOMException('Not supported', 'NotSupportedError'));
};

// 设置构造函数名称
Object.defineProperty(RTCPeerConnection, 'name', {
    value: 'RTCPeerConnection',
    writable: false,
    enumerable: false,
    configurable: true
});

// 导出到全局
window.RTCPeerConnection = RTCPeerConnection;
globalThis.RTCPeerConnection = RTCPeerConnection;

IS_LOG = my_origin_log;