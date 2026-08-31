/*uuid:90b66f33-97b7-4471-b662-43b4934aaf26,compressedUuid:90b668zl7dEcbZiQ7STSq8m*/
export function computeSafeInsets(e, t) {
    var i = Math.max(1, e);
    return {
        top: Math.max(0, i - t.y - t.height),
        bottom: Math.max(0, t.y)
    };
}
