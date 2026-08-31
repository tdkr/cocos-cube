/*uuid:dddc79b7-dbf6-40ee-9516-86860a2453ec,compressedUuid:dddc7m32/ZA7pUWhoYKJFPs*/
import { DefaultStoragePrefix } from './StorageKeys';
/*generateKey:*/
export class Storage {
    backend = void 0;
    prefix;
    constructor(e?, t?) {
        void 0 === e && (e = DefaultStoragePrefix);
        this.prefix = e;
        this.backend =
            null != t
                ? t
                : (function () {
                      var e;
                      var t;
                      var i = globalThis;
                      var n =
                          null != (e = i.tt) && e.setStorageSync
                              ? i.tt
                              : null != (t = i.wx) && t.setStorageSync
                                ? i.wx
                                : void 0;
                      if (n) {
                          return {
                              setItem: function (e, t) {
                                  return null == n.setStorageSync ? void 0 : n.setStorageSync(e, t);
                              },
                              getItem: function (e) {
                                  var t = null == n.getStorageSync ? void 0 : n.getStorageSync(e);
                                  return null == t ? null : String(t);
                              },
                              removeItem: function (e) {
                                  return null == n.removeStorageSync ? void 0 : n.removeStorageSync(e);
                              }
                          };
                      }
                      try {
                          if ('undefined' != typeof localStorage) {
                              return localStorage;
                          }
                      } catch (e) {}
                      var r = new Map();
                      return {
                          setItem: function (e, t) {
                              return r.set(e, t);
                          },
                          getItem: function (e) {
                              var t;
                              return null != (t = r.get(e)) ? t : null;
                          },
                          removeItem: function (e) {
                              return r.delete(e);
                          }
                      };
                  })();
    }
    setString(e, t) {
        this.backend.setItem(this.buildKey(e), t);
    }
    getString(e) {
        return this.backend.getItem(this.buildKey(e));
    }
    setJson(e, t) {
        this.setString(e, JSON.stringify(t));
    }
    setNumber(e, t) {
        this.setString(e, String(t));
    }
    getNumber(e) {
        var t = this.getString(e);
        if (null === t || '' === t.trim()) {
            return null;
        }
        var i = Number(t);
        return Number.isFinite(i) ? i : null;
    }
    setBool(e, t) {
        this.setString(e, t ? 'true' : 'false');
    }
    getBool(e) {
        var t = this.getString(e);
        return 'true' === t || ('false' !== t && null);
    }
    getJson(e) {
        var t = this.getString(e);
        if (!t) {
            return null;
        }
        try {
            return JSON.parse(t);
        } catch (t) {
            console.warn("[storage] invalid JSON for key '" + e + "'.", t);
            return null;
        }
    }
    remove(e) {
        this.backend.removeItem(this.buildKey(e));
    }
    buildKey(e) {
        return '' + this.prefix + e;
    }
}
