/*uuid:5e0e26e7-b250-4617-9c00-f040362995a8,compressedUuid:5e0e2bnslBGF5wA8EA2KZWo*/
function i(e, t, i, r, a, o, s, l, u, c, h, d) {
    for (var p = a[c], f = a[h], m = f.length, g = e.length / 3, v = 0; v < p.length; v += 1) {
        for (
            var y = function () {
                    var n = [0, 0, 0];
                    n[u] = o[u] * d;
                    n[c] = p[v];
                    n[h] = f[b];
                    var r = n.map(function (e, t) {
                        return Math.max(-s[t], Math.min(s[t], e));
                    });
                    var a = n.map(function (e, t) {
                        return e - r[t];
                    });
                    var m = Math.hypot(a[0], a[1], a[2]);
                    var g =
                        m > 0
                            ? a.map(function (e) {
                                  return e / m;
                              })
                            : [0 === u ? d : 0, 1 === u ? d : 0, 2 === u ? d : 0];
                    e.push(r[0] + g[0] * l, r[1] + g[1] * l, r[2] + g[2] * l);
                    t.push(g[0], g[1], g[2]);
                    i.push(b / Math.max(1, f.length - 1), v / Math.max(1, p.length - 1));
                },
                b = 0;
            b < f.length;
            b += 1
        ) {
            y();
        }
    }
    for (var S = 0; S < p.length - 1; S += 1) {
        for (var w = 0; w < f.length - 1; w += 1) {
            var P = g + S * m + w;
            var C = P + 1;
            var k = P + m;
            var x = k + 1;
            n(r, e, t, P, C, k);
            n(r, e, t, C, x, k);
        }
    }
}
function n(e, t, i, n, r, a) {
    var o = t[3 * r] - t[3 * n];
    var s = t[3 * r + 1] - t[3 * n + 1];
    var l = t[3 * r + 2] - t[3 * n + 2];
    var u = t[3 * a] - t[3 * n];
    var c = t[3 * a + 1] - t[3 * n + 1];
    var h = t[3 * a + 2] - t[3 * n + 2];
    var d = l * u - o * h;
    var p = o * c - s * u;
    (s * h - l * c) * (i[3 * n] + i[3 * r] + i[3 * a]) +
        d * (i[3 * n + 1] + i[3 * r + 1] + i[3 * a + 1]) +
        p * (i[3 * n + 2] + i[3 * r + 2] + i[3 * a + 2]) >=
    0
        ? e.push(n, r, a)
        : e.push(n, a, r);
}
export function createRoundedBoxGeometry(e, t, n) {
    for (
        var r = [0.5 * e.x, 0.5 * e.y, 0.5 * e.z],
            a = Math.max(0, Math.min(t, r[0], r[1], r[2])),
            o = Math.max(1, Math.floor(n)),
            s = r.map(function (e) {
                return e - a;
            }),
            l = r.map(function (e, t) {
                return (function (e, t, i) {
                    for (var n = [], r = e - t, a = 0; a <= i; a += 1) {
                        var o = (a / i) * Math.PI * 0.5;
                        n.push(r * Math.sin(o) - e);
                    }
                    for (var s = 0; s <= i; s += 1) {
                        var l = (s / i) * Math.PI * 0.5;
                        n.push(r * (1 - Math.cos(l)) + t);
                    }
                    return n;
                })(e, s[t], o);
            }),
            u = [],
            c = [],
            h = [],
            d = [],
            p = 0;
        p < 3;
        p += 1
    ) {
        var f = (p + 1) % 3;
        var m = (p + 2) % 3;
        i(u, c, h, d, l, r, s, a, p, f, m, -1);
        i(u, c, h, d, l, r, s, a, p, f, m, 1);
    }
    return {
        positions: u,
        normals: c,
        uvs: h,
        indices: d,
        min: {
            x: -r[0],
            y: -r[1],
            z: -r[2]
        },
        max: {
            x: r[0],
            y: r[1],
            z: r[2]
        }
    };
}
