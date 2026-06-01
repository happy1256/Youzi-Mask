# Youzi-Mask 🎭

[中文文档](./README.md)

> A Node.js runtime framework for JavaScript reverse engineering, browser environment simulation, fingerprint completion, and signature API wrapping.

Youzi-Mask has a very direct goal: move key browser runtime behavior into Node.js so target JavaScript can run locally, be debugged locally, and be exposed as a local service. It is suitable for handling signature parameters, encrypted parameters, cookies, request headers, risk-control fields, and other logic that depends on browser runtime behavior.

> This project is intended only for learning, research, debugging, and legally authorized scenarios. Do not use it for unauthorized access, bypassing restrictions, attacks, or violating the terms of any target service.

---

## ✨ Project Highlights

- 🧩 **Environment completion friendly**: built-in support for common browser objects such as `window`, `document`, `navigator`, `location`, `screen`, `storage`, `fetch`, `xhr`, `canvas`, `WebGL`, and `WebRTC`.
- 🕵️ **Fingerprint evasion assistance**: supports prototype chains, constructors, property descriptors, `Symbol.toStringTag`, `Function.prototype.toString`, and other browser-like details.
- 🔍 **Observable access traces**: uses Proxy-based tracing to show which fields target code reads, making it easier to locate missing environment data and `undefined` sources.
- 🚀 **Site-based template management**: each target site is isolated under `start/site_name`, keeping environment data, target code, runtime entry, and Python examples separated.
- 🌐 **Local service wrapping**: exposes `get_info` as an HTTP API for Python, Go, Java, or other collectors.
- 🔐 **Built-in crypto helpers**: integrates `crypto-js`, `jsencrypt`, and Node.js `crypto` for MD5, SHA, AES, RSA, BASE64, and related workflows.
- 🛠️ **Debug-to-service workflow**: the same `run.js` can be used for local debugging first and then switched into a local signature service.

---

## ⚡ Quick Start

### 1. Install dependencies 📦

```bash
npm install
```

### 2. Create a site template 🧱

```bash
npm run new my_site
```

Generated structure:

```text
start/my_site/
  env.js
  target_code.js
  run.js
  main.py
```

### 3. Capture browser environment data 🧲

Open the target page and run the environment capture script from `utils/grab.js` in the browser console.

Put the captured output into:

```text
start/my_site/env.js
```

Common data to complete:

- `my_document`
- `my_navigator`
- `my_location`
- `my_history`
- `my_screen`
- `my_window`
- `my_localStorage`
- `my_sessionStorage`
- site-specific global variables
- security product tracking variables

### 4. Add target code 🎯

Put the target JavaScript into:

```text
start/my_site/target_code.js
```

It is recommended to expose the final callable capability on `window`:

```js
window.youzi = function () {
  return 'result';
};
```

### 5. Write the runtime entry 🏃

Use `start/my_site/run.js` to assemble the environment, target code, and unified output:

```js
IS_LOG = true;
IS_OPEN_SERVER = false;

require('./env.js');
require('./target_code.js');

function get_info() {
  return window.youzi();
}

console.log(get_info());

module.exports = {
  get_info
};

require('../../src/server/1_index');
```

Run it:

```bash
node start/my_site/run.js
```

### 6. Enable the HTTP service 🌐

If Python or another program needs to call it, change the setting in `run.js`:

```js
IS_OPEN_SERVER = true;
```

Run again:

```bash
node start/my_site/run.js
```

Default routes:

```text
GET  /get_info
POST /get_info
GET  /get_info_async
POST /get_info_async
```

Default address:

```text
http://127.0.0.1:3000
```

---

## 🧭 Project Structure

```text
Youzi-Mask/
├── config/
│   └── env.config.js              # Global switches and debug configuration
├── src/
│   ├── core/                      # Core runtime capabilities
│   ├── env/                       # Browser environment simulation layer
│   ├── js_hook/                   # JS Hook helpers
│   ├── server/                    # Local HTTP service
│   ├── template/site/             # New site template
│   ├── utils/                     # Utilities
│   └── v8_hook/                   # V8-related hook capability
├── start/
│   ├── test/                      # Test examples
│   ├── cf/                        # Site example
│   ├── douyin_a_b/                # Site example
│   ├── pdd/                       # Site example
│   ├── ths/                       # Site example
│   ├── xhs/                       # Site example
│   └── yuanyuanxue10/             # Site example
├── utils/
│   ├── grab.js                    # Browser environment capture script
│   └── killport.ps1               # Windows port helper script
├── package.json
├── README.md
└── README_EN.md
```

---

## 🧠 Runtime Model

Youzi-Mask can be understood as a five-layer flow:

```text
Caller
  ↓
run.js: unified entry, defines get_info
  ↓
env.js: injects browser environment data
  ↓
target_code.js: runs the target JavaScript
  ↓
src/env + src/core: provides browser objects, prototype chains, toString protection, Proxy tracing, network, and crypto capabilities
```

At runtime, focus on three things:

1. **Whether the environment looks like a browser**: required objects, fields, and prototype relationships must exist.
2. **Whether the call chain is stable**: target code should reliably reach the signature, encryption, or parameter generation logic.
3. **Whether the result is reusable**: final output should go through `get_info`, usable for both local debugging and service calls.

---

## 🔧 Core Capabilities

### 1. Browser environment simulation 🪟

The framework simulates common browser objects in Node.js so target code depending on browser context can run locally.

Main coverage:

- `window`
- `document`
- `location`
- `navigator`
- `history`
- `screen`
- `XMLHttpRequest`
- `WebSocket`
- `fetch`
- `Headers`
- `Request`
- `Response`
- `localStorage`
- `sessionStorage`
- `canvas`
- `WebGL`
- `WebRTC`
- `AudioContext`
- `performance`
- `setTimeout` / `setInterval`
- common HTML Element constructors
- common prototype chains and property descriptors

This is useful for environment checks, fingerprint reads, DOM dependencies, and browser API dependencies.

### 2. Prototype chain and constructor simulation 🧬

Many detection routines do not stop at checking whether a field exists. They also inspect constructors, prototypes, descriptors, and invocation behavior.

Key support:

- constructor name spoofing
- `Illegal constructor` behavior simulation
- `Illegal invocation` behavior simulation
- prototype inheritance simulation
- `Symbol.toStringTag` simulation
- property descriptor control
- getter / setter behavior control
- instance validity checks

This reduces the risk of looking unlike a real browser environment.

### 3. `toString` protection 🪞

Many risk-control scripts check whether functions look native:

```js
Function.prototype.toString.call(window.fetch)
```

The framework makes common simulated functions return browser-like native output:

```js
function fetch() { [native code] }
```

This helps reduce detection based on function source strings.

### 4. Proxy tracing and environment completion 🔍

The hardest part of environment completion is knowing what is missing. The framework includes Proxy-based tracing to observe target-code access paths.

Typical use cases:

- find missing browser properties
- locate `undefined` sources
- observe which fingerprint fields are read
- complete objects such as `navigator`, `document`, and `screen`
- trace environment detection paths

During early debugging, it is recommended to only print `undefined` accesses to reduce noise.

### 5. Network request support 📡

The framework uses `node-fetch` to provide browser-like:

- `fetch`
- `Headers`
- `Request`
- `Response`

If target code depends on `fetch`, it can continue running in Node.js. The framework also supplements common request headers to make requests closer to browser behavior.

### 6. Crypto toolbox 🔐

Built-in crypto support includes:

- `crypto-js`
- `jsencrypt`
- Node.js `crypto`
- MD5
- SHA256
- BASE64
- AES
- RSA
- UTF-8 encoding handling

This is useful for restoring signatures, encrypted parameters, request header fields, and cookie generation logic.

---

## 🌐 Local Service Calls

After enabling `IS_OPEN_SERVER = true`, the framework exposes `get_info` as an HTTP API.

### No-argument call

`run.js`:

```js
function get_info() {
  return window.youzi();
}
```

Python:

```python
import requests

res = requests.get('http://127.0.0.1:3000/get_info').json()
print(res['data']['value'])
```

### Argument call

`run.js`:

```js
function get_info(page) {
  return window.youzi(page);
}
```

Python:

```python
import requests

payload = {
    'page': 1
}

res = requests.post('http://127.0.0.1:3000/get_info', json=payload).json()
print(res['data']['value'])
```

### Multiple arguments

`run.js`:

```js
function get_info(url, body) {
  return window.sign(url, body);
}
```

Python:

```python
import requests

payload = {
    'url': '/api/test',
    'body': {
        'page': 1,
        'size': 10
    }
}

res = requests.post('http://127.0.0.1:3000/get_info', json=payload).json()
print(res['data']['value'])
```

### Async call

`run.js`:

```js
async function get_info(page) {
  await window._sleep(1);
  return window.youzi(page);
}
```

Python:

```python
import requests

res = requests.post(
    'http://127.0.0.1:3000/get_info_async',
    json={'page': 1, 'wait': 0}
).json()

print(res['data']['value'])
```

Unified response format:

```json
{
  "status": 0,
  "message": "ok",
  "data": {
    "value": "result"
  }
}
```

---

## ⚙️ Common Configuration

Configuration can be declared early in `run.js`, or the default values will be used.

```js
IS_LOG = true;
IS_PROXY = true;
IS_ONLY_LOG_UNDEFINED = true;
LOG_FILTER = [];
MAX_LOG_LEN = 100;
IS_OPEN_SERVER = false;
MY_SERVER_PORT = 3000;
Hook_Error_Stack = true;
IS_LOG_SETTING = false;
IS_RECURSION_PROXY = false;
IS_ONLY_LOG_UNDEFINED_DEEP = false;
IS_DEBUG_DEEP = false;
```

| Option | Default | Description |
| --- | --- | --- |
| `IS_LOG` | `true` | Global log switch. When enabled, prints environment access, debug hints, service startup information, and related runtime logs |
| `IS_PROXY` | `true` | First-level Proxy tracing switch. Used to observe which environment fields target code directly accesses |
| `IS_ONLY_LOG_UNDEFINED` | `true` | Whether first-level Proxy tracing only prints `undefined` accesses. Recommended during early environment completion |
| `LOG_FILTER` | `[]` | Log keyword filter. Empty means no filter; keywords limit output to matching access records |
| `MAX_LOG_LEN` | `100` | Maximum length of a single watch log entry to avoid noisy object dumps |
| `IS_OPEN_SERVER` | `false` | Local HTTP service switch. Enables `/get_info` and `/get_info_async` |
| `MY_SERVER_PORT` | `3000` | Local HTTP service port |
| `Hook_Error_Stack` | `true` | Error stack handling switch. Helps reduce the chance of exposing Node.js runtime traces through error stacks |
| `IS_LOG_SETTING` | `false` | Whether to print environment field assignment behavior. Useful when target code dynamically writes environment fields |
| `IS_RECURSION_PROXY` | `false` | Recursive Proxy tracing switch. Used for deeper object access observation when first-level tracing is not enough |
| `IS_ONLY_LOG_UNDEFINED_DEEP` | `false` | Whether recursive Proxy tracing only prints deep `undefined` accesses. Useful for deeply nested objects with noisy logs |
| `IS_DEBUG_DEEP` | `false` | Recursive Proxy debug mode. Used when debugging recursive Proxy behavior itself or deep proxy exceptions |

Configuration scope suggestions:

- `IS_LOG`, `IS_PROXY`, `IS_ONLY_LOG_UNDEFINED`: most commonly used during environment completion.
- `IS_LOG_SETTING`: enable when target code dynamically writes environment fields.
- `IS_RECURSION_PROXY`, `IS_ONLY_LOG_UNDEFINED_DEEP`, `IS_DEBUG_DEEP`: enable when object nesting is complex and first-level tracing is insufficient.
- `IS_OPEN_SERVER`, `MY_SERVER_PORT`: enable for local API calls.

Debugging suggestion:

```js
IS_LOG = true;
IS_PROXY = true;
IS_ONLY_LOG_UNDEFINED = true;
IS_OPEN_SERVER = false;
```

Service suggestion:

```js
IS_LOG = false;
IS_PROXY = false;
IS_OPEN_SERVER = true;
```

---

## 🧪 Recommended Workflow

### Step 1: Create a site 🏗️

```bash
npm run new my_site
```

### Step 2: Capture environment data 🧲

Run `utils/grab.js` in the browser console and put the output into `start/my_site/env.js`.

### Step 3: Add target code 🎯

Put the target JavaScript into `start/my_site/target_code.js`.

### Step 4: Enable debug logs 🔦

```js
IS_LOG = true;
IS_PROXY = true;
IS_ONLY_LOG_UNDEFINED = true;
```

Run:

```bash
node start/my_site/run.js
```

Prioritize completing fields that appear as `undefined` in logs.

### Step 5: Reduce noise 🧹

After the target logic becomes stable, gradually disable noisy logs:

```js
IS_LOG = false;
IS_PROXY = false;
```

### Step 6: Enable service mode 🚀

```js
IS_OPEN_SERVER = true;
```

External programs can then call `/get_info` or `/get_info_async`.

---

## 📁 Site File Guide

### `env.js`

Prepares environment data required by the target site.

Usually includes:

- browser environment capture output
- page URL, UA, Referer, and related context
- local storage data
- cookies or site initialization variables
- global fields required before target code runs

### `target_code.js`

Stores the target JavaScript.

It is recommended to keep target code as close to the original as possible and only add necessary export bindings. This makes comparison with the web version easier.

### `run.js`

Assembles the full runtime chain.

It usually handles four things:

1. sets debug or service configuration
2. loads `env.js`
3. loads `target_code.js`
4. defines and exports `get_info`

### `main.py`

Python call example used to verify whether the local service works.

---

## 🧯 FAQ

### Runtime error says “请先使用吐环境脚本去网页控制台里面抓取基础数据”

It means the current site lacks basic environment data.

Fix steps:

1. Open the target page
2. Run `utils/grab.js`
3. Write the output into the site's `env.js`
4. Run `node start/my_site/run.js` again

### `get_info` API cannot start

Check first:

- whether `run.js` exports `get_info`
- whether `require('../../src/server/1_index')` is placed at the end
- whether `IS_OPEN_SERVER` is set to `true`
- whether the port is occupied

### GET request fails when `get_info` has arguments

If `get_info` has arguments, use POST JSON.

Example:

```js
function get_info(page) {
  return window.youzi(page);
}
```

Request:

```python
requests.post('http://127.0.0.1:3000/get_info', json={'page': 1})
```

### Too many logs

Recommended early-debug settings:

```js
IS_ONLY_LOG_UNDEFINED = true;
MAX_LOG_LEN = 100;
LOG_FILTER = [];
```

Resolve `undefined` first, then inspect full access traces.

### Result does not change or state looks wrong after multiple calls

Possible causes include internal target-code cache, timestamps, random values, global state, or runtime cache.

Check whether:

- module cache needs to be cleared
- target code needs to be reloaded
- global variables are polluted
- context should be reset before each call

---

## 🗺️ Roadmap

- 🧬 Continue completing browser environment objects
- 🪞 Improve prototype-chain and native-function spoofing
- 🧰 Add more site templates and test examples
- 📡 Improve local service call experience
- 🧪 Enhance automatic environment detection and missing-field hints
- 📚 Add more practical documentation

---

## 👤 Author

柚子spider