/*uuid:c53c1983-44f4-4f37-b63f-409138e6f183,compressedUuid:c53c1mDRPRPN7Y/QJE45vGD*/
import { resources, BitmapFont, Label, Color } from 'cc';
var o = null;
var s = null;
var l = !1;
var u = new Map();
function c() {
    if (!(l || (o && s))) {
        l = !0;
        var e = 2;
        var t = function () {
            (e -= 1) > 0 ||
                ((l = !1),
                u.forEach(function (e, t) {
                    if (t.isValid) {
                        var i = e ? s : o;
                        i ? h(t, i) : (t.useSystemFont = !0);
                        u.delete(t);
                    } else {
                        u.delete(t);
                    }
                }));
        };
        resources.load('fonts/blaster-numbers-normal', BitmapFont, function (e, i) {
            e || !i ? console.warn('[BlasterNumberFont] Failed to load normal font', e) : (o = i);
            t();
        });
        resources.load('fonts/blaster-numbers-iced', BitmapFont, function (e, i) {
            e || !i ? console.warn('[BlasterNumberFont] Failed to load iced font', e) : (s = i);
            t();
        });
    }
}
function h(e, t) {
    e.cacheMode = Label.CacheMode.NONE;
    e.isBold = !1;
    e.enableOutline = !1;
    e.color = Color.WHITE;
    e.font = t;
}
export function applyBlasterNumberFont(e, t) {
    var i = t ? s : o;
    if (i) {
        h(e, i);
        return void u.delete(e);
    }
    u.set(e, t);
    c();
}
export const initializeBlasterNumberFonts = c;
