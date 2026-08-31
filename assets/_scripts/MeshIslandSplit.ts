/*uuid:8f9f9481-8c99-4d55-af24-8cbcf5cc73b1,compressedUuid:8f9f9SBjJlNVa8kjLz1zHOx*/
export function splitMeshIndicesByComponentMinZ(e, t, i) {
    for (
        var n = Math.floor(e.length / 3),
            r = Array.from(
                {
                    length: n
                },
                function (e, t) {
                    return t;
                }
            ),
            a = function (e) {
                for (var t = e; r[t] !== t; ) {
                    t = r[t];
                }
                for (; r[e] !== e; ) {
                    var i = r[e];
                    r[e] = t;
                    e = i;
                }
                return t;
            },
            o = function (e, t) {
                var i = a(e);
                var n = a(t);
                i !== n && (r[n] = i);
            },
            s = 0;
        s + 2 < t.length;
        s += 3
    ) {
        var l = t[s];
        var u = t[s + 1];
        var c = t[s + 2];
        o(l, u);
        o(l, c);
    }
    for (var h = new Map(), d = 0; d < n; d += 1) {
        var p;
        var f = a(d);
        var m = e[3 * d + 2];
        h.set(f, Math.min(null != (p = h.get(f)) ? p : Number.POSITIVE_INFINITY, m));
    }
    for (var g = [], v = [], y = 0; y + 2 < t.length; y += 3) {
        var b;
        ((null != (b = h.get(a(t[y]))) ? b : Number.POSITIVE_INFINITY) <= i ? v : g).push(t[y], t[y + 1], t[y + 2]);
    }
    return {
        bodyIndices: g,
        extractedIndices: v
    };
}
