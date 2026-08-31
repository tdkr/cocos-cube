/*uuid:7f6fa04c-a225-45e2-a2b3-31e727db5974,compressedUuid:7f6faBMoiVF4qKzMecn21l0*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { sys } from 'cc';
export const PACKAGED_LEVEL_COUNT = 1;
export const COMPLETED_LEVEL_REPLAY_OFFSET = 200;
export const REMOTE_LEVEL_SOURCES = {
    online: 'level_online',
    abtest: 'level_abtest',
    test: 'level'
};
var o = 'cubeland.debug.remote-level-source';
var l = new Map();
var u = new Map();
var c = Date.now().toString();
var h = (function () {
    try {
        var e;
        var t = null == (e = sys.localStorage) ? void 0 : e.getItem(o);
        return 'online' === t || 'abtest' === t || 'test' === t ? t : null;
    } catch (e) {
        return null;
    }
})();
var d = null != h ? h : 'online';
var p = null !== h;
var f = !1;
var m = PACKAGED_LEVEL_COUNT;
var g = w(d);
function v(e) {
    return 'level-' + String(e).padStart(3, '0') + '.json';
}
function y(e) {
    if (e !== d) {
        d = e;
        l.clear();
        u.clear();
        var t = w(e);
        m = null != t ? t : PACKAGED_LEVEL_COUNT;
        f = null !== t;
    }
}
function b() {
    return 'https://minigame-cdn.forestgame.cn/cubeland/' + REMOTE_LEVEL_SOURCES[d];
}
function S(e) {
    return 'level-' + String(e).padStart(3, '0') + '.jpg';
}
function w(e) {
    try {
        var t;
        var i = Number(null == (t = sys.localStorage) ? void 0 : t.getItem('cubeland.remote-level-count.' + e));
        return Number.isSafeInteger(i) && i >= PACKAGED_LEVEL_COUNT ? i : null;
    } catch (e) {
        return null;
    }
}
null !== g && ((m = g), (f = !0));
export function applyLevelMd5Manifest(e) {
    for (var i = new Map(), r = 0, a = 0, o = Object.entries(null != (s = e.levels) ? s : {}); a < o.length; a++) {
        var s;
        var c = o[a];
        var h = c[0];
        var p = c[1];
        var g = /^level-(\d+)\.json$/.exec(h);
        if (!g || 'string' != typeof p || !/^[a-f0-9]{32}$/i.test(p)) {
            throw new Error('Invalid level MD5 manifest entry: ' + h);
        }
        var y = Number(g[1]);
        if (!Number.isSafeInteger(y) || y < 1 || h !== v(y)) {
            throw new Error('Invalid level MD5 manifest index: ' + h);
        }
        r = Math.max(r, y);
        i.set(v(y), p.toLowerCase());
    }
    if (r < 1 || i.size !== r) {
        throw new Error('Level MD5 manifest must contain a continuous range from 1 to ' + r);
    }
    for (var b = 1; b <= r; b += 1) {
        var w = v(b);
        if (!i.has(w)) {
            throw new Error('Missing level MD5 manifest entry: ' + w);
        }
    }
    l.clear();
    u.clear();
    for (var P, C = createForOfIteratorHelperLoose(i); !(P = C()).done; ) {
        var k = P.value;
        var x = k[0];
        var M = k[1];
        l.set(x, M);
    }
    for (var R = 1; R <= r; R += 1) {
        var T;
        var B;
        var I;
        var L = S(R);
        var E =
            null != (T = null == (B = e.thumbnails) ? void 0 : B[L]) ? T : null == (I = e.levels) ? void 0 : I[v(R)];
        'string' == typeof E && /^[a-f0-9]{32}$/i.test(E) && u.set(L, E.toLowerCase());
    }
    m = r;
    f = !0;
    (function (e, t) {
        try {
            var i;
            null == (i = sys.localStorage) || i.setItem('cubeland.remote-level-count.' + e, String(t));
        } catch (e) {}
    })(d, r);
}
export function getAvailableLevelCount() {
    return m;
}
export function getRemoteLevelSource() {
    return d;
}
export function hasResolvedLevelCount() {
    return f;
}
export function levelDataIndexForProgress(e, t) {
    var i = Math.max(1, Math.floor(t));
    var n = Number.isFinite(e) ? Math.max(1, Math.floor(e)) : 1;
    if (n <= i) {
        return n;
    }
    var r = Math.max(1, i - COMPLETED_LEVEL_REPLAY_OFFSET);
    return r + ((n - i - 1) % (i - r + 1));
}
export function levelManifestRemoteUrl(e?) {
    void 0 === e && (e = Date.now());
    return b() + '/levels.md5.json?t=' + encodeURIComponent(e.toString());
}
export function levelRemoteUrlForIndex(e) {
    var t;
    var i = v(e);
    var n = null != (t = l.get(i)) ? t : c;
    return b() + '/' + i + '?md5=' + encodeURIComponent(n);
}
export function levelManifestLocalPath() {
    return 'config/levels.md5';
}
export function levelResourcePathForIndex(e) {
    return 'config/levels/level-' + String(e).padStart(3, '0');
}
export function levelThumbnailLocalPathForIndex(e) {
    return 'config/level-thumbnails/level-' + String(e).padStart(3, '0');
}
export function levelThumbnailRemoteUrlForIndex(e) {
    var t;
    var i = S(e);
    var n = null != (t = u.get(i)) ? t : c;
    return b() + '/' + i + '?md5=' + encodeURIComponent(n);
}
export function nextLevelIndex(e, t) {
    return (Number.isFinite(e) ? Math.max(1, Math.floor(e)) : 1) + 1;
}
export function setRemoteLevelSource(e) {
    if (e !== d || !p) {
        y(e);
        p = !0;
        try {
            var t;
            null == (t = sys.localStorage) || t.setItem(o, e);
        } catch (e) {}
    }
}
export function setRemoteLevelSourceForAbTest(e) {
    p || y(0 !== e ? 'abtest' : 'online');
}
export function shouldLoadLevelRemotely(e, t, i) {
    return !1;
}
export function shouldUseRemoteLevelData(e, t) {
    return !1;
}
