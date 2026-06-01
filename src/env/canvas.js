/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： Canvas API 环境模拟 - canvas.js
*  注意：完整的 CanvasRenderingContext2D 和 WebGLRenderingContext 实现在 graphics_api.js 中
*        此文件主要负责 HTMLCanvasElement.getContext() 方法的增强
* */

// ===== HTMLCanvasElement getContext 方法增强 =====
if (typeof HTMLCanvasElement !== 'undefined' && HTMLCanvasElement.prototype) {
    const originalGetContext = HTMLCanvasElement.prototype.getContext;
    
    HTMLCanvasElement.prototype.getContext = function(contextType, contextAttributes) {
        logCall("HTMLCanvasElement.getContext", contextType, contextAttributes);
        
        if (contextType === '2d') {
            if (typeof CanvasRenderingContext2D !== 'undefined') {
                try {
                    const ctx = new CanvasRenderingContext2D(CONSTRUCTOR_TOKEN);
                    Object.defineProperty(ctx, 'canvas', {
                        value: this,
                        writable: false,
                        enumerable: true,
                        configurable: true
                    });
                    return watch(ctx, 'CanvasRenderingContext2D');
                } catch (e) {
                    console.log('[Canvas] 创建 2D 上下文失败:', e.message);
                }
            }
        } else if (contextType === 'webgl' || contextType === 'experimental-webgl') {
            if (typeof WebGLRenderingContext !== 'undefined') {
                try {
                    const gl = new WebGLRenderingContext(CONSTRUCTOR_TOKEN);
                    Object.defineProperty(gl, 'canvas', {
                        value: this,
                        writable: false,
                        enumerable: true,
                        configurable: true
                    });
                    return watch(gl, 'WebGLRenderingContext');
                } catch (e) {
                    console.log('[Canvas] 创建 WebGL 上下文失败:', e.message);
                }
            }
        }
        
        if (originalGetContext) {
            return originalGetContext.call(this, contextType, contextAttributes);
        }
        
        return null;
    };
}

// ===== 简单的 canvas 元素模拟 =====
if (typeof my_canvas === 'undefined') {
    my_canvas = {
        width: 300,
        height: 150,
        getContext: function(contextType) {
            if (contextType === '2d' && typeof CanvasRenderingContext2D !== 'undefined') {
                try {
                    return new CanvasRenderingContext2D(CONSTRUCTOR_TOKEN);
                } catch (e) {
                    return null;
                }
            }
            return null;
        },
        toDataURL: function(type, quality) {
            logCall("HTMLCanvasElement.toDataURL", type, quality);
            return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
        }
    };
}

if (typeof window !== 'undefined') {
    window.canvas = watch(my_canvas, 'canvas');
}
