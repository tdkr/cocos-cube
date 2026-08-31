/*uuid:e84e0312-63ea-4e27-a3ba-450ace569460,compressedUuid:e84e0MSY+pOJ6O6RQrOVpRg*/
export function shouldStartInFirstGame(e) {
    var t = e.cloudPlayerSave;
    if (null === t) {
        return !0;
    }
    try {
        var n = JSON.parse(t);
        return null !== n && 'object' == typeof n && 1 === n.levelIndex;
    } catch (e) {
        return !1;
    }
}
