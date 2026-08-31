/*uuid:eaa1ece7-37a5-4de6-8e10-74637538e013,compressedUuid:eaa1eznN6VN5o4QdGN1OOAT*/
function r(e?, t?, i?) {
    void 0 === e && (e = 0);
    void 0 === t && (t = 0);
    void 0 === i && (i = 0);
    return {
        x: e,
        y: t,
        z: i
    };
}
export function parseVec3(e, n?) {
    var a;
    var o;
    var s;
    void 0 === n && (n = r());
    if (!e || 'object' != typeof e) {
        return Object.assign({}, n);
    }
    var l = e;
    return {
        x: Number(null != (a = l.x) ? a : n.x),
        y: Number(null != (o = l.y) ? o : n.y),
        z: Number(null != (s = l.z) ? s : n.z)
    };
}
export const vec3 = r;
export function vec3Key(e) {
    return e.x + ',' + e.y + ',' + e.z;
}
