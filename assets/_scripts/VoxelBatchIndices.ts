/*uuid:e9f7a985-52dc-468f-a821-559f0dfde0a9,compressedUuid:e9f7amFUtxGj6ghVZ8N/eCp*/
export function writeActiveVoxelIndexSegments(e, t, i, n, r) {
    for (var a = 0, o = 0; o < t.length; o += 1) {
        if (i.has(t[o])) {
            var s = o * n;
            var l = s + n;
            r.set(e.subarray(s, l), a);
            a += n;
        }
    }
    return a;
}
export function writeStableVoxelIndexSegments(e, t, i, n, r) {
    for (var a = 0, o = 0; o < t.length; o += 1) {
        var s;
        var l = o * n;
        var u = l + n;
        i.has(t[o]) ? (r.set(e.subarray(l, u), l), (a += n)) : r.fill(null != (s = e[l]) ? s : 0, l, u);
    }
    return a;
}
