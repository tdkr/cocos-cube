/*uuid:346546e8-b29c-4ccc-87c7-80c63f6ac37a,compressedUuid:34654bospxMzIfHgMY/asN6*/
export function computeCoverScale(e, t, i, n) {
    return e <= 0 || t <= 0 ? 1 : Math.max(i / e, n / t);
}
export function computeHomeViewportLayout(e, t, i) {
    var n = Math.max(1, e);
    var r = Math.max(1, t);
    return {
        visibleWidth: n,
        visibleHeight: r,
        topStatusY: 0.5 * r - Math.max(150, Math.max(0, i.top)) - 70,
        bottomTabBarY: 0.5 * -r + 96,
        startButtonY: 0.5 * -r + 400
    };
}
export function computeJourneyViewportLayout(e) {
    var t = Math.max(1, e);
    var i = 0.5 * t - 240;
    var n = i - 240 + 80;
    var r = 0.5 * -t + 192;
    return {
        headerY: i,
        scrollHeight: Math.max(1, n - r),
        scrollY: 0.5 * (n + r)
    };
}
export function computePassViewportLayout(e) {
    var t = Math.max(1, e);
    var i = Math.max(300, t - 866);
    return {
        topOffset: 0.5 * (t - 1920),
        scrollHeight: i,
        scrollY: 0.5 * -t + 0.5 * i,
        contentTopY: 0.5 * i
    };
}
