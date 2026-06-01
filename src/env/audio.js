/*
*  作者： 柚子spider
*  时间： 2026-05-19
*  描述： AudioContext 环境模拟 - audio.js
* */
let my_origin_log = IS_LOG
IS_LOG = false;

// BaseAudioContext (基类)
function BaseAudioContext() {
    if (!(this instanceof BaseAudioContext)) {
        throw new TypeError("Failed to construct 'BaseAudioContext': Please use the 'new' operator, this DOM object constructor cannot be called as a function.");
    }
    
    this._sampleRate = 44100;
    this._currentTime = 0;
    this._listener = {
        positionX: { value: 0 },
        positionY: { value: 0 },
        positionZ: { value: 0 },
        forwardX: { value: 0 },
        forwardY: { value: 0 },
        forwardZ: { value: 1 },
        upX: { value: 0 },
        upY: { value: 1 },
        upZ: { value: 0 }
    };
    this._state = 'suspended';
    this._onstatechange = null;
}

BaseAudioContext.prototype = {
    constructor: BaseAudioContext,
    
    // 音频节点创建方法
    createBufferSource: function() {
        return {
            buffer: null,
            playbackRate: { value: 1 },
            detune: { value: 0 },
            loop: false,
            loopStart: 0,
            loopEnd: 0,
            onended: null,
            start: function(when, offset, duration) {},
            stop: function(when) {},
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createGain: function() {
        return {
            gain: { value: 1 },
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createOscillator: function() {
        return {
            type: 'sine',
            frequency: { value: 440 },
            detune: { value: 0 },
            onended: null,
            start: function(when) {},
            stop: function(when) {},
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createBiquadFilter: function() {
        return {
            type: 'lowpass',
            frequency: { value: 350 },
            detune: { value: 0 },
            Q: { value: 1 },
            gain: { value: 0 },
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createAnalyser: function() {
        return {
            fftSize: 2048,
            frequencyBinCount: 1024,
            minDecibels: -100,
            maxDecibels: -30,
            smoothingTimeConstant: 0.8,
            getByteFrequencyData: function(array) {},
            getByteTimeDomainData: function(array) {},
            getFloatFrequencyData: function(array) {},
            getFloatTimeDomainData: function(array) {},
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createScriptProcessor: function(bufferSize, numberOfInputChannels, numberOfOutputChannels) {
        return {
            bufferSize: bufferSize || 4096,
            onaudioprocess: null,
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createBuffer: function(numberOfChannels, length, sampleRate) {
        return {
            sampleRate: sampleRate || 44100,
            length: length,
            duration: length / (sampleRate || 44100),
            numberOfChannels: numberOfChannels || 1,
            getChannelData: function(channel) {
                return new Float32Array(length);
            },
            copyFromChannel: function(destination, channelNumber, startInChannel) {},
            copyToChannel: function(source, channelNumber, startInChannel) {}
        };
    },
    
    createMediaElementSource: function(mediaElement) {
        return {
            mediaElement: mediaElement,
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createMediaStreamSource: function(mediaStream) {
        return {
            mediaStream: mediaStream,
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createMediaStreamDestination: function() {
        return {
            stream: {
                getTracks: function() { return []; },
                getAudioTracks: function() { return []; },
                getVideoTracks: function() { return []; }
            },
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createConvolver: function() {
        return {
            buffer: null,
            normalize: true,
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createDelay: function(maxDelayTime) {
        return {
            delayTime: { value: 0 },
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createDynamicsCompressor: function() {
        return {
            threshold: { value: -24 },
            knee: { value: 30 },
            ratio: { value: 12 },
            reduction: { value: 0 },
            attack: { value: 0.003 },
            release: { value: 0.25 },
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createPanner: function() {
        return {
            panningModel: 'equalpower',
            distanceModel: 'inverse',
            positionX: { value: 0 },
            positionY: { value: 0 },
            positionZ: { value: 0 },
            orientationX: { value: 1 },
            orientationY: { value: 0 },
            orientationZ: { value: 0 },
            refDistance: { value: 1 },
            maxDistance: { value: 10000 },
            rolloffFactor: { value: 1 },
            coneInnerAngle: { value: 360 },
            coneOuterAngle: { value: 360 },
            coneOuterGain: { value: 0 },
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createStereoPanner: function() {
        return {
            pan: { value: 0 },
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createWaveShaper: function() {
        return {
            curve: null,
            oversample: 'none',
            connect: function(destination) { return destination; },
            disconnect: function() {}
        };
    },
    
    createPeriodicWave: function(real, imag, constraints) {
        return {};
    },
    
    decodeAudioData: function(audioData, successCallback, errorCallback) {
        if (successCallback) {
            setTimeout(() => {
                successCallback(this.createBuffer(1, 44100, 44100));
            }, 0);
        }
        return Promise.resolve(this.createBuffer(1, 44100, 44100));
    },
    
    suspend: function() {
        this._state = 'suspended';
        return Promise.resolve();
    },
    
    resume: function() {
        this._state = 'running';
        return Promise.resolve();
    },
    
    close: function() {
        this._state = 'closed';
        return Promise.resolve();
    }
};

// 定义只读属性
Object.defineProperties(BaseAudioContext.prototype, {
    destination: {
        get: function() {
            if (!this._destination) {
                this._destination = {
                    channelCount: 2,
                    channelCountMode: 'explicit',
                    channelInterpretation: 'speakers',
                    context: this,
                    numberOfInputs: 1,
                    numberOfOutputs: 0,
                    connect: function(destination) { return destination; },
                    disconnect: function() {}
                };
            }
            return this._destination;
        },
        enumerable: true,
        configurable: true
    },
    currentTime: {
        get: function() { return this._currentTime; },
        enumerable: true,
        configurable: true
    },
    sampleRate: {
        get: function() { return this._sampleRate; },
        enumerable: true,
        configurable: true
    },
    listener: {
        get: function() { return this._listener; },
        enumerable: true,
        configurable: true
    },
    state: {
        get: function() { return this._state; },
        enumerable: true,
        configurable: true
    },
    onstatechange: {
        get: function() { return this._onstatechange; },
        set: function(val) { this._onstatechange = val; },
        enumerable: true,
        configurable: true
    }
});

// AudioContext 构造器（继承自 BaseAudioContext）
function AudioContext(contextOptions) {
    if (!(this instanceof AudioContext)) {
        throw new TypeError("Failed to construct 'AudioContext': Please use the 'new' operator, this DOM object constructor cannot be called as a function.");
    }
    
    // 调用父类构造函数
    BaseAudioContext.call(this);
    
    this._baseLatency = 0;
    this._outputLatency = 0;
    this._contextOptions = contextOptions || {};
}

// 设置原型链继承
AudioContext.prototype = Object.create(BaseAudioContext.prototype);
AudioContext.prototype.constructor = AudioContext;

// AudioContext 特有方法
AudioContext.prototype.getOutputTimestamp = function() {
    return {
        contextTime: this._currentTime,
        performanceTime: performance.now()
    };
};

AudioContext.prototype.suspend = function() {
    return BaseAudioContext.prototype.suspend.call(this);
};

AudioContext.prototype.resume = function() {
    return BaseAudioContext.prototype.resume.call(this);
};

AudioContext.prototype.close = function() {
    return BaseAudioContext.prototype.close.call(this);
};

// 定义 AudioContext 特有属性
Object.defineProperties(AudioContext.prototype, {
    baseLatency: {
        get: function() { return this._baseLatency; },
        enumerable: true,
        configurable: true
    },
    outputLatency: {
        get: function() { return this._outputLatency; },
        enumerable: true,
        configurable: true
    }
});

// 设置构造函数名称
Object.defineProperty(BaseAudioContext, 'name', {
    value: 'BaseAudioContext',
    writable: false,
    enumerable: false,
    configurable: true
});

Object.defineProperty(AudioContext, 'name', {
    value: 'AudioContext',
    writable: false,
    enumerable: false,
    configurable: true
});

// 导出到全局
window.BaseAudioContext = BaseAudioContext;
window.AudioContext = AudioContext;
globalThis.BaseAudioContext = BaseAudioContext;
globalThis.AudioContext = AudioContext;

IS_LOG = my_origin_log