/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 核心功能模块 - Error_Stack.js.js
* */

function MY_Hook_Error_Stack(){
    if(!Hook_Error_Stack){
        return;
    }
    // 拦截 V8 引擎的错误堆栈格式化过程
    const originalPrepareStackTrace = Error.prepareStackTrace;

    Error.prepareStackTrace = function(error, structuredStackTrace) {
        // 调用原本的格式化，得到原始字符串
        let stackStr = originalPrepareStackTrace ?
                       originalPrepareStackTrace(error, structuredStackTrace) :
                       error.toString();

        if (!stackStr) {
            // 自己组装默认格式
            stackStr = error.name + ": " + error.message;
            structuredStackTrace.forEach(frame => {
                stackStr += `\n    at ${frame.toString()}`;
            });
        }

        // 【核心清洗逻辑】：把包含你本地路径和 Node 内置路径的行全部过滤掉！
        const cleanLines = stackStr.split('\n').filter(line => {
            // 过滤 Node.js 内部堆栈
            if (line.includes('node:internal')) return false;
            // 过滤你的本地项目路径 (注意将反斜杠和你的路径名替换成你实际的)
            if (line.includes('Youzi-Mask') || line.includes('pythonspider')) return false;
            // 过滤 vm 模块环境
            if (line.includes('vm.js')) return false;
            return true;
        });

        // 如果清洗后没剩多少东西了，伪造一个类似浏览器的假堆栈兜底
        if (cleanLines.length <= 1) {
            cleanLines.push('    at <anonymous>:1:15');
        }

        return cleanLines.join('\n');
    };
}
MY_Hook_Error_Stack();