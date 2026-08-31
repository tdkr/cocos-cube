/*uuid:1d11ce5b-3209-440e-9970-1249724d618c,compressedUuid:1d11c5bMglEDplwEklyTWGM*/
import { asyncToGenerator } from './shared.utils';
async function a(t) {
    var i;
    var r;
    var a;
    var s;
    var l;
    var u;
    var c;
    var h;
    var d;
    var p;
    var f;
    var m;
    var g;
    var v;
    var y;
    d = Math.ceil(null != (i = null != (r = t.width) ? r : t.canvas.width) ? i : 0);
    p = Math.ceil(null != (a = null != (s = t.height) ? s : t.canvas.height) ? a : 0);
    f = Math.floor(null != (l = t.x) ? l : 0);
    m = Math.floor(null != (u = t.y) ? u : 0);
    if (![f, m, d, p].every(Number.isFinite) || d <= 0 || p <= 0) {
        throw new Error('Invalid image capture bounds.');
    }
    g = {
        x: f,
        y: m,
        width: d,
        height: p,
        destWidth: d,
        destHeight: p,
        fileType: 'png',
        quality: 1
    };
    if ((v = null == t.canvas.toTempFilePathSync || null == (c = t.canvas.toTempFilePathSync(g)) ? void 0 : c.trim())) {
        return v;
    }
    if (t.canvas.toTempFilePath) {
        return o(t.canvas, g);
    }
    if ((y = null == t.canvas.toDataURL || null == (h = t.canvas.toDataURL('image/png')) ? void 0 : h.trim())) {
        return y;
    }
    throw new Error('Canvas image export is unavailable.');
}
function o(e, t) {
    return new Promise(function (n, r) {
        null == e.toTempFilePath ||
            e.toTempFilePath(
                Object.assign({}, t, {
                    success: function (e) {
                        var t;
                        var i = null == (t = e.tempFilePath) ? void 0 : t.trim();
                        i ? n(i) : r(new Error('Canvas image export returned an empty path.'));
                    },
                    fail: function (e) {
                        return r(new Error(e.errMsg || 'Canvas image export failed.'));
                    }
                })
            );
    });
}
export function captureImage(e) {
    return a.apply(this, arguments);
}
