/*
*  作者： 柚子spider
*  时间： 2026-05-19
*  描述： Canvas & WebGL API 环境模拟 - graphics_api.js
* */
let my_origin_log = IS_LOG
IS_LOG = false;


// CanvasRenderingContext2D 构造函数
CanvasRenderingContext2D = function CanvasRenderingContext2D(token) {
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'CanvasRenderingContext2D');
    }
    
    // 初始化基本属性
    this.canvas = null;
    this.fillStyle = '#000000';
    this.strokeStyle = '#000000';
    this.font = '10px sans-serif';
    this.textAlign = 'start';
    this.textBaseline = 'alphabetic';
};

CanvasRenderingContext2D.prototype.constructor = CanvasRenderingContext2D;
Object.defineProperty(CanvasRenderingContext2D.prototype, Symbol.toStringTag, {
    value: "CanvasRenderingContext2D",
    writable: false,
    enumerable: false,
    configurable: true
});

// 定义 CanvasRenderingContext2D 的主要方法
CanvasRenderingContext2D.prototype.clearRect = function clearRect(x, y, width, height) {
    logCall("CanvasRenderingContext2D.clearRect", x, y, width, height);
};

CanvasRenderingContext2D.prototype.fillRect = function fillRect(x, y, width, height) {
    logCall("CanvasRenderingContext2D.fillRect", x, y, width, height);
};

CanvasRenderingContext2D.prototype.strokeRect = function strokeRect(x, y, width, height) {
    logCall("CanvasRenderingContext2D.strokeRect", x, y, width, height);
};

CanvasRenderingContext2D.prototype.fillText = function fillText(text, x, y, maxWidth) {
    logCall("CanvasRenderingContext2D.fillText", text, x, y, maxWidth);
};

CanvasRenderingContext2D.prototype.strokeText = function strokeText(text, x, y, maxWidth) {
    logCall("CanvasRenderingContext2D.strokeText", text, x, y, maxWidth);
};

CanvasRenderingContext2D.prototype.beginPath = function beginPath() {
    logCall("CanvasRenderingContext2D.beginPath");
};

CanvasRenderingContext2D.prototype.moveTo = function moveTo(x, y) {
    logCall("CanvasRenderingContext2D.moveTo", x, y);
};

CanvasRenderingContext2D.prototype.lineTo = function lineTo(x, y) {
    logCall("CanvasRenderingContext2D.lineTo", x, y);
};

CanvasRenderingContext2D.prototype.bezierCurveTo = function bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y) {
    logCall("CanvasRenderingContext2D.bezierCurveTo", cp1x, cp1y, cp2x, cp2y, x, y);
};

CanvasRenderingContext2D.prototype.quadraticCurveTo = function quadraticCurveTo(cpx, cpy, x, y) {
    logCall("CanvasRenderingContext2D.quadraticCurveTo", cpx, cpy, x, y);
};

CanvasRenderingContext2D.prototype.arc = function arc(x, y, radius, startAngle, endAngle, anticlockwise) {
    logCall("CanvasRenderingContext2D.arc", x, y, radius, startAngle, endAngle, anticlockwise);
};

CanvasRenderingContext2D.prototype.closePath = function closePath() {
    logCall("CanvasRenderingContext2D.closePath");
};

CanvasRenderingContext2D.prototype.fill = function fill(fillRule) {
    logCall("CanvasRenderingContext2D.fill", fillRule);
};

CanvasRenderingContext2D.prototype.stroke = function stroke() {
    logCall("CanvasRenderingContext2D.stroke");
};

CanvasRenderingContext2D.prototype.clip = function clip(fillRule) {
    logCall("CanvasRenderingContext2D.clip", fillRule);
};

CanvasRenderingContext2D.prototype.measureText = function measureText(text) {
    logCall("CanvasRenderingContext2D.measureText", text);
    // 返回一个包含宽度的文本度量对象
    return {
        width: text.length * 6, // 简单估算
        actualBoundingBoxLeft: 0,
        actualBoundingBoxRight: text.length * 6,
        actualBoundingBoxAscent: 0,
        actualBoundingBoxDescent: 0,
        emHeightAscent: 0,
        emHeightDescent: 0,
        hangingBaseline: 0,
        alphabeticBaseline: 0,
        ideographicBaseline: 0
    };
};

CanvasRenderingContext2D.prototype.getImageData = function getImageData(sx, sy, sw, sh) {
    logCall("CanvasRenderingContext2D.getImageData", sx, sy, sw, sh);
    // 返回一个简单的 ImageData 对象
    return {
        width: sw,
        height: sh,
        data: new Uint8ClampedArray(sw * sh * 4) // RGBA
    };
};

CanvasRenderingContext2D.prototype.putImageData = function putImageData(imagedata, dx, dy, dirtyX, dirtyY, dirtyWidth, dirtyHeight) {
    logCall("CanvasRenderingContext2D.putImageData", imagedata, dx, dy, dirtyX, dirtyY, dirtyWidth, dirtyHeight);
};

CanvasRenderingContext2D.prototype.createLinearGradient = function createLinearGradient(x0, y0, x1, y1) {
    logCall("CanvasRenderingContext2D.createLinearGradient", x0, y0, x1, y1);
    return {
        addColorStop: function(offset, color) {
            logCall("CanvasGradient.addColorStop", offset, color);
        }
    };
};

CanvasRenderingContext2D.prototype.createRadialGradient = function createRadialGradient(x0, y0, r0, x1, y1, r1) {
    logCall("CanvasRenderingContext2D.createRadialGradient", x0, y0, r0, x1, y1, r1);
    return {
        addColorStop: function(offset, color) {
            logCall("CanvasGradient.addColorStop", offset, color);
        }
    };
};

CanvasRenderingContext2D.prototype.createPattern = function createPattern(image, repetition) {
    logCall("CanvasRenderingContext2D.createPattern", image, repetition);
    return {};
};

CanvasRenderingContext2D.prototype.save = function save() {
    logCall("CanvasRenderingContext2D.save");
};

CanvasRenderingContext2D.prototype.restore = function restore() {
    logCall("CanvasRenderingContext2D.restore");
};

CanvasRenderingContext2D.prototype.translate = function translate(x, y) {
    logCall("CanvasRenderingContext2D.translate", x, y);
};

CanvasRenderingContext2D.prototype.rotate = function rotate(angle) {
    logCall("CanvasRenderingContext2D.rotate", angle);
};

CanvasRenderingContext2D.prototype.scale = function scale(x, y) {
    logCall("CanvasRenderingContext2D.scale", x, y);
};

CanvasRenderingContext2D.prototype.transform = function transform(a, b, c, d, e, f) {
    logCall("CanvasRenderingContext2D.transform", a, b, c, d, e, f);
};

CanvasRenderingContext2D.prototype.setTransform = function setTransform(a, b, c, d, e, f) {
    logCall("CanvasRenderingContext2D.setTransform", a, b, c, d, e, f);
};

CanvasRenderingContext2D.prototype.resetTransform = function resetTransform() {
    logCall("CanvasRenderingContext2D.resetTransform");
};

CanvasRenderingContext2D.prototype.isPointInPath = function isPointInPath(x, y, fillRule) {
    logCall("CanvasRenderingContext2D.isPointInPath", x, y, fillRule);
    return false;
};

CanvasRenderingContext2D.prototype.isPointInStroke = function isPointInStroke(x, y) {
    logCall("CanvasRenderingContext2D.isPointInStroke", x, y);
    return false;
};

CanvasRenderingContext2D.prototype.arcTo = function arcTo(x1, y1, x2, y2, radius) {
    logCall("CanvasRenderingContext2D.arcTo", x1, y1, x2, y2, radius);
};

CanvasRenderingContext2D.prototype.rect = function rect(x, y, width, height) {
    logCall("CanvasRenderingContext2D.rect", x, y, width, height);
};

CanvasRenderingContext2D.prototype.ellipse = function ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle, anticlockwise) {
    logCall("CanvasRenderingContext2D.ellipse", x, y, radiusX, radiusY, rotation, startAngle, endAngle, anticlockwise);
};

CanvasRenderingContext2D.prototype.drawImage = function drawImage(image, dx, dy, dw, dh) {
    logCall("CanvasRenderingContext2D.drawImage", image, dx, dy, dw, dh);
};

// 导出到全局
if (typeof window !== 'undefined') {
    window.CanvasRenderingContext2D = CanvasRenderingContext2D;
}

// ==========================================
// WebGLRenderingContext
// ==========================================

// WebGLRenderingContext 构造函数
WebGLRenderingContext = function WebGLRenderingContext(token) {
    if (token !== CONSTRUCTOR_TOKEN) {
        throw new TypeError("Illegal constructor");
    }
    if (typeof registerInstance === 'function') {
        registerInstance(this, 'WebGLRenderingContext');
    }
    
    // 初始化基本属性
    this.canvas = null;
    this.drawingBufferWidth = 300;
    this.drawingBufferHeight = 150;
};

WebGLRenderingContext.prototype.constructor = WebGLRenderingContext;

Object.defineProperty(WebGLRenderingContext.prototype, Symbol.toStringTag, {
    value: "WebGLRenderingContext",
    writable: false,
    enumerable: false,
    configurable: true
});

// WebGL 常量（静态属性）
WebGLRenderingContext.DEPTH_BUFFER_BIT = 256;
WebGLRenderingContext.STENCIL_BUFFER_BIT = 1024;
WebGLRenderingContext.COLOR_BUFFER_BIT = 16384;
WebGLRenderingContext.POINTS = 0;
WebGLRenderingContext.LINES = 1;
WebGLRenderingContext.LINE_LOOP = 2;
WebGLRenderingContext.LINE_STRIP = 3;
WebGLRenderingContext.TRIANGLES = 4;
WebGLRenderingContext.TRIANGLE_STRIP = 5;
WebGLRenderingContext.TRIANGLE_FAN = 6;
WebGLRenderingContext.ZERO = 0;
WebGLRenderingContext.ONE = 1;
WebGLRenderingContext.SRC_COLOR = 768;
WebGLRenderingContext.ONE_MINUS_SRC_COLOR = 769;
WebGLRenderingContext.SRC_ALPHA = 770;
WebGLRenderingContext.ONE_MINUS_SRC_ALPHA = 771;
WebGLRenderingContext.DST_ALPHA = 772;
WebGLRenderingContext.ONE_MINUS_DST_ALPHA = 773;
WebGLRenderingContext.DST_COLOR = 774;
WebGLRenderingContext.ONE_MINUS_DST_COLOR = 775;
WebGLRenderingContext.SRC_ALPHA_SATURATE = 776;
WebGLRenderingContext.FUNC_ADD = 32774;
WebGLRenderingContext.BLEND_EQUATION = 32777;
WebGLRenderingContext.BLEND_EQUATION_RGB = 32777;
WebGLRenderingContext.BLEND_EQUATION_ALPHA = 34896;
WebGLRenderingContext.FUNC_SUBTRACT = 32778;
WebGLRenderingContext.FUNC_REVERSE_SUBTRACT = 32779;
WebGLRenderingContext.BLEND_DST_RGB = 32968;
WebGLRenderingContext.BLEND_SRC_RGB = 32969;
WebGLRenderingContext.BLEND_DST_ALPHA = 32970;
WebGLRenderingContext.BLEND_SRC_ALPHA = 32971;
WebGLRenderingContext.CONSTANT_COLOR = 32769;
WebGLRenderingContext.ONE_MINUS_CONSTANT_COLOR = 32770;
WebGLRenderingContext.CONSTANT_ALPHA = 32771;
WebGLRenderingContext.ONE_MINUS_CONSTANT_ALPHA = 32772;
WebGLRenderingContext.BLEND_COLOR = 32773;
WebGLRenderingContext.ARRAY_BUFFER = 34962;
WebGLRenderingContext.ELEMENT_ARRAY_BUFFER = 34963;
WebGLRenderingContext.ARRAY_BUFFER_BINDING = 34964;
WebGLRenderingContext.ELEMENT_ARRAY_BUFFER_BINDING = 34965;
WebGLRenderingContext.STREAM_DRAW = 35040;
WebGLRenderingContext.STATIC_DRAW = 35044;
WebGLRenderingContext.DYNAMIC_DRAW = 35048;
WebGLRenderingContext.BUFFER_SIZE = 34660;
WebGLRenderingContext.BUFFER_USAGE = 34661;
WebGLRenderingContext.CURRENT_VERTEX_ATTRIB = 34342;
WebGLRenderingContext.FRONT = 1028;
WebGLRenderingContext.BACK = 1029;
WebGLRenderingContext.FRONT_AND_BACK = 1032;
WebGLRenderingContext.CULL_FACE = 2884;
WebGLRenderingContext.BLEND = 3042;
WebGLRenderingContext.DITHER = 3024;
WebGLRenderingContext.STENCIL_TEST = 2960;
WebGLRenderingContext.DEPTH_TEST = 2929;
WebGLRenderingContext.SCISSOR_TEST = 3089;
WebGLRenderingContext.POLYGON_OFFSET_FILL = 32823;
WebGLRenderingContext.SAMPLE_ALPHA_TO_COVERAGE = 32926;
WebGLRenderingContext.SAMPLE_COVERAGE = 32928;
WebGLRenderingContext.NO_ERROR = 0;
WebGLRenderingContext.INVALID_ENUM = 1280;
WebGLRenderingContext.INVALID_VALUE = 1281;
WebGLRenderingContext.INVALID_OPERATION = 1282;
WebGLRenderingContext.OUT_OF_MEMORY = 1285;
WebGLRenderingContext.CW = 2304;
WebGLRenderingContext.CCW = 2305;
WebGLRenderingContext.LINE_WIDTH = 2849;
WebGLRenderingContext.ALIASED_POINT_SIZE_RANGE = 33901;
WebGLRenderingContext.ALIASED_LINE_WIDTH_RANGE = 33902;
WebGLRenderingContext.CULL_FACE_MODE = 2885;
WebGLRenderingContext.FRONT_FACE = 2886;
WebGLRenderingContext.DEPTH_RANGE = 2928;
WebGLRenderingContext.DEPTH_WRITEMASK = 2930;
WebGLRenderingContext.DEPTH_CLEAR_VALUE = 2931;
WebGLRenderingContext.DEPTH_FUNC = 2932;
WebGLRenderingContext.STENCIL_CLEAR_VALUE = 2961;
WebGLRenderingContext.STENCIL_FUNC = 2962;
WebGLRenderingContext.STENCIL_FAIL = 2964;
WebGLRenderingContext.STENCIL_PASS_DEPTH_FAIL = 2965;
WebGLRenderingContext.STENCIL_PASS_DEPTH_PASS = 2966;
WebGLRenderingContext.STENCIL_REF = 2967;
WebGLRenderingContext.STENCIL_VALUE_MASK = 2968;
WebGLRenderingContext.STENCIL_WRITEMASK = 2969;
WebGLRenderingContext.STENCIL_BACK_FUNC = 34816;
WebGLRenderingContext.STENCIL_BACK_FAIL = 34817;
WebGLRenderingContext.STENCIL_BACK_PASS_DEPTH_FAIL = 34818;
WebGLRenderingContext.STENCIL_BACK_PASS_DEPTH_PASS = 34819;
WebGLRenderingContext.STENCIL_BACK_REF = 36003;
WebGLRenderingContext.STENCIL_BACK_VALUE_MASK = 36004;
WebGLRenderingContext.STENCIL_BACK_WRITEMASK = 36005;
WebGLRenderingContext.VIEWPORT = 2978;
WebGLRenderingContext.SCISSOR_BOX = 3088;
WebGLRenderingContext.COLOR_CLEAR_VALUE = 3106;
WebGLRenderingContext.COLOR_WRITEMASK = 3107;
WebGLRenderingContext.UNPACK_ALIGNMENT = 3317;
WebGLRenderingContext.PACK_ALIGNMENT = 3333;
WebGLRenderingContext.MAX_TEXTURE_SIZE = 3379;
WebGLRenderingContext.MAX_VIEWPORT_DIMS = 3386;
WebGLRenderingContext.SUBPIXEL_BITS = 3408;
WebGLRenderingContext.RED_BITS = 3410;
WebGLRenderingContext.GREEN_BITS = 3411;
WebGLRenderingContext.BLUE_BITS = 3412;
WebGLRenderingContext.ALPHA_BITS = 3413;
WebGLRenderingContext.DEPTH_BITS = 3414;
WebGLRenderingContext.STENCIL_BITS = 3415;
WebGLRenderingContext.POLYGON_OFFSET_UNITS = 10752;
WebGLRenderingContext.POLYGON_OFFSET_FACTOR = 32824;
WebGLRenderingContext.TEXTURE_BINDING_2D = 32873;
WebGLRenderingContext.SAMPLE_BUFFERS = 32936;
WebGLRenderingContext.SAMPLES = 32937;
WebGLRenderingContext.SAMPLE_COVERAGE_VALUE = 32938;
WebGLRenderingContext.SAMPLE_COVERAGE_INVERT = 32939;
WebGLRenderingContext.COMPRESSED_TEXTURE_FORMATS = 34467;
WebGLRenderingContext.VENDOR = 7936;
WebGLRenderingContext.RENDERER = 7937;
WebGLRenderingContext.VERSION = 7938;
WebGLRenderingContext.IMPLEMENTATION_COLOR_READ_TYPE = 35738;
WebGLRenderingContext.IMPLEMENTATION_COLOR_READ_FORMAT = 35739;
WebGLRenderingContext.BROWSER_DEFAULT_WEBGL = 37444;
WebGLRenderingContext.HIGH_INT = 36341;
WebGLRenderingContext.MEDIUM_INT = 36340;
WebGLRenderingContext.LOW_INT = 36339;
WebGLRenderingContext.HIGH_FLOAT = 36338;
WebGLRenderingContext.MEDIUM_FLOAT = 36337;
WebGLRenderingContext.LOW_FLOAT = 36336;
WebGLRenderingContext.SHADER_COMPILER = 35724;
WebGLRenderingContext.NUM_COMPRESSED_TEXTURE_FORMATS = 34476;
WebGLRenderingContext.MAX_VERTEX_ATTRIBS = 34921;
WebGLRenderingContext.MAX_VERTEX_UNIFORM_VECTORS = 36347;
WebGLRenderingContext.MAX_VARYING_VECTORS = 36348;
WebGLRenderingContext.MAX_COMBINED_TEXTURE_IMAGE_UNITS = 35661;
WebGLRenderingContext.MAX_VERTEX_TEXTURE_IMAGE_UNITS = 35660;
WebGLRenderingContext.MAX_TEXTURE_IMAGE_UNITS = 34930;
WebGLRenderingContext.MAX_FRAGMENT_UNIFORM_VECTORS = 36349;
WebGLRenderingContext.SHADER_TYPE = 35663;
WebGLRenderingContext.DELETE_STATUS = 35712;
WebGLRenderingContext.LINK_STATUS = 35714;
WebGLRenderingContext.VALIDATE_STATUS = 35715;
WebGLRenderingContext.ATTACHED_SHADERS = 35717;
WebGLRenderingContext.ACTIVE_ATTRIBUTES = 35721;
WebGLRenderingContext.ACTIVE_UNIFORMS = 35718;
WebGLRenderingContext.MAX_VERTEX_TEXTURE_IMAGE_UNITS = 35660;
WebGLRenderingContext.MAX_TEXTURE_IMAGE_UNITS = 34930;
WebGLRenderingContext.MAX_FRAGMENT_UNIFORM_VECTORS = 36349;
WebGLRenderingContext.UNPACK_FLIP_Y_WEBGL = 37440;
WebGLRenderingContext.UNPACK_PREMULTIPLY_ALPHA_WEBGL = 37441;
WebGLRenderingContext.CONTEXT_LOST_WEBGL = 37442;
WebGLRenderingContext.UNPACK_COLORSPACE_CONVERSION_WEBGL = 37443;
WebGLRenderingContext.BROWSER_DEFAULT_WEBGL = 37444;

// WebGL 顶点着色器和片段着色器常量
WebGLRenderingContext.VERTEX_SHADER = 35633;
WebGLRenderingContext.FRAGMENT_SHADER = 35632;

// WebGL 方法定义
WebGLRenderingContext.prototype.getActiveAttrib = function getActiveAttrib(program, index) {
    logCall("WebGLRenderingContext.getActiveAttrib", program, index);
    return null;
};

WebGLRenderingContext.prototype.getActiveUniform = function getActiveUniform(program, index) {
    logCall("WebGLRenderingContext.getActiveUniform", program, index);
    return null;
};

WebGLRenderingContext.prototype.getAttachedShaders = function getAttachedShaders(program) {
    logCall("WebGLRenderingContext.getAttachedShaders", program);
    return [];
};

WebGLRenderingContext.prototype.getAttribLocation = function getAttribLocation(program, name) {
    logCall("WebGLRenderingContext.getAttribLocation", program, name);
    return -1;
};

WebGLRenderingContext.prototype.bindAttribLocation = function bindAttribLocation(program, index, name) {
    logCall("WebGLRenderingContext.bindAttribLocation", program, index, name);
};

WebGLRenderingContext.prototype.compileShader = function compileShader(shader) {
    logCall("WebGLRenderingContext.compileShader", shader);
};

WebGLRenderingContext.prototype.createProgram = function createProgram() {
    logCall("WebGLRenderingContext.createProgram");
    return {};
};

WebGLRenderingContext.prototype.createShader = function createShader(type) {
    logCall("WebGLRenderingContext.createShader", type);
    return {};
};

WebGLRenderingContext.prototype.deleteProgram = function deleteProgram(program) {
    logCall("WebGLRenderingContext.deleteProgram", program);
};

WebGLRenderingContext.prototype.deleteShader = function deleteShader(shader) {
    logCall("WebGLRenderingContext.deleteShader", shader);
};

WebGLRenderingContext.prototype.detachShader = function detachShader(program, shader) {
    logCall("WebGLRenderingContext.detachShader", program, shader);
};

WebGLRenderingContext.prototype.linkProgram = function linkProgram(program) {
    logCall("WebGLRenderingContext.linkProgram", program);
};

WebGLRenderingContext.prototype.shaderSource = function shaderSource(shader, source) {
    logCall("WebGLRenderingContext.shaderSource", shader, source);
};

WebGLRenderingContext.prototype.useProgram = function useProgram(program) {
    logCall("WebGLRenderingContext.useProgram", program);
};

WebGLRenderingContext.prototype.validateProgram = function validateProgram(program) {
    logCall("WebGLRenderingContext.validateProgram", program);
};

WebGLRenderingContext.prototype.getContextAttributes = function getContextAttributes() {
    logCall("WebGLRenderingContext.getContextAttributes");
    return {
        alpha: true,
        antialias: true,
        depth: true,
        failIfMajorPerformanceCaveat: false,
        powerPreference: "default",
        premultipliedAlpha: true,
        preserveDrawingBuffer: false,
        stencil: false
    };
};

WebGLRenderingContext.prototype.isContextLost = function isContextLost() {
    logCall("WebGLRenderingContext.isContextLost");
    return false;
};

WebGLRenderingContext.prototype.getSupportedExtensions = function getSupportedExtensions() {
    logCall("WebGLRenderingContext.getSupportedExtensions");
    return [];
};

WebGLRenderingContext.prototype.getExtension = function getExtension(name) {
    logCall("WebGLRenderingContext.getExtension", name);
    if (name === "WEBGL_debug_renderer_info") {
        return watch({
            UNMASKED_VENDOR_WEBGL: "WebKit",
            UNMASKED_RENDERER_WEBGL: "WebKit WebGL"
        },'WebGLRenderingContext_getExtension_WEBGL_debug_renderer_info');
    }
    return null;
};

WebGLRenderingContext.prototype.getUniformLocation = function getUniformLocation(program, name) {
    logCall("WebGLRenderingContext.getUniformLocation", program, name);
    return {};
};

WebGLRenderingContext.prototype.uniform1f = function uniform1f(location, x) {
    logCall("WebGLRenderingContext.uniform1f", location, x);
};

WebGLRenderingContext.prototype.uniform1fv = function uniform1fv(location, v) {
    logCall("WebGLRenderingContext.uniform1fv", location, v);
};

WebGLRenderingContext.prototype.uniform1i = function uniform1i(location, x) {
    logCall("WebGLRenderingContext.uniform1i", location, x);
};

WebGLRenderingContext.prototype.uniform2f = function uniform2f(location, x, y) {
    logCall("WebGLRenderingContext.uniform2f", location, x, y);
};

WebGLRenderingContext.prototype.uniform2i = function uniform2i(location, x, y) {
    logCall("WebGLRenderingContext.uniform2i", location, x, y);
};

WebGLRenderingContext.prototype.uniform3f = function uniform3f(location, x, y, z) {
    logCall("WebGLRenderingContext.uniform3f", location, x, y, z);
};

WebGLRenderingContext.prototype.uniform4f = function uniform4f(location, x, y, z, w) {
    logCall("WebGLRenderingContext.uniform4f", location, x, y, z, w);
};

WebGLRenderingContext.prototype.vertexAttribPointer = function vertexAttribPointer(index, size, type, normalized, stride, offset) {
    logCall("WebGLRenderingContext.vertexAttribPointer", index, size, type, normalized, stride, offset);
};

WebGLRenderingContext.prototype.enableVertexAttribArray = function enableVertexAttribArray(index) {
    logCall("WebGLRenderingContext.enableVertexAttribArray", index);
};

WebGLRenderingContext.prototype.disableVertexAttribArray = function disableVertexAttribArray(index) {
    logCall("WebGLRenderingContext.disableVertexAttribArray", index);
};

WebGLRenderingContext.prototype.bufferData = function bufferData(target, data, usage) {
    logCall("WebGLRenderingContext.bufferData", target, data, usage);
};

WebGLRenderingContext.prototype.bufferSubData = function bufferSubData(target, offset, data) {
    logCall("WebGLRenderingContext.bufferSubData", target, offset, data);
};

WebGLRenderingContext.prototype.drawArrays = function drawArrays(mode, first, count) {
    logCall("WebGLRenderingContext.drawArrays", mode, first, count);
};

WebGLRenderingContext.prototype.drawElements = function drawElements(mode, count, type, offset) {
    logCall("WebGLRenderingContext.drawElements", mode, count, type, offset);
};

WebGLRenderingContext.prototype.enable = function enable(cap) {
    logCall("WebGLRenderingContext.enable", cap);
};

WebGLRenderingContext.prototype.disable = function disable(cap) {
    logCall("WebGLRenderingContext.disable", cap);
};

WebGLRenderingContext.prototype.getParameter = function getParameter(pname) {
    logCall("WebGLRenderingContext.getParameter", pname);
    // 简单返回一些默认值
    switch(pname) {
        case WebGLRenderingContext.VERSION:
            return "WebGL 1.0";
        case WebGLRenderingContext.VENDOR:
            return "WebKit";
        case WebGLRenderingContext.RENDERER:
            return "WebKit WebGL";
        case WebGLRenderingContext.MAX_TEXTURE_SIZE:
            return 16384;
        case WebGLRenderingContext.MAX_VIEWPORT_DIMS:
            return new Int32Array([16384, 16384]);
        default:
            // 对于未知参数,返回 null 而不是 undefined,避免后续操作出错
            return null;
    }
};

WebGLRenderingContext.prototype.getError = function getError() {
    logCall("WebGLRenderingContext.getError");
    return WebGLRenderingContext.NO_ERROR;
};

// 导出到全局
if (typeof window !== 'undefined') {
    window.WebGLRenderingContext = WebGLRenderingContext;
}

IS_LOG = my_origin_log;