/*uuid:90cd0a0d-1af0-4a9b-a02c-9d8c54217089,compressedUuid:90cd0oNGvBKm6AsnYxUIXCJ*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { vec3Key } from './VecTypes';
function r(e) {
    if (0 === e.length) {
        return {
            cells: [],
            bounds: null,
            occupancy: new Set()
        };
    }
    for (
        var i,
            r = e.map(function (e) {
                var t = (function (e) {
                    return {
                        x: Math.round(e.x),
                        y: Math.round(e.y),
                        z: Math.round(e.z)
                    };
                })(e.position);
                return {
                    position: t,
                    key: vec3Key(t),
                    blocked: e.blocked,
                    targetIds: e.targetIds
                };
            }),
            a = (function (e) {
                for (
                    var i,
                        n = {
                            minX: Number.POSITIVE_INFINITY,
                            maxX: Number.NEGATIVE_INFINITY,
                            minY: Number.POSITIVE_INFINITY,
                            maxY: Number.NEGATIVE_INFINITY,
                            minZ: Number.POSITIVE_INFINITY,
                            maxZ: Number.NEGATIVE_INFINITY
                        },
                        r = createForOfIteratorHelperLoose(e);
                    !(i = r()).done;
                ) {
                    var a = i.value;
                    n.minX = Math.min(n.minX, a.position.x);
                    n.maxX = Math.max(n.maxX, a.position.x);
                    n.minY = Math.min(n.minY, a.position.y);
                    n.maxY = Math.max(n.maxY, a.position.y);
                    n.minZ = Math.min(n.minZ, a.position.z);
                    n.maxZ = Math.max(n.maxZ, a.position.z);
                }
                return n;
            })(r),
            o = new Set(),
            l = createForOfIteratorHelperLoose(r);
        !(i = l()).done;
    ) {
        var u = i.value;
        o.add(s(u.position.x, u.position.y, u.position.z, a));
    }
    return {
        cells: r,
        bounds: a,
        occupancy: o
    };
}
function a(e, i, n?) {
    var r =
        null != n
            ? n
            : {
                  visibleCellKeys: new Set(),
                  visibleTargetIds: new Set()
              };
    var a = r.visibleCellKeys;
    var s = r.visibleTargetIds;
    a.clear();
    s.clear();
    if (!e.bounds || 0 === e.cells.length) {
        return r;
    }
    var l = Math.sqrt(i.x * i.x + i.y * i.y + i.z * i.z);
    if (l <= 1e-6) {
        return r;
    }
    for (
        var u,
            c,
            h,
            d,
            p,
            f,
            m,
            g,
            v =
                ((u = -i.x / l),
                (c = -i.y / l),
                (h = -i.z / l),
                (d = e.bounds),
                {
                    stepX: (p = Math.sign(u)),
                    stepY: (f = Math.sign(c)),
                    stepZ: (m = Math.sign(h)),
                    deltaX: 0 === p ? Number.POSITIVE_INFINITY : 1 / Math.abs(u),
                    deltaY: 0 === f ? Number.POSITIVE_INFINITY : 1 / Math.abs(c),
                    deltaZ: 0 === m ? Number.POSITIVE_INFINITY : 1 / Math.abs(h),
                    maxSteps: d.maxX - d.minX + d.maxY - d.minY + d.maxZ - d.minZ + 6
                }),
            y = createForOfIteratorHelperLoose(e.cells);
        !(g = y()).done;
    ) {
        var b = g.value;
        o(b.position, v, e.occupancy, e.bounds) &&
            (a.add(b.key),
            b.blocked ||
                b.targetIds.forEach(function (e) {
                    return s.add(e);
                }));
    }
    return r;
}
function o(e, t, i, n) {
    for (
        var r = e.x,
            a = e.y,
            o = e.z,
            u = 0 === t.stepX ? Number.POSITIVE_INFINITY : 0.5 * t.deltaX,
            c = 0 === t.stepY ? Number.POSITIVE_INFINITY : 0.5 * t.deltaY,
            h = 0 === t.stepZ ? Number.POSITIVE_INFINITY : 0.5 * t.deltaZ,
            d = 0;
        d < t.maxSteps;
        d += 1
    ) {
        var p = Math.min(u, c, h);
        var f = 1e-6;
        u <= p + f && ((r += t.stepX), (u += t.deltaX));
        c <= p + f && ((a += t.stepY), (c += t.deltaY));
        h <= p + f && ((o += t.stepZ), (h += t.deltaZ));
        if (!l(r, a, o, n)) {
            return !0;
        }
        if (i.has(s(r, a, o, n))) {
            return !1;
        }
    }
    return !0;
}
function s(e, t, i, n) {
    var r = n.maxY - n.minY + 1;
    var a = n.maxZ - n.minZ + 1;
    return (e - n.minX) * r * a + (t - n.minY) * a + i - n.minZ;
}
function l(e, t, i, n) {
    return e >= n.minX && e <= n.maxX && t >= n.minY && t <= n.maxY && i >= n.minZ && i <= n.maxZ;
}
export function computeGridVisibility(e, t) {
    return a(r(e), t);
}
export const computePreparedGridVisibility = a;
export const prepareGridVisibility = r;
