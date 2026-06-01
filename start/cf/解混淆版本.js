!(function () {
  var h = {
    7: function (g, b, c) {
      var i = c(625);
      var e = c(775);
      g.exports = function (f, b, c, d, g) {
        return new e(i().w(f, b, c, d), g || Promise);
      };
      g.exports.__esModule = true;
      g.exports.default = g.exports;
    },
    21: function (f, b, c) {
      var o;
      o = c(126);
      (function (p) {
        var b = o;
        var c = b.lib;
        var d = c.WordArray;
        var e = c.Hasher;
        var f = b.algo;
        var G = [];
        (function () {
          for (var b = 0; b < 64; b++) {
            G[b] = p.abs(p.sin(b + 1)) * 4294967296 | 0;
          }
        })();
        var g = f.MD5 = e.extend({
          _doReset: function () {
            this._hash = new d.init([1732584193, 4023233417, 2562383102, 271733878]);
          },
          _doProcessBlock: function (n, b) {
            for (var c = 0; c < 16; c++) {
              var H = b + c;
              var I = n[H];
              n[H] = (I << 8 | I >>> 24) & 16711935 | (I << 24 | I >>> 8) & 4278255360;
            }
            var J = this._hash.words;
            var g = n[b + 0];
            var h = n[b + 1];
            var j = n[b + 2];
            var o = n[b + 3];
            var p = n[b + 4];
            var q = n[b + 5];
            var r = n[b + 6];
            var s = n[b + 7];
            var t = n[b + 8];
            var u = n[b + 9];
            var v = n[b + 10];
            var w = n[b + 11];
            var x = n[b + 12];
            var y = n[b + 13];
            var z = n[b + 14];
            var A = n[b + 15];
            var B = J[0];
            var K = J[1];
            var L = J[2];
            var M = J[3];
            B = i(B, K, L, M, g, 7, G[0]);
            M = i(M, B, K, L, h, 12, G[1]);
            L = i(L, M, B, K, j, 17, G[2]);
            K = i(K, L, M, B, o, 22, G[3]);
            B = i(B, K, L, M, p, 7, G[4]);
            M = i(M, B, K, L, q, 12, G[5]);
            L = i(L, M, B, K, r, 17, G[6]);
            K = i(K, L, M, B, s, 22, G[7]);
            B = i(B, K, L, M, t, 7, G[8]);
            M = i(M, B, K, L, u, 12, G[9]);
            L = i(L, M, B, K, v, 17, G[10]);
            K = i(K, L, M, B, w, 22, G[11]);
            B = i(B, K, L, M, x, 7, G[12]);
            M = i(M, B, K, L, y, 12, G[13]);
            L = i(L, M, B, K, z, 17, G[14]);
            B = k(B, K = i(K, L, M, B, A, 22, G[15]), L, M, h, 5, G[16]);
            M = k(M, B, K, L, r, 9, G[17]);
            L = k(L, M, B, K, w, 14, G[18]);
            K = k(K, L, M, B, g, 20, G[19]);
            B = k(B, K, L, M, q, 5, G[20]);
            M = k(M, B, K, L, v, 9, G[21]);
            L = k(L, M, B, K, A, 14, G[22]);
            K = k(K, L, M, B, p, 20, G[23]);
            B = k(B, K, L, M, u, 5, G[24]);
            M = k(M, B, K, L, z, 9, G[25]);
            L = k(L, M, B, K, o, 14, G[26]);
            K = k(K, L, M, B, t, 20, G[27]);
            B = k(B, K, L, M, y, 5, G[28]);
            M = k(M, B, K, L, j, 9, G[29]);
            L = k(L, M, B, K, s, 14, G[30]);
            B = l(B, K = k(K, L, M, B, x, 20, G[31]), L, M, q, 4, G[32]);
            M = l(M, B, K, L, t, 11, G[33]);
            L = l(L, M, B, K, w, 16, G[34]);
            K = l(K, L, M, B, z, 23, G[35]);
            B = l(B, K, L, M, h, 4, G[36]);
            M = l(M, B, K, L, p, 11, G[37]);
            L = l(L, M, B, K, s, 16, G[38]);
            K = l(K, L, M, B, v, 23, G[39]);
            B = l(B, K, L, M, y, 4, G[40]);
            M = l(M, B, K, L, g, 11, G[41]);
            L = l(L, M, B, K, o, 16, G[42]);
            K = l(K, L, M, B, r, 23, G[43]);
            B = l(B, K, L, M, u, 4, G[44]);
            M = l(M, B, K, L, x, 11, G[45]);
            L = l(L, M, B, K, A, 16, G[46]);
            B = m(B, K = l(K, L, M, B, j, 23, G[47]), L, M, g, 6, G[48]);
            M = m(M, B, K, L, s, 10, G[49]);
            L = m(L, M, B, K, z, 15, G[50]);
            K = m(K, L, M, B, q, 21, G[51]);
            B = m(B, K, L, M, x, 6, G[52]);
            M = m(M, B, K, L, o, 10, G[53]);
            L = m(L, M, B, K, v, 15, G[54]);
            K = m(K, L, M, B, h, 21, G[55]);
            B = m(B, K, L, M, t, 6, G[56]);
            M = m(M, B, K, L, A, 10, G[57]);
            L = m(L, M, B, K, r, 15, G[58]);
            K = m(K, L, M, B, y, 21, G[59]);
            B = m(B, K, L, M, p, 6, G[60]);
            M = m(M, B, K, L, w, 10, G[61]);
            L = m(L, M, B, K, j, 15, G[62]);
            K = m(K, L, M, B, u, 21, G[63]);
            J[0] = J[0] + B | 0;
            J[1] = J[1] + K | 0;
            J[2] = J[2] + L | 0;
            J[3] = J[3] + M | 0;
          },
          _doFinalize: function () {
            var b = this._data;
            var c = b.words;
            var d = this._nDataBytes * 8;
            var e = b.sigBytes * 8;
            c[e >>> 5] |= 128 << 24 - e % 32;
            var f = p.floor(d / 4294967296);
            var g = d;
            c[15 + (e + 64 >>> 9 << 4)] = (f << 8 | f >>> 24) & 16711935 | (f << 24 | f >>> 8) & 4278255360;
            c[14 + (e + 64 >>> 9 << 4)] = (g << 8 | g >>> 24) & 16711935 | (g << 24 | g >>> 8) & 4278255360;
            b.sigBytes = (c.length + 1) * 4;
            this._process();
            for (var h = this._hash, i = h.words, j = 0; j < 4; j++) {
              var m = i[j];
              i[j] = (m << 8 | m >>> 24) & 16711935 | (m << 24 | m >>> 8) & 4278255360;
            }
            return h;
          },
          clone: function () {
            var c = e.clone.call(this);
            c._hash = this._hash.clone();
            return c;
          }
        });
        function i(j, b, c, d, e, f, g) {
          var h = j + (b & c | ~b & d) + e + g;
          return (h << f | h >>> 32 - f) + b;
        }
        function k(j, b, c, d, e, f, g) {
          var h = j + (b & d | c & ~d) + e + g;
          return (h << f | h >>> 32 - f) + b;
        }
        function l(j, b, c, d, e, f, g) {
          var h = j + (b ^ c ^ d) + e + g;
          return (h << f | h >>> 32 - f) + b;
        }
        function m(j, b, c, d, e, f, g) {
          var h = j + (c ^ (b | ~d)) + e + g;
          return (h << f | h >>> 32 - f) + b;
        }
        b.MD5 = e._createHelper(g);
        b.HmacMD5 = e._createHmacHelper(g);
      })(Math);
      f.exports = o.MD5;
    },
    37: function (f, b, c) {
      var i = c(7);
      f.exports = function (e, b, c, d, f) {
        var g = i(e, b, c, d, f);
        return g.next().then(function (c) {
          if (c.done) {
            return c.value;
          } else {
            return g.next();
          }
        });
      };
      f.exports.__esModule = true;
      f.exports.default = f.exports;
    },
    50: function (c) {
      c.exports = function (c) {
        return c != null && typeof c == "object";
      };
    },
    73: function (f, b, c) {
      var d = c(453).Symbol;
      f.exports = d;
    },
    86: function (l, b, c) {
      var m = c(480);
      var e = c(717);
      var f = c(770);
      var g = /^[-+]0x[0-9a-f]+$/i;
      var h = /^0b[01]+$/i;
      var i = /^0o[0-7]+$/i;
      var j = parseInt;
      l.exports = function (k) {
        if (typeof k == "number") {
          return k;
        }
        if (f(k)) {
          return NaN;
        }
        if (e(k)) {
          var l = typeof k.valueOf == "function" ? k.valueOf() : k;
          k = e(l) ? l + "" : l;
        }
        if (typeof k != "string") {
          if (k === 0) {
            return k;
          } else {
            return +k;
          }
        }
        k = m(k);
        var c = h.test(k);
        if (c || i.test(k)) {
          return j(k.slice(2), c ? 2 : 8);
        } else if (g.test(k)) {
          return NaN;
        } else {
          return +k;
        }
      };
    },
    88: function (f, b, c) {
      var v;
      v = c(126);
      c(633);
      f.exports = void (v.lib.Cipher || function (e) {
        var b = v;
        var c = b.lib;
        var d = c.Base;
        var w = c.WordArray;
        var f = c.BufferedBlockAlgorithm;
        var g = b.enc;
        g.Utf8;
        var h = g.Base64;
        var i = b.algo.EvpKDF;
        var j = c.Cipher = f.extend({
          cfg: d.extend(),
          createEncryptor: function (d, b) {
            return this.create(this._ENC_XFORM_MODE, d, b);
          },
          createDecryptor: function (d, b) {
            return this.create(this._DEC_XFORM_MODE, d, b);
          },
          init: function (e, b, c) {
            this.cfg = this.cfg.extend(c);
            this._xformMode = e;
            this._key = b;
            this.reset();
          },
          reset: function () {
            f.reset.call(this);
            this._doReset();
          },
          process: function (c) {
            this._append(c);
            return this._process();
          },
          finalize: function (c) {
            if (c) {
              this._append(c);
            }
            return this._doFinalize();
          },
          keySize: 4,
          ivSize: 4,
          _ENC_XFORM_MODE: 1,
          _DEC_XFORM_MODE: 2,
          _createHelper: function () {
            function g(c) {
              if (typeof c == "string") {
                return s;
              } else {
                return q;
              }
            }
            return function (b) {
              return {
                encrypt: function (c, d, e) {
                  return g(d).encrypt(b, c, d, e);
                },
                decrypt: function (c, d, e) {
                  return g(d).decrypt(b, c, d, e);
                }
              };
            };
          }()
        });
        c.StreamCipher = j.extend({
          _doFinalize: function () {
            return this._process(true);
          },
          blockSize: 1
        });
        var k = b.mode = {};
        var l = c.BlockCipherMode = d.extend({
          createEncryptor: function (d, b) {
            return this.Encryptor.create(d, b);
          },
          createDecryptor: function (d, b) {
            return this.Decryptor.create(d, b);
          },
          init: function (d, b) {
            this._cipher = d;
            this._iv = b;
          }
        });
        var m = k.CBC = function () {
          var b = l.extend();
          function h(b, c, d) {
            var i;
            var j = this._iv;
            if (j) {
              i = j;
              this._iv = e;
            } else {
              i = this._prevBlock;
            }
            for (var g = 0; g < d; g++) {
              b[c + g] ^= i[g];
            }
          }
          b.Encryptor = b.extend({
            processBlock: function (d, b) {
              var c = this._cipher;
              var e = c.blockSize;
              h.call(this, d, b, e);
              c.encryptBlock(d, b);
              this._prevBlock = d.slice(b, b + e);
            }
          });
          b.Decryptor = b.extend({
            processBlock: function (d, b) {
              var c = this._cipher;
              var e = c.blockSize;
              var f = d.slice(b, b + e);
              c.decryptBlock(d, b);
              h.call(this, d, b, e);
              this._prevBlock = f;
            }
          });
          return b;
        }();
        var n = (b.pad = {}).Pkcs7 = {
          pad: function (g, b) {
            for (var c = b * 4, d = c - g.sigBytes % c, e = d << 24 | d << 16 | d << 8 | d, f = [], h = 0; h < d; h += 4) {
              f.push(e);
            }
            var k = w.create(f, d);
            g.concat(k);
          },
          unpad: function (d) {
            var b = d.words[d.sigBytes - 1 >>> 2] & 255;
            d.sigBytes -= b;
          }
        };
        c.BlockCipher = j.extend({
          cfg: j.cfg.extend({
            mode: m,
            padding: n
          }),
          reset: function () {
            var f;
            j.reset.call(this);
            var g = this.cfg;
            var c = g.iv;
            var d = g.mode;
            if (this._xformMode == this._ENC_XFORM_MODE) {
              f = d.createEncryptor;
            } else {
              f = d.createDecryptor;
              this._minBufferSize = 1;
            }
            if (this._mode && this._mode.__creator == f) {
              this._mode.init(this, c && c.words);
            } else {
              this._mode = f.call(d, this, c && c.words);
              this._mode.__creator = f;
            }
          },
          _doProcessBlock: function (d, b) {
            this._mode.processBlock(d, b);
          },
          _doFinalize: function () {
            var d;
            var e = this.cfg.padding;
            if (this._xformMode == this._ENC_XFORM_MODE) {
              e.pad(this._data, this.blockSize);
              d = this._process(true);
            } else {
              d = this._process(true);
              e.unpad(d);
            }
            return d;
          },
          blockSize: 4
        });
        var o = c.CipherParams = d.extend({
          init: function (c) {
            this.mixIn(c);
          },
          toString: function (c) {
            return (c || this.formatter).stringify(this);
          }
        });
        var p = (b.format = {}).OpenSSL = {
          stringify: function (e) {
            var b = e.ciphertext;
            var c = e.salt;
            return (c ? w.create([1398893684, 1701076831]).concat(c).concat(b) : b).toString(h);
          },
          parse: function (f) {
            var b;
            var g = h.parse(f);
            var d = g.words;
            if (d[0] == 1398893684 && d[1] == 1701076831) {
              b = w.create(d.slice(2, 4));
              d.splice(0, 4);
              g.sigBytes -= 16;
            }
            return o.create({
              ciphertext: g,
              salt: b
            });
          }
        };
        var q = c.SerializableCipher = d.extend({
          cfg: d.extend({
            format: p
          }),
          encrypt: function (j, b, c, d) {
            d = this.cfg.extend(d);
            var k = j.createEncryptor(c, d);
            var f = k.finalize(b);
            var g = k.cfg;
            var h = {
              ciphertext: f,
              key: c,
              iv: g.iv,
              algorithm: j,
              mode: g.mode,
              padding: g.padding,
              blockSize: j.blockSize,
              formatter: d.format
            };
            return o.create(h);
          },
          decrypt: function (f, b, g, d) {
            d = this.cfg.extend(d);
            b = this._parse(b, d.format);
            return f.createDecryptor(g, d).finalize(b.ciphertext);
          },
          _parse: function (d, b) {
            if (typeof d == "string") {
              return b.parse(d, this);
            } else {
              return d;
            }
          }
        });
        var r = (b.kdf = {}).OpenSSL = {
          execute: function (g, b, c, d, j) {
            if (!d) {
              d = w.random(8);
            }
            if (j) {
              f = i.create({
                keySize: b + c,
                hasher: j
              }).compute(g, d);
            } else {
              var f = i.create({
                keySize: b + c
              }).compute(g, d);
            }
            var k = w.create(f.words.slice(b), c * 4);
            f.sigBytes = b * 4;
            return o.create({
              key: f,
              iv: k,
              salt: d
            });
          }
        };
        var s = c.PasswordBasedCipher = q.extend({
          cfg: q.cfg.extend({
            kdf: r
          }),
          encrypt: function (h, b, c, d) {
            var i = (d = this.cfg.extend(d)).kdf.execute(c, h.keySize, h.ivSize, d.salt, d.hasher);
            d.iv = i.iv;
            var f = q.encrypt.call(this, h, b, i.key, d);
            f.mixIn(i);
            return f;
          },
          decrypt: function (g, b, h, d) {
            d = this.cfg.extend(d);
            b = this._parse(b, d.format);
            var i = d.kdf.execute(h, g.keySize, g.ivSize, b.salt, d.hasher);
            d.iv = i.iv;
            return q.decrypt.call(this, g, b, i.key, d);
          }
        });
      }());
    },
    93: function (c) {
      c.exports = function (f) {
        var g = Object(f);
        var c = [];
        for (var d in g) {
          c.unshift(d);
        }
        return function e() {
          for (; c.length;) {
            if ((d = c.pop()) in g) {
              e.value = d;
              e.done = false;
              return e;
            }
          }
          e.done = true;
          return e;
        };
      };
      c.exports.__esModule = true;
      c.exports.default = c.exports;
    },
    110: function (f, b, c) {
      var r;
      r = c(126);
      c(953);
      c(21);
      c(633);
      c(88);
      (function () {
        var e = r;
        var b = e.lib.BlockCipher;
        var c = e.algo;
        var u = [];
        var f = [];
        var g = [];
        var h = [];
        var i = [];
        var j = [];
        var v = [];
        var l = [];
        var m = [];
        var n = [];
        (function () {
          for (var k = [], b = 0; b < 256; b++) {
            k[b] = b < 128 ? b << 1 : b << 1 ^ 283;
          }
          var o = 0;
          var w = 0;
          for (b = 0; b < 256; b++) {
            var x = w ^ w << 1 ^ w << 2 ^ w << 3 ^ w << 4;
            x = x >>> 8 ^ x & 255 ^ 99;
            u[o] = x;
            f[x] = o;
            var y = k[o];
            var z = k[y];
            var A = k[z];
            var B = k[x] * 257 ^ x * 16843008;
            g[o] = B << 24 | B >>> 8;
            h[o] = B << 16 | B >>> 16;
            i[o] = B << 8 | B >>> 24;
            j[o] = B;
            B = A * 16843009 ^ z * 65537 ^ y * 257 ^ o * 16843008;
            v[x] = B << 24 | B >>> 8;
            l[x] = B << 16 | B >>> 16;
            m[x] = B << 8 | B >>> 24;
            n[x] = B;
            if (o) {
              o = y ^ k[k[k[A ^ y]]];
              w ^= k[k[w]];
            } else {
              o = w = 1;
            }
          }
        })();
        var o = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
        var d = c.AES = b.extend({
          _doReset: function () {
            if (!this._nRounds || this._keyPriorReset !== this._key) {
              for (var f = this._keyPriorReset = this._key, b = f.words, c = f.sigBytes / 4, d = ((this._nRounds = c + 6) + 1) * 4, e = this._keySchedule = [], g = 0; g < d; g++) {
                if (g < c) {
                  e[g] = b[g];
                } else {
                  q = e[g - 1];
                  if (g % c) {
                    if (c > 6 && g % c == 4) {
                      q = u[q >>> 24] << 24 | u[q >>> 16 & 255] << 16 | u[q >>> 8 & 255] << 8 | u[q & 255];
                    }
                  } else {
                    q = u[(q = q << 8 | q >>> 24) >>> 24] << 24 | u[q >>> 16 & 255] << 16 | u[q >>> 8 & 255] << 8 | u[q & 255];
                    q ^= o[g / c | 0] << 24;
                  }
                  e[g] = e[g - c] ^ q;
                }
              }
              for (var p = this._invKeySchedule = [], i = 0; i < d; i++) {
                g = d - i;
                if (i % 4) {
                  var q = e[g];
                } else {
                  q = e[g - 4];
                }
                p[i] = i < 4 || g <= 4 ? q : v[u[q >>> 24]] ^ l[u[q >>> 16 & 255]] ^ m[u[q >>> 8 & 255]] ^ n[u[q & 255]];
              }
            }
          },
          encryptBlock: function (d, b) {
            this._doCryptBlock(d, b, this._keySchedule, g, h, i, j, u);
          },
          decryptBlock: function (e, b) {
            var c = e[b + 1];
            e[b + 1] = e[b + 3];
            e[b + 3] = c;
            this._doCryptBlock(e, b, this._invKeySchedule, v, l, m, n, f);
            c = e[b + 1];
            e[b + 1] = e[b + 3];
            e[b + 3] = c;
          },
          _doCryptBlock: function (u, b, c, d, e, f, g, h) {
            for (var i = this._nRounds, j = u[b] ^ c[0], v = u[b + 1] ^ c[1], w = u[b + 2] ^ c[2], x = u[b + 3] ^ c[3], y = 4, z = 1; z < i; z++) {
              var A = d[j >>> 24] ^ e[v >>> 16 & 255] ^ f[w >>> 8 & 255] ^ g[x & 255] ^ c[y++];
              var B = d[v >>> 24] ^ e[w >>> 16 & 255] ^ f[x >>> 8 & 255] ^ g[j & 255] ^ c[y++];
              var C = d[w >>> 24] ^ e[x >>> 16 & 255] ^ f[j >>> 8 & 255] ^ g[v & 255] ^ c[y++];
              var D = d[x >>> 24] ^ e[j >>> 16 & 255] ^ f[v >>> 8 & 255] ^ g[w & 255] ^ c[y++];
              j = A;
              v = B;
              w = C;
              x = D;
            }
            A = (h[j >>> 24] << 24 | h[v >>> 16 & 255] << 16 | h[w >>> 8 & 255] << 8 | h[x & 255]) ^ c[y++];
            B = (h[v >>> 24] << 24 | h[w >>> 16 & 255] << 16 | h[x >>> 8 & 255] << 8 | h[j & 255]) ^ c[y++];
            C = (h[w >>> 24] << 24 | h[x >>> 16 & 255] << 16 | h[j >>> 8 & 255] << 8 | h[v & 255]) ^ c[y++];
            D = (h[x >>> 24] << 24 | h[j >>> 16 & 255] << 16 | h[v >>> 8 & 255] << 8 | h[w & 255]) ^ c[y++];
            u[b] = A;
            u[b + 1] = B;
            u[b + 2] = C;
            u[b + 3] = D;
          },
          keySize: 8
        });
        e.AES = b._createHelper(d);
      })();
      f.exports = r.AES;
    },
    121: function (q, b, c) {
      var d = c(532);
      var e = c(625);
      var m = c(37);
      var g = c(7);
      var f = c(775);
      var h = c(93);
      var i = c(419);
      function j() {
        'use strict';

        var k = e();
        var b = k.m(j);
        var l = (Object.getPrototypeOf ? Object.getPrototypeOf(b) : b.__proto__).constructor;
        function r(d) {
          var b = typeof d == "function" && d.constructor;
          return !!b && (b === l || (b.displayName || b.name) === "GeneratorFunction");
        }
        var n = {
          throw: 1,
          return: 2,
          break: 3,
          continue: 3
        };
        function o(e) {
          var h;
          var j;
          return function (k) {
            if (!h) {
              h = {
                stop: function () {
                  return j(k.a, 2);
                },
                catch: function () {
                  return k.v;
                },
                abrupt: function (d, b) {
                  return j(k.a, n[d], b);
                },
                delegateYield: function (c, b, d) {
                  h.resultName = b;
                  return j(k.d, i(c), d);
                },
                finish: function (c) {
                  return j(k.f, c);
                }
              };
              j = function (c, b, d) {
                k.p = h.prev;
                k.n = h.next;
                try {
                  return c(b, d);
                } finally {
                  h.next = k.n;
                }
              };
            }
            if (h.resultName) {
              h[h.resultName] = k.v;
              h.resultName = undefined;
            }
            h.sent = k.v;
            h.next = k.n;
            try {
              return e.call(this, h);
            } finally {
              k.p = h.prev;
              k.n = h.next;
            }
          };
        }
        return (q.exports = j = function () {
          return {
            wrap: function (c, b, d, e) {
              return k.w(o(c), b, d, e && e.reverse());
            },
            isGeneratorFunction: r,
            mark: k.m,
            awrap: function (e, b) {
              return new d(e, b);
            },
            AsyncIterator: f,
            async: function (h, b, c, d, e) {
              return (r(b) ? g : m)(o(h), b, c, d, e);
            },
            keys: h,
            values: i
          };
        }, q.exports.__esModule = true, q.exports.default = q.exports)();
      }
      q.exports = j;
      q.exports.__esModule = true;
      q.exports.default = q.exports;
    },
    126: function (f, b, r) {
      var c;
      c = c || function (s, t) {
        var b;
        if (typeof window != "undefined" && window.crypto) {
          b = window.crypto;
        }
        if (typeof self != "undefined" && self.crypto) {
          b = self.crypto;
        }
        if (typeof globalThis != "undefined" && globalThis.crypto) {
          b = globalThis.crypto;
        }
        if (!b && typeof window != "undefined" && window.msCrypto) {
          b = window.msCrypto;
        }
        if (!b && typeof r.g != "undefined" && r.g.crypto) {
          b = r.g.crypto;
        }
        if (!b) {
          try {
            b = r(936);
          } catch (c) {}
        }
        function d() {
          if (b) {
            if (typeof b.getRandomValues == "function") {
              try {
                return b.getRandomValues(new Uint32Array(1))[0];
              } catch (c) {}
            }
            if (typeof b.randomBytes == "function") {
              try {
                return b.randomBytes(4).readInt32LE();
              } catch (c) {}
            }
          }
          throw new Error("Native crypto module could not be used to get secure random number.");
        }
        var f = Object.create || function () {
          function e() {}
          return function (b) {
            var c;
            e.prototype = b;
            c = new e();
            e.prototype = null;
            return c;
          };
        }();
        var c = {};
        var g = c.lib = {};
        var h = g.Base = {
          extend: function (d) {
            var b = f(this);
            if (d) {
              b.mixIn(d);
            }
            if (!(b.hasOwnProperty("init") && this.init !== b.init)) {
              b.init = function () {
                b.$super.init.apply(this, arguments);
              };
            }
            b.init.prototype = b;
            b.$super = this;
            return b;
          },
          create: function () {
            var c = this.extend();
            c.init.apply(c, arguments);
            return c;
          },
          init: function () {},
          mixIn: function (d) {
            for (var b in d) {
              if (d.hasOwnProperty(b)) {
                this[b] = d[b];
              }
            }
            if (d.hasOwnProperty("toString")) {
              this.toString = d.toString;
            }
          },
          clone: function () {
            return this.init.prototype.extend(this);
          }
        };
        var u = g.WordArray = h.extend({
          init: function (c, e) {
            c = this.words = c || [];
            this.sigBytes = e != t ? e : c.length * 4;
          },
          toString: function (c) {
            return (c || j).stringify(this);
          },
          concat: function (j) {
            var b = this.words;
            var c = j.words;
            var d = this.sigBytes;
            var e = j.sigBytes;
            this.clamp();
            if (d % 4) {
              for (var f = 0; f < e; f++) {
                var k = c[f >>> 2] >>> 24 - f % 4 * 8 & 255;
                b[d + f >>> 2] |= k << 24 - (d + f) % 4 * 8;
              }
            } else {
              for (var l = 0; l < e; l += 4) {
                b[d + l >>> 2] = c[l >>> 2];
              }
            }
            this.sigBytes += e;
            return this;
          },
          clamp: function () {
            var b = this.words;
            var c = this.sigBytes;
            b[c >>> 2] &= 4294967295 << 32 - c % 4 * 8;
            b.length = s.ceil(c / 4);
          },
          clone: function () {
            var c = h.clone.call(this);
            c.words = this.words.slice(0);
            return c;
          },
          random: function (e) {
            for (var b = [], c = 0; c < e; c += 4) {
              b.push(d());
            }
            return new u.init(b, e);
          }
        });
        var i = c.enc = {};
        var j = i.Hex = {
          stringify: function (h) {
            for (var b = h.words, c = h.sigBytes, d = [], e = 0; e < c; e++) {
              var i = b[e >>> 2] >>> 24 - e % 4 * 8 & 255;
              d.push((i >>> 4).toString(16));
              d.push((i & 15).toString(16));
            }
            return d.join("");
          },
          parse: function (f) {
            for (var b = f.length, c = [], d = 0; d < b; d += 2) {
              c[d >>> 3] |= parseInt(f.substr(d, 2), 16) << 24 - d % 8 * 4;
            }
            return new u.init(c, b / 2);
          }
        };
        var k = i.Latin1 = {
          stringify: function (h) {
            for (var b = h.words, c = h.sigBytes, d = [], e = 0; e < c; e++) {
              var i = b[e >>> 2] >>> 24 - e % 4 * 8 & 255;
              d.push(String.fromCharCode(i));
            }
            return d.join("");
          },
          parse: function (f) {
            for (var b = f.length, c = [], d = 0; d < b; d++) {
              c[d >>> 2] |= (f.charCodeAt(d) & 255) << 24 - d % 4 * 8;
            }
            return new u.init(c, b);
          }
        };
        var l = i.Utf8 = {
          stringify: function (c) {
            try {
              return decodeURIComponent(escape(k.stringify(c)));
            } catch (c) {
              throw new Error("Malformed UTF-8 data");
            }
          },
          parse: function (c) {
            return k.parse(unescape(encodeURIComponent(c)));
          }
        };
        var m = g.BufferedBlockAlgorithm = h.extend({
          reset: function () {
            this._data = new u.init();
            this._nDataBytes = 0;
          },
          _append: function (c) {
            if (typeof c == "string") {
              c = l.parse(c);
            }
            this._data.concat(c);
            this._nDataBytes += c.sigBytes;
          },
          _process: function (b) {
            var c;
            var k = this._data;
            var e = k.words;
            var f = k.sigBytes;
            var g = this.blockSize;
            var h = f / (g * 4);
            var n = (h = b ? s.ceil(h) : s.max((h | 0) - this._minBufferSize, 0)) * g;
            var j = s.min(n * 4, f);
            if (n) {
              for (var l = 0; l < n; l += g) {
                this._doProcessBlock(e, l);
              }
              c = e.splice(0, n);
              k.sigBytes -= j;
            }
            return new u.init(c, j);
          },
          clone: function () {
            var c = h.clone.call(this);
            c._data = this._data.clone();
            return c;
          },
          _minBufferSize: 0
        });
        g.Hasher = m.extend({
          cfg: h.extend(),
          init: function (c) {
            this.cfg = this.cfg.extend(c);
            this.reset();
          },
          reset: function () {
            m.reset.call(this);
            this._doReset();
          },
          update: function (c) {
            this._append(c);
            this._process();
            return this;
          },
          finalize: function (c) {
            if (c) {
              this._append(c);
            }
            return this._doFinalize();
          },
          blockSize: 16,
          _createHelper: function (e) {
            return function (b, c) {
              return new e.init(c).finalize(b);
            };
          },
          _createHmacHelper: function (e) {
            return function (b, c) {
              return new n.HMAC.init(e, c).finalize(b);
            };
          }
        });
        var n = c.algo = {};
        return c;
      }(Math);
      f.exports = c;
    },
    140: function (f, b, c) {
      var d = c(121)();
      f.exports = d;
      try {
        regeneratorRuntime = d;
      } catch (c) {
        if (typeof globalThis == "object") {
          globalThis.regeneratorRuntime = d;
        } else {
          Function("r", "regeneratorRuntime = r")(d);
        }
      }
    },
    345: function (f, b, c) {
      var d;
      d = c(126);
      f.exports = d.enc.Utf8;
    },
    419: function (f, b, c) {
      var g = c(906).default;
      f.exports = function (e) {
        if (e != null) {
          var f = e[typeof Symbol == "function" && Symbol.iterator || "@@iterator"];
          var c = 0;
          if (f) {
            return f.call(e);
          }
          if (typeof e.next == "function") {
            return e;
          }
          if (!isNaN(e.length)) {
            return {
              next: function () {
                if (e && c >= e.length) {
                  e = undefined;
                }
                return {
                  value: e && e[c++],
                  done: !e
                };
              }
            };
          }
        }
        throw new TypeError(g(e) + " is not iterable");
      };
      f.exports.__esModule = true;
      f.exports.default = f.exports;
    },
    453: function (h, b, c) {
      var d = c(928);
      var e = typeof self == "object" && self && self.Object === Object && self;
      var f = d || e || Function("return this")();
      h.exports = f;
    },
    478: function (d) {
      var e = Object.prototype.toString;
      d.exports = function (c) {
        return e.call(c);
      };
    },
    480: function (g, b, c) {
      var d = c(976);
      var e = /^\s+/;
      g.exports = function (c) {
        if (c) {
          return c.slice(0, d(c) + 1).replace(e, "");
        } else {
          return c;
        }
      };
    },
    490: function (i, b, c) {
      var d;
      var j;
      var k;
      var l;
      d = c(126);
      k = (j = d).lib.Base;
      l = j.enc.Utf8;
      i.exports = void (j.algo.HMAC = k.extend({
        init: function (h, m) {
          h = this._hasher = new h.init();
          if (typeof m == "string") {
            m = l.parse(m);
          }
          var n = h.blockSize;
          var d = n * 4;
          if (m.sigBytes > d) {
            m = h.finalize(m);
          }
          m.clamp();
          for (var e = this._oKey = m.clone(), f = this._iKey = m.clone(), g = e.words, i = f.words, j = 0; j < n; j++) {
            g[j] ^= 1549556828;
            i[j] ^= 909522486;
          }
          e.sigBytes = f.sigBytes = d;
          this.reset();
        },
        reset: function () {
          var c = this._hasher;
          c.reset();
          c.update(this._iKey);
        },
        update: function (c) {
          this._hasher.update(c);
          return this;
        },
        finalize: function (e) {
          var b = this._hasher;
          var c = b.finalize(e);
          b.reset();
          return b.finalize(this._oKey.clone().concat(c));
        }
      }));
    },
    532: function (c) {
      c.exports = function (d, b) {
        this.v = d;
        this.k = b;
      };
      c.exports.__esModule = true;
      c.exports.default = c.exports;
    },
    545: function (f, b, c) {
      var d;
      d = c(126);
      c(88);
      f.exports = d.pad.Pkcs7;
    },
    557: function (c) {
      if (typeof self != "undefined") {
        self;
      }
      c.exports = function (g) {
        var b = {};
        function h(c) {
          if (b[c]) {
            return b[c].exports;
          }
          var d = b[c] = {
            i: c,
            l: false,
            exports: {}
          };
          g[c].call(d.exports, d, d.exports, h);
          d.l = true;
          return d.exports;
        }
        h.m = g;
        h.c = b;
        h.d = function (d, b, c) {
          var e = {
            configurable: false,
            enumerable: true,
            get: c
          };
          if (!h.o(d, b)) {
            Object.defineProperty(d, b, e);
          }
        };
        h.n = function (d) {
          var b = d && d.__esModule ? function () {
            return d.default;
          } : function () {
            return d;
          };
          h.d(b, "a", b);
          return b;
        };
        h.o = function (d, b) {
          return Object.prototype.hasOwnProperty.call(d, b);
        };
        h.p = "";
        return h(h.s = 4);
      }([function (u, b, c) {
        'use strict';

        c.d(b, "i", function () {
          return k;
        });
        c.d(b, "d", function () {
          return l;
        });
        c.d(b, "e", function () {
          return m;
        });
        c.d(b, "c", function () {
          return n;
        });
        c.d(b, "h", function () {
          return o;
        });
        c.d(b, "f", function () {
          return p;
        });
        c.d(b, "b", function () {
          return q;
        });
        c.d(b, "g", function () {
          return r;
        });
        c.d(b, "a", function () {
          return s;
        });
        var d;
        var v;
        var w;
        var x;
        var y;
        var z = c(3);
        var j = Object(z.b)();
        var k = ((d = j == null ? undefined : j.navigator) === null || d === undefined ? undefined : d.userAgent) || "unknown";
        var l = "InstallTrigger" in ((j == null ? undefined : j.window) || {}) || /firefox/i.test(k);
        var m = /trident/i.test(k) || /msie/i.test(k);
        var n = /edge/i.test(k) || /EdgiOS/i.test(k);
        var o = /webkit/i.test(k);
        var p = /IqiyiApp/.test(k);
        var q = ((v = j == null ? undefined : j.window) === null || v === undefined ? undefined : v.chrome) !== undefined || /chrome/i.test(k) || /CriOS/i.test(k);
        var r = (((x = (w = j == null ? undefined : j.window) === null || w === undefined ? undefined : w.safari) === null || x === undefined ? undefined : x.pushNotification) || false).toString() === "[object SafariRemoteNotification]" || /safari/i.test(k) && !q;
        var s = typeof ((y = j.document) === null || y === undefined ? undefined : y.createElement) == "function";
      }, function (j, b, c) {
        'use strict';

        c.d(b, "b", function () {
          return f;
        });
        c.d(b, "c", function () {
          return g;
        });
        c.d(b, "a", function () {
          return h;
        });
        var d = c(0);
        function e(c) {
          if (d.a && console) {
            if (!d.e && !d.c) {
              return console[c];
            }
            if (c === "log" || c === "clear") {
              return function () {
                for (var d = [], b = 0; b < arguments.length; b++) {
                  d[b] = arguments[b];
                }
              };
            }
          }
          return function () {
            for (var d = [], b = 0; b < arguments.length; b++) {
              d[b] = arguments[b];
            }
          };
        }
        var f = e("log");
        var g = e("table");
        var h = e("clear");
      }, function (e, b, c) {
        'use strict';

        b.a = function (m) {
          if (m === undefined) {
            m = {};
          }
          for (var n = m.includes, c = n === undefined ? [] : n, d = m.excludes, e = d === undefined ? [] : d, f = false, o = false, p = 0, q = c; p < q.length; p++) {
            if (q[p] === true) {
              f = true;
              break;
            }
          }
          for (var j = 0, r = e; j < r.length; j++) {
            if (r[j] === true) {
              o = true;
              break;
            }
          }
          return f && !o;
        };
      }, function (e, l, c) {
        'use strict';

        (function (d) {
          l.b = h;
          l.a = function () {
            for (var f, g = [], c = 0; c < arguments.length; c++) {
              g[c] = arguments[c];
            }
            var i = h();
            if (i == null ? undefined : i.document) {
              return (f = i.document).createElement.apply(f, g);
            } else {
              return {};
            }
          };
          l.c = function () {
            if (m) {
              return m;
            }
            if (i) {
              var d = new Blob([n.a.workerScript]);
              try {
                var b = URL.createObjectURL(d);
                m = new n.a(new Worker(b));
                URL.revokeObjectURL(b);
              } catch (c) {
                try {
                  m = new n.a(new Worker(`data:text/javascript;base64,${btoa(n.a.workerScript)}`));
                } catch (c) {
                  i = false;
                }
              }
              return m;
            }
          };
          c.d(l, "d", function () {
            return o;
          });
          var m;
          var n = c(10);
          var f = this && this.__awaiter || function (k, b, c, l) {
            return new (c || (c = Promise))(function (d, e) {
              function f(c) {
                try {
                  h(l.next(c));
                } catch (c) {
                  e(c);
                }
              }
              function g(c) {
                try {
                  h(l.throw(c));
                } catch (c) {
                  e(c);
                }
              }
              function h(e) {
                if (e.done) {
                  d(e.value);
                } else {
                  (function (d) {
                    if (d instanceof c) {
                      return d;
                    } else {
                      return new c(function (b) {
                        b(d);
                      });
                    }
                  })(e.value).then(f, g);
                }
              }
              h((l = l.apply(k, b || [])).next());
            });
          };
          var g = this && this.__generator || function (k, b) {
            var c;
            var l;
            var m;
            var n;
            var o = {
              label: 0,
              sent: function () {
                if (m[0] & 1) {
                  throw m[1];
                }
                return m[1];
              },
              trys: [],
              ops: []
            };
            n = {
              next: j(0),
              throw: j(1),
              return: j(2)
            };
            if (typeof Symbol == "function") {
              n[Symbol.iterator] = function () {
                return this;
              };
            }
            return n;
            function j(d) {
              return function (e) {
                return function (d) {
                  if (c) {
                    throw new TypeError("Generator is already executing.");
                  }
                  for (; n && (n = 0, d[0] && (o = 0)), o;) {
                    try {
                      c = 1;
                      if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                        return m;
                      }
                      l = 0;
                      if (m) {
                        d = [d[0] & 2, m.value];
                      }
                      switch (d[0]) {
                        case 0:
                        case 1:
                          m = d;
                          break;
                        case 4:
                          var e = {
                            value: d[1],
                            done: false
                          };
                          o.label++;
                          return e;
                        case 5:
                          o.label++;
                          l = d[1];
                          d = [0];
                          continue;
                        case 7:
                          d = o.ops.pop();
                          o.trys.pop();
                          continue;
                        default:
                          if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                            o = 0;
                            continue;
                          }
                          if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                            o.label = d[1];
                            break;
                          }
                          if (d[0] === 6 && o.label < m[1]) {
                            o.label = m[1];
                            m = d;
                            break;
                          }
                          if (m && o.label < m[2]) {
                            o.label = m[2];
                            o.ops.push(d);
                            break;
                          }
                          if (m[2]) {
                            o.ops.pop();
                          }
                          o.trys.pop();
                          continue;
                      }
                      d = b.call(k, o);
                    } catch (c) {
                      d = [6, c];
                      l = 0;
                    } finally {
                      c = m = 0;
                    }
                  }
                  if (d[0] & 5) {
                    throw d[1];
                  }
                  var f = {
                    value: d[0] ? d[1] : undefined,
                    done: true
                  };
                  return f;
                }([d, e]);
              };
            }
          };
          function h() {
            if (typeof self != "undefined") {
              return self;
            } else if (typeof window != "undefined") {
              return window;
            } else if (d !== undefined) {
              return d;
            } else {
              return this;
            }
          }
          var i = true;
          function o() {
            return f(this, undefined, undefined, function () {
              var d;
              return g(this, function (b) {
                switch (b.label) {
                  case 0:
                    d = false;
                    if (!navigator.brave) {
                      return [3, 4];
                    }
                    if (!navigator.brave.isBrave) {
                      return [3, 4];
                    }
                    b.label = 1;
                  case 1:
                    b.trys.push([1, 3,, 4]);
                    return [4, Promise.race([navigator.brave.isBrave(), new Promise(function (c) {
                      return setTimeout(function () {
                        return c(false);
                      }, 1000);
                    })])];
                  case 2:
                    d = b.sent();
                    return [3, 4];
                  case 3:
                    b.sent();
                    return [3, 4];
                  case 4:
                    o = function () {
                      return f(this, undefined, undefined, function () {
                        return g(this, function (b) {
                          return [2, d];
                        });
                      });
                    };
                    return [2, d];
                }
              });
            });
          }
        }).call(l, c(9));
      }, function (q, b, c) {
        'use strict';

        var d = {
          value: true
        };
        Object.defineProperty(b, "__esModule", d);
        b.addListener = function (c) {
          o.addListener(c);
        };
        b.removeListener = function (c) {
          o.removeListener(c);
        };
        b.isLaunch = function () {
          return o.isLaunch();
        };
        b.launch = function () {
          o.launch();
        };
        b.stop = function () {
          o.stop();
        };
        b.setDetectDelay = function (c) {
          o.setDetectDelay(c);
        };
        var e = c(8);
        var f = c(12);
        c.d(b, "DevtoolsDetector", function () {
          return e.a;
        });
        c.d(b, "checkers", function () {
          return f;
        });
        var g = c(23);
        c.d(b, "crashBrowserCurrentTab", function () {
          return g.b;
        });
        c.d(b, "crashBrowser", function () {
          return g.a;
        });
        var h = c(2);
        c.d(b, "match", function () {
          return h.a;
        });
        var i = c(3);
        c.d(b, "getGlobalThis", function () {
          return i.b;
        });
        c.d(b, "createElement", function () {
          return i.a;
        });
        c.d(b, "getWorkerConsole", function () {
          return i.c;
        });
        c.d(b, "isBrave", function () {
          return i.d;
        });
        var j = c(24);
        c.d(b, "versionMap", function () {
          return j.a;
        });
        var k = c(0);
        c.d(b, "userAgent", function () {
          return k.i;
        });
        c.d(b, "isFirefox", function () {
          return k.d;
        });
        c.d(b, "isIE", function () {
          return k.e;
        });
        c.d(b, "isEdge", function () {
          return k.c;
        });
        c.d(b, "isWebkit", function () {
          return k.h;
        });
        c.d(b, "isIqiyiApp", function () {
          return k.f;
        });
        c.d(b, "isChrome", function () {
          return k.b;
        });
        c.d(b, "isSafari", function () {
          return k.g;
        });
        c.d(b, "inBrowser", function () {
          return k.a;
        });
        var l = c(1);
        c.d(b, "log", function () {
          return l.b;
        });
        c.d(b, "table", function () {
          return l.c;
        });
        c.d(b, "clear", function () {
          return l.a;
        });
        var m = c(5);
        c.d(b, "isMac", function () {
          return m.d;
        });
        c.d(b, "isIpad", function () {
          return m.b;
        });
        c.d(b, "isIphone", function () {
          return m.c;
        });
        c.d(b, "isAndroid", function () {
          return m.a;
        });
        c.d(b, "isWindows", function () {
          return m.e;
        });
        var n = {
          checkers: [f.erudaChecker, f.elementIdChecker, f.devtoolsFormatterChecker, f.performanceChecker, f.debuggerChecker]
        };
        var o = new e.a(n);
        b.default = o;
      }, function (k, b, c) {
        'use strict';

        c.d(b, "d", function () {
          return e;
        });
        c.d(b, "b", function () {
          return f;
        });
        c.d(b, "c", function () {
          return g;
        });
        c.d(b, "a", function () {
          return h;
        });
        c.d(b, "e", function () {
          return i;
        });
        var d = c(0);
        var e = /macintosh/i.test(d.i);
        var f = /ipad/i.test(d.i) || e && navigator.maxTouchPoints > 1;
        var g = /iphone/i.test(d.i);
        var h = /android/i.test(d.i);
        var i = /windows/i.test(d.i);
      }, function (e, b, c) {
        'use strict';

        b.a = function () {
          if (typeof performance != "undefined") {
            return performance.now();
          } else {
            return Date.now();
          }
        };
      }, function (f, b, c) {
        'use strict';

        b.a = function () {
          if (d === null) {
            d = function () {
              for (var e = function () {
                  for (var d = {}, b = 0; b < 500; b++) {
                    d[`${b}`] = `${b}`;
                  }
                  return d;
                }(), b = [], c = 0; c < 50; c++) {
                b.push(e);
              }
              return b;
            }();
          }
          return d;
        };
        var d = null;
      }, function (i, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return f;
        });
        var d = c(0);
        var e = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var j = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var f = function () {
          function c(d) {
            var b = d.checkers;
            this._listeners = [];
            this._isOpen = false;
            this._detectLoopStopped = true;
            this._detectLoopDelay = 500;
            this._checkers = b.slice();
          }
          Object.defineProperty(c.prototype, "isOpen", {
            get: function () {
              return this._isOpen;
            },
            enumerable: false,
            configurable: true
          });
          c.prototype.launch = function () {
            if (d.a) {
              if (this._detectLoopDelay <= 0) {
                this.setDetectDelay(500);
              }
              if (this._detectLoopStopped) {
                this._detectLoopStopped = false;
                this._detectLoop();
              }
            }
          };
          c.prototype.stop = function () {
            if (!this._detectLoopStopped) {
              this._detectLoopStopped = true;
              this._isOpen = false;
              clearTimeout(this._timer);
            }
          };
          c.prototype.isLaunch = function () {
            return !this._detectLoopStopped;
          };
          c.prototype.setDetectDelay = function (c) {
            this._detectLoopDelay = c;
          };
          c.prototype.addListener = function (c) {
            this._listeners.push(c);
          };
          c.prototype.removeListener = function (d) {
            this._listeners = this._listeners.filter(function (b) {
              return b !== d;
            });
          };
          c.prototype._broadcast = function (f) {
            for (var b = 0, g = this._listeners; b < g.length; b++) {
              var d = g[b];
              try {
                d(f.isOpen, f);
              } catch (c) {}
            }
          };
          c.prototype._detectLoop = function () {
            return e(this, undefined, undefined, function () {
              var i;
              var k;
              var l;
              var m;
              var g;
              var n = this;
              return j(this, function (b) {
                switch (b.label) {
                  case 0:
                    i = false;
                    k = "";
                    l = 0;
                    m = this._checkers;
                    b.label = 1;
                  case 1:
                    if (l < m.length) {
                      return [4, (g = m[l]).isEnable()];
                    } else {
                      return [3, 6];
                    }
                  case 2:
                    if (b.sent()) {
                      k = g.name;
                      return [4, g.isOpen()];
                    } else {
                      return [3, 4];
                    }
                  case 3:
                    i = b.sent();
                    b.label = 4;
                  case 4:
                    if (i) {
                      return [3, 6];
                    }
                    b.label = 5;
                  case 5:
                    l++;
                    return [3, 1];
                  case 6:
                    if (i !== this._isOpen) {
                      this._isOpen = i;
                      this._broadcast({
                        isOpen: i,
                        checkerName: k
                      });
                    }
                    if (this._detectLoopDelay > 0 && !this._detectLoopStopped) {
                      this._timer = setTimeout(function () {
                        return n._detectLoop();
                      }, this._detectLoopDelay);
                    } else {
                      this.stop();
                    }
                    return [2];
                }
              });
            });
          };
          return c;
        }();
      }, function (e, b) {
        var c;
        c = function () {
          return this;
        }();
        try {
          c = c || Function("return this")() || (0, eval)("this");
        } catch (d) {
          if (typeof window == "object") {
            c = window;
          }
        }
        e.exports = c;
      }, function (j, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return d;
        });
        var k = c(11);
        var e = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var l = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var f = this && this.__spreadArray || function (h, b, c) {
          if (c || arguments.length === 2) {
            for (var d, i = 0, j = b.length; i < j; i++) {
              if (!(!d && i in b)) {
                if (!d) {
                  d = Array.prototype.slice.call(b, 0, i);
                }
                d[i] = b[i];
              }
            }
          }
          return h.concat(d || Array.prototype.slice.call(b));
        };
        var d = function () {
          function c(d) {
            var h = this;
            this.callbacks = new Map();
            this.worker = d;
            this.worker.onmessage = function (c) {
              var b = c.data;
              var d = b.id;
              var e = h.callbacks.get(b.id);
              var f = {
                time: b.time
              };
              if (e) {
                e(f);
                h.callbacks.delete(d);
              }
            };
            this.log = function () {
              for (var c = [], b = 0; b < arguments.length; b++) {
                c[b] = arguments[b];
              }
              return h.send.apply(h, f(["log"], c, false));
            };
            this.table = function () {
              for (var c = [], b = 0; b < arguments.length; b++) {
                c[b] = arguments[b];
              }
              return h.send.apply(h, f(["table"], c, false));
            };
            this.clear = function () {
              for (var c = [], b = 0; b < arguments.length; b++) {
                c[b] = arguments[b];
              }
              return h.send.apply(h, f(["clear"], c, false));
            };
          }
          c.prototype.send = function (h) {
            for (var b = [], c = 1; c < arguments.length; c++) {
              b[c - 1] = arguments[c];
            }
            return e(this, undefined, undefined, function () {
              var c;
              var i = this;
              return l(this, function (d) {
                c = Object(k.a)();
                return [2, new Promise(function (d, e) {
                  i.callbacks.set(c, d);
                  i.worker.postMessage({
                    id: c,
                    type: h,
                    payload: b
                  });
                  setTimeout(function () {
                    e(new Error("timeout"));
                    i.callbacks.delete(c);
                  }, 2000);
                })];
              });
            });
          };
          c.workerScript = `
onmessage = function(event) {
  var action = event.data;
  var startTime = performance.now()

  console[action.type](...action.payload);
  postMessage({
    id: action.id,
    time: performance.now() - startTime
  })
}
`;
          return c;
        }();
      }, function (f, b, c) {
        'use strict';

        b.a = function () {
          if (d > Number.MAX_SAFE_INTEGER) {
            d = 0;
          }
          return d++;
        };
        var d = 0;
      }, function (p, b, c) {
        'use strict';

        var d = {
          value: true
        };
        Object.defineProperty(b, "__esModule", d);
        var e = c(13);
        c.d(b, "depRegToStringChecker", function () {
          return e.a;
        });
        var f = c(14);
        c.d(b, "elementIdChecker", function () {
          return f.a;
        });
        var g = c(15);
        c.d(b, "functionToStringChecker", function () {
          return g.a;
        });
        var h = c(16);
        c.d(b, "regToStringChecker", function () {
          return h.a;
        });
        var i = c(17);
        c.d(b, "debuggerChecker", function () {
          return i.a;
        });
        var j = c(18);
        c.d(b, "dateToStringChecker", function () {
          return j.a;
        });
        var k = c(19);
        c.d(b, "performanceChecker", function () {
          return k.a;
        });
        var l = c(20);
        c.d(b, "erudaChecker", function () {
          return l.a;
        });
        var m = c(21);
        c.d(b, "devtoolsFormatterChecker", function () {
          return m.a;
        });
        var n = c(22);
        c.d(b, "workerPerformanceChecker", function () {
          return n.a;
        });
      }, function (m, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return n;
        });
        var d = c(0);
        var e = c(1);
        var f = c(2);
        var g = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var h = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var i = / /;
        var j = false;
        i.toString = function () {
          j = true;
          return n.name;
        };
        var n = {
          name: "dep-reg-to-string",
          isOpen: function () {
            return g(this, undefined, undefined, function () {
              return h(this, function (d) {
                var b = {
                  dep: i
                };
                j = false;
                Object(e.c)(b);
                Object(e.a)();
                return [2, j];
              });
            });
          },
          isEnable: function () {
            return g(this, undefined, undefined, function () {
              return h(this, function (e) {
                var b = {
                  includes: [true],
                  excludes: [d.d, d.e]
                };
                return [2, Object(f.a)(b)];
              });
            });
          }
        };
      }, function (n, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return o;
        });
        var d = c(0);
        var e = c(1);
        var f = c(2);
        var g = c(3);
        var h = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var i = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var j = Object(g.a)("div");
        var k = false;
        Object.defineProperty(j, "id", {
          get: function () {
            k = true;
            return o.name;
          },
          configurable: true
        });
        var o = {
          name: "element-id",
          isOpen: function () {
            return h(this, undefined, undefined, function () {
              return i(this, function (c) {
                k = false;
                Object(e.b)(j);
                Object(e.a)();
                return [2, k];
              });
            });
          },
          isEnable: function () {
            return h(this, undefined, undefined, function () {
              return i(this, function (e) {
                var b = {
                  includes: [d.g]
                };
                return [2, Object(f.a)(b)];
              });
            });
          }
        };
      }, function (n, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return o;
        });
        var d = c(0);
        var e = c(1);
        var f = c(5);
        var g = c(2);
        var h = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var i = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        function j() {}
        var k = 0;
        j.toString = function () {
          k++;
          return "";
        };
        var o = {
          name: "function-to-string",
          isOpen: function () {
            return h(this, undefined, undefined, function () {
              return i(this, function (c) {
                k = 0;
                Object(e.b)(j);
                Object(e.a)();
                return [2, k === 2];
              });
            });
          },
          isEnable: function () {
            return h(this, undefined, undefined, function () {
              var e;
              return i(this, function (b) {
                e = f.b || f.c;
                return [2, Object(g.a)({
                  includes: [true],
                  excludes: [d.f, d.d, e && d.b, e && d.c]
                })];
              });
            });
          }
        };
      }, function (m, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return n;
        });
        var d = c(1);
        var e = c(0);
        var f = c(2);
        var g = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var h = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var i = / /;
        var j = false;
        i.toString = function () {
          j = true;
          return n.name;
        };
        var n = {
          name: "reg-to-string",
          isOpen: function () {
            return g(this, undefined, undefined, function () {
              return h(this, function (c) {
                j = false;
                Object(d.b)(i);
                Object(d.a)();
                return [2, j];
              });
            });
          },
          isEnable: function () {
            return g(this, undefined, undefined, function () {
              return h(this, function (d) {
                var b = {
                  includes: [true],
                  excludes: [e.h]
                };
                return [2, Object(f.a)(b)];
              });
            });
          }
        };
      }, function (i, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return g;
        });
        var d = c(6);
        var e = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var f = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var g = {
          name: "debugger-checker",
          isOpen: function () {
            return e(this, undefined, undefined, function () {
              var e;
              return f(this, function (b) {
                e = Object(d.a)();
                try {
                  (function () {}).constructor("debugger")();
                } catch (c) {}
                return [2, Object(d.a)() - e > 100];
              });
            });
          },
          isEnable: function () {
            return e(this, undefined, undefined, function () {
              return f(this, function (c) {
                return [2, true];
              });
            });
          }
        };
      }, function (n, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return o;
        });
        var d = c(0);
        var e = c(1);
        var f = c(2);
        var g = c(4);
        var h = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var i = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var j = new Date();
        var k = 0;
        j.toString = function () {
          k++;
          return "";
        };
        var o = {
          name: "date-to-string",
          isOpen: function () {
            return h(this, undefined, undefined, function () {
              return i(this, function (c) {
                k = 0;
                Object(e.b)(j);
                Object(e.a)();
                return [2, k === 2];
              });
            });
          },
          isEnable: function () {
            return h(this, undefined, undefined, function () {
              return i(this, function (e) {
                var b = {
                  includes: [d.b],
                  excludes: [(g.isIpad || g.isIphone) && d.b]
                };
                return [2, Object(f.a)(b)];
              });
            });
          }
        };
      }, function (p, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return l;
        });
        var q = c(1);
        var d = c(0);
        var e = c(7);
        var f = c(2);
        var g = c(3);
        var h = c(6);
        var i = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var j = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var k = 0;
        var l = {
          name: "performance",
          isOpen: function () {
            return i(this, undefined, undefined, function () {
              var f;
              var i;
              return j(this, function (b) {
                switch (b.label) {
                  case 0:
                    f = function () {
                      var d = Object(e.a)();
                      var b = Object(h.a)();
                      Object(q.c)(d);
                      return Object(h.a)() - b;
                    }();
                    i = Math.max(n(), n());
                    k = Math.max(k, i);
                    Object(q.a)();
                    if (f === 0) {
                      return [2, false];
                    } else if (k !== 0) {
                      return [3, 2];
                    } else {
                      return [4, Object(g.d)()];
                    }
                  case 1:
                    if (b.sent()) {
                      return [2, true];
                    } else {
                      return [2, false];
                    }
                  case 2:
                    return [2, f > k * 10];
                }
              });
            });
          },
          isEnable: function () {
            return i(this, undefined, undefined, function () {
              return j(this, function (e) {
                var b = {
                  includes: [d.b, d.g, d.d],
                  excludes: []
                };
                return [2, Object(f.a)(b)];
              });
            });
          }
        };
        function n() {
          var d = Object(e.a)();
          var b = Object(h.a)();
          Object(q.b)(d);
          return Object(h.a)() - b;
        }
      }, function (h, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return f;
        });
        var d = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var e = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var f = {
          name: "eruda",
          isOpen: function () {
            var c;
            return d(this, undefined, undefined, function () {
              return e(this, function (b) {
                if (typeof eruda != "undefined") {
                  return [2, ((c = eruda === null || eruda === undefined ? undefined : eruda._devTools) === null || c === undefined ? undefined : c._isShow) === true];
                } else {
                  return [2, false];
                }
              });
            });
          },
          isEnable: function () {
            return d(this, undefined, undefined, function () {
              return e(this, function (c) {
                return [2, true];
              });
            });
          }
        };
      }, function (k, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return i;
        });
        var d = c(1);
        var e = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var f = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var g = false;
        var l = {
          header: function () {
            g = true;
            return null;
          }
        };
        var i = {
          name: "DevtoolsFormatters",
          isOpen: function () {
            return e(this, undefined, undefined, function () {
              return f(this, function (c) {
                if (window.devtoolsFormatters) {
                  if (window.devtoolsFormatters.indexOf(l) === -1) {
                    window.devtoolsFormatters.push(l);
                  }
                } else {
                  window.devtoolsFormatters = [l];
                }
                g = false;
                Object(d.b)({});
                Object(d.a)();
                return [2, g];
              });
            });
          },
          isEnable: function () {
            return e(this, undefined, undefined, function () {
              return f(this, function (c) {
                return [2, true];
              });
            });
          }
        };
      }, function (m, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return n;
        });
        var d = c(0);
        var e = c(2);
        var f = c(3);
        var g = c(7);
        var h = this && this.__awaiter || function (k, b, c, l) {
          return new (c || (c = Promise))(function (d, e) {
            function f(c) {
              try {
                h(l.next(c));
              } catch (c) {
                e(c);
              }
            }
            function g(c) {
              try {
                h(l.throw(c));
              } catch (c) {
                e(c);
              }
            }
            function h(e) {
              if (e.done) {
                d(e.value);
              } else {
                (function (d) {
                  if (d instanceof c) {
                    return d;
                  } else {
                    return new c(function (b) {
                      b(d);
                    });
                  }
                })(e.value).then(f, g);
              }
            }
            h((l = l.apply(k, b || [])).next());
          });
        };
        var i = this && this.__generator || function (k, b) {
          var c;
          var l;
          var m;
          var n;
          var o = {
            label: 0,
            sent: function () {
              if (m[0] & 1) {
                throw m[1];
              }
              return m[1];
            },
            trys: [],
            ops: []
          };
          n = {
            next: j(0),
            throw: j(1),
            return: j(2)
          };
          if (typeof Symbol == "function") {
            n[Symbol.iterator] = function () {
              return this;
            };
          }
          return n;
          function j(d) {
            return function (e) {
              return function (d) {
                if (c) {
                  throw new TypeError("Generator is already executing.");
                }
                for (; n && (n = 0, d[0] && (o = 0)), o;) {
                  try {
                    c = 1;
                    if (l && (m = d[0] & 2 ? l.return : d[0] ? l.throw || ((m = l.return) && m.call(l), 0) : l.next) && !(m = m.call(l, d[1])).done) {
                      return m;
                    }
                    l = 0;
                    if (m) {
                      d = [d[0] & 2, m.value];
                    }
                    switch (d[0]) {
                      case 0:
                      case 1:
                        m = d;
                        break;
                      case 4:
                        var e = {
                          value: d[1],
                          done: false
                        };
                        o.label++;
                        return e;
                      case 5:
                        o.label++;
                        l = d[1];
                        d = [0];
                        continue;
                      case 7:
                        d = o.ops.pop();
                        o.trys.pop();
                        continue;
                      default:
                        if (!(m = (m = o.trys).length > 0 && m[m.length - 1]) && (d[0] === 6 || d[0] === 2)) {
                          o = 0;
                          continue;
                        }
                        if (d[0] === 3 && (!m || d[1] > m[0] && d[1] < m[3])) {
                          o.label = d[1];
                          break;
                        }
                        if (d[0] === 6 && o.label < m[1]) {
                          o.label = m[1];
                          m = d;
                          break;
                        }
                        if (m && o.label < m[2]) {
                          o.label = m[2];
                          o.ops.push(d);
                          break;
                        }
                        if (m[2]) {
                          o.ops.pop();
                        }
                        o.trys.pop();
                        continue;
                    }
                    d = b.call(k, o);
                  } catch (c) {
                    d = [6, c];
                    l = 0;
                  } finally {
                    c = m = 0;
                  }
                }
                if (d[0] & 5) {
                  throw d[1];
                }
                var f = {
                  value: d[0] ? d[1] : undefined,
                  done: true
                };
                return f;
              }([d, e]);
            };
          }
        };
        var j = 0;
        var n = {
          name: "worker-performance",
          isOpen: function () {
            return h(this, undefined, undefined, function () {
              var k;
              var l;
              var m;
              return i(this, function (b) {
                switch (b.label) {
                  case 0:
                    if ((k = Object(f.c)()) == null) {
                      return [2, false];
                    } else {
                      return [4, function (e) {
                        return h(this, undefined, undefined, function () {
                          var b;
                          return i(this, function (c) {
                            switch (c.label) {
                              case 0:
                                b = Object(g.a)();
                                return [4, e.table(b)];
                              case 1:
                                return [2, c.sent().time];
                            }
                          });
                        });
                      }(k)];
                    }
                  case 1:
                    l = b.sent();
                    return [4, function (e) {
                      return h(this, undefined, undefined, function () {
                        var b;
                        return i(this, function (c) {
                          switch (c.label) {
                            case 0:
                              b = Object(g.a)();
                              return [4, e.log(b)];
                            case 1:
                              return [2, c.sent().time];
                          }
                        });
                      });
                    }(k)];
                  case 2:
                    m = b.sent();
                    j = Math.max(j, m);
                    return [4, k.clear()];
                  case 3:
                    b.sent();
                    if (l === 0) {
                      return [2, false];
                    } else if (j !== 0) {
                      return [3, 5];
                    } else {
                      return [4, Object(f.d)()];
                    }
                  case 4:
                    if (b.sent()) {
                      return [2, true];
                    } else {
                      return [2, false];
                    }
                  case 5:
                    return [2, l > j * 10];
                }
              });
            });
          },
          isEnable: function () {
            return h(this, undefined, undefined, function () {
              return i(this, function (f) {
                var b = {
                  includes: [d.b],
                  excludes: []
                };
                return [2, Object(e.a)(b)];
              });
            });
          }
        };
      }, function (f, b, c) {
        'use strict';

        b.b = function () {
          if (d.a) {
            for (var c = 0; c < Number.MAX_VALUE; c++) {
              window[`${c}`] = new Array(Math.pow(2, 32) - 1).fill(0);
            }
          }
        };
        b.a = function () {
          if (d.a) {
            for (var c = [];;) {
              c.push(0);
              location.reload();
            }
          }
        };
        var d = c(0);
      }, function (k, b, c) {
        'use strict';

        c.d(b, "a", function () {
          return d;
        });
        for (var d = {}, e = 0, l = (c(0).i || "").match(/\w+\/(\d|\.)+(\s|$)/gi) || []; e < l.length; e++) {
          var g = l[e].split("/");
          var m = g[0];
          var n = g[1];
          d[m] = n;
        }
      }]);
    },
    624: function (i, b, c) {
      var d = c(73);
      var e = c(915);
      var f = c(478);
      var g = d ? d.toStringTag : undefined;
      i.exports = function (c) {
        if (c == null) {
          if (c === undefined) {
            return "[object Undefined]";
          } else {
            return "[object Null]";
          }
        } else if (g && g in Object(c)) {
          return e(c);
        } else {
          return f(c);
        }
      };
    },
    625: function (r, b, c) {
      var s = c(978);
      function e() {
        var t;
        var c;
        var b = typeof Symbol == "function" ? Symbol : {};
        var f = b.iterator || "@@iterator";
        var g = b.toStringTag || "@@toStringTag";
        function h(d, b, e, f) {
          var g = b && b.prototype instanceof k ? b : k;
          var h = Object.create(g.prototype);
          s(h, "_invoke", function (d, b, e) {
            var k;
            var r;
            var s;
            var u = 0;
            var q = e || [];
            var v = false;
            var l = {
              p: 0,
              n: 0,
              v: t,
              a: f,
              f: f.bind(t, 4),
              d: function (c, b) {
                k = c;
                r = 0;
                s = t;
                l.n = b;
                return j;
              }
            };
            function f(d, b) {
              r = d;
              s = b;
              c = 0;
              for (; !v && u && !e && c < q.length; c++) {
                var e;
                var h = q[c];
                var i = l.p;
                var k = h[2];
                if (d > 3) {
                  if (e = k === b) {
                    s = h[(r = h[4]) ? 5 : (r = 3, 3)];
                    h[4] = h[5] = t;
                  }
                } else if (h[0] <= i) {
                  if (e = d < 2 && i < h[1]) {
                    r = 0;
                    l.v = b;
                    l.n = h[1];
                  } else if (i < k && (e = d < 3 || h[0] > b || b > k)) {
                    h[4] = d;
                    h[5] = b;
                    l.n = k;
                    r = 0;
                  }
                }
              }
              if (e || d > 1) {
                return j;
              }
              v = true;
              throw b;
            }
            return function (e, g, h) {
              if (u > 1) {
                throw TypeError("Generator is already running");
              }
              if (v && g === 1) {
                f(g, h);
              }
              r = g;
              s = h;
              for (; (c = r < 2 ? t : s) || !v;) {
                if (!k) {
                  if (r) {
                    if (r < 3) {
                      if (r > 1) {
                        l.n = -1;
                      }
                      f(r, s);
                    } else {
                      l.n = s;
                    }
                  } else {
                    l.v = s;
                  }
                }
                try {
                  u = 2;
                  if (k) {
                    if (!r) {
                      e = "next";
                    }
                    if (c = k[e]) {
                      if (!(c = c.call(k, s))) {
                        throw TypeError("iterator result is not an object");
                      }
                      if (!c.done) {
                        return c;
                      }
                      s = c.value;
                      if (r < 2) {
                        r = 0;
                      }
                    } else {
                      if (r === 1 && (c = k.return)) {
                        c.call(k);
                      }
                      if (r < 2) {
                        s = TypeError("The iterator does not provide a '" + e + "' method");
                        r = 1;
                      }
                    }
                    k = t;
                  } else if ((c = (v = l.n < 0) ? s : d.call(b, l)) !== j) {
                    break;
                  }
                } catch (c) {
                  k = t;
                  r = 1;
                  s = c;
                } finally {
                  u = 1;
                }
              }
              var i = {
                value: c,
                done: v
              };
              return i;
            };
          }(d, e, f), true);
          return h;
        }
        var j = {};
        function k() {}
        function i() {}
        function l() {}
        c = Object.getPrototypeOf;
        var m = [][f] ? c(c([][f]())) : (s(c = {}, f, function () {
          return this;
        }), c);
        var n = l.prototype = k.prototype = Object.create(m);
        function o(c) {
          if (Object.setPrototypeOf) {
            Object.setPrototypeOf(c, l);
          } else {
            c.__proto__ = l;
            s(c, g, "GeneratorFunction");
          }
          c.prototype = Object.create(n);
          return c;
        }
        i.prototype = l;
        s(n, "constructor", l);
        s(l, "constructor", i);
        i.displayName = "GeneratorFunction";
        s(l, g, "GeneratorFunction");
        s(n);
        s(n, g, "Generator");
        s(n, f, function () {
          return this;
        });
        s(n, "toString", function () {
          return "[object Generator]";
        });
        return (r.exports = e = function () {
          var c = {
            w: h,
            m: o
          };
          return c;
        }, r.exports.__esModule = true, r.exports.default = r.exports)();
      }
      r.exports = e;
      r.exports.__esModule = true;
      r.exports.default = r.exports;
    },
    633: function (m, b, c) {
      var d;
      var n;
      var o;
      var p;
      var q;
      var r;
      var s;
      var t;
      t = c(126);
      c(856);
      c(490);
      n = (d = t).lib;
      o = n.Base;
      p = n.WordArray;
      q = d.algo;
      r = q.MD5;
      s = q.EvpKDF = o.extend({
        cfg: o.extend({
          keySize: 4,
          hasher: r,
          iterations: 1
        }),
        init: function (c) {
          this.cfg = this.cfg.extend(c);
        },
        compute: function (h, b) {
          for (var c, m = this.cfg, e = m.hasher.create(), f = p.create(), g = f.words, i = m.keySize, j = m.iterations; g.length < i;) {
            if (c) {
              e.update(c);
            }
            c = e.update(h).finalize(b);
            e.reset();
            for (var k = 1; k < j; k++) {
              c = e.finalize(c);
              e.reset();
            }
            f.concat(c);
          }
          f.sigBytes = i * 4;
          return f;
        }
      });
      d.EvpKDF = function (e, b, c) {
        return s.create(c).compute(e, b);
      };
      m.exports = t.EvpKDF;
    },
    645: function (j, b, c) {
      var y = c(717);
      var e = c(884);
      var f = c(86);
      var g = Math.max;
      var h = Math.min;
      j.exports = function (i, z, b) {
        var A;
        var B;
        var C;
        var D;
        var E;
        var F;
        var G = 0;
        var d = false;
        var H = false;
        var I = true;
        if (typeof i != "function") {
          throw new TypeError("Expected a function");
        }
        function J(b) {
          var c = A;
          var d = B;
          A = B = undefined;
          G = b;
          return D = i.apply(d, c);
        }
        function t(c) {
          var b = c - F;
          return F === undefined || b >= z || b < 0 || H && c - G >= C;
        }
        function u() {
          var c = e();
          if (t(c)) {
            return v(c);
          }
          E = setTimeout(u, function (c) {
            var b = z - (c - F);
            if (H) {
              return h(b, C - (c - G));
            } else {
              return b;
            }
          }(c));
        }
        function v(c) {
          E = undefined;
          if (I && A) {
            return J(c);
          } else {
            A = B = undefined;
            return D;
          }
        }
        function w() {
          var c = e();
          var b = t(c);
          A = arguments;
          B = this;
          F = c;
          if (b) {
            if (E === undefined) {
              return function (c) {
                G = c;
                E = setTimeout(u, z);
                if (d) {
                  return J(c);
                } else {
                  return D;
                }
              }(F);
            }
            if (H) {
              clearTimeout(E);
              E = setTimeout(u, z);
              return J(F);
            }
          }
          if (E === undefined) {
            E = setTimeout(u, z);
          }
          return D;
        }
        z = f(z) || 0;
        if (y(b)) {
          d = !!b.leading;
          C = (H = "maxWait" in b) ? g(f(b.maxWait) || 0, z) : C;
          I = "trailing" in b ? !!b.trailing : I;
        }
        w.cancel = function () {
          if (E !== undefined) {
            clearTimeout(E);
          }
          G = 0;
          A = F = B = E = undefined;
        };
        w.flush = function () {
          if (E === undefined) {
            return D;
          } else {
            return v(e());
          }
        };
        return w;
      };
    },
    717: function (c) {
      c.exports = function (d) {
        var b = typeof d;
        return d != null && (b == "object" || b == "function");
      };
    },
    770: function (g, b, c) {
      var d = c(624);
      var e = c(50);
      g.exports = function (c) {
        return typeof c == "symbol" || e(c) && d(c) == "[object Symbol]";
      };
    },
    775: function (g, b, c) {
      var l = c(532);
      var e = c(978);
      g.exports = function b(m, f) {
        function j(b, c, d, e) {
          try {
            var g = m[b](c);
            var h = g.value;
            if (h instanceof l) {
              return f.resolve(h.v).then(function (c) {
                j("next", c, d, e);
              }, function (c) {
                j("throw", c, d, e);
              });
            } else {
              return f.resolve(h).then(function (c) {
                g.value = c;
                d(g);
              }, function (c) {
                return j("throw", c, d, e);
              });
            }
          } catch (c) {
            e(c);
          }
        }
        var c;
        if (!this.next) {
          e(b.prototype);
          e(b.prototype, typeof Symbol == "function" && Symbol.asyncIterator || "@asyncIterator", function () {
            return this;
          });
        }
        e(this, "_invoke", function (g, b, h) {
          function d() {
            return new f(function (b, c) {
              j(g, h, b, c);
            });
          }
          return c = c ? c.then(d, d) : d();
        }, true);
      };
      g.exports.__esModule = true;
      g.exports.default = g.exports;
    },
    856: function (m, b, c) {
      var d;
      var n;
      var o;
      var p;
      var q;
      var r;
      var s;
      var t;
      t = c(126);
      n = (d = t).lib;
      o = n.WordArray;
      p = n.Hasher;
      q = d.algo;
      r = [];
      s = q.SHA1 = p.extend({
        _doReset: function () {
          this._hash = new o.init([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
        },
        _doProcessBlock: function (j, b) {
          for (var c = this._hash.words, d = c[0], n = c[1], o = c[2], p = c[3], q = c[4], s = 0; s < 80; s++) {
            if (s < 16) {
              r[s] = j[b + s] | 0;
            } else {
              var t = r[s - 3] ^ r[s - 8] ^ r[s - 14] ^ r[s - 16];
              r[s] = t << 1 | t >>> 31;
            }
            var u = (d << 5 | d >>> 27) + q + r[s];
            u += s < 20 ? 1518500249 + (n & o | ~n & p) : s < 40 ? 1859775393 + (n ^ o ^ p) : s < 60 ? (n & o | n & p | o & p) - 1894007588 : (n ^ o ^ p) - 899497514;
            q = p;
            p = o;
            o = n << 30 | n >>> 2;
            n = d;
            d = u;
          }
          c[0] = c[0] + d | 0;
          c[1] = c[1] + n | 0;
          c[2] = c[2] + o | 0;
          c[3] = c[3] + p | 0;
          c[4] = c[4] + q | 0;
        },
        _doFinalize: function () {
          var f = this._data;
          var b = f.words;
          var c = this._nDataBytes * 8;
          var d = f.sigBytes * 8;
          b[d >>> 5] |= 128 << 24 - d % 32;
          b[14 + (d + 64 >>> 9 << 4)] = Math.floor(c / 4294967296);
          b[15 + (d + 64 >>> 9 << 4)] = c;
          f.sigBytes = b.length * 4;
          this._process();
          return this._hash;
        },
        clone: function () {
          var c = p.clone.call(this);
          c._hash = this._hash.clone();
          return c;
        }
      });
      d.SHA1 = p._createHelper(s);
      d.HmacSHA1 = p._createHmacHelper(s);
      m.exports = t.SHA1;
    },
    884: function (f, b, c) {
      var d = c(453);
      f.exports = function () {
        return d.Date.now();
      };
    },
    906: function (c) {
      c.exports = m;
      c.exports.__esModule = true;
      c.exports.default = c.exports;
    },
    915: function (j, b, c) {
      var d = c(73);
      var e = Object.prototype;
      var k = e.hasOwnProperty;
      var g = e.toString;
      var h = d ? d.toStringTag : undefined;
      j.exports = function (i) {
        var b = k.call(i, h);
        var c = i[h];
        try {
          i[h] = undefined;
          var d = true;
        } catch (c) {}
        var e = g.call(i);
        if (d) {
          if (b) {
            i[h] = c;
          } else {
            delete i[h];
          }
        }
        return e;
      };
    },
    928: function (f, b, c) {
      var d = typeof c.g == "object" && c.g && c.g.Object === Object && c.g;
      f.exports = d;
    },
    936: function () {},
    953: function (f, b, c) {
      var g;
      g = c(126);
      (function () {
        var e = g;
        var j = e.lib.WordArray;
        function k(c, b, d) {
          for (var e = [], f = 0, k = 0; k < b; k++) {
            if (k % 4) {
              var l = d[c.charCodeAt(k - 1)] << k % 4 * 2 | d[c.charCodeAt(k)] >>> 6 - k % 4 * 2;
              e[f >>> 2] |= l << 24 - f % 4 * 8;
              f++;
            }
          }
          return j.create(e, f);
        }
        e.enc.Base64 = {
          stringify: function (k) {
            var b = k.words;
            var c = k.sigBytes;
            var d = this._map;
            k.clamp();
            for (var e = [], f = 0; f < c; f += 3) {
              for (var l = (b[f >>> 2] >>> 24 - f % 4 * 8 & 255) << 16 | (b[f + 1 >>> 2] >>> 24 - (f + 1) % 4 * 8 & 255) << 8 | b[f + 2 >>> 2] >>> 24 - (f + 2) % 4 * 8 & 255, m = 0; m < 4 && f + m * 0.75 < c; m++) {
                e.push(d.charAt(l >>> (3 - m) * 6 & 63));
              }
            }
            var n = d.charAt(64);
            if (n) {
              for (; e.length % 4;) {
                e.push(n);
              }
            }
            return e.join("");
          },
          parse: function (d) {
            var b = d.length;
            var j = this._map;
            var e = this._reverseMap;
            if (!e) {
              e = this._reverseMap = [];
              for (var l = 0; l < j.length; l++) {
                e[j.charCodeAt(l)] = l;
              }
            }
            var m = j.charAt(64);
            if (m) {
              var h = d.indexOf(m);
              if (h !== -1) {
                b = h;
              }
            }
            return k(d, b, e);
          },
          _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
        };
      })();
      f.exports = g.enc.Base64;
    },
    976: function (d) {
      var e = /\s/;
      d.exports = function (c) {
        for (var b = c.length; b-- && e.test(c.charAt(b)););
        return b;
      };
    },
    978: function (c) {
      // 定义一个辅助函数来设置属性
      var s = function(obj, key, value) {
        if (arguments.length === 1) {
          return obj;
        }
        if (typeof value === 'function') {
          Object.defineProperty(obj, key, {
            value: value,
            writable: true,
            enumerable: false,
            configurable: true
          });
        } else {
          Object.defineProperty(obj, key, {
            value: value,
            writable: true,
            enumerable: false,
            configurable: true
          });
        }
        return obj;
      };
      c.exports = s;
      c.exports.__esModule = true;
      c.exports.default = c.exports;
    }
  };
  var m = {};
  function wb(b) {
    var c = m[b];
    if (c !== undefined) {
      return c.exports;
    }
    var d = m[b] = {
      exports: {}
    };
    h[b].call(d.exports, d, d.exports, wb);
    return d.exports;
  }
  wb.n = function (d) {
    var b = d && d.__esModule ? function () {
      return d.default;
    } : function () {
      return d;
    };
    wb.d(b, {
      a: b
    });
    return b;
  };
  wb.d = function (d, b) {
    for (var c in b) {
      if (wb.o(b, c) && !wb.o(d, c)) {
        Object.defineProperty(d, c, {
          enumerable: true,
          get: b[c]
        });
      }
    }
  };
  wb.g = function () {
    if (typeof globalThis == "object") {
      return globalThis;
    }
    try {
      return this || new Function("return this")();
    } catch (c) {
      if (typeof window == "object") {
        return window;
      }
    }
  }();
  wb.o = function (d, b) {
    return Object.prototype.hasOwnProperty.call(d, b);
  };
  (function () {
    'use strict';

    function c(k, b, c, d, e, f, g) {
      try {
        var h = k[f](g);
        var i = h.value;
      } catch (d) {
        c(d);
        return;
      }
      if (h.done) {
        b(i);
      } else {
        Promise.resolve(i).then(d, e);
      }
    }
    var b = wb(140);
    var xb = wb.n(b);
    var d = "CT_1e6tzab00";
    var e = "CT_1rqu7ab01";
    var yb = "CTCT_SAVED_HASH";
    var zb = "ctctCombined";
    var Ab = "CTCT_CAN_WRITE_COOKIE";
    var i = "CTCT_GLOBAL_TIME_DELTA";
    var f = "CT_16eadf26c";
    var Bb = "CT_1f7ba0eb8";
    var k = "CT_1g9aa1ec2";
    function j(f, b) {
      var c = new CTCT_URL(f, location.href);
      var d = b;
      if (b.startsWith("*.")) {
        d = b.slice(2);
        return c.hostname !== d && c.hostname.endsWith(d);
      } else {
        return c.hostname === b;
      }
    }
    var g = wb(110);
    var n = wb.n(g);
    var h = wb(345);
    var o = wb.n(h);
    var l = wb(545);
    var p = wb.n(l);
    function q(f, b) {
      if (b == null || b > f.length) {
        b = f.length;
      }
      for (var g = 0, h = Array(b); g < b; g++) {
        h[g] = f[g];
      }
      return h;
    }
    function r(e, b) {
      if (e) {
        if (typeof e == "string") {
          return q(e, b);
        }
        var c = {}.toString.call(e).slice(8, -1);
        if (c === "Object" && e.constructor) {
          c = e.constructor.name;
        }
        if (c === "Map" || c === "Set") {
          return Array.from(e);
        } else if (c === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(c)) {
          return q(e, b);
        } else {
          return undefined;
        }
      }
    }
    function s(c) {
      return function (c) {
        if (Array.isArray(c)) {
          return q(c);
        }
      }(c) || function (c) {
        if (typeof Symbol != "undefined" && c[Symbol.iterator] != null || c["@@iterator"] != null) {
          return Array.from(c);
        }
      }(c) || r(c) || function () {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }();
    }
    function u() {
      var e = "CTCT_VALIDATE_COOKIE_" + Date.now();
      var b = "";
      if (xyjgnaksfLocal.yxao91ip_xa7qmpx && location.hostname !== xyjgnaksfLocal.yxao91ip_xa7qmpx && location.hostname.includes(xyjgnaksfLocal.yxao91ip_xa7qmpx)) {
        b = `; domain=${xyjgnaksfLocal.yxao91ip_xa7qmpx}; SameSite=Lax`;
      }
      document.cookie = `${e}=1; path=/${b}`;
      var f = document.cookie.includes(e);
      document.cookie = `${e}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${b}`;
      return f;
    }
    function Cb(i, b) {
      var c = {
        needCookie: false,
        expires: ""
      };
      var d = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : c;
      var e = d.needCookie;
      var f = d.expires;
      localStorage.setItem(i, b);
      if (e) {
        if (!localStorage.getItem(Ab)) {
          return;
        }
        var g = `${i}=${b}; path=/`;
        if (f) {
          g += `; expires=${f}`;
        }
        if (xyjgnaksfLocal.yxao91ip_xa7qmpx && location.hostname !== xyjgnaksfLocal.yxao91ip_xa7qmpx && location.hostname.includes(xyjgnaksfLocal.yxao91ip_xa7qmpx)) {
          g += `; domain=${xyjgnaksfLocal.yxao91ip_xa7qmpx}; SameSite=Lax`;
        }
        document.cookie = g;
      }
    }
    function A(c) {
      if (c === Ab) {
        return localStorage.getItem(Ab) === "true";
      } else {
        return localStorage.getItem(c);
      }
    }
    function t() {
      return {
        key: "Ctct-T",
        val: `${A(d)}-${A(e)}-${A(f)}-${A(Bb)}`
      };
    }
    function v(d) {
      var b = "envCTCT";
      if (d == "env") {
        b = "&&envCTCT&&" + A(k) + "&&";
      } else {
        b = "&&queryCTCT&&" + E(2) + "&&" + yyjgmakse.e_qlhhxu7nxpbcs + "&&";
      }
      return b;
    }
    function w(l, b, c) {
      var d = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 345600000;
      var e = new Date();
      e.setTime(e.getTime() + d);
      var f = e.toUTCString();
      var g = function () {
        var e = H();
        var b = localStorage.getItem(i);
        if (b) {
          var c = e - parseInt(b);
          return `${c}`;
        }
        return "";
      }();
      var h = g.slice(-2);
      var n = g + c + h;
      var j = l === "env" ? xyjgnaksfLocal.e09b_cc0baf4c431 : xyjgnaksfLocal.a6607e9a31_5d01d7;
      var o = {
        needCookie: true,
        expires: f
      };
      Cb(b, Q(n, j = j.slice(4), j), o);
    }
    function x() {
      var c = v("query");
      w("query", e, c);
    }
    function y() {
      x();
      setInterval(function () {
        x();
      }, 10000);
    }
    function z(j, k) {
      var c = typeof Symbol != "undefined" && j[Symbol.iterator] || j["@@iterator"];
      if (!c) {
        if (Array.isArray(j) || (c = function (e, b) {
          if (e) {
            if (typeof e == "string") {
              return B(e, b);
            }
            var c = {}.toString.call(e).slice(8, -1);
            if (c === "Object" && e.constructor) {
              c = e.constructor.name;
            }
            if (c === "Map" || c === "Set") {
              return Array.from(e);
            } else if (c === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(c)) {
              return B(e, b);
            } else {
              return undefined;
            }
          }
        }(j)) || k && j && typeof j.length == "number") {
          if (c) {
            j = c;
          }
          var l = 0;
          var m = {
            s: k,
            n: function () {
              if (l >= j.length) {
                return {
                  done: true
                };
              } else {
                return {
                  done: false,
                  value: j[l++]
                };
              }
            },
            e: function (c) {
              throw c;
            },
            f: k
          };
          return m;
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var f;
      var n = true;
      var o = false;
      return {
        s: function () {
          c = c.call(j);
        },
        n: function () {
          var d = c.next();
          n = d.done;
          return d;
        },
        e: function (c) {
          o = true;
          f = c;
        },
        f: function () {
          try {
            if (!(n || c.return == null)) {
              c.return();
            }
          } finally {
            if (o) {
              throw f;
            }
          }
        }
      };
    }
    function B(f, b) {
      if (b == null || b > f.length) {
        b = f.length;
      }
      for (var g = 0, h = Array(b); g < b; g++) {
        h[g] = f[g];
      }
      return h;
    }
    function C() {
      var c = navigator.userAgent;
      return /iP(hone|od|ad)/i.test(c) || c.includes("Mac OS");
    }
    function D() {
      var c = navigator.userAgent;
      return !(!c.includes("Mac OS") || !(c.includes("MicroMessenger") || c.includes("MiniProgram") || c.includes("bytedancewebview")));
    }
    function E(j) {
      for (var b = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0, c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", d = "0123456789", e = b === 0 ? c + d : b === 1 ? c : d, f = "", k = e.length, h = 0; h < j; h++) {
        f += e.charAt(Math.floor(Math.random() * k));
      }
      return f;
    }
    function F() {
      var f = function () {
        if (typeof crypto != "undefined" && typeof crypto.randomUUID == "function") {
          return crypto.randomUUID();
        }
        var c = new Uint8Array(16);
        (function (e) {
          for (var b = Date.now(), f = 5; f >= 0; f--) {
            e[f] = b & 255;
            b >>>= 8;
          }
          if (typeof crypto != "undefined" && typeof crypto.getRandomValues == "function") {
            crypto.getRandomValues(e.subarray(6));
          } else {
            for (f = 6; f < 16; f++) {
              e[f] = Math.random() * 256 | 0;
            }
          }
        })(c);
        c[6] = c[6] & 15 | 64;
        c[8] = c[8] & 63 | 128;
        return Array.from(c, function (e, b) {
          var c = e.toString(16).padStart(2, "0");
          if (b === 4 || b === 6 || b === 8 || b === 10) {
            return "-" + c;
          } else {
            return c;
          }
        }).join("").substring(1);
      }();
      var b = "" + function (g) {
        for (var b = 0, h = 0; h < g.length; h++) {
          var i = g[h];
          if (i !== "-") {
            var j = i.charCodeAt(0);
            if (j >= 48 && j <= 57) {
              b += j - 48;
            } else {
              if (!(j >= 97 && j <= 102)) {
                throw new RangeError("UUID 只能包含 0-9 和 a-f 的字符");
              }
              b += j - 97;
            }
          }
        }
        return b;
      }(f);
      var g = (b = b.length > 3 ? b.substring(0, 3) : b.padStart(3, 0)) + E(8 - b.length);
      var d = f.split("-");
      d.splice(1, 0, g);
      return d.join("-");
    }
    function G(g) {
      if (toString.call(g) === "[object FormData]") {
        var b;
        var h = 0;
        var i = z(g);
        try {
          for (i.s(); !(b = i.n()).done;) {
            var e = b.value;
            h += new Blob([e[0]]).size;
            h += new Blob([e[1]]).size;
          }
        } catch (c) {
          i.e(c);
        } finally {
          i.f();
        }
        return h;
      }
      return new TextEncoder().encode(g).length;
    }
    function H() {
      var c = new Date().getTime();
      return Math.floor(c / 1000);
    }
    function I() {
      if (!xyjgnaksfLocal.pkzm2_uq0itzlwty) {
        if (A(Ab)) {
          if (/Android|Phone|iPad|iPod|BlackBerry|Mobile/i.test(navigator.userAgent)) {
            if (location.hash) {
              var h = new CTCT_URL(location);
              var b = h.hash;
              Cb(yb, b);
              h.hash = "";
              location.href = h.href;
            } else {
              window.location.reload(true);
            }
          } else {
            window.location.reload(true);
          }
        } else {
          var c = t();
          var d = c.key;
          var e = c.val;
          var f = new CTCT_URL(location);
          f.searchParams.set(d, e);
          location.href = f.href;
        }
      }
    }
    function J(g) {
      if (arguments.length > 1) {
        undefined;
      }
      var h = new XMLHttpRequest();
      h.open("POST", "/ctct/nwaf/waf.log");
      h.setRequestHeader("Content-Type", "application/json");
      var c = E(4);
      var d = c + O(xyjgnaksfLocal.d92130a3ea_557685);
      if (toString.call(g) !== "[object String]") {
        g = JSON.stringify(g);
      }
      var e = c + Q(g, d, d);
      h.send(e);
    }
    function K(k) {
      var b = window.location.href;
      var c = new CTCT_URL(k, b).pathname;
      if (xyjgnaksfLocal.iyqmxp_97trzxpwl && xyjgnaksfLocal.iyqmxp_97trzxpwl.length) {
        for (var d = 0; d < xyjgnaksfLocal.iyqmxp_97trzxpwl.length; d++) {
          var l = xyjgnaksfLocal.iyqmxp_97trzxpwl[d];
          if (l && c.startsWith(l)) {
            return true;
          }
        }
      }
      if (xyjgnaksfLocal.wmpixy_901xjl4ap) {
        for (var m = c.toLowerCase(), g = xyjgnaksfLocal.wmpixy_901xjl4ap.split(","), h = 0; h < g.length; h++) {
          var n = g[h];
          if (n && m.endsWith(n.toLowerCase())) {
            return true;
          }
        }
      }
      return false;
    }
    function L() {
      return new Promise(function (g) {
        try {
          var h = new RTCPeerConnection({
            iceServers: [{
              urls: "stun:stun.miwifi.com:3478"
            }, {
              urls: "stun:stun.voipbuster.com:3478"
            }]
          });
          var b = new Set();
          var c = false;
          function e() {
            if (!c) {
              c = true;
              try {
                h.close();
              } catch (c) {}
              g(s(b));
            }
          }
          var d = setTimeout(e, 3000);
          h.onicegatheringstatechange = function () {
            if (h.iceGatheringState === "complete") {
              clearTimeout(d);
              e();
            }
          };
          h.onicecandidate = function (f) {
            var g = f.candidate;
            try {
              if (g) {
                var c;
                var k;
                var l = (c = g.candidate.match(/((?:[0-9]{1,3}\.){3}[0-9]{1,3})/)) === null || c === undefined ? undefined : c[1];
                var i = (k = g.candidate.match(/((?:[a-f0-9]{1,4}:){3,}(?:[a-f0-9]{1,4})?|:(?::[a-f0-9]{1,4}){1,})/i)) === null || k === undefined ? undefined : k[1];
                if (l) {
                  b.add(l);
                } else if (i) {
                  b.add(i);
                }
              } else {
                clearTimeout(d);
                e();
              }
            } catch (c) {
              clearTimeout(d);
              e();
            }
          };
          Promise.resolve().then(function () {
            return h.createDataChannel("");
          }).then(function () {
            return h.createOffer();
          }).then(function (c) {
            return h.setLocalDescription(c);
          }).catch(function () {
            clearTimeout(d);
            e();
          });
        } catch (b) {
          g([]);
        }
      });
    }
    function M(j, k) {
      var c = typeof Symbol != "undefined" && j[Symbol.iterator] || j["@@iterator"];
      if (!c) {
        if (Array.isArray(j) || (c = function (e, b) {
          if (e) {
            if (typeof e == "string") {
              return N(e, b);
            }
            var c = {}.toString.call(e).slice(8, -1);
            if (c === "Object" && e.constructor) {
              c = e.constructor.name;
            }
            if (c === "Map" || c === "Set") {
              return Array.from(e);
            } else if (c === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(c)) {
              return N(e, b);
            } else {
              return undefined;
            }
          }
        }(j)) || k && j && typeof j.length == "number") {
          if (c) {
            j = c;
          }
          var l = 0;
          var m = {
            s: k,
            n: function () {
              if (l >= j.length) {
                return {
                  done: true
                };
              } else {
                return {
                  done: false,
                  value: j[l++]
                };
              }
            },
            e: function (c) {
              throw c;
            },
            f: k
          };
          return m;
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var f;
      var n = true;
      var o = false;
      return {
        s: function () {
          c = c.call(j);
        },
        n: function () {
          var d = c.next();
          n = d.done;
          return d;
        },
        e: function (c) {
          o = true;
          f = c;
        },
        f: function () {
          try {
            if (!(n || c.return == null)) {
              c.return();
            }
          } finally {
            if (o) {
              throw f;
            }
          }
        }
      };
    }
    function N(f, b) {
      if (b == null || b > f.length) {
        b = f.length;
      }
      for (var g = 0, h = Array(b); g < b; g++) {
        h[g] = f[g];
      }
      return h;
    }
    function O(c) {
      return c.slice(4, -4);
    }
    function P(d) {
      try {
        var b = U(d.slice(4), d.slice(0, 4) + "1iuxaYxp0i#q");
        return JSON.parse(b);
      } catch (c) {
        return {};
      }
    }
    function Q(g, h, i, j) {
      if ((i = o().parse(i), j == "url") && /[\x00-\x1F\x7F\u0080-\uFFFF]/.test(g)) {
        g = encodeURI(g);
      }
      g = o().parse(g);
      h = o().parse(h);
      var e = n().encrypt(g, h, {
        iv: i,
        padding: p()
      });
      if (j == "url") {
        return encodeURIComponent(e.toString());
      } else {
        return e.toString();
      }
    }
    function R(h, b) {
      var c;
      var i = new FormData();
      var e = M(h);
      try {
        for (e.s(); !(c = e.n()).done;) {
          var f = c.value;
          if (["[object File]", "[object Blob]", "[object ArrayBuffer]"].includes(toString.call(f[1]))) {
            i.append(f[0], f[1]);
          } else {
            i.append(S(f[0], b), S(f[1], b));
          }
        }
      } catch (c) {
        e.e(c);
      } finally {
        e.f();
      }
      return i;
    }
    function S(h, b) {
      var c = E(4);
      var d = c + O(b);
      var e = c + Q(h, d, d);
      var f = G(e) + "";
      return `ctct20710${f.padStart(8, "0")}${e}`;
    }
    function T(e) {
      var b = false;
      ["application/json", "text/plain", "application/xml", "text/xml", "text/json"].forEach(function (c) {
        if (e && e.includes(c)) {
          b = true;
        }
      });
      return b;
    }
    function U(m, b) {
      var q = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
      b = o().parse(b);
      var d = n().decrypt(m, b, {
        iv: b,
        padding: p()
      });
      var e = "";
      var r = function () {
        var g = document.characterSet || document.charset || "";
        if (!g) {
          for (var h = document.getElementsByTagName("meta"), c = 0; c < h.length; c++) {
            var i = h[c];
            if (i.httpEquiv && i.httpEquiv.toLowerCase() === "content-type") {
              var j = i.content.match(/charset=([^;]+)/i);
              if (j) {
                g = j[1];
                break;
              }
            }
          }
        }
        return g.toLowerCase();
      }().toLowerCase();
      var g = q.match(/charset=([^;]+)/i);
      if (!(e = g ? g[1] : r)) {
        e = "utf-8";
      }
      e = e.toLowerCase();
      for (var h = d.sigBytes, i = new Uint8Array(h), j = 0; j < h; j++) {
        i[j] = d.words[Math.floor(j / 4)] >>> 24 - j % 4 * 8 & 255;
      }
      try {
        var s = {
          fatal: true
        };
        return new TextDecoder(e, s).decode(i);
      } catch (c) {
        return new TextDecoder("utf-8").decode(i);
      }
    }
    function V(i) {
      var b = window.location.href;
      var c = new CTCT_URL(i, b);
      var d = c.pathname;
      var e = c.search.slice(1);
      var f = E(4);
      var g = f + O(xyjgnaksfLocal.C_910fddefa_2e67d7);
      return `${d}?${zb}=${f}${Q(e, g, g, "url")}`;
    }
    function W() {
      var d = new CTCT_URL(location.href);
      d.hash = "";
      var b = d.href;
      if (xyjgnaksfLocal.xpiq_7tw_kmeuzv63 && b.indexOf("?") !== -1 && G(b) < xyjgnaksfLocal.a0e4dfb1c_f90554) {
        b = d.origin + V(b);
      }
      return b;
    }
    var X = wb(21);
    var Y = wb.n(X);
    function Z(c) {
      Z = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (c) {
        return typeof c;
      } : function (c) {
        if (c && typeof Symbol == "function" && c.constructor === Symbol && c !== Symbol.prototype) {
          return "symbol";
        } else {
          return typeof c;
        }
      };
      return Z(c);
    }
    function $(d) {
      var b = function (f, b) {
        if (Z(f) != "object" || !f) {
          return f;
        }
        var c = f[Symbol.toPrimitive];
        if (c !== undefined) {
          var d = c.call(f, b || "default");
          if (Z(d) != "object") {
            return d;
          }
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (b === "string" ? String : Number)(f);
      }(d, "string");
      if (Z(b) == "symbol") {
        return b;
      } else {
        return b + "";
      }
    }
    function _(f, b, g) {
      var d = {
        value: g,
        enumerable: true,
        configurable: true,
        writable: true
      };
      if ((b = $(b)) in f) {
        Object.defineProperty(f, b, d);
      } else {
        f[b] = g;
      }
      return f;
    }
    function aa(d, b) {
      if (!(d instanceof b)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
    function ba(f, b) {
      for (var c = 0; c < b.length; c++) {
        var g = b[c];
        g.enumerable = g.enumerable || false;
        g.configurable = true;
        if ("value" in g) {
          g.writable = true;
        }
        Object.defineProperty(f, $(g.key), g);
      }
    }
    function ca(f, b, c) {
      var d = {
        writable: false
      };
      if (b) {
        ba(f.prototype, b);
      }
      if (c) {
        ba(f, c);
      }
      Object.defineProperty(f, "prototype", d);
      return f;
    }
    var da = wb(645);
    var fa = wb.n(da);
    var ga = function () {
      return ca(function d() {
        aa(this, d);
        var b = new Date().getTime();
        this.mouseDownCountKey = "md" + b;
        this.mouseMoveCountKey = "mv" + b;
        this.mouseUpCountKey = "mp" + b;
        this.keyupCountKey = "kc" + b;
        this.counter = _(_(_(_({}, this.mouseDownCountKey, 0), this.mouseMoveCountKey, 0), this.mouseUpCountKey, 0), this.keyupCountKey, 0);
        this.setCount = fa()(this.save, 300);
      }, [{
        key: "save",
        value: function () {
          var d = {
            md: this.counter[this.mouseDownCountKey],
            mv: this.counter[this.mouseMoveCountKey],
            mp: this.counter[this.mouseUpCountKey],
            kc: this.counter[this.keyupCountKey]
          };
          var b = JSON.stringify(d);
          w("query", f, b);
        }
      }, {
        key: "collectMouse",
        value: function () {
          var c = this;
          this.save();
          document.addEventListener("mousedown", function () {
            c.counter[c.mouseDownCountKey]++;
            c.setCount();
          });
          document.addEventListener("touchstart", function () {
            c.counter[c.mouseDownCountKey]++;
            c.setCount();
          });
          document.addEventListener("mouseup", function () {
            c.counter[c.mouseUpCountKey]++;
            c.setCount();
          });
          document.addEventListener("touchend", function () {
            c.counter[c.mouseUpCountKey]++;
            c.setCount();
          });
          document.addEventListener("mousemove", function () {
            c.counter[c.mouseMoveCountKey]++;
            c.setCount();
          });
          document.addEventListener("touchmove", function () {
            c.counter[c.mouseMoveCountKey]++;
            c.setCount();
          });
          document.addEventListener("keyup", function () {
            c.counter[c.keyupCountKey]++;
            c.setCount();
          });
        }
      }, {
        key: "get_canvas_fingerprint",
        value: function () {
          var d = document.createElement("canvas");
          var b = d.getContext("2d");
          d.width = 200;
          d.height = 40;
          b.textBaseline = "top";
          b.font = "14px Arial";
          b.fillStyle = "#f60";
          b.fillRect(0, 0, d.width, d.height);
          b.fillStyle = "#069";
          b.fillText("DeviceFingerprint@1.0", 2, 15);
          return Y()(d.toDataURL()).toString();
        }
      }, {
        key: "get_webgl_fingerprint",
        value: function () {
          try {
            var e = document.createElement("canvas");
            var b = e.getContext("webgl") || e.getContext("experimental-webgl");
            if (!b) {
              return null;
            }
            var c = b.getExtension("WEBGL_debug_renderer_info");
            return {
              vendor: b.getParameter(c.UNMASKED_VENDOR_WEBGL),
              renderer: b.getParameter(c.UNMASKED_RENDERER_WEBGL)
            };
          } catch (c) {
            return null;
          }
        }
      }, {
        key: "get_font_fingerprint",
        value: function () {
          for (var f = function (f) {
              try {
                var b = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                var c = document.createElement("canvas").getContext("2d");
                c.font = "72px monospace";
                var d = c.measureText(b).width;
                c.font = `72px ${f}, monospace`;
                return c.measureText(b).width !== d;
              } catch (c) {
                return false;
              }
            }, b = ["Arial", "Times New Roman", "Helvetica", "Courier New"], c = [], d = 0; d < b.length; d++) {
            if (f(b[d])) {
              c.push(b[d]);
            }
          }
          return c;
        }
      }, {
        key: "get_audio_fingerprint",
        value: function () {
          try {
            var e = new (window.AudioContext || window.webkitAudioContext)();
            var b = e.createOscillator();
            var c = e.createGain();
            b.connect(c);
            c.connect(e.destination);
            return e.sampleRate;
          } catch (c) {
            return "unsupported";
          }
        }
      }, {
        key: "collectKeyboard",
        value: function () {
          var n = [];
          var b = {
            key: "user_agent",
            value: navigator.userAgent
          };
          var c = {
            key: "language",
            value: navigator.language
          };
          var d = {
            key: "pixel_ratio",
            value: window.devicePixelRatio
          };
          var e = {
            key: "device_memory",
            value: navigator.deviceMemory || 0
          };
          var f = {
            key: "color_depth",
            value: screen.colorDepth
          };
          var g = {
            key: "hardware_concurrency",
            value: navigator.hardwareConcurrency
          };
          var h = {
            key: "resolution",
            value: [screen.width, screen.height]
          };
          var i = {
            key: "available_resolution",
            value: [screen.availHeight, screen.availWidth]
          };
          var j = {
            key: "session_storage",
            value: !!window.sessionStorage
          };
          var k = {
            key: "local_storage",
            value: !!window.localStorage
          };
          var l = {
            key: "indexed_db",
            value: !!window.indexedDB
          };
          var m = {
            key: "open_database",
            value: !!window.openDatabase
          };
          var o = {
            key: "navigator_platform",
            value: navigator.platform
          };
          var p = {
            key: "navigator_oscpu",
            value: navigator.oscpu
          };
          var q = {
            key: "do_not_track",
            value: navigator.doNotTrack
          };
          var r = {
            key: "touch_support",
            value: navigator.maxTouchPoints
          };
          n.push(b);
          n.push(c);
          n.push(d);
          n.push(e);
          n.push(f);
          n.push(g);
          n.push(h);
          n.push(i);
          n.push(j);
          n.push(k);
          n.push(l);
          n.push(m);
          n.push(o);
          n.push(p);
          n.push(q);
          n.push(r);
          for (var s = 0; s < navigator.plugins.length; s++) {
            n.push({
              key: "navigator_plugin_" + s,
              value: navigator.plugins[s].name
            });
          }
          var A = {
            key: "cookie_enabled",
            value: navigator.cookieEnabled
          };
          n.push(A);
          n.push({
            key: "canvas",
            value: this.get_canvas_fingerprint()
          });
          n.push({
            key: "svg",
            value: this.get_webgl_fingerprint()
          });
          n.push({
            key: "font",
            value: this.get_font_fingerprint()
          });
          n.push({
            key: "audio",
            value: this.get_audio_fingerprint()
          });
          var u = Y()(JSON.stringify(n)).toString();
          var v = u + Y()(`ct2_fp${u}`).toString().slice(0, 4);
          var w = new Date();
          w.setTime(w.getTime() + 345600000);
          var x = w.toUTCString();
          var y = {
            needCookie: true,
            expires: x
          };
          Cb(Bb, v, y);
        }
      }, {
        key: "collect",
        value: function () {
          this.collectMouse();
          this.collectKeyboard();
        }
      }]);
    }();
    function ha() {
      return ia.apply(this, arguments);
    }
    function ia() {
      return (ia = m(xb().mark(function f() {
        var l;
        var o;
        var v;
        var w;
        var y;
        var z;
        var B;
        var C;
        var D;
        var b;
        var E;
        var G;
        var I;
        return xb().wrap(function (c) {
          for (;;) {
            switch (c.prev = c.next) {
              case 0:
                c.prev = 0;
                window.CTCT_URL = URL;
                if (l = localStorage.getItem(yb)) {
                  localStorage.removeItem(yb);
                  location.hash = l;
                }
                o = u();
                Cb(Ab, o);
                xyjgnaksfLocal = P(xyjgnaksf);
                v = null;
                w = "";
                y = "";
                z = "hashCalcFailed";
                B = "";
                C = 0;
              case 1:
                if (!(C < 3)) {
                  c.next = 8;
                  break;
                }
                c.prev = 2;
                if (v = document.querySelector("script[src*=\"ctct_bundle\"]")) {
                  c.next = 3;
                  break;
                }
                throw new Error("not found script");
              case 3:
                if (B = v.src.match(/ctct_bundle_([^./]+)\.js$/)) {
                  B = B[1];
                }
                c.next = 4;
                return fetch(v.src).then(function (c) {
                  return c.text();
                });
              case 4:
                if (w = c.sent) {
                  c.next = 5;
                  break;
                }
                throw new Error("script content is empty");
              case 5:
                return c.abrupt("continue", 8);
              case 6:
                c.prev = 6;
                I = c.catch(2);
                y += ` ++ ${I.message}`;
                c.next = 7;
                return new Promise(function (c) {
                  return setTimeout(c, 100);
                });
              case 7:
                C++;
                c.next = 1;
                break;
              case 8:
                var d = {
                  needCookie: true
                };
                z = Y()(w).toString();
                D = new Blob([w]).size;
                if (!(B && z.startsWith(B) && xyjgnaksfLocal.ipqxxzym7lw29u12 === D)) {
                  if (D - (xyjgnaksfLocal.ipqxxzym7lw29u12 || 0) === 1 && w.endsWith("\n")) {
                    b = w.slice(0, w.length - 1);
                    if (!(z = Y()(b).toString()).startsWith(B)) {
                      J(["**Calc hash Error 1**: ", `err -- ${y || "no error"}`, `selfScript -- ${v ? v.src : "not found script"}`, `fullTextHash -- ${z}`, `serverHash -- ${B}`, `size -- ${new Blob([b]).size}`, `serverSize -- ${xyjgnaksfLocal.ipqxxzym7lw29u12}`, `fullTextBefore -- ${b.slice(0, 500)}`, `fullTextAfter -- ${b.slice(-500)}`, `config -- ${JSON.stringify(xyjgnaksfLocal)}`].join("&&&&&"), false);
                    }
                  } else {
                    J(["**Calc hash Error 2**: ", `err -- ${y || "no error"}`, `selfScript -- ${v ? v.src : "not found script"}`, `fullTextHash -- ${z}`, `serverHash -- ${B}`, `size -- ${new Blob([w]).size}`, `serverSize -- ${xyjgnaksfLocal.ipqxxzym7lw29u12}`, `fullTextBefore -- ${w.slice(0, 500)}`, `fullTextAfter -- ${w.slice(-500)}`, `config -- ${JSON.stringify(xyjgnaksfLocal)}`].join("&&&&&"), false);
                  }
                }
                yyjgmakse.e_qlhhxu7nxpbcs = z;
                x();
                E = H() - xyjgnaksfLocal.af8_dc12a_a162678;
                Cb(i, E);
                new ga().collect();
                if (!(G = A(k))) {
                  G = F();
                }
                Cb(k, G, d);
                c.next = 10;
                break;
              case 9:
                c.prev = 9;
                J(["**Ready Stage Error**: " + c.catch(0)], true);
              case 10:
              case "end":
                return c.stop();
            }
          }
        }, f, null, [[0, 9], [2, 6]]);
      }))).apply(this, arguments);
    }
    function ja() {
      var k;
      k = window.open;
      window.open = function (b) {
        var c = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "_blank";
        var d = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
        var e = arguments.length > 3 && arguments[3] !== undefined && arguments[3];
        var f = null;
        try {
          if ((f = new CTCT_URL(a.href, location.href)).origin !== location.origin) {
            f = null;
          }
        } catch (c) {
          f = null;
        }
        if (f) {
          var l = generateUrlToken();
          var h = l.key;
          var i = l.val;
          f.searchParams.set(h, i);
          return k.call(this, f.href, c, d, e);
        }
        return k.call(this, b, c, d, e);
      };
      document.addEventListener("click", function (h) {
        var b = h.target.closest("a");
        if (b && !(h.button !== 0 || h.ctrlKey || h.metaKey || h.shiftKey) && function (d) {
          var b = d.getAttribute("href");
          return !(!b || /^javascript:/i.test(b) || /^mailto:/i.test(b) || /^tel:/i.test(b) || b.trim() === "#");
        }(b)) {
          var c = null;
          try {
            if ((c = new CTCT_URL(b.href, location.href)).origin !== location.origin) {
              return;
            }
          } catch (c) {
            return;
          }
          if (c) {
            var i = t();
            var e = i.key;
            var f = i.val;
            c.searchParams.set(e, f);
            h.preventDefault();
            location.href = c.href;
          }
        }
      }, true);
    }
    function ka(d, b) {
      return function (c) {
        if (Array.isArray(c)) {
          return c;
        }
      }(d) || function (l, b) {
        var c = l == null ? null : typeof Symbol != "undefined" && l[Symbol.iterator] || l["@@iterator"];
        if (c != null) {
          var m;
          var n;
          var o;
          var p;
          var q = [];
          var i = true;
          var r = false;
          try {
            o = (c = c.call(l)).next;
            if (b === 0) {
              if (Object(c) !== c) {
                return;
              }
              i = false;
            } else {
              for (; !(i = (m = o.call(c)).done) && (q.push(m.value), q.length !== b); i = true);
            }
          } catch (c) {
            r = true;
            n = c;
          } finally {
            try {
              if (!i && c.return != null && (p = c.return(), Object(p) !== p)) {
                return;
              }
            } finally {
              if (r) {
                throw n;
              }
            }
          }
          return q;
        }
      }(d, b) || r(d, b) || function () {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }();
    }
    var la = function () {
      return ca(function b(d) {
        aa(this, b);
        _(this, "onTap", function (f, e) {
          if (f) {
            function c(c) {
              c.preventDefault();
              e(c);
            }
            var b = {
              passive: false
            };
            f.addEventListener("touchend", c, b);
            f.addEventListener("click", c);
          }
        });
        this.containerId = `${Date.now().toString(36)}${E(10)}`;
        this.CLS = {
          overlay: this.generateClassStr(3, 36, 8),
          modal: this.generateClassStr(3, 34, 8),
          header: this.generateClassStr(3, 32, 8),
          title: this.generateClassStr(3, 30, 8),
          countdownBox: this.generateClassStr(3, 28, 8),
          countdown: this.generateClassStr(3, 26, 8),
          expiredTip: this.generateClassStr(3, 24, 8),
          content: this.generateClassStr(3, 22, 8),
          promptRow: this.generateClassStr(3, 20, 8),
          captchaTip: this.generateClassStr(3, 18, 8),
          promptImage: this.generateClassStr(3, 16, 8),
          imageContainer: this.generateClassStr(3, 14, 8),
          image: this.generateClassStr(3, 12, 8),
          clickIndicator: this.generateClassStr(5, 36, 6),
          input: this.generateClassStr(5, 34, 6),
          buttons: this.generateClassStr(5, 32, 6),
          btn: this.generateClassStr(5, 30, 6),
          btnRefresh: this.generateClassStr(5, 28, 6),
          btnSubmit: this.generateClassStr(5, 26, 6)
        };
        this.success = d || function () {};
        this.modal = null;
        this.overlay = null;
        this.countdownInterval = null;
        this.timeLeft = 60;
        this.clickPoints = [];
        this.init();
      }, [{
        key: "init",
        value: function () {
          (function (h) {
            for (var b, p = h.replace(/^\/html\/body\/?/, "").split("/"), d = document.body, i = function () {
                var e = p[q];
                var b = q === p.length - 1;
                var c = e.replace(/\[.+?\]/g, "");
                var f = e.match(/\[(@[\w\-]+)='([^']+)'\]/);
                var g = f ? f[1].slice(1) : null;
                var h = f ? f[2] : null;
                if (g) {
                  var i = d.querySelector(`${c}[${g}="${h}"]`);
                  if (!i) {
                    (i = document.createElement(c)).setAttribute(g, h);
                    var j = Array.from(d.children).filter(function (d) {
                      return d.tagName.toLowerCase() === c;
                    });
                    var l = j[j.length - 1];
                    d.insertBefore(i, l ? l.nextSibling : null);
                  }
                  var m = {
                    v: i
                  };
                  if (b) {
                    return m;
                  } else {
                    d = i;
                    return 0;
                  }
                }
                var n = d.querySelector(c);
                if (!n) {
                  n = document.createElement(c);
                  d.appendChild(n);
                }
                if (b) {
                  return {
                    v: n
                  };
                }
                d = n;
              }, q = 0; q < p.length; q++) {
              if ((b = i()) !== 0 && b) {
                return b.v;
              }
            }
          })(function (k) {
            for (var b = ["div", "section", "article", "main", "aside", "nav"], c = 3 + Math.floor(Math.random() * 4), d = [], e = 0; e < c - 1; e++) {
              var l = b[Math.floor(Math.random() * b.length)];
              if (Math.random() < 0.5) {
                d.push(l);
              } else {
                var m = ["id", "class", "data-role"][Math.floor(Math.random() * 3)];
                var n = Math.random().toString(36).slice(2, 8);
                d.push(`${l}[@${m}='${n}']`);
              }
            }
            var o = b[Math.floor(Math.random() * b.length)];
            d.push(`${o}[@id='${k}']`);
            return "/html/body/" + d.join("/");
          }(this.containerId));
          this.createStyles();
          this.createModal();
          this.bindEvents();
          this.startCountdown();
        }
      }, {
        key: "generateClassStr",
        value: function (f, b, c) {
          var d = Date.now();
          return `${E(f, 1)}${d.toString(b)}${E(c)}`;
        }
      }, {
        key: "createStyles",
        value: function () {
          var d;
          var e = document.createElement("style");
          d = this.CLS;
          e.textContent = `
      .${d.overlay}${` {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,.5);
        z-index: 9999;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .`}${d.modal}${` {
        background: #fff;
        border-radius: 8px;
        padding: 20px;
        box-shadow: 0 4px 20px rgba(0,0,0,.3);
        width: 340px;
      }
      .`}${d.header}${` {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
      }
      .`}${d.title} { font-size: 18px; font-weight: bold; color: #333; }
      .${d.countdownBox} { color: #ff4444; font-weight: bold; }
      .${d.expiredTip} { color:#ff4444;font-size:12px;margin-top:4px;display:none; }
      .${d.promptRow}${` {
        display:flex;
        align-items:center;
        margin-bottom:8px;
        font-size:14px;
        color:#555;
      }
      .`}${d.captchaTip} { margin-right: 8px; }
      .${d.promptImage}${` {
        max-width: 100%;
        height: auto;
        margin: 0;
        border: 1px solid #ddd;
        border-radius: 4px;
      }
      .`}${d.imageContainer}${` {
        position: relative;
        margin-bottom: 15px;
        text-align: center;
      }
      .`}${d.image}${` {
        width: 300px;
        cursor: pointer;
        border: 1px solid #ddd;
        border-radius: 4px;
      }
      .`}${d.clickIndicator}${` {
        position: absolute;
        width: 30px;
        height: 30px;
        background: rgba(255,68,68,.8);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 14px;
        font-weight: bold;
        pointer-events: none;
        transform: translate(-50%,-50%);
      }      
      .`}${d.buttons}${` {
        display: flex;
        gap: 10px;
        justify-content: flex-end;
      }
      .`}${d.input}${` {
        flex: 1;
        width: 0;
        padding: 10px;
        border: 1px solid #ddd;
        box-sizing: border-box;
        border-radius: 4px;
        font-size: 16px;
        box-sizing: border-box;
        outline-color: #36f;
      }
      .`}${d.btn}${` {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 64px;
        padding: 8px;
        box-sizing: border-box;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;        
        transition: background-color .3s;
      }
      .`}${d.btn}.loading{pointer-events:none;opacity:.6;}
      .${d.btn}${`.loading::after{
        content:'';
        display:inline-block;
        margin-left:6px;
        width:12px;
        height:12px;
        border:2px solid #495057;
        border-top-color:transparent;
        box-sizing:border-box;
        border-radius:50%;
        animation:ctct-spin .6s linear infinite;
      }
      @keyframes ctct-spin{to{transform:rotate(360deg);}}
      .`}${d.btnRefresh} { background: #fff; color: #36f; border:1px solid #36f; }
      .${d.btnRefresh}:hover { background: #f2f8ff; }
      .${d.btnSubmit} { background: #36f; color: #fff; }
      .${d.btnSubmit}:hover { background: #5988ff; }
      .${d.btn}:disabled { opacity: .6; cursor: not-allowed; }
    `;
          document.head.appendChild(e);
        }
      }, {
        key: "createModal",
        value: function () {
          this.overlay = document.createElement("div");
          this.overlay.className = this.CLS.overlay;
          this.modal = document.createElement("div");
          this.modal.className = this.CLS.modal;
          var j = document.createElement("div");
          j.className = this.CLS.header;
          j.innerHTML = `
      <div class="${this.CLS.title}">验证码</div>
      <div class="${this.CLS.countdownBox}">剩余时间: <span class="${this.CLS.countdown}">${this.timeLeft}</span>秒</div>
      <div class="${this.CLS.expiredTip}">验证码已过期，请刷新后重试</div>
    `;
          var b = document.createElement("div");
          b.className = this.CLS.content;
          var c = document.createElement("div");
          c.className = this.CLS.promptRow;
          var d = document.createElement("span");
          d.className = this.CLS.captchaTip;
          var e = document.createElement("img");
          e.className = this.CLS.promptImage;
          c.append(d, e);
          var f = document.createElement("div");
          f.className = this.CLS.imageContainer;
          var g = document.createElement("img");
          g.className = this.CLS.image;
          f.appendChild(g);
          b.appendChild(c);
          b.appendChild(f);
          var h = document.createElement("div");
          h.className = this.CLS.buttons;
          h.innerHTML = `
      <input type="text" class="${this.CLS.input}" placeholder="请输入验证码" />
      <button class="${this.CLS.btn} ${this.CLS.btnRefresh}">刷新</button>
      <button class="${this.CLS.btn} ${this.CLS.btnSubmit}">提交</button>
    `;
          this.modal.append(j, b, h);
          this.overlay.appendChild(this.modal);
          document.getElementById(this.containerId).appendChild(this.overlay);
          this.updateContent();
        }
      }, {
        key: "updateContent",
        value: function () {
          document.querySelector(`.${this.CLS.countdownBox}`).style.display = "block";
          document.querySelector(`.${this.CLS.expiredTip}`).style.display = "none";
          var e = document.querySelector(`.${this.CLS.captchaTip}`);
          var b = document.querySelector(`.${this.CLS.promptImage}`);
          var c = document.querySelector(`.${this.CLS.input}`);
          if (xyjgnaksfLocal.qumxap_8mx910typ === 3) {
            e.textContent = "请按顺序点击：";
            b.src = xyjgnaksfLocal.qumxap_8mx910tip;
            b.style.display = "block";
            c.style.display = "none";
          } else if (xyjgnaksfLocal.qumxap_8mx910typ === 2) {
            e.textContent = "请输入计算结果：";
            b.style.display = "none";
            c.style.display = "inline-block";
          } else {
            e.textContent = "请输入验证码：";
            b.style.display = "none";
            c.style.display = "inline-block";
          }
          document.querySelector(`.${this.CLS.image}`).src = xyjgnaksfLocal.qumxap_8mx910chv;
        }
      }, {
        key: "bindEvents",
        value: function () {
          var d = this;
          this.onTap(document.querySelector(`.${this.CLS.image}`), function (b) {
            return d.handleImageClick(b);
          });
          this.onTap(document.querySelector(`.${this.CLS.btnRefresh}`), function () {
            return d.refreshCaptcha();
          });
          this.onTap(document.querySelector(`.${this.CLS.btnSubmit}`), function () {
            return d.submitCaptcha();
          });
        }
      }, {
        key: "setLoading",
        value: function (e, b) {
          var c = document.querySelector(`.${e}`);
          if (c) {
            c.classList.toggle("loading", b);
            c.disabled = b;
          }
        }
      }, {
        key: "handleImageClick",
        value: function (f) {
          if (xyjgnaksfLocal.qumxap_8mx910typ === 3) {
            var b = f.changedTouches ? f.changedTouches[0] : f;
            var c = f.currentTarget.getBoundingClientRect();
            var d = {
              x: b.clientX - c.left,
              y: b.clientY - c.top,
              timestamp: Date.now(),
              order: this.clickPoints.length + 1
            };
            this.clickPoints.push(d);
            this.showClickIndicator(d.x, d.y, d.order);
          } else {
            this.refreshCaptcha();
          }
        }
      }, {
        key: "showClickIndicator",
        value: function (f, b, c) {
          var d = document.createElement("div");
          d.className = this.CLS.clickIndicator;
          d.textContent = c;
          d.style.left = f + "px";
          d.style.top = b + "px";
          this.modal.querySelector("." + this.CLS.imageContainer).appendChild(d);
        }
      }, {
        key: "startCountdown",
        value: function () {
          var d = this;
          if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
          }
          this.timeLeft = 60;
          var b = document.querySelector(`.${this.CLS.countdown}`);
          this.countdownInterval = setInterval(function () {
            if (d.timeLeft <= 0) {
              clearInterval(d.countdownInterval);
              b.parentNode.style.display = "none";
              document.querySelector(`.${d.CLS.expiredTip}`).style.display = "block";
            } else {
              d.timeLeft--;
              b.textContent = d.timeLeft;
            }
          }, 1000);
        }
      }, {
        key: "removeClickPoints",
        value: function () {
          this.clickPoints = [];
          this.modal.querySelectorAll(`.${this.CLS.clickIndicator}`).forEach(function (c) {
            return c.remove();
          });
        }
      }, {
        key: "refreshCaptcha",
        value: function () {
          this.setLoading(this.CLS.btnRefresh, true);
          this.removeClickPoints();
          var c = document.querySelector(`.${this.CLS.input}`);
          if (c) {
            c.value = "";
          }
          this.timeLeft = 60;
          document.querySelector(`.${this.CLS.countdown}`).textContent = this.timeLeft;
          this.onRefresh();
        }
      }, {
        key: "resetCaptchaConfig",
        value: function (d) {
          this.removeClickPoints();
          if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
          }
          var b = JSON.parse(d);
          xyjgnaksfLocal.qumxap_8mx910chi = b.id;
          xyjgnaksfLocal.qumxap_8mx910chv = b.image;
          xyjgnaksfLocal.qumxap_8mx910tip = b.tip_image;
          xyjgnaksfLocal.qumxap_8mx910typ = b.type;
          this.setLoading(this.CLS.btnRefresh, false);
          this.updateContent();
          this.startCountdown();
        }
      }, {
        key: "onRefresh",
        value: function () {
          var e = this;
          var b = new XMLHttpRequest();
          b.open("GET", "/ct2_20710_captcha_oiazm");
          b.setRequestHeader("Content-Type", "application/json");
          b.onreadystatechange = function (c) {
            if (b.readyState === 4) {
              if (b.status === 200) {
                e.resetCaptchaConfig(c.target.response);
              } else {
                alert("请求失败，请稍后再试");
                e.setLoading(e.CLS.btnRefresh, false);
              }
            }
          };
          b.send();
        }
      }, {
        key: "validateRes",
        value: function (g) {
          var h = this;
          h.setLoading(this.CLS.btnSubmit, true);
          var c = new XMLHttpRequest();
          c.open("POST", "/ct2_20710_captcha_oiazm");
          c.setRequestHeader("Content-Type", "application/json");
          var b = {
            id: xyjgnaksfLocal.qumxap_8mx910chi,
            value: g
          };
          var d = JSON.stringify(b);
          c.onreadystatechange = function (d) {
            if (c.readyState === 4) {
              if (c.status === 200) {
                h.close();
                h.success();
              } else if (c.status === 405) {
                alert("验证码错误，请重新输入");
                h.setLoading(h.CLS.btnSubmit, false);
                h.resetCaptchaConfig(d.target.response);
              } else {
                alert("网络错误，请重试");
                h.setLoading(h.CLS.btnSubmit, false);
              }
            }
          };
          c.send(d);
        }
      }, {
        key: "submitCaptcha",
        value: function () {
          var d;
          if (xyjgnaksfLocal.qumxap_8mx910typ === 3) {
            if (!this.clickPoints.length) {
              alert("请点击验证码图片完成验证");
              return;
            }
            d = JSON.stringify(this.clickPoints.map(function (d) {
              var b = {
                x: d.x,
                y: d.y,
                timestamp: d.timestamp
              };
              return b;
            }));
          } else {
            var e = document.querySelector(`.${this.CLS.input}`).value.trim();
            if (!e) {
              alert("请输入验证码");
              return;
            }
            d = e;
          }
          this.validateRes(d);
        }
      }, {
        key: "close",
        value: function () {
          var c;
          clearInterval(this.countdownInterval);
          if (!((c = this.overlay) === null || c === undefined || (c = c.parentNode) === null || c === undefined)) {
            c.removeChild(this.overlay);
          }
        }
      }]);
    }();
    var ma = function () {
      return ca(function c() {
        aa(this, c);
        this.errorList = [];
        this.isCTCTPage = this.checkDomNyClass();
      }, [{
        key: "checkDomNyClass",
        value: function () {
          return document.getElementById("challenge-running") && document.getElementById("challenge-spinner") && document.getElementById("challenge-body-text") && document.getElementById("challenge-success") && document.getElementById("challenge-stage") && document.getElementById("safeSplider");
        }
      }, {
        key: "verifyEny",
        value: function () {
          if (!xyjgnaksfLocal.pkzm2_uq0itzlwty && this.isCTCTPage) {
            document.getElementById("challenge-running").style.display = "block";
            document.getElementById("challenge-spinner").style.display = "block";
            document.getElementById("challenge-body-text").style.display = "block";
            document.getElementById("challenge-success").style.display = "none";
            document.getElementById("challenge-stage").style.display = "none";
            document.getElementById("safeSplider").style.display = "none";
          }
        }
      }, {
        key: "verifySuccessEnv",
        value: function () {
          if (!xyjgnaksfLocal.pkzm2_uq0itzlwty && this.isCTCTPage) {
            document.getElementById("challenge-running").style.display = "none";
            document.getElementById("challenge-spinner").style.display = "none";
            document.getElementById("challenge-body-text").style.display = "none";
            document.getElementById("challenge-stage").style.display = "none";
            document.getElementById("safeSplider").style.display = "none";
            document.getElementById("challenge-success").style.display = "block";
          }
        }
      }, {
        key: "verifyFailAgainEnv",
        value: function () {
          if (!xyjgnaksfLocal.pkzm2_uq0itzlwty && this.isCTCTPage) {
            document.getElementById("challenge-running").style.display = "block";
            document.getElementById("challenge-spinner").style.display = "block";
            document.getElementById("challenge-body-text").style.display = "block";
            document.getElementById("safeSplider").style.display = "block";
            document.getElementById("challenge-stage").style.display = "none";
            document.getElementById("challenge-success").style.display = "none";
          }
        }
      }, {
        key: "allCheckRight",
        value: function () {
          var c = v("env");
          w("env", d, c);
          x();
          this.verifySuccessEnv();
          I();
        }
      }, {
        key: "objHasAttr",
        value: function (h, b, c) {
          if (!h) {
            return false;
          }
          for (var d = true, i = 0; i < b.length; i++) {
            var j = b[i];
            if (toString.call(h[j]) === "[object Undefined]") {
              if (!c) {
                this.errorList.push(`env: ${toString.call(h)}: no ${j}`);
              }
              d = false;
            } else if (c) {
              this.errorList.push(`tool: ${toString.call(h)}: has ${j}`);
            }
          }
          return d;
        }
      }, {
        key: "checkWindowAttr",
        value: function () {
          return this.objHasAttr(window, [].concat(["location", "navigator", "document", "screen", "history", "innerWidth", "innerHeight", "outerWidth", "outerHeight", "pageXOffset", "pageYOffset", "scrollX", "scrollY", "self", "top"], ["alert", "confirm", "prompt", "open", "close", "setTimeout", "clearTimeout", "setInterval", "clearInterval", "moveTo", "resizeTo", "scroll", "scrollBy", "focus", "blur", "print", "find"]));
        }
      }, {
        key: "checkDocumentAttr",
        value: function () {
          return this.objHasAttr(document, [].concat(["title", "URL", "referrer", "compatMode", "characterSet", "contentType", "documentElement", "head", "images", "links", "forms", "scripts", "styleSheets", "scrollingElement"], ["getElementById", "getElementsByClassName", "getElementsByTagName", "getElementsByName", "querySelector", "querySelectorAll", "createElement", "createTextNode", "appendChild", "insertBefore", "removeChild", "replaceChild", "createElementNS", "importNode", "open", "close", "write", "hasFocus"]));
        }
      }, {
        key: "checkScreenAttr",
        value: function () {
          return this.objHasAttr(screen, ["width", "height", "availWidth", "availHeight", "colorDepth"]);
        }
      }, {
        key: "checkArrayFunction",
        value: function () {
          if (window.Array && window.Array.prototype) {
            return this.objHasAttr(Array.prototype, ["push", "pop", "unshift", "shift", "indexOf", "lastIndexOf", "find", "findIndex", "includes", "forEach", "map", "filter", "reduce", "reduceRight", "reverse", "splice", "copyWithin", "fill", "concat", "slice", "join", "toString", "toLocaleString"]);
          }
          this.errorList.push("env: [object Window]: no Array");
          return false;
        }
      }, {
        key: "checkStringFunction",
        value: function () {
          if (window.String && window.String.prototype) {
            return this.objHasAttr(String.prototype, ["charAt", "charCodeAt", "codePointAt", "concat", "slice", "substring", "substr", "replace", "split", "toLowerCase", "toUpperCase", "trim", "indexOf", "lastIndexOf", "startsWith", "endsWith", "includes", "match", "search", "localeCompare", "toLocaleLowerCase", "toLocaleUpperCase", "normalize"]);
          }
          this.errorList.push("env: [object Window]: no String");
          return false;
        }
      }, {
        key: "checkAttrAndFn",
        value: function () {
          var g = this.checkWindowAttr();
          var b = this.checkDocumentAttr();
          var c = this.checkScreenAttr();
          var d = this.checkArrayFunction();
          var e = this.checkStringFunction();
          return g && b && c && d && e;
        }
      }, {
        key: "isCanvasSupported",
        value: function () {
          var d = document.createElement("canvas");
          var b = !(!d.getContext || !d.getContext("2d"));
          if (!b) {
            this.errorList.push("[Canvas]: not supported");
          }
          return b;
        }
      }, {
        key: "isWebGLSupported",
        value: function () {
          if (C()) {
            return true;
          }
          var d = document.createElement("canvas");
          var b = !(!window.WebGLRenderingContext || !d.getContext("webgl") && !d.getContext("experimental-webgl"));
          if (!b) {
            this.errorList.push("[WebGL]: not supported");
          }
          return b;
        }
      }, {
        key: "isUserAgent",
        value: function () {
          var c = !!(navigator.userAgent || navigator.vendor || window.opera);
          if (!c) {
            this.errorList.push("[UserAgent]: not supported");
          }
          return c;
        }
      }, {
        key: "isLanguage",
        value: function () {
          if (!navigator.language) {
            this.errorList.push("[language]: not supported");
          }
          return !!navigator.language;
        }
      }, {
        key: "isHardwareConcurrency",
        value: function () {
          return !!C() || (navigator.hardwareConcurrency || this.errorList.push("[HardwareConcurrency]: not supported"), !!navigator.hardwareConcurrency);
        }
      }, {
        key: "isTimezoneOffset",
        value: function () {
          var c = new Date().getTimezoneOffset();
          if (!c) {
            this.errorList.push("[TimezoneOffset]: not supported");
          }
          return !!c;
        }
      }, {
        key: "isSessionStorage",
        value: function () {
          if (!window.sessionStorage) {
            this.errorList.push("[SessionStorage]: not supported");
          }
          return !!window.sessionStorage;
        }
      }, {
        key: "isLocalStorage",
        value: function () {
          if (!window.localStorage) {
            this.errorList.push("[LocalStorage]: not supported");
          }
          return !!window.localStorage;
        }
      }, {
        key: "isPlatform",
        value: function () {
          if (!navigator.platform) {
            this.errorList.push("[Platform]: not supported");
          }
          return !!navigator.platform;
        }
      }, {
        key: "isAudio",
        value: function () {
          if (D()) {
            return true;
          }
          var c = new (window.AudioContext || window.webkitAudioContext)();
          if (!c) {
            this.errorList.push("[Audio]: not supported");
          }
          return !!c;
        }
      }, {
        key: "checkBrowserSupport",
        value: function () {
          var j = this.isCanvasSupported();
          var b = this.isUserAgent();
          var c = this.isLanguage();
          var d = this.isHardwareConcurrency();
          var e = this.isSessionStorage();
          var f = this.isLocalStorage();
          var g = this.isPlatform();
          var h = this.isAudio();
          return j && b && c && d && e && f && g && h;
        }
      }, {
        key: "isBurpAsync",
        value: function () {
          var c = this;
          return new Promise(function (b) {
            var f = new Image();
            var d = false;
            f.onload = function () {
              d = true;
            };
            f.onerror = function () {
              d = false;
            };
            f.src = "http://burp/favicon.ico";
            setTimeout(function () {
              if (d) {
                c.errorList.push("[Burp]: true");
              }
              b(d);
            }, 1000);
          });
        }
      }, {
        key: "isYakit",
        value: function () {
          var c = this;
          return new Promise(function (b) {
            var f = new Image();
            var d = false;
            f.onload = function () {
              d = true;
            };
            f.onerror = function () {
              d = false;
            };
            f.src = "http://mitm/static/yakit-logo.png";
            setTimeout(function () {
              if (d) {
                c.errorList.push("[Yakit]: true");
              }
              b(d);
            }, 1000);
          });
        }
      }, {
        key: "isNormalEnv",
        value: (f = m(xb().mark(function d() {
          var f;
          var k;
          var l;
          var m;
          var n;
          var o;
          return xb().wrap(function (c) {
            for (;;) {
              switch (c.prev = c.next) {
                case 0:
                  if (typeof wb.g == "undefined" || typeof process == "undefined" || !process.versions || !process.versions.node) {
                    c.next = 1;
                    break;
                  }
                  return c.abrupt("return", false);
                case 1:
                  f = false;
                  k = false;
                  if (!xyjgnaksfLocal.a66q7e9a31_5d8yzp) {
                    c.next = 3;
                    break;
                  }
                  c.next = 2;
                  return Promise.all([this.isBurpAsync(), this.isYakit()]);
                case 2:
                  l = c.sent;
                  m = ka(l, 2);
                  f = m[0];
                  k = m[1];
                case 3:
                  n = this.checkAttrAndFn();
                  o = this.checkBrowserSupport();
                  return c.abrupt("return", !f && !k && n && o);
                case 4:
                case "end":
                  return c.stop();
              }
            }
          }, d, this);
        })), function () {
          return f.apply(this, arguments);
        })
      }, {
        key: "isDriverTool",
        value: function () {
          for (var i = this.objHasAttr(window, ["_Selenium_IDE_Recorder", "_selenium", "callSelenium"], true), b = this.objHasAttr(document, ["__driver_evaluate", "__webdriver_evaluate", "__selenium_evaluate", "__fxdriver_evaluate", "__driver_unwrapped", "__webdriver_unwrapped", "__selenium_unwrapped", "__fxdriver_unwrapped", "__webdriver_script_func", "__webdriver_script_fn"], true), c = ["selenium", "webdriver", "driver"], d = false, j = 0; j < c.length; j++) {
            var k = c[j];
            if (document.documentElement.getAttribute(k)) {
              d = true;
              this.errorList.push("attr3: [" + k + "]: true");
            }
          }
          var l = navigator.clientInformation && navigator.clientInformation.webdriver || navigator && hasOwnProperty.call(navigator, "webdriver") || navigator.webdriver;
          if (l) {
            this.errorList.push("[navigatorDriver webdriver]: true");
          }
          return i || b || d || l;
        }
      }, {
        key: "check",
        value: (c = m(xb().mark(function f() {
          var h;
          var i;
          var j;
          var b = this;
          return xb().wrap(function (c) {
            for (;;) {
              switch (c.prev = c.next) {
                case 0:
                  this.errorList = [];
                  c.prev = 1;
                  this.verifyEny();
                  c.next = 2;
                  return this.isNormalEnv();
                case 2:
                  h = c.sent;
                  i = this.isDriverTool();
                  if (h && !i) {
                    if (xyjgnaksfLocal.qumxap_8mx910typ) {
                      new la(function () {
                        b.allCheckRight();
                      });
                    } else {
                      this.allCheckRight();
                    }
                  } else {
                    this.errorList.push("**isNormalEnv**: " + h);
                    this.errorList.push("**isDriverTool**: " + i);
                    this.verifyEny();
                    J(this.errorList, true);
                  }
                  c.next = 4;
                  break;
                case 3:
                  c.prev = 3;
                  j = c.catch(1);
                  this.errorList.push("**Check Env Error**: " + j);
                  J(this.errorList, true);
                case 4:
                case "end":
                  return c.stop();
              }
            }
          }, f, this, [[1, 3]]);
        })), function () {
          return c.apply(this, arguments);
        })
      }]);
      var c;
      var f;
    }();
    var na = [49, 48, 55, 32, 50, 50, 48, 39].map(function (c) {
      return String.fromCharCode(c ^ 85);
    }).join("");
    var pa = [].constructor.constructor;
    function qa() {
      (function c() {
        try {
          pa(na)();
        } catch (c) {}
        setTimeout(c, 0);
      })();
    }
    function ra(f, b) {
      var c = Object.keys(f);
      if (Object.getOwnPropertySymbols) {
        var d = Object.getOwnPropertySymbols(f);
        if (b) {
          d = d.filter(function (b) {
            return Object.getOwnPropertyDescriptor(f, b).enumerable;
          });
        }
        c.push.apply(c, d);
      }
      return c;
    }
    function sa(e) {
      for (var b = 1; b < arguments.length; b++) {
        var f = arguments[b] != null ? arguments[b] : {};
        if (b % 2) {
          ra(Object(f), true).forEach(function (b) {
            _(e, b, f[b]);
          });
        } else if (Object.getOwnPropertyDescriptors) {
          Object.defineProperties(e, Object.getOwnPropertyDescriptors(f));
        } else {
          ra(Object(f)).forEach(function (b) {
            Object.defineProperty(e, b, Object.getOwnPropertyDescriptor(f, b));
          });
        }
      }
      return e;
    }
    var ta = function () {
      var d = m(xb().mark(function b(j) {
        var l;
        var m;
        var n;
        var o;
        var p;
        var q;
        return xb().wrap(function (b) {
          for (;;) {
            switch (b.prev = b.next) {
              case 0:
                l = j.headers.get("content-type");
                m = "";
                if (!l) {
                  b.next = 9;
                  break;
                }
                if (!l.includes("application/json")) {
                  b.next = 5;
                  break;
                }
                b.prev = 1;
                b.next = 2;
                return j.clone().json();
              case 2:
                m = b.sent;
                return b.abrupt("return", j);
              case 3:
                b.prev = 3;
                b.catch(1);
                b.next = 4;
                return j.clone().text();
              case 4:
              case 6:
                m = b.sent;
                b.next = 8;
                break;
              case 5:
                if (!T(l)) {
                  b.next = 7;
                  break;
                }
                b.next = 6;
                return j.clone().text();
              case 7:
              case 9:
                return b.abrupt("return", j);
              case 8:
                b.next = 10;
                break;
              case 10:
                if (m.startsWith(zb)) {
                  b.next = 11;
                  break;
                }
                return b.abrupt("return", j);
              case 11:
                var c = {
                  status: j.status,
                  statusText: j.statusText,
                  headers: j.headers
                };
                n = m.slice(28);
                o = m.slice(16, 24);
                p = U(n, o + xyjgnaksfLocal.af8_dc12a_a162677, l);
                q = new Response(p, c);
                return b.abrupt("return", q);
              case 12:
              case "end":
                return b.stop();
            }
          }
        }, b, null, [[1, 3]]);
      }));
      return function (b) {
        return d.apply(this, arguments);
      };
    }();
    var ua = ["number", "date", "datetime-local", "month", "week", "time", "file"];
    function va(c) {
      c.querySelectorAll("select").forEach(function (e) {
        var b;
        var f = {
          bubbles: true
        };
        if (e.hasAttribute("data-select2-id")) {
          e.dispatchEvent(new Event("change", f));
        } else if (e.classList.contains("chosen")) {
          e.dispatchEvent(new Event("chosen:updated"));
        } else if (e.classList.contains("selectpicker")) {
          e.dispatchEvent(new Event("loaded.bs.select"));
        } else if (e._choices) {
          e._choices.hideDropdown();
        } else {
          b = e;
          Array.from(b.options).forEach(function (c) {
            if (c.selected) {
              c.setAttribute("selected", "selected");
            } else {
              c.removeAttribute("selected");
            }
          });
        }
      });
      c.querySelectorAll("input[type=\"checkbox\"], input[type=\"radio\"]").forEach(function (c) {
        if (c.checked) {
          c.setAttribute("checked", "checked");
        } else {
          c.removeAttribute("checked");
        }
      });
    }
    function wa() {
      function c(k) {
        var b = k.target;
        if (!b._isSubmitting) {
          b._isSubmitting = true;
          if (typeof b._originalOnsubmit == "function") {
            if (b._originalOnsubmit.call(b, k) === false) {
              b._isSubmitting = false;
              return false;
            }
          }
          if (k.defaultPrevented) {
            b._isSubmitting = false;
          } else {
            k.preventDefault();
            if (!b.checkValidity()) {
              b.reportValidity();
              b._isSubmitting = false;
              return;
            }
            va(b);
            var c = b.cloneNode(true);
            c.style.display = "none";
            var d = c.getAttribute("action");
            if (!A(Ab)) {
              var e = t();
              var f = e.key;
              var g = e.val;
              var h = new CTCT_URL(d, location.href);
              h.searchParams.set(f, g);
              c.action = h.href;
            }
            c.querySelectorAll("input[type=\"file\"]").forEach(function (d) {
              d.parentNode.removeChild(d);
              c.appendChild(d);
            });
            var i = (b.getAttribute("method") || "GET").toLowerCase();
            var j = i === "get" ? xyjgnaksfLocal.C_910fddefa_2e67d7 : xyjgnaksfLocal.d92130a3ea_557685;
            var l = 0;
            Array.from(c.elements).forEach(function (d) {
              if (d.name) {
                var b = (d.type || d.tagName).toLowerCase();
                var g = d.name === "ctct_submit" ? "submit" : d.name;
                d.encryptedName = S(g, j);
                l += G(g);
                if (ua.includes(b)) {
                  if (b === "file") {
                    if (d.files.length) {
                      Array.from(d.files).forEach(function (c) {
                        l += c.size;
                      });
                    }
                  } else {
                    l += G(d.value);
                  }
                } else {
                  var e = "";
                  if (b === "select" || b === "select-multiple" || b === "select-one") {
                    Array.from(d.selectedOptions).forEach(function (c) {
                      c.value = S(c.value, j);
                      l += G(c.value);
                    });
                  } else if (b === "checkbox" || b === "radio") {
                    if (d.checked) {
                      e = d.value;
                    }
                  } else {
                    e = d.value;
                  }
                  if (e) {
                    if (!(c.enctype && !c.enctype.includes("x-www-form-urlencoded"))) {
                      e = encodeURIComponent(e);
                    }
                    d.encryptedValue = S(e, j);
                    l += G(e);
                  }
                }
              }
            });
            if (l < (i === "get" ? xyjgnaksfLocal.a0e4dfb1c_f90554 : xyjgnaksfLocal.a0e4dfb1c_f90553)) {
              Array.from(c.elements).forEach(function (c) {
                if (c.encryptedName) {
                  c.name = c.encryptedName;
                }
                if (c.encryptedValue) {
                  c.value = c.encryptedValue;
                }
              });
            }
            document.body.appendChild(c);
            var o = c.querySelector("[type=\"submit\"]");
            if (o) {
              o.click();
            } else {
              c.submit();
            }
            document.body.removeChild(c);
            b._isSubmitting = false;
          }
        }
      }
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", m);
      } else {
        undefined;
      }
    }
    function xa(f, b) {
      var c = Object.keys(f);
      if (Object.getOwnPropertySymbols) {
        var d = Object.getOwnPropertySymbols(f);
        if (b) {
          d = d.filter(function (b) {
            return Object.getOwnPropertyDescriptor(f, b).enumerable;
          });
        }
        c.push.apply(c, d);
      }
      return c;
    }
    function ya(e) {
      for (var b = 1; b < arguments.length; b++) {
        var f = arguments[b] != null ? arguments[b] : {};
        if (b % 2) {
          xa(Object(f), true).forEach(function (b) {
            _(e, b, f[b]);
          });
        } else if (Object.getOwnPropertyDescriptors) {
          Object.defineProperties(e, Object.getOwnPropertyDescriptors(f));
        } else {
          xa(Object(f)).forEach(function (b) {
            Object.defineProperty(e, b, Object.getOwnPropertyDescriptor(f, b));
          });
        }
      }
      return e;
    }
    function za() {
      var k;
      wa();
      (function () {
        var h = XMLHttpRequest.prototype.setRequestHeader;
        XMLHttpRequest.prototype.setRequestHeader = function (b, c) {
          var d = {
            name: b,
            value: c
          };
          if (!this._requestHeaders) {
            this._requestHeaders = [];
          }
          this._requestHeaders.push(d);
          h.call(this, b, c);
        };
        var l = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function (f, b, m, n, h) {
          if (m === undefined) {
            m = true;
          }
          if (!this._requestHeaders) {
            this._requestHeaders = [];
          }
          c(this);
          e(this);
          this.SelfMethod = f;
          this.originalUrl = b;
          this.isSameHostname = j(b, xyjgnaksfLocal.yxao91ip_xa7qmpw);
          this.isInWhitelist = K(b);
          if (!this.isSameHostname || this.isInWhitelist || b.includes(zb)) {
            return l.call(this, f, b, m, n, h);
          }
          var i = 0;
          if (xyjgnaksfLocal.a271f0f91e16b_f4d && b.indexOf("?") !== -1 && G(b) < xyjgnaksfLocal.a0e4dfb1c_f90554) {
            b = V(b);
            i = 1;
          }
          this.urlIsSecreted = i;
          l.call(this, f, b, m, n, h);
        };
        function i(h) {
          if (h.readyState === 4) {
            var b = h.getResponseHeader("Content-Type");
            if (T(b)) {
              var c = "";
              try {
                c = h.responseText ? h.responseText : h.response;
              } catch (c) {}
              if (c && toString.call(c) === "[object String]" && c.startsWith(zb)) {
                var i = U(c.slice(28), c.slice(16, 24) + xyjgnaksfLocal.af8_dc12a_a162677, b);
                var e = {
                  writable: true
                };
                var f = {
                  writable: true
                };
                if (toString.call(h.responseText) === "[object String]" && h.responseText.startsWith(zb)) {
                  Object.defineProperty(h, "responseText", e);
                  h.responseText = i;
                }
                if (toString.call(h.response) === "[object String]" && h.response.startsWith(zb)) {
                  Object.defineProperty(h, "response", f);
                  h.response = i;
                }
              }
            }
          }
        }
        function c(c) {
          c._originalOnReadyStateChange = c.onreadystatechange;
          c.addEventListener("readystatechange", function () {
            i(c);
          });
          c.onreadystatechange = function (d, b) {
            return function () {
              i(b);
              if (typeof d == "function") {
                d.apply(b, arguments);
              }
            };
          }(c._originalOnReadyStateChange, c);
        }
        function e(c) {
          c._originalOnload = c.onload;
          c.addEventListener("load", function () {
            i(c);
          });
          c.onload = function (d, b) {
            return function () {
              i(b);
              if (typeof d == "function") {
                d.apply(b, arguments);
              }
            };
          }(c._originalOnload, c);
        }
        var k = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.send = function (g) {
          if (xyjgnaksfLocal.xpiq_7tw_kmeuzv63) {
            this.setRequestHeader("CTCT-Referer", W());
          }
          var n;
          var o;
          var p = false;
          n = this._requestHeaders;
          o = "Stat-ID-X";
          if ((n || []).some(function (c) {
            return c.name.toLowerCase() === o.toLowerCase();
          }) || !this.isSameHostname || this.isInWhitelist) {
            p = true;
          }
          this._requestHeaders.forEach(function (c) {
            if (c.name.toLowerCase() === "content-encoding") {
              p = true;
            }
          });
          if (!A(Ab)) {
            var q = t();
            var f = q.key;
            var h = q.val;
            this.setRequestHeader(f, h);
          }
          if (p) {
            return k.call(this, g);
          }
          var i = 0;
          if (xyjgnaksfLocal.a3_b210c1396f9871 && g && G(g) < xyjgnaksfLocal.a0e4dfb1c_f90553) {
            var r = E(4);
            var l = r + O(xyjgnaksfLocal.d92130a3ea_557685);
            if (toString.call(g) === "[object FormData]") {
              g = R(g, xyjgnaksfLocal.d92130a3ea_557685);
              i = 0;
            } else {
              g = r + Q(g, l, l);
              i = 1;
            }
          }
          this.setRequestHeader("Stat-ID-X", `${this.urlIsSecreted}-${i}`);
          return k.call(this, g);
        };
      })();
      k = window.fetch;
      window.fetch = function (b, c) {
        var d = new Headers(c == null ? undefined : c.headers);
        if (xyjgnaksfLocal.xpiq_7tw_kmeuzv63) {
          d.set("CTCT-Referer", W());
        }
        var p = false;
        var B = "";
        if (toString.call(b) === "[object Request]") {
          B = b.url;
          if (b.headers) {
            if (xyjgnaksfLocal.xpiq_7tw_kmeuzv63) {
              b.headers.set("CTCT-Referer", W());
            }
            if (!A(Ab)) {
              var C = t();
              var h = C.key;
              var i = C.val;
              b.headers.set(h, i);
            }
            if (!(c && c.headers)) {
              d = new Headers(b.headers);
            }
          }
          if (!(!b.body || c && c.body)) {
            p = true;
          }
        } else if (toString.call(b) === "[object URL]") {
          B = b.href;
        } else if (toString.call(b) === "[object String]") {
          B = b;
        } else {
          p = true;
        }
        if (!j(B, xyjgnaksfLocal.yxao91ip_xa7qmpw) || B.includes(zb) || d.get("Content-Encoding") || K(B)) {
          p = true;
        }
        if (!A(Ab)) {
          var l = t();
          var m = l.key;
          var n = l.val;
          d.set(m, n);
        }
        var o = {
          headers: d
        };
        if (p) {
          return k(b, sa(sa({}, c), {}, o)).then(ta);
        }
        var q = 0;
        if (xyjgnaksfLocal.a271f0f91e16b_f4d && B.indexOf("?") !== -1 && G(B) < xyjgnaksfLocal.a0e4dfb1c_f90554) {
          B = V(B);
          q = 1;
        }
        var D = 0;
        var F = false;
        var H = c != null && c.method ? c.method : "GET";
        if (["POST", "PUT", "PATCH", "DELETE"].indexOf(H) !== -1) {
          F = true;
        }
        var u = c == null ? undefined : c.body;
        if (xyjgnaksfLocal.a3_b210c1396f9871 && F && u && G(u) < xyjgnaksfLocal.a0e4dfb1c_f90553) {
          var I = E(4);
          var w = I + O(xyjgnaksfLocal.d92130a3ea_557685);
          if (toString.call(u) === "[object FormData]") {
            u = R(u, xyjgnaksfLocal.d92130a3ea_557685);
            D = 0;
          } else {
            u = I + Q(u, w, w);
            D = 1;
          }
        }
        d.set("Stat-ID-X", `${q}-${D}`);
        if (F) {
          return k(B, sa(sa({}, c), {}, {
            headers: d,
            body: u || {}
          })).then(ta);
        }
        var x = {
          headers: d
        };
        var y = sa(sa({}, c), {}, x);
        delete y.body;
        return k(B, y).then(ta);
      };
      (function () {
        var e = Promise.prototype.then;
        Promise.prototype.then = function (h, b) {
          return e.call(this, function (c) {
            if (c && c.data && toString.call(c.data) === "[object String]" && c.data.startsWith(zb)) {
              var b = c.headers["content-type"];
              if (T(b)) {
                var d = c.data;
                var e = U(d.slice(28), d.slice(16, 24) + xyjgnaksfLocal.af8_dc12a_a162677, b);
                var f = ya(ya({}, c), {}, {
                  data: e
                });
                if (h) {
                  return h(f);
                } else {
                  return f;
                }
              }
              if (h) {
                return h(c);
              } else {
                return c;
              }
            }
            if (h) {
              return h(c);
            } else {
              return c;
            }
          }, b);
        };
        var d = Promise.prototype.catch;
        Promise.prototype.catch = function (h) {
          return d.call(this, function (b) {
            if (b && b.response && b.response.data && toString.call(b.response.data) === "[object String]" && b.response.data.startsWith(zb)) {
              var c = b.response.headers["content-type"];
              if (T(c)) {
                var d = b.response.data;
                var e = U(d.slice(28), d.slice(16, 24) + xyjgnaksfLocal.af8_dc12a_a162677, c);
                var f = ya(ya({}, b), {}, {
                  response: ya(ya({}, b.response), {}, {
                    data: e
                  })
                });
                if (h) {
                  return h(f);
                } else {
                  return f;
                }
              }
              if (h) {
                return h(b);
              } else {
                return b;
              }
            }
            if (h) {
              return h(b);
            } else {
              return b;
            }
          });
        };
      })();
    }
    var Aa = wb(557);
    function Ba() {
      var c = navigator.userAgent;
      if (/Chrome\/[\d.]+/.test(c)) {
        return "Blink";
      } else if (/Safari\/[\d.]+/.test(c) && !/Chrome\/|Chromium\//.test(c)) {
        return "WebKit";
      } else if (/Firefox\/[\d.]+/.test(c)) {
        return "Gecko";
      } else {
        return "Other";
      }
    }
    var Ca = function () {
      var c = m(xb().mark(function f() {
        var g;
        var h;
        var i;
        return xb().wrap(function (c) {
          for (;;) {
            switch (c.prev = c.next) {
              case 0:
                if ((g = navigator.userAgentData) != null && g.getHighEntropyValues) {
                  c.next = 1;
                  break;
                }
                return c.abrupt("return", "not found");
              case 1:
                if (!(Function.prototype.toString.call(navigator.userAgentData.getHighEntropyValues) !== "function getHighEntropyValues() { [native code] }")) {
                  c.next = 2;
                  break;
                }
                return c.abrupt("return", "navigator.userAgentData.getHighEntropyValues() has been overridden");
              case 2:
                c.prev = 2;
                c.next = 3;
                return g.getHighEntropyValues(["architecture", "bitness", "brands", "formFactors", "fullVersionList", "mobile", "model", "platform", "platformVersion", "wow64"]);
              case 3:
                h = c.sent;
                return c.abrupt("return", h);
              case 4:
                c.prev = 4;
                i = c.catch(2);
                return c.abrupt("return", i.message);
              case 5:
              case "end":
                return c.stop();
            }
          }
        }, f, null, [[2, 4]]);
      }));
      return function () {
        return c.apply(this, arguments);
      };
    }();
    function Da() {
      return Ea.apply(this, arguments);
    }
    function Ea() {
      return (Ea = m(xb().mark(function f() {
        var i;
        var j;
        var k;
        var l;
        var m;
        return xb().wrap(function (c) {
          for (;;) {
            switch (c.prev = c.next) {
              case 0:
                (k = {}).ua = navigator.userAgent || "";
                k.engineType = Ba();
                c.next = 1;
                return Ca();
              case 1:
                l = c.sent;
                if (toString.call(l) === "[object Object]") {
                  k.UACH = l;
                } else {
                  k.UACH = null;
                  k.UACHRemark = l;
                }
                k.platform = ((i = k.UACH) === null || i === undefined ? undefined : i.platform) || ((j = navigator.userAgentData) === null || j === undefined ? undefined : j.platform) || navigator.platform || "";
                m = window.devicePixelRatio || 1;
                k.screen = {
                  dpr: m,
                  cssWidth: screen.width / m,
                  cssHeight: screen.height / m,
                  hasTouch: "ontouchstart" in window || navigator.maxTouchPoints > 0,
                  maxTouchPoints: navigator.maxTouchPoints || 0
                };
                return c.abrupt("return", k);
              case 2:
              case "end":
                return c.stop();
            }
          }
        }, f);
      }))).apply(this, arguments);
    }
    function Fa(c) {
      try {
        return Function.prototype.toString.call(c).includes("[native code]");
      } catch (c) {
        return false;
      }
    }
    function Ga(d, b) {
      try {
        return d && b in d;
      } catch (c) {
        return false;
      }
    }
    var Ha = {
      key: "deprecatedRunAdAuctionEnforcesKAnonymity",
      type: ["Boolean"],
      secureContext: true
    };
    var Ia = {
      key: "protectedAudience",
      type: ["ProtectedAudience"],
      secureContext: true
    };
    var Ka = {
      key: "bluetooth",
      type: ["Bluetooth"],
      secureContext: true
    };
    var La = {
      key: "clipboard",
      type: ["Clipboard"],
      secureContext: true
    };
    var Ma = {
      key: "credentials",
      type: ["CredentialsContainer"],
      secureContext: true
    };
    var Na = {
      key: "keyboard",
      type: ["Keyboard"],
      secureContext: true
    };
    var Oa = {
      key: "mediaDevices",
      type: ["MediaDevices"],
      secureContext: true
    };
    var Pa = {
      key: "storage",
      type: ["StorageManager"],
      secureContext: true
    };
    var Qa = {
      key: "wakeLock",
      type: ["WakeLock"],
      secureContext: true
    };
    var Ra = {
      key: "deviceMemory",
      type: ["Number"],
      secureContext: true
    };
    var Sa = {
      key: "login",
      type: ["NavigatorLogin"],
      secureContext: true
    };
    var Ta = {
      key: "devicePosture",
      type: ["DevicePosture"],
      secureContext: true
    };
    var Ua = {
      key: "serial",
      type: ["Serial"],
      secureContext: true
    };
    var Va = {
      key: "usb",
      type: ["USB"],
      secureContext: true
    };
    var Wa = {
      key: "canLoadAdAuctionFencedFrame",
      type: ["Function"],
      secureContext: true
    };
    var Xa = {
      key: "share",
      type: ["Function"],
      secureContext: true
    };
    var Ya = {
      key: "clearAppBadge",
      type: ["Function"],
      secureContext: true
    };
    var Za = {
      key: "requestMIDIAccess",
      type: ["Function"],
      secureContext: true
    };
    var $a = {
      key: "requestMediaKeySystemAccess",
      type: ["Function"],
      secureContext: true
    };
    var _a = {
      key: "clearOriginJoinedAdInterestGroups",
      type: ["Function"],
      secureContext: true
    };
    var ab = {
      key: "joinAdInterestGroup",
      type: ["Function"],
      secureContext: true
    };
    var bb = {
      key: "getInstalledRelatedApps",
      type: ["Function"],
      secureContext: true
    };
    var cb = {
      key: "getInterestGroupAdAuctionData",
      type: ["Function"],
      secureContext: true
    };
    var db = {
      key: "unregisterProtocolHandler",
      type: ["Function"],
      secureContext: true
    };
    var eb = function () {
      return ca(function c() {
        aa(this, c);
        this.score = 0;
        this.errorList = [];
      }, [{
        key: "objHasAttrList",
        value: function (h, b) {
          for (var c = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "attr", d = 0; d < b.length; d++) {
            var i = b[d];
            var j = false;
            if (c === "attr") {
              if (!Ga(h, i)) {
                j = true;
              }
            } else if (c === "fn") {
              if (!Fa(h[i])) {
                j = true;
              }
            }
            if (j) {
              this.score += 50;
              this.errorList.push(`${toString.call(h)}: not found ${i}`);
            }
          }
        }
      }, {
        key: "checkWindowAttr",
        value: function () {
          this.objHasAttrList(window, ["location", "navigator", "document", "screen", "history", "innerWidth", "innerHeight", "outerWidth", "outerHeight", "pageXOffset", "pageYOffset", "scrollX", "scrollY", "self", "top"]);
          this.objHasAttrList(window, ["alert", "confirm", "prompt", "open", "close", "setTimeout", "clearTimeout", "setInterval", "clearInterval", "moveTo", "resizeTo", "scroll", "scrollBy", "focus", "blur", "print", "find"], "fn");
        }
      }, {
        key: "checkDocumentAttr",
        value: function () {
          this.objHasAttrList(document, ["title", "URL", "referrer", "compatMode", "characterSet", "contentType", "documentElement", "head", "images", "links", "forms", "scripts", "styleSheets", "scrollingElement"]);
          this.objHasAttrList(document, ["getElementById", "getElementsByClassName", "getElementsByTagName", "getElementsByName", "querySelector", "querySelectorAll", "createElement", "createTextNode", "appendChild", "insertBefore", "removeChild", "replaceChild", "createElementNS", "importNode", "open", "close", "write", "hasFocus"], "fn");
        }
      }, {
        key: "checkScreenAttr",
        value: function () {
          this.objHasAttrList(screen, ["width", "height", "availWidth", "availHeight", "colorDepth"]);
        }
      }, {
        key: "checkArrayFunction",
        value: function () {
          if (window.Array && window.Array.prototype) {
            this.objHasAttrList(Array.prototype, ["push", "pop", "unshift", "shift", "indexOf", "lastIndexOf", "find", "findIndex", "includes", "forEach", "map", "filter", "reduce", "reduceRight", "reverse", "splice", "copyWithin", "fill", "concat", "slice", "join", "toString", "toLocaleString"], "fn");
          } else {
            this.score += 100;
            this.errorList.push("[object Window]: not found Array.prototype");
          }
        }
      }, {
        key: "checkStringFunction",
        value: function () {
          if (window.String && window.String.prototype) {
            this.objHasAttrList(String.prototype, ["charAt", "charCodeAt", "codePointAt", "concat", "slice", "substring", "substr", "replace", "split", "toLowerCase", "toUpperCase", "trim", "indexOf", "lastIndexOf", "startsWith", "endsWith", "includes", "match", "search", "localeCompare", "toLocaleLowerCase", "toLocaleUpperCase", "normalize"], "fn");
          } else {
            this.score += 100;
            this.errorList.push("[object Window]: not found String.prototype");
          }
        }
      }, {
        key: "checkAttrAndFn",
        value: function () {
          this.checkWindowAttr();
          this.checkDocumentAttr();
          this.checkScreenAttr();
          this.checkArrayFunction();
          this.checkStringFunction();
        }
      }, {
        key: "isCanvasSupported",
        value: function () {
          var c = document.createElement("canvas");
          if (!!(!c.getContext || !c.getContext("2d"))) {
            this.score += 50;
            this.errorList.push("[Canvas]: not supported");
          }
        }
      }, {
        key: "isWebGLSupported",
        value: function () {
          if (C()) {
            return true;
          }
          var c = document.createElement("canvas");
          if (!!(!window.WebGLRenderingContext || !c.getContext("webgl") && !c.getContext("experimental-webgl"))) {
            this.score += 50;
            this.errorList.push("[WebGL]: not supported");
          }
        }
      }, {
        key: "isUserAgent",
        value: function () {
          if (!!!(navigator.userAgent || navigator.vendor || window.opera)) {
            this.score += 50;
            this.errorList.push("[UserAgent]: not supported");
          }
        }
      }, {
        key: "isLanguage",
        value: function () {
          if (!navigator.language) {
            this.score += 50;
            this.errorList.push("[language]: not supported");
          }
        }
      }, {
        key: "isHardwareConcurrency",
        value: function () {
          if (C()) {
            return true;
          }
          if (!navigator.hardwareConcurrency) {
            this.score += 50;
            this.errorList.push("[HardwareConcurrency]: not supported");
          }
        }
      }, {
        key: "isTimezoneOffset",
        value: function () {
          if (!new Date().getTimezoneOffset()) {
            this.score += 50;
            this.errorList.push("[TimezoneOffset]: not supported");
          }
        }
      }, {
        key: "isSessionStorage",
        value: function () {
          if (!window.sessionStorage) {
            this.score += 50;
            this.errorList.push("[SessionStorage]: not supported");
          }
        }
      }, {
        key: "isLocalStorage",
        value: function () {
          if (!window.localStorage) {
            this.score += 50;
            this.errorList.push("[LocalStorage]: not supported");
          }
        }
      }, {
        key: "isPlatform",
        value: function () {
          if (!navigator.platform) {
            this.score += 50;
            this.errorList.push("[Platform]: not supported");
          }
        }
      }, {
        key: "isAudio",
        value: function () {
          if (D()) {
            return true;
          }
          if (!new (window.AudioContext || window.webkitAudioContext)()) {
            this.score += 50;
            this.errorList.push("[Audio]: not supported");
          }
        }
      }, {
        key: "checkBrowserSupport",
        value: function () {
          this.isCanvasSupported();
          this.isUserAgent();
          this.isLanguage();
          this.isHardwareConcurrency();
          this.isSessionStorage();
          this.isLocalStorage();
          this.isPlatform();
          this.isAudio();
        }
      }, {
        key: "isBurpAsync",
        value: function () {
          if (!xyjgnaksfLocal.a66q7e9a31_5d8yzp) {
            var c = this;
            return new Promise(function (b) {
              var f = new Image();
              var d = false;
              f.onload = function () {
                d = true;
              };
              f.onerror = function () {
                d = false;
              };
              f.src = "http://burp/favicon.ico";
              setTimeout(function () {
                if (d) {
                  c.score += 100;
                  c.errorList.push("检测到 Burp 环境");
                }
                b(d);
              }, 1000);
            });
          }
        }
      }, {
        key: "isNode",
        value: function () {
          var c = typeof wb.g != "undefined" && typeof process != "undefined" && process.versions && !!process.versions.node;
          if (c) {
            this.score += 100;
            this.errorList.push("检测到 node 环境");
          }
        }
      }, {
        key: "getResults",
        value: (c = m(xb().mark(function c() {
          return xb().wrap(function (c) {
            for (;;) {
              switch (c.prev = c.next) {
                case 0:
                  this.isNode();
                  c.next = 1;
                  return this.isBurpAsync();
                case 1:
                  this.checkAttrAndFn();
                  this.checkBrowserSupport();
                  return c.abrupt("return", {
                    score: this.score,
                    errorList: this.errorList
                  });
                case 2:
                case "end":
                  return c.stop();
              }
            }
          }, c, this);
        })), function () {
          return c.apply(this, arguments);
        })
      }]);
      var c;
    }();
    var fb = {
      Blink: [{
        key: "vendorSub",
        type: ["String"]
      }, {
        key: "productSub",
        type: ["String"]
      }, {
        key: "vendor",
        type: ["String"]
      }, {
        key: "maxTouchPoints",
        type: ["Number"]
      }, {
        key: "scheduling",
        type: ["Scheduling"]
      }, {
        key: "userActivation",
        type: ["UserActivation"]
      }, {
        key: "geolocation",
        type: ["Geolocation"]
      }, {
        key: "doNotTrack",
        type: ["Null", "String"]
      }, {
        key: "plugins",
        type: ["PluginArray"]
      }, {
        key: "mimeTypes",
        type: ["MimeTypeArray"]
      }, {
        key: "pdfViewerEnabled",
        type: ["Boolean"]
      }, {
        key: "webkitTemporaryStorage",
        type: ["DeprecatedStorageQuota"]
      }, {
        key: "webkitPersistentStorage",
        type: ["DeprecatedStorageQuota"]
      }, {
        key: "hardwareConcurrency",
        type: ["Number"]
      }, {
        key: "cookieEnabled",
        type: ["Boolean"]
      }, {
        key: "appCodeName",
        type: ["String"]
      }, {
        key: "appName",
        type: ["String"]
      }, {
        key: "appVersion",
        type: ["String"]
      }, {
        key: "platform",
        type: ["String"]
      }, {
        key: "product",
        type: ["String"]
      }, {
        key: "userAgent",
        type: ["String"]
      }, {
        key: "language",
        type: ["String"]
      }, {
        key: "languages",
        type: ["Array"]
      }, {
        key: "onLine",
        type: ["Boolean"]
      }, {
        key: "webdriver",
        type: ["Boolean"]
      }, {
        key: "connection",
        type: ["NetworkInformation"]
      }, {
        key: "getGamepads",
        type: ["Function"]
      }, {
        key: "javaEnabled",
        type: ["Function"]
      }, {
        key: "sendBeacon",
        type: ["Function"]
      }, {
        key: "vibrate",
        type: ["Function"]
      }, {
        key: "windowControlsOverlay",
        type: ["WindowControlsOverlay"]
      }, Ha, Ia, Ka, La, Ma, Na, {
        key: "managed",
        type: ["NavigatorManagedData"],
        secureContext: true
      }, Oa, Pa, {
        key: "serviceWorker",
        type: ["ServiceWorkerContainer"],
        secureContext: true
      }, {
        key: "virtualKeyboard",
        type: ["VirtualKeyboard"],
        secureContext: true
      }, Qa, Ra, {
        key: "userAgentData",
        type: ["NavigatorUAData"],
        secureContext: true
      }, {
        key: "locks",
        type: ["LockManager"],
        secureContext: true
      }, Sa, {
        key: "ink",
        type: ["Ink"]
      }, {
        key: "mediaCapabilities",
        type: ["MediaCapabilities"]
      }, Ta, {
        key: "hid",
        type: ["HID"],
        secureContext: true
      }, {
        key: "mediaSession",
        type: ["MediaSession"]
      }, {
        key: "permissions",
        type: ["Permissions"]
      }, {
        key: "presentation",
        type: ["Presentation"],
        secureContext: true
      }, Ua, {
        key: "gpu",
        type: ["GPU"],
        secureContext: true
      }, Va, {
        key: "xr",
        type: ["XRSystem"],
        secureContext: true
      }, {
        key: "storageBuckets",
        type: ["StorageBucketManager"],
        secureContext: true
      }, {
        key: "adAuctionComponents",
        type: ["Function"],
        secureContext: true
      }, {
        key: "runAdAuction",
        type: ["Function"],
        secureContext: true
      }, Wa, {
        key: "canShare",
        type: ["Function"],
        secureContext: true
      }, Xa, Ya, {
        key: "getBattery",
        type: ["Function"],
        secureContext: true
      }, {
        key: "getUserMedia",
        type: ["Function"],
        secureContext: true
      }, Za, $a, {
        key: "setAppBadge",
        type: ["Function"],
        secureContext: true
      }, {
        key: "webkitGetUserMedia",
        type: ["Function"],
        secureContext: true
      }, _a, {
        key: "createAuctionNonce",
        type: ["Function"],
        secureContext: true
      }, ab, {
        key: "leaveAdInterestGroup",
        type: ["Function"],
        secureContext: true
      }, {
        key: "updateAdInterestGroups",
        type: ["Function"],
        secureContext: true
      }, {
        key: "deprecatedReplaceInURN",
        type: ["Function"],
        secureContext: true
      }, {
        key: "deprecatedURNToURL",
        type: ["Function"],
        secureContext: true
      }, bb, cb, {
        key: "registerProtocolHandler",
        type: ["Function"],
        secureContext: true
      }, db],
      WebKit: [{
        key: "getUserMedia",
        type: ["Function"]
      }, {
        key: "standalone",
        type: ["Boolean"]
      }, {
        key: "hardwareConcurrency",
        type: ["Number"]
      }, {
        key: "gpu",
        type: ["GPU"]
      }, {
        key: "clipboard",
        type: ["Clipboard"]
      }, {
        key: "audioSession",
        type: ["AudioSession"]
      }, {
        key: "credentials",
        type: ["CredentialsContainer"]
      }, {
        key: "geolocation",
        type: ["Geolocation"]
      }, {
        key: "mediaCapabilities",
        type: ["MediaCapabilities"]
      }, {
        key: "mediaSession",
        type: ["MediaSession"]
      }, {
        key: "mediaDevices",
        type: ["MediaDevices"]
      }, {
        key: "permissions",
        type: ["Permissions"]
      }, {
        key: "wakeLock",
        type: ["WakeLock"]
      }, {
        key: "locks",
        type: ["LockManager"]
      }, {
        key: "webdriver",
        type: ["Boolean"]
      }, {
        key: "maxTouchPoints",
        type: ["Number"]
      }, {
        key: "userActivation",
        type: ["UserActivation"]
      }, {
        key: "cookieEnabled",
        type: ["Boolean"]
      }, {
        key: "appCodeName",
        type: ["String"]
      }, {
        key: "appName",
        type: ["String"]
      }, {
        key: "appVersion",
        type: ["String"]
      }, {
        key: "platform",
        type: ["String"]
      }, {
        key: "product",
        type: ["String"]
      }, {
        key: "productSub",
        type: ["String"]
      }, {
        key: "userAgent",
        type: ["String"]
      }, {
        key: "vendor",
        type: ["String"]
      }, {
        key: "vendorSub",
        type: ["String"]
      }, {
        key: "language",
        type: ["String"]
      }, {
        key: "languages",
        type: ["Array"]
      }, {
        key: "onLine",
        type: ["Boolean"]
      }, {
        key: "plugins",
        type: ["PluginArray"]
      }, {
        key: "mimeTypes",
        type: ["MimeTypeArray"]
      }, {
        key: "pdfViewerEnabled",
        type: ["Boolean"]
      }, {
        key: "serviceWorker",
        type: ["ServiceWorkerContainer"]
      }, {
        key: "storage",
        type: ["StorageManager"]
      }, {
        key: "sendBeacon",
        type: ["Function"]
      }, {
        key: "requestMediaKeySystemAccess",
        type: ["Function"]
      }, {
        key: "getGamepads",
        type: ["Function"]
      }, {
        key: "javaEnabled",
        type: ["Function"]
      }, {
        key: "canShare",
        type: ["Function"]
      }, {
        key: "share",
        type: ["Function"]
      }],
      Gecko: [{
        key: "javaEnabled",
        type: ["Function"]
      }, {
        key: "getGamepads",
        type: ["Function"]
      }, {
        key: "requestMIDIAccess",
        type: ["Function"]
      }, {
        key: "mozGetUserMedia",
        type: ["Function"]
      }, {
        key: "sendBeacon",
        type: ["Function"]
      }, {
        key: "requestMediaKeySystemAccess",
        type: ["Function"]
      }, {
        key: "getAutoplayPolicy",
        type: ["Function"]
      }, {
        key: "registerProtocolHandler",
        type: ["Function"]
      }, {
        key: "taintEnabled",
        type: ["Function"]
      }, {
        key: "permissions",
        type: ["Permissions"]
      }, {
        key: "mimeTypes",
        type: ["MimeTypeArray"]
      }, {
        key: "plugins",
        type: ["PluginArray"]
      }, {
        key: "pdfViewerEnabled",
        type: ["Boolean"]
      }, {
        key: "doNotTrack",
        type: ["String"]
      }, {
        key: "maxTouchPoints",
        type: ["Number"]
      }, {
        key: "mediaCapabilities",
        type: ["MediaCapabilities"]
      }, {
        key: "oscpu",
        type: ["String"]
      }, {
        key: "vendor",
        type: ["String"]
      }, {
        key: "vendorSub",
        type: ["String"]
      }, {
        key: "productSub",
        type: ["String"]
      }, {
        key: "cookieEnabled",
        type: ["Boolean"]
      }, {
        key: "buildID",
        type: ["String"]
      }, {
        key: "mediaDevices",
        type: ["MediaDevices"]
      }, {
        key: "serviceWorker",
        type: ["ServiceWorkerContainer"]
      }, {
        key: "credentials",
        type: ["CredentialsContainer"]
      }, {
        key: "clipboard",
        type: ["Clipboard"]
      }, {
        key: "mediaSession",
        type: ["MediaSession"]
      }, {
        key: "userActivation",
        type: ["UserActivation"]
      }, {
        key: "wakeLock",
        type: ["WakeLock"]
      }, {
        key: "login",
        type: ["NavigatorLogin"]
      }, {
        key: "globalPrivacyControl",
        type: ["Boolean"]
      }, {
        key: "webdriver",
        type: ["Boolean"]
      }, {
        key: "hardwareConcurrency",
        type: ["Number"]
      }, {
        key: "gpu",
        type: ["GPU"]
      }, {
        key: "geolocation",
        type: ["Geolocation"]
      }, {
        key: "appCodeName",
        type: ["String"]
      }, {
        key: "appName",
        type: ["String"]
      }, {
        key: "appVersion",
        type: ["String"]
      }, {
        key: "platform",
        type: ["String"]
      }, {
        key: "userAgent",
        type: ["String"]
      }, {
        key: "product",
        type: ["String"]
      }, {
        key: "language",
        type: ["String"]
      }, {
        key: "languages",
        type: ["Array"]
      }, {
        key: "locks",
        type: ["LockManager"]
      }, {
        key: "onLine",
        type: ["Boolean"]
      }, {
        key: "storage",
        type: ["StorageManager"]
      }, {
        key: "__proto__",
        type: ["Navigator"]
      }, {
        key: "__defineGetter__",
        type: ["Function"]
      }, {
        key: "__defineSetter__",
        type: ["Function"]
      }, {
        key: "__lookupGetter__",
        type: ["Function"]
      }, {
        key: "__lookupSetter__",
        type: ["Function"]
      }]
    };
    var gb = function () {
      return ca(function b(d) {
        aa(this, b);
        this.ctx = d;
        this.score = 0;
        this.errList = [];
      }, [{
        key: "getResults",
        value: function () {
          var l = this.ctx.engineType;
          var b = fb[l];
          if (b) {
            for (var c = 0; c < b.length; c++) {
              var m = b[c];
              var n = m.key;
              var o = m.type;
              var p = toString.call(navigator[n]).match(/^\[object\s+(\w+)\]$/);
              var q = p ? p[1] : "Unknown";
              if (q === "Undefined") {
                if (m.secureContext) {
                  if (window.isSecureContext) {
                    this.score += 50;
                    this.errList.push(`${n} is undefined in secure context`);
                  }
                } else {
                  this.score += 50;
                  this.errList.push(`${n} is undefined`);
                }
              } else if (o.includes(q)) {
                if (q === "Function") {
                  var r = Function.prototype.toString.call(navigator[n]);
                  if (!r.includes("[native code]")) {
                    this.score += 100;
                    this.errList.push(`${n} fn may be overridden with ${r}`);
                  }
                }
              } else {
                this.score += 50;
                this.errList.push(`${n} not match [ ${o.join(",")} ], but got [ ${q} ]`);
              }
            }
          } else {
            this.errList.push(`not support engine type ${l}`);
          }
          var s = {
            score: this.score,
            errList: this.errList
          };
          return s;
        }
      }]);
    }();
    function hb(j, k) {
      var c = typeof Symbol != "undefined" && j[Symbol.iterator] || j["@@iterator"];
      if (!c) {
        if (Array.isArray(j) || (c = function (e, b) {
          if (e) {
            if (typeof e == "string") {
              return ib(e, b);
            }
            var c = {}.toString.call(e).slice(8, -1);
            if (c === "Object" && e.constructor) {
              c = e.constructor.name;
            }
            if (c === "Map" || c === "Set") {
              return Array.from(e);
            } else if (c === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(c)) {
              return ib(e, b);
            } else {
              return undefined;
            }
          }
        }(j)) || k && j && typeof j.length == "number") {
          if (c) {
            j = c;
          }
          var l = 0;
          var m = {
            s: k,
            n: function () {
              if (l >= j.length) {
                return {
                  done: true
                };
              } else {
                return {
                  done: false,
                  value: j[l++]
                };
              }
            },
            e: function (c) {
              throw c;
            },
            f: k
          };
          return m;
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var f;
      var n = true;
      var o = false;
      return {
        s: function () {
          c = c.call(j);
        },
        n: function () {
          var d = c.next();
          n = d.done;
          return d;
        },
        e: function (c) {
          o = true;
          f = c;
        },
        f: function () {
          try {
            if (!(n || c.return == null)) {
              c.return();
            }
          } finally {
            if (o) {
              throw f;
            }
          }
        }
      };
    }
    function ib(f, b) {
      if (b == null || b > f.length) {
        b = f.length;
      }
      for (var g = 0, h = Array(b); g < b; g++) {
        h[g] = f[g];
      }
      return h;
    }
    var jb = function () {
      return ca(function b(d) {
        aa(this, b);
        this.ctx = d;
        this.score = 0;
        this.errList = [];
      }, [{
        key: "add",
        value: function (d, b) {
          this.score += d;
          this.errList.push(b);
        }
      }, {
        key: "detectWebDriverAdvanced",
        value: function () {
          try {
            if (navigator.webdriver === true) {
              this.add(80, "navigator.webdriver === true");
              return;
            }
            if (navigator.clientInformation && navigator.clientInformation.webdriver === true) {
              this.add(80, "clientInformation.webdriver === true");
              return;
            }
            if (Object.prototype.hasOwnProperty.call(navigator, "webdriver")) {
              this.add(40, "navigator own webdriver property");
            }
            var c = Object.getOwnPropertyDescriptor(Navigator.prototype, "webdriver");
            if (c && c.get) {
              if (!c.get.toString().includes("[native code]")) {
                this.add(40, "webdriver getter modified");
              }
            }
          } catch (c) {}
        }
      }, {
        key: "detectAutomationFrameworks",
        value: function () {
          for (var e = 0, f = ["_playwright", "__pwExecutionContext", "__playwright", "__selenium_evaluate", "__webdriver_script_fn", "_$webdriverAsyncExecutor", "__fxdriver_evaluate", "__driver_evaluate", "__webdriver_evaluate", "__appium", "__appiumDriver", "__cypress", "Cypress"]; e < f.length; e++) {
            var c = f[e];
            if (c in window) {
              this.add(70, `automation global detected: ${c}`);
              return;
            }
          }
        }
      }, {
        key: "detectPrototypeHooks",
        value: function () {
          try {
            for (var e = [Function.prototype.toString, EventTarget.prototype.addEventListener, XMLHttpRequest.prototype.open, performance.now], b = 0, f = e; b < f.length; b++) {
              if (!Fa(f[b])) {
                this.add(40, "native function overridden");
                return;
              }
            }
          } catch (c) {}
        }
      }, {
        key: "detectCDP",
        value: function () {
          try {
            if (!window.chrome) {
              return;
            }
            for (var k = 0, l = ["runtime.connect", "runtime.sendMessage", "debugger.attach", "debugger.sendCommand", "runtime.getProperties", "runtime.evaluate", "runtime.callFunctionOn", "debugger.getScriptSource", "debugger.setBreakpoint", "page.navigate", "page.reload", "page.setViewport", "network.enable", "network.disable"]; k < l.length; k++) {
              var c;
              var m = l[k];
              var n = m.split(".");
              var o = window.chrome;
              var p = hb(n);
              try {
                for (p.s(); !(c = p.n()).done;) {
                  var q;
                  var r = c.value;
                  if (!(o = (q = o) === null || q === undefined ? undefined : q[r])) {
                    break;
                  }
                }
              } catch (c) {
                p.e(c);
              } finally {
                p.f();
              }
              if (o && typeof o == "function" && !Fa(o)) {
                this.add(50, `CDP overridden: chrome.${m}`);
                return;
              }
            }
            if (window.chrome.devtools && Z(window.chrome.devtools) === "object") {
              this.add(30, "CDP devtools object detected");
            }
            if (window.chrome.__proto__ && window.chrome.__proto__.hasOwnProperty("devtools")) {
              this.add(30, "CDP devtools property detected");
            }
          } catch (c) {}
        }
      }, {
        key: "detectConsoleHook",
        value: function () {
          try {
            for (var f = [console.log, console.table, console.dir, console.debug, console.info, console.warn], b = 0, g = f; b < g.length; b++) {
              var d = g[b];
              if (typeof d == "function" && !Fa(d)) {
                this.add(30, "console API overridden");
                return;
              }
            }
          } catch (c) {}
        }
      }, {
        key: "detectConsoleGetter",
        value: function () {
          try {
            var c = false;
            if (c) {
              this.add(15, "console getter accessed");
            }
          } catch (c) {}
        }
      }, {
        key: "detectPermissions",
        value: (g = m(xb().mark(function d() {
          var e;
          return xb().wrap(function (c) {
            for (;;) {
              switch (c.prev = c.next) {
                case 0:
                  c.prev = 0;
                  if (navigator.permissions) {
                    c.next = 1;
                    break;
                  }
                  return c.abrupt("return");
                case 1:
                  c.next = 2;
                  return navigator.permissions.query({
                    name: "notifications"
                  });
                case 2:
                  e = c.sent;
                  if (Notification.permission === "denied" && e.state === "prompt") {
                    this.add(40, "permissions mismatch");
                  }
                  c.next = 4;
                  break;
                case 3:
                  c.prev = 3;
                  c.catch(0);
                case 4:
                case "end":
                  return c.stop();
              }
            }
          }, d, this, [[0, 3]]);
        })), function () {
          return g.apply(this, arguments);
        })
      }, {
        key: "detectIframeRealm",
        value: (f = m(xb().mark(function d() {
          var e = this;
          return xb().wrap(function (c) {
            for (;;) {
              switch (c.prev = c.next) {
                case 0:
                  return c.abrupt("return", new Promise(function (f) {
                    try {
                      var b = document.createElement("iframe");
                      b.style.display = "none";
                      document.documentElement.appendChild(b);
                      setTimeout(function () {
                        try {
                          var c = b.contentWindow;
                          if (Function.prototype.toString.toString() !== c.Function.prototype.toString.toString()) {
                            e.add(50, "iframe realm mismatch");
                          }
                          if (navigator.webdriver !== c.navigator.webdriver) {
                            e.add(50, "iframe webdriver mismatch");
                          }
                          b.remove();
                        } catch (c) {
                          e.add(15, "iframe access failed");
                        }
                        f();
                      }, 30);
                    } catch (b) {
                      f();
                    }
                  }));
                case 1:
                case "end":
                  return c.stop();
              }
            }
          }, d);
        })), function () {
          return f.apply(this, arguments);
        })
      }, {
        key: "detectErrorStack",
        value: function () {
          try {
            var g = new Error();
            if (!g.stack) {
              return;
            }
            for (var b = g.stack.toLowerCase(), c = 0, h = ["puppeteer", "playwright", "__puppeteer", "__playwright", "evaluation_script"]; c < h.length; c++) {
              var e = h[c];
              if (b.includes(e)) {
                this.add(40, "automation stack trace");
                return;
              }
            }
          } catch (c) {}
        }
      }, {
        key: "detectChromeRuntimeDescriptor",
        value: function () {
          try {
            if (!window.chrome) {
              return;
            }
            var c = Object.getOwnPropertyDescriptor(window.chrome, "runtime");
            if (c && c.configurable) {
              this.add(40, "chrome.runtime descriptor abnormal");
            }
          } catch (c) {}
        }
      }, {
        key: "detectUserActivation",
        value: function () {
          try {
            if (!navigator.userActivation) {
              return;
            }
            var c = navigator.userActivation;
            if (!(typeof c.hasBeenActive == "boolean" && typeof c.isActive == "boolean")) {
              this.add(30, "userActivation abnormal");
            }
          } catch (c) {}
        }
      }, {
        key: "detectGlobalPollution",
        value: function () {
          for (var e = 0, f = ["__automation", "__driver", "__selenium", "__puppeteer", "__playwright"]; e < f.length; e++) {
            var c = f[e];
            if (c in window) {
              this.add(25, `suspicious global: ${c}`);
              return;
            }
          }
        }
      }, {
        key: "getResults",
        value: (c = m(xb().mark(function d() {
          var e;
          return xb().wrap(function (c) {
            for (;;) {
              switch (c.prev = c.next) {
                case 0:
                  this.score = 0;
                  this.errList = [];
                  this.detectWebDriverAdvanced();
                  this.detectAutomationFrameworks();
                  this.detectPrototypeHooks();
                  this.detectCDP();
                  this.detectConsoleHook();
                  this.detectConsoleGetter();
                  this.detectErrorStack();
                  this.detectChromeRuntimeDescriptor();
                  this.detectUserActivation();
                  this.detectGlobalPollution();
                  c.next = 1;
                  return Promise.all([this.detectIframeRealm(), this.detectPermissions()]);
                case 1:
                  e = Math.min(this.score, 200);
                  return c.abrupt("return", {
                    score: e,
                    errList: this.errList,
                    isAutomation: e >= 100,
                    confidence: Math.min(Math.floor(e / 200 * 100), 100),
                    timestamp: Date.now()
                  });
                case 2:
                case "end":
                  return c.stop();
              }
            }
          }, d, this);
        })), function () {
          return c.apply(this, arguments);
        })
      }]);
      var c;
      var f;
      var g;
    }();
    var kb = "CT_f7ba0ec1";
    function lb(p, b) {
      var c = p.ua || "";
      var d = p.UACH;
      var e = [];
      var f = [];
      var q = 0;
      if (!(/Chrome\/\d+/.test(c) && !/Chromium|Edg\/|OPR\/|YaBrowser|UCBrowser|SamsungBrowser|360SE|360EE|QQBrowser|MetaSr|SE\s?2|LBBROWSER|UBrowser|baidubrowser|FlyFlow/i.test(c))) {
        return false;
      }
      var r = 0;
      e.push("UA声明Chrome");
      if (d != null && d.brands && Array.isArray(d.brands)) {
        var t = d.brands.map(function (c) {
          return c.brand;
        });
        var j = t.includes("Google Chrome");
        var k = t.includes("Microsoft Edge");
        if (j && !k) {
          r++;
          e.push("UA-CH声明Google Chrome");
        }
      }
      if ("webkitRequestFileSystem" in window || "requestFileSystem" in window) {
        r++;
        e.push("Blink内部能力一致");
      }
      var l = function (h) {
        var b;
        var i = h.ua.match(/Chrome\/(\d+)/);
        var d = i ? parseInt(i[1], 10) : null;
        var e = null;
        if ((b = h.UACH) !== null && b !== undefined && b.fullVersionList) {
          var j = h.UACH.fullVersionList.find(function (c) {
            return /Chromium|Google Chrome/i.test(c.brand);
          });
          if (j) {
            e = parseInt(j.version, 10);
          }
        }
        return e || d;
      }(p);
      if (l && l >= 120) {
        if (!function (h) {
          try {
            var b = ("resizable" in ArrayBuffer.prototype);
            var c = ("maxByteLength" in ArrayBuffer.prototype);
            var d = !(!window.scheduler || typeof scheduler.postTask != "function");
            var e = ("structuredClone" in window);
            var f = "VideoFrame" in window && "AudioData" in window;
            if (h >= 122) {
              return b && c && d;
            } else if (h >= 114) {
              return b && d;
            } else if (h >= 106) {
              return d && e;
            } else {
              return !(h >= 100) || e && f;
            }
          } catch (c) {
            return false;
          }
        }(l)) {
          if (b) {
            q += 30;
            f.push(`移动端声明版本${l}未通过能力抽检`);
          } else {
            q += 60;
            f.push(`声明版本${l}未通过能力抽检`);
          }
        }
      }
      var m = function () {
        try {
          var g = ("resizable" in ArrayBuffer.prototype);
          var b = ("maxByteLength" in ArrayBuffer.prototype);
          var c = !(!window.scheduler || typeof scheduler.yield != "function");
          var d = ("structuredClone" in window);
          var e = "VideoFrame" in window && "AudioData" in window;
          if (g && b && c) {
            return 122;
          } else if (g && c) {
            return 114;
          } else if (c && d) {
            return 106;
          } else if (d && e) {
            return 100;
          } else {
            return 96;
          }
        } catch (c) {
          return 96;
        }
      }();
      if (l && l < m) {
        if (m - l >= 10) {
          q += 80;
          f.push(`声明版本${l}明显低于能力下界${m}`);
        } else {
          q += 40;
          f.push(`声明版本${l}略低于能力下界${m}`);
        }
      }
      var n = function (h) {
        if (!h) {
          return {
            score: 0,
            errList: []
          };
        }
        var i = Date.now();
        var b = JSON.parse(localStorage.getItem(kb) || "[]");
        if ((b = b.filter(function (c) {
          return i - c.ts <= 604800000;
        })).length >= 20) {
          b = b.slice(-19);
        }
        if (b.length === 0) {
          b.push({
            version: h,
            ts: i
          });
          localStorage.setItem(kb, JSON.stringify(b));
          return {
            score: 0,
            errList: []
          };
        }
        var c = b[b.length - 1];
        if (c.version === h) {
          return {
            score: 0,
            errList: []
          };
        }
        if (h < c.version) {
          b.push({
            version: h,
            ts: i
          });
          localStorage.setItem(kb, JSON.stringify(b));
          return {
            score: 80,
            errList: [`周期内版本降级${c.version} -> ${h}`]
          };
        }
        var e = b.filter(function (d) {
          return d.version > c.version;
        }).length + 1;
        var f = {
          version: h,
          ts: i
        };
        b.push(f);
        localStorage.setItem(kb, JSON.stringify(b));
        if (e >= 2) {
          return {
            score: 40,
            errList: ["周期内多次升级"]
          };
        } else {
          return {
            score: 0,
            errList: []
          };
        }
      }(l);
      q += n.score;
      f = [].concat(s(f), s(n.errList));
      return {
        score: q,
        isChrome: true,
        level: ["low", "medium", "high"][r] || "low",
        declaredVersion: l,
        detectVersionFloor: m,
        reasons: e,
        errList: f
      };
    }
    function mb(k) {
      var b = 0;
      var l = [];
      var d = k.platform;
      var e = k.ua;
      var f = k.screen;
      var g = k.UACH;
      if (/Android|iPhone|iPad|iOS|Harmony/i.test(d)) {
        b += 3;
        l.push("platform标识为移动");
      }
      if (/Mobile/i.test(e)) {
        b += 2;
        l.push("UA含Mobile");
      }
      if (f.hasTouch) {
        b += 2;
        l.push("支持触屏");
      }
      if (f.dpr >= 2) {
        b += 1;
        l.push(`dpr=${f.dpr}`);
      }
      if (f.cssMin <= 480) {
        b += 2;
        l.push("CSS最小宽度<=480px");
      } else if (f.cssMin <= 768) {
        b += 1;
        l.push("CSS最小宽度<=768px");
      }
      if ((g == null ? undefined : g.mobile) === true) {
        b += 2;
        l.push("UA-CH声明移动端");
      }
      if ((g == null ? undefined : g.mobile) === false && b >= 4) {
        b -= 3;
        l.push("UA-CH声明非移动端");
      }
      var h = b >= 6 ? "high" : b >= 4 ? "medium" : "low";
      var i = {
        isMobile: h !== "low",
        confidence: h,
        reasons: l
      };
      return i;
    }
    function nb() {
      var f = function () {
        var d = document.createElement("canvas").getContext("webgl");
        if (!d) {
          return null;
        }
        var b = d.getExtension("WEBGL_debug_renderer_info");
        if (b) {
          return {
            renderer: d.getParameter(b.UNMASKED_RENDERER_WEBGL),
            vendor: d.getParameter(b.UNMASKED_VENDOR_WEBGL)
          };
        } else {
          return {
            renderer: d.getParameter(d.RENDERER),
            vendor: d.getParameter(d.VENDOR)
          };
        }
      }();
      if (!f) {
        return {
          score: 0,
          renderer: null,
          reason: "unknown"
        };
      }
      var b = f.renderer;
      var c = f.vendor;
      var d = /Apple/i.test(c) || /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
      if (/SwiftShader|llvmpipe|Mesa.*Software/i.test(b)) {
        return {
          score: 80,
          reason: "软件渲染"
        };
      } else if (!d && /VMware|VirtualBox|Parallels|Apple Software Renderer/i.test(b)) {
        return {
          score: 80,
          reason: "虚拟机渲染"
        };
      } else {
        return {
          score: 0,
          reason: "正常硬渲染"
        };
      }
    }
    var ob = function () {
      return ca(function c() {
        aa(this, c);
        this.score = 0;
        this.errList = [];
      }, [{
        key: "initContext",
        value: (e = m(xb().mark(function d() {
          var e;
          return xb().wrap(function (c) {
            for (;;) {
              switch (c.prev = c.next) {
                case 0:
                  c.next = 1;
                  return Da();
                case 1:
                  if ((e = c.sent).UACH && e.UACH.brands && JSON.stringify(e.UACH.brands).toLowerCase().includes("headless")) {
                    this.score += 100;
                    this.errList.push("UACH.brands has headless");
                  }
                  return c.abrupt("return", e);
                case 2:
                case "end":
                  return c.stop();
              }
            }
          }, d, this);
        })), function () {
          return e.apply(this, arguments);
        })
      }, {
        key: "detectHeadlessUA",
        value: function () {
          var c = navigator.userAgent.toLowerCase();
          if (c.includes("spider") || c.includes("phantomjs") || c.includes("slimerjs") || c.includes("headless")) {
            this.score += 100;
            this.errList.push("userAgent has tool signal");
          }
        }
      }, {
        key: "detectVisibilityAndFocus",
        value: function () {
          if (!(document.hidden !== true || typeof document.hasFocus != "function" || document.hasFocus())) {
            this.score += 40;
            this.errList.push("hidden and no focus");
          }
        }
      }, {
        key: "detectWindowAndScreen",
        value: function () {
          if (!(window.outerWidth !== 0 && window.outerHeight !== 0)) {
            this.score += 30;
            this.errList.push("zero window size");
          }
          if (window.screen) {
            var g = window.screen;
            var b = g.width;
            var c = g.height;
            var d = g.availWidth;
            var e = g.availHeight;
            if (!(b !== 0 && c !== 0)) {
              this.score += 80;
              this.errList.push("zero screen size");
            }
            if (d > b || e > c) {
              this.score += 20;
              this.errList.push("invalid screen available size");
            }
          }
        }
      }, {
        key: "detectTimingAnomaly",
        value: function () {
          if (performance && performance.timing) {
            var e = performance.timing;
            var b = (performance.timeOrigin || e.navigationStart) + performance.now();
            if (performance.now() < 50) {
              this.score += 20;
              this.errList.push("js runs too early");
            }
            if (Math.abs(Date.now() - b) > 1500) {
              this.score += 30;
              this.errList.push("date and performance time mismatch");
            }
            var c = e.loadEventEnd - e.navigationStart;
            if (c > 0 && c < 10) {
              this.score += 30;
              this.errList.push("unrealistic page load time");
            }
          }
        }
      }, {
        key: "getResults",
        value: (c = m(xb().mark(function f() {
          var p;
          var q;
          var r;
          var s;
          var t;
          var u;
          var v;
          var w;
          var x;
          var y;
          var z;
          var A;
          return xb().wrap(function (c) {
            for (;;) {
              switch (c.prev = c.next) {
                case 0:
                  c.next = 1;
                  return this.initContext();
                case 1:
                  p = c.sent;
                  this.detectHeadlessUA();
                  this.detectVisibilityAndFocus();
                  this.detectWindowAndScreen();
                  this.detectTimingAnomaly();
                  c.next = 2;
                  return L();
                case 2:
                  q = c.sent;
                  r = new eb();
                  c.next = 3;
                  return r.getResults();
                case 3:
                  s = c.sent;
                  t = new gb(p);
                  u = t.getResults();
                  v = new jb();
                  c.next = 4;
                  return v.getResults();
                case 4:
                  w = c.sent;
                  x = mb(p);
                  y = lb(p, x.isMobile);
                  z = y && y.score || 0;
                  A = nb();
                  this.score += A.score;
                  this.score = this.score + s.score + u.score + w.score + z;
                  if (x.isMobile) {
                    if (x.confidence === "high") {
                      this.score *= 0.8;
                    } else if (x.confidence === "medium") {
                      this.score *= 0.9;
                    }
                  }
                  return c.abrupt("return", {
                    score: this.score,
                    ips: q,
                    context: p,
                    attr: s,
                    navigator: u,
                    webdriver: w,
                    webgl: A,
                    mobile: x,
                    chrome: y,
                    errList: this.errList
                  });
                case 5:
                case "end":
                  return c.stop();
              }
            }
          }, f, this);
        })), function () {
          return c.apply(this, arguments);
        })
      }]);
      var c;
      var e;
    }();
    window.yyjgmakse = {};
    function pb() {
      (0, Aa.addListener)(function (e) {
        var b;
        var c;
        if (e) {
          if (xyjgnaksfLocal.pqol86xnbz1hxz_w) {
            (c = document.createElement("div")).id = "ctct-overlay";
            c.style.cssText = `
\t\tposition: fixed;
\t\ttop: 0;
\t\tleft: 0;
    right: 0;
    bottom: 0;
\t\tbackground-color: rgb(255, 251, 251);
    background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUAAAAFACAMAAAD6TlWYAAAAmVBMVEX/+/v/QUH/9/f/8PD/RUX/SUn/bW3/39//nZ3/6+v/aWn/VVX/YmL/hob/WFj/UlL/Tk7/eXn/cnL/9PT/3Nz/g4P/vb3/ubn/dXX/zs7/q6v/2Nj/wcH/oKD/1dX/ior/Xl7/S0v/5+f/y8v/r6//lJT/xcX/qKj/fn7/mJj/kZH/4+P/trb/yMj/pKT/0ND/jo7/W1v/s7NBl6rdAAAItElEQVR42uzBgQAAAACAoP2pF6kCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABm30y2HIVhKKpnAyHMkEDIPM9z/v/jumwDCT13b+27qCKcZKODrKcnYTAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGN70yPDf9HbbICDDf8HuU8eC7aNLhn+ms0mXgHdcswkGZPhHWAQ85wUX11fMyfCveMuz+HfeHBJYERn+GkYSFx1ezCP44aD7dU2Gv6H7FTKXJEP4sNNRX1zvMCLDn2DrowfYaVF9tBdD1txOyfBbxrfMAhxXxkxRLhmN96WNYHvNvq4Nv+L8yhMgQsjpkz3KWJ6A8vpOhl+QA3H+WlHiUIs+FuoE7A5CH1My/MC6EH+L/ZgEB6tHLWKHqHfdBqKWfF0bKng4qrVyKyobXKlFbk0zS56L4nrtOjsyqCdLOgSdPWatoxBbanFBdJpw2dWNPMByrmT4gpUQDkG6TubU4hlQixW29QmIxWlnPC3lEByWwEKkZbnsEp3pzRxdarFYiBMQcbhdbAca9yKMamaReJYuOEllsn0dkpjeFG3TZTb1Aavc94mu6cKC7WhYiRkn2kSjOvu6Qq6IJ4v4wAKEymPUwBHSmy3guetywWtr0PW2pBsd3IiGDuJLK6oHyJ5t1KE2nk9vxqJ+5NiQznThSl8gaHSwas7gI+nTDxzRDinL4ZKusKdLxPBQH/ar2YCod8ljcQhO1rHfJ+KTB28La4zqfL2IKuzp3H/0cCQiO29Kr82II84vK6LCenaGrgdg0g66lUrRly5hMaLMLkhDVmsScJl9fikcPtSeQKdyCeDZSA6vMR7UolwOPr7d65Nu8MlpgURdYkpsHVtoXNGmEgNWdhvLqvGkN73r0QeW6UhTxcdkUlrOdFbVDyezgNi9s3Z/liBYs2pmGeFMitkts8SP75r6fv1RagPB1j40mSyrRZzWsd0oXZPBCfx6Zmk7eMlgHxKdmzXVrKpzq0yogotqQVZOfaFbLJxI4Fl7crGfR0IlDxlTAWdPUVt0ROZbBjt1oALwncHShR/L2fi5EsTnPtEQWCiXRQZcW760SSKjcr8zmuCiZHJbuY2BTM7GXx+BZXZJAumVYkw6wqU2SaxDcwP5h4u825BiADuRqsbxGTWkS0Yz4ZXG+VTDVk2NGa3yNqYsoRovblxkx0I9Q3ug78HlVLTiNEKWwC6lk38mvRjfSguI4MoI3d6J6aJfdRxiClmX08CjXo6l6z9Za1oUuUM95coUiOZFt4u5Em+4UcUQoewhcpy+9xLGGRBtizM1+JrtCs12VHGvakQQKfGHrM7qoO44FgEpmmkuy1F6AKzImei5cOo8RafAZAE9VL7TUIo/W/T8TO4UJAEjwenDlw+WTLp/DyK+m4aOPySt6DU2ndgwm8kCmsil2wOAOLysXnISeRCqzolJ8rEMOcSRqJtpu9w3tXtErP94AiirujDCSy7dIuirSeSRKlKw7315L+FiCnIkTSkwPQbl0A8Ta+G/6gKqerBsyb6bRIZ16jp+IwL3xBM9PT1pjziiLmyIOn6ajJNMVRI/4B8CZuw1J94DvWYxsgqg0C53/ToNToIMCBAP5REYjjDuZMr8DNUCywzT1SuPARSkyNGcfCNSaLhazyePp8rA3YTfgCg6rs52IYdrg5nKy6v8Hizg+Zic6wrBll7T6mq6DFkZohH61ef4hsEmPmcRI798a+PT0HXwxUgqYy8i+m4Jd/4g/RCmnWrC7nUktmnPmlOPThuicWcQ3knyVIb8BrvPE48/LT0NPcHqEsbKEP3MwAlmlEUyODthOwU7kmRYs49VqrWyCQ4auioCfheFtT3ISW0mEzElKkZsJmSfH0rDmMv7aAmYNfaytmgolqUtJeTcpD3IGWFIgm41zi1H/WreJiM7RbdZpeLFaVmlsm7mylideUeZjm06cEnClWaWez0OxEycyT3STrNK1V3a6Yy0Y3XJY2VLkYLdik8hA4cUQ17N25T7qThVAeSWS3TW7cFTk28skXXogzj7FDLlvj1ve8JlxC+cJE7SCG7t4K6jJt/MOlVTnZzq9kIJGe+d1GwbCK1ccI65KMpWKqcbS01l8uq1JmYHWzW8xlZNdaAqwgVZ3Lxc2uAdXmdqxHL/GMPpEw00fHWXTx4LYP7Oug78BIhusyEKGV3Yh82Z3nTyIUnSx1ss96ZL/ZwBea4pt701kQyO1ywQqlnpt0VALbqVdb+TKu+Ki6bHXn9U2u03+PYe4OOhXj/7+ptGjQ/fYikDy6OIUWfjYEL6sbrI1yscrD+F7hyjDvlh472PVHbuUFCLqBS/ycSPr1amYfz6QfUGX4Gd3KFwapd5SBTGqv0NifqqhxW2wSdn5PLLNx2bDEmvVr5XHES1TSz+ntQOAHzV44NPRP6BBE5EDXx3stXamfavmIr9H2DxmHDxIEo8R0Qx70rx0iEKExJMZSrXXZvlaJi0PzKIgCR/nSsftB5RcqKgbDzQAWZqYr6ttrsRbHVddPyeAqFIY1cqkmBBkrWoqFtbPZsp0aoSLAssfCAONV10/Ckcp/fe1BEqMrKLu0KIm/tDmFlBRmq+FpV7/bbif4+3aPam3mI4W4iim3OZw3caO5ZJ2F9xxKoZMzIrJ8lN3HQ8NSUPEgDmNeZfsZZihKvdiiwmyRgXUXTPk8dTFuiVr6E78Feop655X+1WjyuTnA1DSJ1tCsYfKGNq3lfrdkhxsGyxoKuhsfKtnTtYQRCIogDKg0SLoqFFBZIbiSCrRf//cZkRbbNc6TmfMHAX786b6e8W5WuN9Hy41O8DvMeqnuR09oMyTt0j3CqLVtoXzxQ3yZjxtbYlrbqllXm1PS4ifLzSW5nW+aclEN2+dmmKNfxg8k0sJ3jxPZgmmxVC+4+rdgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGJkHIbaXslu5XqkAAAAASUVORK5CYII=");
\t\tz-index: 10000;
\t\tdisplay: flex;
\t\tjustify-content: center;
\t\talign-items: center;
\t`;
            document.getElementsByTagName("body")[0].innerHTML = "";
            document.getElementsByTagName("body")[0].appendChild(c);
            if (b) {
              b();
            }
            qb();
          } else {
            qb();
          }
        } else if (xyjgnaksfLocal.pqol86xnbz1hxz_w) {
          I();
        }
      });
      (0, Aa.launch)();
    }
    var qb = function () {
      var c = m(xb().mark(function c() {
        return xb().wrap(function (c) {
          for (;;) {
            switch (c.prev = c.next) {
              case 0:
                if (xyjgnaksfLocal.uyjgx63xoizzxzql) {
                  qa();
                }
              case 1:
              case "end":
                return c.stop();
            }
          }
        }, c);
      }));
      return function () {
        return c.apply(this, arguments);
      };
    }();
    var rb = function () {
      var c = m(xb().mark(function e() {
        var f;
        var g;
        return xb().wrap(function (c) {
          for (;;) {
            switch (c.prev = c.next) {
              case 0:
                c.next = 1;
                return ha();
              case 1:
                if (!A(Ab)) {
                  ja();
                }
                if (xyjgnaksfLocal.e_qlhhxu7nxpbcq !== 1) {
                  c.next = 3;
                  break;
                }
                f = new ob();
                c.next = 2;
                return f.getResults();
              case 2:
                if ((g = c.sent) && g.score) {
                  J(g);
                }
                new ma().check();
                if (xyjgnaksfLocal.pkzm2_uq0itzlwty) {
                  y();
                }
                c.next = 4;
                break;
              case 3:
                if (xyjgnaksfLocal.e_qlhhxu7nxpbcq === 2) {
                  if (xyjgnaksfLocal.pkzm2_uq0itzlwty) {
                    y();
                  } else {
                    x();
                    I();
                  }
                } else if (xyjgnaksfLocal.e_qlhhxu7nxpbcq === 0) {
                  y();
                  if (xyjgnaksfLocal.a271f0f91e16b_f4d || xyjgnaksfLocal.a3_b210c1396f9871 || xyjgnaksfLocal.xpiq_7tw_kmeuzv63 || xyjgnaksfLocal.af8_dc12a_a162676) {
                    za();
                  }
                  if (xyjgnaksfLocal.pqol86xnbz1hxz_w || xyjgnaksfLocal.uyjgx63xoizzxzql) {
                    if (document.readyState === "loading") {
                      document.addEventListener("DOMContentLoaded", pb);
                    } else {
                      pb();
                    }
                  }
                }
              case 4:
              case "end":
                return c.stop();
            }
          }
        }, e);
      }));
      return function () {
        return c.apply(this, arguments);
      };
    }();
    try {
      rb();
    } catch (c) {
      J(["**startCTCTFn Error**: " + c], true);
    }
  })();
})();