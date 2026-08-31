/*uuid:43686b21-eae6-4a41-bbdf-8be806bed2a3,compressedUuid:43686sh6uZKQbvfi+gGvtKj*/
import { assetManager, TTFFont } from 'cc';
var r = null;
var a = !1;
var o = new Set();
function s(e) {
    e &&
        ((function (e) {
            var t;
            if ('Arial' === e._nativeAsset) {
                var i = globalThis.wx;
                var n = null == i || null == (t = i.env) ? void 0 : t.USER_DATA_PATH;
                var r = null == i || null == i.getFileSystemManager ? void 0 : i.getFileSystemManager();
                if (null != i && i.loadFont && n && r && e.nativeUrl) {
                    var a = n + '/cubeland-montserrat-black.ttf';
                    try {
                        r.copyFileSync(e.nativeUrl, a);
                        var o = i.loadFont(a);
                        o && (e._nativeAsset = o);
                    } catch (e) {
                        console.warn('[LatinFont] WeChat font recovery failed', e);
                    }
                }
            }
        })(e),
        (r = e),
        o.forEach(function (t: any) {
            t.isValid && l(t.string) && ((t.font = e), (t.useSystemFont = !1));
        }),
        o.clear());
}
function l(e) {
    return e.length > 0 && /^[\x20-\x7E\r\n]*$/.test(e) && /[A-Za-z0-9?]/.test(e);
}
export function applyLatinFont(e, t?) {
    void 0 === t && (t = e.string);
    return l(t)
        ? r
            ? ((e.font !== r || e.useSystemFont) && ((e.font = r), (e.useSystemFont = !1)), void o.delete(e))
            : (o.add(e),
              void (
                  a ||
                  ((a = !0),
                  assetManager.loadAny(
                      {
                          uuid: 'f5481a97-6897-42ad-af1c-bc94f5f46e89'
                      },
                      function (e, t) {
                          a = !1;
                          !e && t instanceof TTFFont && s(t);
                          o.clear();
                      }
                  ))
              ))
        : (o.delete(e), void (e.useSystemFont || (e.useSystemFont = !0)));
}
export const initializeLatinFont = s;
export const isLatinText = l;
