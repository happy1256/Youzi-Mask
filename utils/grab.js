/*
*  作者： 柚子spider & Gemini
*  时间： 2026-05-23
*  描述： 站点配置文件 - grab_v4.js (属性精简版：无函数、无空对象)
* */

copy((function () {
  function safeGet(obj, prop) {
    try { return obj[prop]; } catch { return null; }
  }

  // 稳定序列化
  function dumpValue(v) {
    try {
      if (v === undefined) return '"undefined"';
      if (v === null) return 'null';
      if (typeof v === 'boolean' || typeof v === 'number') return String(v);
      if (typeof v === 'string') return JSON.stringify(v);
      if (typeof v === 'function') return null; // 标记函数，稍后过滤

      if (Array.isArray(v)) {
        if (v.length === 0) return null; // 标记空数组
        // 特殊处理 Navigator 的数组 (如 languages)
        return JSON.stringify([...v]);
      }

      if (v && typeof v === 'object') {
        // 1. 深度处理 Plugins & MimeTypes
        if (v === navigator.plugins || v === navigator.mimeTypes) {
          let list = [];
          for (let i = 0; i < v.length; i++) {
            let p = v[i];
            if (!p) continue;
            if (p.type) {
              list.push({ type: p.type, suffixes: p.suffixes, description: p.description });
            } else {
              let mimes = [];
              for (let j = 0; j < p.length; j++) {
                mimes.push({ type: p[j].type, suffixes: p[j].suffixes, description: p[j].description });
              }
              list.push({ name: p.name, filename: p.filename, description: p.description, mimes: mimes });
            }
          }
          return list.length > 0 ? JSON.stringify(list, null, 2) : null;
        }

        // 2. 特殊处理 userAgentData
        if (v === navigator.userAgentData) {
          let data = {
            brands: safeGet(v, 'brands'),
            mobile: safeGet(v, 'mobile'),
            platform: safeGet(v, 'platform')
          };
          return JSON.stringify(data);
        }

        // 3. 通用对象处理：检查是否为空对象
        let keys = Object.keys(v);
        if (keys.length === 0) {
          // 尝试通过 JSON.stringify 进一步确认是否真的为空（处理不可枚举属性）
          let str = JSON.stringify(v);
          if (str === '{}' || str === '[]' || !str) return null;
          return str;
        }

        return JSON.stringify(v);
      }
      return '"unknown"';
    } catch (e) {
      return null;
    }
  }

  function getAllKeys(obj) {
    let keys = new Set();
    let curr = obj;
    for (let i = 0; i < 2 && curr; i++) {
      Object.getOwnPropertyNames(curr).forEach(k => keys.add(k));
      curr = Object.getPrototypeOf(curr);
    }
    return Array.from(keys).filter(k => !k.startsWith('on') && !['parent', 'window', 'self'].includes(k));
  }

  function dump(name, obj, props, isAutoFull = false) {
    let targetProps = isAutoFull ? getAllKeys(obj) : props;
    let lines = [];

    targetProps.forEach((k) => {
      let v = safeGet(obj, k);
      let val = dumpValue(v);

      // 核心逻辑：如果值是 null (代表被过滤的函数、空数组、空对象)，则不写入结果
      if (val !== null && val !== undefined) {
        lines.push(`  "${k}": ${val}`);
      }
    });

    return `${name} = {\n${lines.join(',\n')}\n}\n\n`;
  }

  let out = '';

  // --- 抓取 ---
  out += dump('my_sessionStorage', sessionStorage, ['length']);
  out += dump('my_localStorage', localStorage, ['length']);
  out += dump('my_history', history, ['length','scrollRestoration','state']);
  out += dump('my_location', location, [
    'href','protocol','host','hostname','port','pathname','search','hash','origin'
  ]);
  out += dump('my_document', document, [
    'title','URL','referrer','characterSet','contentType','visibilityState',
    'compatMode','dir','domain','readyState','lastModified','cookie'
  ]);
  out += dump('my_navigator', navigator, [], true);

  console.log(out);
  console.log('✅ 最终精简版已复制');
  return out;
})());