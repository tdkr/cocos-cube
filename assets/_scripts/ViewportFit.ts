/*uuid:ff4590e1-d2e9-4e26-b57b-2340445a9e68,compressedUuid:ff459Dh0ulOJrV7I0BEWp5o*/
function i(e, t) {
    return t <= 1e-6 ? Number.POSITIVE_INFINITY : Math.max(0, e) / t;
}
export function cameraScreenToVisibleCoordinate(e, t, i, n) {
    return (e - 0.5 * t) / Math.max(1e-6, n) + 0.5 * i;
}
export function computeBottomViewportFitScale(e, t) {
    return Math.max(0, i(e.pivotY - t, e.pivotY - e.minY));
}
export function computeInitialViewportFitScale(e, t, n) {
    var r = [i(e.pivotX - n.left, e.pivotX - e.minX), i(t - n.right - e.pivotX, e.maxX - e.pivotX)];
    return Math.min(1, Math.max(0, Math.min.apply(Math, r)));
}
export function computeInitialViewportTargetScale(e, t, n, r) {
    var a = Math.max(0, Math.min(1, r));
    var o = [i(e.pivotX - n.left, e.pivotX - e.minX), i(t - n.right - e.pivotX, e.maxX - e.pivotX)];
    return Math.max(0, Math.min.apply(Math, o)) * a;
}
export function computeProjectedSizeTargetScale(e, t, n) {
    return Math.max(0, Math.min(i(t, e.width), i(n, e.height)));
}
