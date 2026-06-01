/*
*  作者： 柚子spider
*  时间： 2026-05-22
*  描述： Fetch 真实网络请求测试
* */

require('./env.js')

// 示例1: 获取 HTML 页面（使用 .text()）
async function getHtmlPage() {
    console.log('\n========== 示例1: 获取 HTML 页面 ==========');
    const response = await fetch('https://www.baidu.com');
    console.log('状态码:', response.status);
    console.log('Content-Type:', response.headers.get('content-type'));

    // HTML 页面应该使用 .text() 而不是 .json()
    const html = await response.text();
    console.log('HTML 长度:', html.length);
    console.log('前200个字符:', html.substring(0, 200));
}

// 示例2: 获取 JSON 数据（使用 .json()）
async function getJsonData() {
    console.log('\n========== 示例2: 获取 JSON 数据 ==========');
    const response = await fetch('https://httpbin.org/json');
    console.log('状态码:', response.status);

    // JSON API 才能使用 .json()
    const data = await response.json();
    console.log('JSON 数据:', JSON.stringify(data, null, 2).substring(0, 300));
}

// 示例3: 检查响应类型再决定处理方法
async function smartFetch() {
    console.log('\n========== 示例3: 智能处理响应 ==========');
    const response = await fetch('https://www.baidu.com');
    const contentType = response.headers.get('content-type');

    if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        console.log('JSON 数据:', data);
    } else if (contentType && contentType.includes('text/html')) {
        const html = await response.text();
        console.log('HTML 内容长度:', html.length);
    } else {
        const text = await response.text();
        console.log('文本内容:', text.substring(0, 200));
    }
}

// 运行示例
(async () => {
    await getHtmlPage();
    await getJsonData();
    await smartFetch();
})();