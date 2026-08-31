/*uuid:07a0ee24-c0d6-42f6-80c1-82ab993ad2a7,compressedUuid:07a0e4kwNZC9oDBgquZOtKn*/
function i(e) {
    return n(e);
}
function n(e) {
    return Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0;
}
export const clamp01 = n;
export const linearCurve = i;
/*generateKey:*/
export class defaultBulletMovementSettings {
    static speed = 16;
    static destroyDistance = 0.1;
    static curveDuration = 0.2;
    static scaleCurve = i;
}
