/*uuid:4890862e-9dd2-422e-ba27-0daae544e4b2,compressedUuid:48908YundJCLronDarlROSy*/
import { sys } from 'cc';
var n = 'cubeland.debug.auto-play';
export function isAutoPlayEnabled() {
    try {
        var e;
        return '1' === (null == (e = sys.localStorage) ? void 0 : e.getItem(n));
    } catch (e) {
        return !1;
    }
}
export function setAutoPlayEnabled(e) {
    try {
        var t;
        null == (t = sys.localStorage) || t.setItem(n, e ? '1' : '0');
    } catch (e) {}
}
