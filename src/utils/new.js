#!/usr/bin/env node
/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 工具函数模块 - new.js
* */

const fs = require('fs');
const path = require('path');

// 定义颜色
const Colors = {
    GREEN: "\x1b[32m",
    BLUE: "\x1b[34m",
    YELLOW: "\x1b[33m",
    RED: "\x1b[31m",
    RESET: "\x1b[0m"
};

// 获取命令行参数
const args = process.argv.slice(2);
const siteName = args[0];

if (!siteName) {
    console.error(`${Colors.RED}请提供站点名称，例如: node new my_site${Colors.RESET}`);
    process.exit(1);
}

// 定义路径
const templateDir = path.join(__dirname, '..', 'template', 'site');
const newSiteDir = path.join(__dirname, '..', '..', 'start', siteName);

// 检查模板目录是否存在
if (!fs.existsSync(templateDir)) {
    console.error(`${Colors.RED}模板目录不存在: ${templateDir}${Colors.RESET}`);
    process.exit(1);
}

// 检查新站点目录是否已存在
if (fs.existsSync(newSiteDir)) {
    console.error(`${Colors.RED}站点目录已存在: ${newSiteDir}${Colors.RESET}`);
    process.exit(1);
}

// 创建新站点目录
console.log(`${Colors.GREEN}正在创建新站点: ${siteName}${Colors.RESET}`);
fs.mkdirSync(newSiteDir, { recursive: true });

// 复制模板文件
const files = fs.readdirSync(templateDir);
files.forEach(file => {
    const srcPath = path.join(templateDir, file);
    const destPath = path.join(newSiteDir, file);
    
    if (fs.statSync(srcPath).isFile()) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`  ${Colors.BLUE}生成文件: ${file}${Colors.RESET}`);
    }
});

console.log(`\n${Colors.GREEN}站点 ${siteName} 创建成功！${Colors.RESET}`);
console.log(`${Colors.YELLOW}位置: ${newSiteDir}${Colors.RESET}`);
console.log(`\n${Colors.BLUE}接下来您可以:${Colors.RESET}`);
console.log(`  ${Colors.GREEN}1. 编辑 start/${siteName}/env.js 配置环境参数${Colors.RESET}`);
console.log(`  ${Colors.GREEN}2. 将目标代码放入 start/${siteName}/target_code.js${Colors.RESET}`);
console.log(`  ${Colors.GREEN}3. 运行: node start/${siteName}/run.js${Colors.RESET}`);
