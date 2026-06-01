/*
*  作者： 柚子spider
*  时间： 2026-05-17
*  描述： 浏览器环境模拟模块 - document.js
* */

// ===== document原型绑定 =====
// 创建 scripts 集合，包含11个带有 src 属性的 script 元素
const scriptsObj = {};
for (let i = 0; i < 11; i++) {
    scriptsObj[i] = {
        src: '',
        getAttribute: function (arg) {
            logCall("script.getAttribute", arg);
            if (arg === "r") {
                return "m"
            }
        },
    };
}

const images = {}
for (let i = 0; i < 6; i++) {
    images[i] = {};
}

const links = {}
for (let i = 0; i < 6; i++) {
    links[i] = {
        href: '',
    };
}

const forms = {}
for (let i = 0; i < 6; i++) {
    forms[i] = {};
}

const styleSheets = {}
for (let i = 0; i < 6; i++) {
    styleSheets[i] = {
        href: '',
    };
}


document = watch(new HTMLDocument({
    ...my_document, ...{
        location: location,
        childNodes: watch(new NodeList({
            length: 2,
            0: watch(new HTMLHtmlElement({
                name: "html",
            }, null, CONSTRUCTOR_TOKEN), 'document.childNodes.0'),
            1: watch(new HTMLHeadElement({}, null, CONSTRUCTOR_TOKEN), 'document.childNodes.1')
        }, null, CONSTRUCTOR_TOKEN), 'document.childNodes'),
        all: watch(new HTMLAllCollection({
            length: 4021,
        }, null, CONSTRUCTOR_TOKEN), 'document.all'),
        documentMode: undefined,
        hidden : false,
        head: watch(new HTMLHeadElement({
            childElementCount: 78
        }, null, CONSTRUCTOR_TOKEN), 'document.head'),
        body: watch(new HTMLBodyElement({
            removeChild: function (arg) {
                logCall("document.body.removeChild", arg);
                // 调用 Node.prototype.removeChild
                return Node.prototype.removeChild.call(this, arg);
            },
        }, null, CONSTRUCTOR_TOKEN), 'document.body'),
        documentElement: watch(new HTMLHtmlElement({
            style: watch(new CSSStyleDeclaration({
                backgroundColor: "rgb(255, 255, 255)",
                color: "rgb(0, 0, 0)",
                fontFamily: "Arial, Helvetica, sans-serif",
                fontSize: "16px",
                margin: "0px",
                padding: "0px",
                textAlign: "left",
            }, null, CONSTRUCTOR_TOKEN), 'document.documentElement.style'),
        }, null, CONSTRUCTOR_TOKEN), 'document.documentElement'),
        exitFullscreen: watch(function () {
        }),
        scripts: watch(new HTMLCollection(scriptsObj, null, CONSTRUCTOR_TOKEN), 'document.scripts'),
        images: watch(new HTMLCollection(images, null, CONSTRUCTOR_TOKEN), 'document.images'),
        links: watch(new HTMLCollection(links, null, CONSTRUCTOR_TOKEN), 'Document.links'),
        forms: watch(new HTMLCollection(forms, null, CONSTRUCTOR_TOKEN), 'document.forms'),
        styleSheets: watch(new StyleSheetList(styleSheets, null, CONSTRUCTOR_TOKEN), 'document.styleSheets'),
        // 1. 获取元素系列
        getElementsByClassName: function (arg) {
            logCall("document.getElementsByClassName", arg);
            return watch(new HTMLCollection({length: 0}, null, CONSTRUCTOR_TOKEN), 'document.getElementsByClassName_result');
        },
        getElementsByName: function (arg) {
            logCall("document.getElementsByName", arg);
            return watch(new NodeList({length: 0}, null, CONSTRUCTOR_TOKEN), 'document.getElementsByName_result');
        },
        querySelectorAll: function (arg) {
            logCall("document.querySelectorAll", arg);
            return watch(new NodeList({length: 0}, null, CONSTRUCTOR_TOKEN), 'document.querySelectorAll_result');
        },
        // 2. 节点操作系列
        createTextNode: function (arg) {
            logCall("document.createTextNode", arg);
            // 简单模拟 TextNode 对象，实际你可以引入真实的 Text 构造函数
            return watch({nodeType: 3, nodeName: "#text", textContent: String(arg)}, 'document.createTextNode_result');
        },
        insertBefore: function (newNode, referenceNode) {
            logCall("document.insertBefore", newNode, referenceNode);
            return newNode; // 返回被插入的节点
        },
        replaceChild: function (newChild, oldChild) {
            logCall("document.replaceChild", newChild, oldChild);
            return oldChild; // 返回被替换的节点
        },
        importNode: function (node, deep) {
            logCall("document.importNode", node, deep);
            return node; // 模拟深浅拷贝，直接返回
        },
        createElementNS: function (ns, name) {
            logCall("document.createElementNS", ns, name);
            // 直接复用 createElement 逻辑，或者返回一个基础元素
            if (this.createElement) {
                return this.createElement(name);
            }
            return watch({nodeName: name.toUpperCase(), tagName: name.toUpperCase()}, 'createElementNS_result');
        },
        // 3. 文档流控制系列
        open: function () {
            logCall("document.open");
        },
        close: function () {
            logCall("document.close");
        },
        write: function (arg) {
            logCall("document.write", arg);
        },
        // 4. 关键指纹/状态控制
        hasFocus: function () {
            logCall("document.hasFocus");
            // 必须返回 true，脚本常以此判断页面是否正在被真实用户浏览
            return true;
        }
    }
}, null, CONSTRUCTOR_TOKEN), 'document')