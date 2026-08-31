/*uuid:f882ac08-cdb2-42c2-9520-0c45f8af86a7,compressedUuid:f882awIzbJCwpUgDEX4r4an*/
import { createForOfIteratorHelperLoose, inheritsLoose, createClass } from './shared.utils';
import { GridBlocker } from './GridBlocker';
import { Targetable } from './Targetable';
var u: any = (function (e: any): any {
    function i(t, i, n, r, a) {
        var o;
        (o = e.call(this, t, i, r, a) || this).maxHealth = void 0;
        o.health = void 0;
        o.visualHealth = void 0;
        o.health = d(n);
        o.maxHealth = o.health;
        o.visualHealth = o.health;
        return o;
    }
    inheritsLoose(i, e);
    var r = i.prototype;
    r.reserveDamage = function (e) {
        void 0 === e && (e = 1);
        if (!this.active || this.health <= 0) {
            return 0;
        }
        var t = Math.min(this.health, d(e));
        this.health -= t;
        return t;
    };
    r.applyVisualDamage = function (e, t) {
        void 0 === e && (e = 1);
        void 0 === t && (t = !0);
        if (!this.active || this.visualHealth <= 0) {
            return 0;
        }
        var i = this.visualHealth - this.health;
        var n = Math.min(i, d(e));
        return n <= 0 ? 0 : ((this.visualHealth -= n), 0 === this.visualHealth && t && this.deactivate(), n);
    };
    r.applyImmediateDamage = function (e) {
        void 0 === e && (e = 1);
        var t = this.reserveDamage(e);
        t > 0 && this.applyVisualDamage(t);
        return t;
    };
    createClass(i, [
        {
            key: 'visualProgress',
            get: function () {
                return h(this.visualHealth, this.maxHealth);
            }
        }
    ]);
    return i;
})(GridBlocker);
function c(e) {
    var t = 10 * (Math.floor(e / 5) - 1);
    var i = e % 5;
    return Math.max(0, 2 * i + t);
}
function h(e, t) {
    return t <= 0 ? 1 : (t - e) / t;
}
function d(e) {
    return Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0;
}
function p(e, t) {
    return e === t ? [e - 1, t + 1] : [e, t];
}
export function getPlaypenScrewPositions(e) {
    for (
        var t,
            n = (function (e, t) {
                if (0 === e.length) {
                    return {
                        min: Object.assign({}, t),
                        max: Object.assign({}, t)
                    };
                }
                for (
                    var i,
                        n = Object.assign({}, e[0]),
                        o = Object.assign({}, e[0]),
                        s = createForOfIteratorHelperLoose(e.slice(1));
                    !(i = s()).done;
                ) {
                    var l = i.value;
                    n.x = Math.min(n.x, l.x);
                    n.y = Math.min(n.y, l.y);
                    n.z = Math.min(n.z, l.z);
                    o.x = Math.max(o.x, l.x);
                    o.y = Math.max(o.y, l.y);
                    o.z = Math.max(o.z, l.z);
                }
                return {
                    min: n,
                    max: o
                };
            })(e.voxelPositions, e.center),
            o = Array.isArray(e.raw.hpTexts) ? e.raw.hpTexts[0] : void 0,
            s =
                null !=
                (t = (function (e) {
                    if (!e || 'object' != typeof e) {
                        return null;
                    }
                    var t = e;
                    var n = Number(t.x);
                    var r = Number(t.y);
                    var a = Number(t.z);
                    return [n, r, a].every(Number.isFinite)
                        ? {
                              x: n,
                              y: r,
                              z: a
                          }
                        : null;
                })(null == o ? void 0 : o.direction))
                    ? t
                    : {
                          x: -1,
                          y: 0,
                          z: 0
                      },
            l = (function (e) {
                return ['x', 'y', 'z'].reduce(function (t, i) {
                    return Math.abs(e[i]) > Math.abs(e[t]) ? i : t;
                }, 'x');
            })(s),
            u = (s[l] < 0 ? -1 : 1) < 0 ? n.min[l] - 1 : n.max[l] + 1,
            c = ['x', 'y', 'z'].filter(function (e) {
                return e !== l;
            }),
            h = c[0],
            d = c[1],
            f = p(n.min[h], n.max[h]),
            m = p(n.min[d], n.max[d]),
            g = [],
            v = 0,
            y = f;
        v < y.length;
        v++
    ) {
        for (var b, S = y[v], w = createForOfIteratorHelperLoose(m); !(b = w()).done; ) {
            var P = b.value;
            var C = Object.assign({}, e.center);
            C[l] = u;
            C[h] = S;
            C[d] = P;
            g.push(C);
        }
    }
    return g.slice(0, 4);
}
/*generateKey:*/
export class LargeCubeTarget extends Targetable {
    constructor(t, i, n, r, a) {
        super(t, i, n, r, a);
    }
    get crackProgress() {
        return h(this.visualHealth, this.maxHealth);
    }
}
/*generateKey:*/
export class IceWrapperBlocker extends u {
    constructor(t, i, n, r) {
        super(t, 'IceWrapper', i, n, r);
    }
    get crackProgress() {
        return this.visualProgress;
    }
    onBlasterLeftQueue() {
        return this.applyImmediateDamage(1) > 0;
    }
}
/*generateKey:*/
export class GiftWrapperBlocker extends u {
    visibleCellCount = 0;
    requiredVisibleCellCount = void 0;
    pendingCuts = new Map();
    breaking = !1;
    constructor(t, i, n, r) {
        super(t, 'GiftWrapper', i, n, r);
        this.requiredVisibleCellCount = (function (e) {
            if (0 === e.length) {
                return 26;
            }
            var t = [
                new Set(
                    e.map(function (e) {
                        return e.y + ':' + e.z;
                    })
                ).size,
                new Set(
                    e.map(function (e) {
                        return e.x + ':' + e.z;
                    })
                ).size,
                new Set(
                    e.map(function (e) {
                        return e.x + ':' + e.y;
                    })
                ).size
            ];
            return Math.min.apply(Math, [26].concat(t));
        })(n);
    }
    get isEligibleForScissors() {
        return this.canCut(this.visibleCellCount);
    }
    get isBreaking() {
        return this.breaking;
    }
    get cutProgress() {
        return this.visualProgress;
    }
    setVisibleCellCount(e) {
        this.visibleCellCount = d(e);
    }
    canCut(e?) {
        void 0 === e && (e = this.visibleCellCount);
        return this.active && this.health > 0 && e >= this.requiredVisibleCellCount;
    }
    reserveCut(e) {
        void 0 !== e && this.setVisibleCellCount(e);
        if (!this.isEligibleForScissors) {
            return null;
        }
        var t = this.maxHealth - this.health;
        if (1 !== this.reserveDamage(1)) {
            return null;
        }
        var i = {
            targetId: this.id,
            cutNumber: t,
            isLastLogicalCut: 0 === this.health
        };
        this.pendingCuts.set(t, i);
        return i;
    }
    applyCutVisually() {
        var e = this.maxHealth - this.visualHealth;
        var t = this.pendingCuts.get(e);
        return !!t && this.resolveCut(t).destroyed;
    }
    resolveCut(e) {
        var t = this.maxHealth - this.visualHealth;
        if (e.targetId !== this.id || e.cutNumber !== t || this.pendingCuts.get(e.cutNumber) !== e) {
            throw new Error('Invalid gift-wrapper cut reservation: ' + e.targetId + ':' + e.cutNumber);
        }
        this.pendingCuts.delete(e.cutNumber);
        this.applyVisualDamage(1, !1);
        this.breaking = 0 === this.visualHealth;
        return {
            targetId: this.id,
            cutMeshIndex: t,
            remainingVisualHp: this.visualHealth,
            destroyed: 0 === this.visualHealth
        };
    }
    completeBreakAnimation() {
        return !(!this.breaking || 0 !== this.visualHealth) && ((this.breaking = !1), this.deactivate());
    }
}
/*generateKey:*/
export class PlaypenBlocker extends GridBlocker {
    remainingScrewIds = void 0;
    breaking = !1;
    constructor(t, i, n, r) {
        super(t, 'Playpen', i, r);
        this.remainingScrewIds = new Set(n);
    }
    get remainingScrewCount() {
        return this.remainingScrewIds.size;
    }
    get isBreaking() {
        return this.breaking;
    }
    onScrewVisuallyDestroyed(e) {
        this.remainingScrewIds.delete(e) && 0 === this.remainingScrewIds.size && (this.breaking = !0);
    }
    completeBreakAnimation() {
        return !(!this.breaking || 0 !== this.remainingScrewIds.size) && ((this.breaking = !1), this.deactivate());
    }
}
/*generateKey:*/
export class ScrewTarget extends Targetable {
    destructionNotified = !1;
    onScrewVisuallyDestroyed;
    constructor(t, i, n, r, a) {
        super(t, 'PlaypenScrew', i, n, r);
        this.onScrewVisuallyDestroyed = a;
    }
    get sinkProgress() {
        return h(this.visualHealth, this.maxHealth);
    }
    get visualHitCount() {
        return this.maxHealth - this.visualHealth;
    }
    completeBreakAnimation() {
        return !(
            !this.visuallyDestroyed ||
            this.destructionNotified ||
            ((this.destructionNotified = !0), this.onScrewVisuallyDestroyed(this.id), 0)
        );
    }
}
/*generateKey:*/
export class ShrinkingCoverTarget extends Targetable {
    layers = void 0;
    correctionValue = 0;
    closingValue = 0;
    nextCorrectionRemovalThreshold = 2;
    nextClosingRemovalThreshold = 20;
    horizontalWeight = void 0;
    verticalWeight = void 0;
    correctionPerHit = void 0;
    closingPerHit = void 0;
    onPositionsReleased;
    constructor(t, i, n, a, o, s) {
        super(t, 'ShrinkingCover', i, n, a);
        this.onPositionsReleased = s;
        this.layers = (function (e) {
            for (var t, i = new Map(), n = createForOfIteratorHelperLoose(e); !(t = n()).done; ) {
                var r;
                var o = t.value;
                var s = null != (r = i.get(o.z)) ? r : [];
                s.push(o);
                i.set(o.z, s);
            }
            return Array.from(i.entries())
                .sort(function (e, t) {
                    return e[0] - t[0];
                })
                .map(function (e) {
                    return {
                        z: e[0],
                        positions: e[1]
                    };
                });
        })(a);
        var l = o.x > 1 ? o.x : o.y;
        this.horizontalWeight = c(l);
        this.verticalWeight = c(o.z);
        var u = 0.5 * this.maxHealth;
        this.correctionPerHit = u > 0 && this.verticalWeight > 0 ? this.verticalWeight / u : 0;
        this.closingPerHit = u > 0 ? 100 / u : 0;
    }
    get remainingLayerCount() {
        return this.layers.length;
    }
    get correctionProgress() {
        return this.verticalWeight <= 0 ? 1 : Math.min(1, this.correctionValue / this.verticalWeight);
    }
    get horizontalMorphWeight() {
        return Math.min(1, this.horizontalWeight / 100);
    }
    get verticalMorphWeight() {
        return Math.min(1, this.verticalWeight / 100);
    }
    get correctiveMorphWeight() {
        return Math.min(1, this.correctionValue / 100);
    }
    get closingProgress() {
        return Math.min(1, this.closingValue / 100);
    }
    get crackProgress() {
        return h(this.visualHealth, this.maxHealth);
    }
    onVisualHealthChanged(e, t) {
        for (var i = e - t, n = 0; n < i; n += 1) {
            this.advanceShrink();
        }
    }
    onVisuallyDestroyed() {
        for (; this.layers.length > 0; ) {
            this.releaseNextLayer(!0);
        }
    }
    advanceShrink() {
        this.correctionValue >= this.verticalWeight
            ? (this.closingValue += Math.min(this.closingPerHit, 100))
            : (this.correctionValue += Math.min(this.correctionPerHit, 100));
        this.releaseCrossedLayers();
    }
    releaseCrossedLayers() {
        for (; this.layers.length >= 2 && this.closingValue + Number.EPSILON >= this.nextClosingRemovalThreshold; ) {
            this.releaseNextLayer(!1);
            this.nextClosingRemovalThreshold += 20;
        }
        for (
            ;
            this.layers.length >= 2 && this.correctionValue + Number.EPSILON >= this.nextCorrectionRemovalThreshold;
        ) {
            this.releaseNextLayer(!1);
            this.nextCorrectionRemovalThreshold += 2;
        }
    }
    releaseNextLayer(e) {
        if (0 !== this.layers.length && (e || 1 !== this.layers.length)) {
            var t = this.layers.shift();
            t && this.onPositionsReleased(this, t.positions);
        }
    }
}
/*generateKey:*/
export class ColorBoxBlocker extends u {
    colorType;
    constructor(t, i, n, r, a) {
        super(t, 'ColorBox', n, r, a);
        this.colorType = i;
    }
    get crackProgress() {
        return this.visualProgress;
    }
    get plankBreakProgress() {
        return this.visualProgress;
    }
    onBulletsConsumed(e, t) {
        return e !== this.colorType ? 0 : this.applyImmediateDamage(t);
    }
}
