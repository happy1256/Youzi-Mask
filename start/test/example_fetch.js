/*
*  作者： 柚子spider
*  时间： 2026-05-22
*  描述： Fetch 真实网络请求使用示例
* */

require('./env.js')

// 示例1: 简单的 GET 请求
async function example1() {
    console.log('\n========== 示例1: GET 请求 ==========');
    const response = await fetch('https://httpbin.org/get?name=test');
    const data = await response.json();
    console.log('响应:', data);
}

// 示例2: POST 请求发送 JSON
async function example2() {
    console.log('\n========== 示例2: POST 请求 ==========');
    const response = await fetch('https://httpbin.org/post', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            username: 'youzi',
            password: '123456'
        })
    });
    const data = await response.json();
    console.log('响应:', data.json);
}

// 示例3: 带 Cookie 的请求
async function example3() {
    console.log('\n========== 示例3: 带 Cookie 的请求 ==========');
    const response = await fetch('https://httpbin.org/cookies', {
        headers: {
            'Cookie': 'session=abc123; token=xyz789'
        }
    });
    const data = await response.json();
    console.log('Cookies:', data.cookies);
}

// 示例4: 获取文本内容
async function example4() {
    console.log('\n========== 示例4: 获取文本 ==========');
    const response = await fetch('https://httpbin.org/robots.txt');
    const text = await response.text();
    console.log('文本内容:', text);
}

// 示例5: 使用 Headers 对象
async function example5() {
    console.log('\n========== 示例5: 使用 Headers 对象 ==========');
    const headers = new Headers({
        'Authorization': 'Bearer my-token',
        'X-Custom-Header': 'custom-value'
    });
    
    headers.append('Accept', 'application/json');
    
    const response = await fetch('https://httpbin.org/headers', {
        headers: headers
    });
    const data = await response.json();
    console.log('发送的 Headers:', data.headers);
}

// 示例6: 错误处理
async function example6() {
    console.log('\n========== 示例6: 错误处理 ==========');
    try {
        const response = await fetch('https://httpbin.org/status/404');
        console.log('状态码:', response.status);
        if (!response.ok) {
            console.log('请求失败:', response.statusText);
        }
    } catch (error) {
        console.log('捕获错误:', error.message);
    }
}

// 运行所有示例
async function runExamples() {
    console.log('\n========================================');
    console.log('Fetch 真实网络请求使用示例');
    console.log('========================================\n');
    
    await example1();
    await example2();
    await example3();
    await example4();
    await example5();
    await example6();
    
    console.log('\n========================================');
    console.log('所有示例执行完成');
    console.log('========================================\n');
}

runExamples().catch(err => {
    console.error('执行错误:', err);
});
