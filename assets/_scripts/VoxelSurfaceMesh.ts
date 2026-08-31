/*uuid:4dc95fbe-69d5-4e4e-a217-ddf432bcf4c6,compressedUuid:4dc95++adVOTqIX3fQyvPTG*/
var i = [
    {
        normal: [1, 0, 0],
        corners: [
            [0.5, -0.5, -0.5],
            [0.5, 0.5, -0.5],
            [0.5, 0.5, 0.5],
            [0.5, -0.5, 0.5]
        ]
    },
    {
        normal: [-1, 0, 0],
        corners: [
            [-0.5, -0.5, 0.5],
            [-0.5, 0.5, 0.5],
            [-0.5, 0.5, -0.5],
            [-0.5, -0.5, -0.5]
        ]
    },
    {
        normal: [0, 1, 0],
        corners: [
            [-0.5, 0.5, -0.5],
            [-0.5, 0.5, 0.5],
            [0.5, 0.5, 0.5],
            [0.5, 0.5, -0.5]
        ]
    },
    {
        normal: [0, -1, 0],
        corners: [
            [-0.5, -0.5, 0.5],
            [-0.5, -0.5, -0.5],
            [0.5, -0.5, -0.5],
            [0.5, -0.5, 0.5]
        ]
    },
    {
        normal: [0, 0, 1],
        corners: [
            [-0.5, -0.5, 0.5],
            [0.5, -0.5, 0.5],
            [0.5, 0.5, 0.5],
            [-0.5, 0.5, 0.5]
        ]
    },
    {
        normal: [0, 0, -1],
        corners: [
            [0.5, -0.5, -0.5],
            [-0.5, -0.5, -0.5],
            [-0.5, 0.5, -0.5],
            [0.5, 0.5, -0.5]
        ]
    }
];
var n = [
    [0, 0],
    [0, 1],
    [1, 1],
    [1, 0]
];
function r(e) {
    return e.x + ':' + e.y + ':' + e.z;
}
export function createVoxelSurfaceGeometry(e, t) {
    var a = new Set(e.map(r));
    var o = [];
    var s = [];
    var l = [];
    var u = [];
    var c = {
        x: Number.POSITIVE_INFINITY,
        y: Number.POSITIVE_INFINITY,
        z: Number.POSITIVE_INFINITY
    };
    var h = {
        x: Number.NEGATIVE_INFINITY,
        y: Number.NEGATIVE_INFINITY,
        z: Number.NEGATIVE_INFINITY
    };
    e.forEach(function (e) {
        i.forEach(function (i) {
            var d = {
                x: e.x + i.normal[0],
                y: e.y + i.normal[1],
                z: e.z + i.normal[2]
            };
            if (!a.has(r(d))) {
                var p = o.length / 3;
                i.corners.forEach(function (r, a) {
                    var u = e.x - t.x + r[0];
                    var d = e.y - t.y + r[1];
                    var p = e.z - t.z + r[2];
                    o.push(u, d, p);
                    s.push(i.normal[0], i.normal[1], i.normal[2]);
                    var f = n[a];
                    l.push(f[0], f[1]);
                    c.x = Math.min(c.x, u);
                    c.y = Math.min(c.y, d);
                    c.z = Math.min(c.z, p);
                    h.x = Math.max(h.x, u);
                    h.y = Math.max(h.y, d);
                    h.z = Math.max(h.z, p);
                });
                u.push(p, p + 1, p + 2, p, p + 2, p + 3);
            }
        });
    });
    0 === o.length && ((c.x = c.y = c.z = 0), (h.x = h.y = h.z = 0));
    return {
        positions: o,
        normals: s,
        uvs: l,
        indices: u,
        min: c,
        max: h
    };
}
export function isCompleteVoxelBox(e, t) {
    var i = Math.round(t.x) * Math.round(t.y) * Math.round(t.z);
    if (i <= 0 || e.length !== i || new Set(e.map(r)).size !== i) {
        return !1;
    }
    var n = Math.min.apply(
        Math,
        e.map(function (e) {
            return e.x;
        })
    );
    var a = Math.min.apply(
        Math,
        e.map(function (e) {
            return e.y;
        })
    );
    var o = Math.min.apply(
        Math,
        e.map(function (e) {
            return e.z;
        })
    );
    var s = Math.max.apply(
        Math,
        e.map(function (e) {
            return e.x;
        })
    );
    var l = Math.max.apply(
        Math,
        e.map(function (e) {
            return e.y;
        })
    );
    var u = Math.max.apply(
        Math,
        e.map(function (e) {
            return e.z;
        })
    );
    return (
        Math.round(s - n + 1) === Math.round(t.x) &&
        Math.round(l - a + 1) === Math.round(t.y) &&
        Math.round(u - o + 1) === Math.round(t.z)
    );
}
