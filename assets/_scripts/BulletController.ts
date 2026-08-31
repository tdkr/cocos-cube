/*uuid:2f73244c-7796-4d23-b7cc-7391ba7610be,compressedUuid:2f732RMd5ZNI7fMc5G6dhC+*/
import { clamp01, defaultBulletMovementSettings } from './BulletMovementSettings';
function a(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y,
        z: e.z - t.z
    };
}
function o(e) {
    return Math.hypot(e.x, e.y, e.z);
}
function s(e, t) {
    return o(a(e, t));
}
/*generateKey:*/
export class BulletController {
    active = !1;
    position = {
        x: 0,
        y: 0,
        z: 0
    };
    scale = 1;
    lastNormalizedCurveTime = 0;
    target = null;
    settings = defaultBulletMovementSettings;
    pool = null;
    elapsed = 0;
    winSequenceActive = !1;
    initialize(e, i, n?, a?) {
        void 0 === n && (n = defaultBulletMovementSettings);
        void 0 === a && (a = null);
        this.target = e;
        this.position = Object.assign({}, i);
        this.settings = n;
        this.pool = a;
        this.elapsed = 0;
        this.scale = 1;
        this.lastNormalizedCurveTime = 0;
        this.winSequenceActive = !1;
        this.active = !0;
    }
    setWinSequenceActive(e) {
        this.winSequenceActive = e;
    }
    update(e) {
        if (this.active && this.target && !this.winSequenceActive) {
            this.elapsed += Math.max(0, e);
            var i = this.settings.curveDuration > 0 ? this.settings.curveDuration : 1;
            this.lastNormalizedCurveTime = clamp01(this.elapsed / i);
            this.scale = 1 - this.settings.scaleCurve(this.lastNormalizedCurveTime);
            var r = this.target.positions[0];
            if (r) {
                if (s(this.position, r) <= this.settings.destroyDistance) {
                    this.hitTarget();
                } else {
                    var l = this.settings.speed * Math.max(0, e);
                    this.position = (function (e, i, n) {
                        var r = a(i, e);
                        var s = o(r);
                        if (0 === s || s <= n) {
                            return Object.assign({}, i);
                        }
                        var l = n / s;
                        return {
                            x: e.x + r.x * l,
                            y: e.y + r.y * l,
                            z: e.z + r.z * l
                        };
                    })(this.position, r, l);
                    s(this.position, r) <= this.settings.destroyDistance && this.hitTarget();
                }
            } else {
                this.recycle();
            }
        }
    }
    hitTarget() {
        var e;
        null == (e = this.target) || e.destroyVisually();
        this.recycle();
    }
    recycle() {
        var e;
        this.active = !1;
        null == (e = this.pool) || e.recycle(this);
    }
}
