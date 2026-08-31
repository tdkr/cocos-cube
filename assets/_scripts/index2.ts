/*uuid:bcc80402-b511-457d-bbbc-1c1db4ddfbf8,compressedUuid:bcc80QCtRFFfbu8HB203fv4*/
import { createForOfIteratorHelperLoose } from './shared.utils';
function r(e) {
    for (var t, n = createForOfIteratorHelperLoose(e); !(t = n()).done; ) {
        var r = t.value;
        if (r.isEligibleForScissors) {
            var a = r.reserveCut();
            if (a) {
                return {
                    target: r,
                    reservation: a
                };
            }
        }
    }
    return null;
}
function a(e, t) {
    for (var i = e[0], n = t(i), r = 1; r < e.length; r += 1) {
        var a = e[r];
        var o = t(a);
        o < n && ((i = a), (n = o));
    }
    return i;
}
/*generateKey:*/
export class GiftWrapperMechanic {
    visibleCellCount = 0;
    pendingCuts = new Set();
    requiredCuts = void 0;
    currentLogicalHp = void 0;
    currentVisualHp = void 0;
    id;
    get logicalHp() {
        return this.currentLogicalHp;
    }
    get visualHp() {
        return this.currentVisualHp;
    }
    get isEligibleForScissors() {
        return this.currentLogicalHp > 0 && this.visibleCellCount > 25;
    }
    setVisibleCellCount(e) {
        this.visibleCellCount = Math.max(0, Math.floor(e));
    }
    reserveCut() {
        if (!this.isEligibleForScissors) {
            return null;
        }
        var e = this.requiredCuts - this.currentLogicalHp;
        this.currentLogicalHp -= 1;
        this.pendingCuts.add(e);
        return {
            targetId: this.id,
            cutNumber: e,
            isLastLogicalCut: 0 === this.currentLogicalHp
        };
    }
    resolveCut(e) {
        if (e.targetId !== this.id || !this.pendingCuts.has(e.cutNumber)) {
            throw new Error('Invalid gift-wrapper cut reservation: ' + e.targetId + ':' + e.cutNumber);
        }
        var t = this.requiredCuts - this.currentVisualHp;
        if (e.cutNumber !== t) {
            throw new Error('Gift-wrapper cuts must resolve in order: expected ' + t + ', got ' + e.cutNumber);
        }
        this.pendingCuts.delete(e.cutNumber);
        this.currentVisualHp = Math.max(0, this.currentVisualHp - 1);
        return {
            targetId: this.id,
            cutMeshIndex: t,
            remainingVisualHp: this.currentVisualHp,
            destroyed: 0 === this.currentVisualHp
        };
    }
}
/*generateKey:*/
export class ScissorsMechanic {
    currentState = 'queued';
    hooks = void 0;
    activeCut = null;
    id;
    constructor(e, t?) {
        void 0 === t && (t = {});
        this.id = e;
        this.hooks = t;
    }
    get state() {
        return this.currentState;
    }
    onBecameFront(e) {
        var t;
        var i;
        if ('queued' !== this.currentState) {
            return {
                kind: 'unavailable'
            };
        }
        var n;
        var a;
        var o = r(e);
        null == (t = (i = this.hooks).onLeaveQueue) || t.call(i, this.id);
        return o
            ? this.startCut(o.target, o.reservation)
            : ((this.currentState = 'utility-docked'),
              null == (n = (a = this.hooks).onDockUtility) || n.call(a, this.id),
              {
                  kind: 'docked-utility'
              });
    }
    retryUtility(e) {
        var t;
        var i;
        if ('utility-docked' !== this.currentState) {
            return {
                kind: 'unavailable'
            };
        }
        var n = r(e);
        return n
            ? (null == (t = (i = this.hooks).onReleaseUtility) || t.call(i, this.id),
              this.startCut(n.target, n.reservation))
            : {
                  kind: 'waiting'
              };
    }
    completeCut() {
        var e;
        var t;
        if ('cutting' !== this.currentState || !this.activeCut) {
            return null;
        }
        var i = this.activeCut.target.resolveCut(this.activeCut.reservation);
        this.activeCut = null;
        this.currentState = 'spent';
        null == (e = (t = this.hooks).onSpent) || e.call(t, this.id, i);
        return i;
    }
    startCut(e, t) {
        var i;
        var n;
        this.activeCut = {
            target: e,
            reservation: t
        };
        this.currentState = 'cutting';
        null == (i = (n = this.hooks).onCutStarted) || i.call(n, this.id, e.id, t);
        return {
            kind: 'cut-started',
            targetId: e.id,
            reservation: t
        };
    }
}
/*generateKey:*/
export class GeneratorMechanic {
    currentState = void 0;
    remainingShooters = void 0;
    hooks = void 0;
    id;
    constructor(e, t, i?) {
        var n;
        var r;
        var a;
        var o;
        void 0 === i && (i = {});
        this.id = e;
        this.remainingShooters = [].concat(t);
        this.hooks = i;
        this.currentState = this.remainingShooters.length > 0 ? 'active' : 'empty';
        this.exposed
            ? null == (n = (r = this.hooks).onExposed) || n.call(r, this.id, this.exposed)
            : null == (a = (o = this.hooks).onEmpty) || a.call(o, this.id);
    }
    get exposed() {
        var e;
        return null != (e = this.remainingShooters[0]) ? e : null;
    }
    get state() {
        return this.currentState;
    }
    get remainingCount() {
        return this.remainingShooters.length;
    }
    tryEject(e) {
        var t;
        var i;
        var n;
        var r;
        var a = this.exposed;
        if ('active' !== this.currentState || !a) {
            return {
                kind: 'not-ready'
            };
        }
        if (!e(a)) {
            return {
                kind: 'dock-rejected'
            };
        }
        this.remainingShooters.shift();
        null == (t = (i = this.hooks).onEjected) || t.call(i, this.id, a);
        var o;
        var s;
        var l = this.exposed;
        return l
            ? (null == (o = (s = this.hooks).onExposed) || o.call(s, this.id, l),
              {
                  kind: 'ejected',
                  shooter: a
              })
            : ((this.currentState = 'empty'),
              null == (n = (r = this.hooks).onEmpty) || n.call(r, this.id),
              {
                  kind: 'ejected-last',
                  shooter: a
              });
    }
    completeCollapse() {
        var e;
        var t;
        return (
            'empty' === this.currentState &&
            ((this.currentState = 'spent'), null == (e = (t = this.hooks).onLeaveQueue) || e.call(t, this.id), !0)
        );
    }
}
/*generateKey:*/
export class HammerMechanic {
    currentState = 'queued';
    hooks = void 0;
    destructionCount = void 0;
    id;
    constructor(e, t, i?) {
        void 0 === i && (i = {});
        this.id = e;
        this.destructionCount = Math.max(0, Math.floor(t));
        this.hooks = i;
    }
    get wallCountToDestroy() {
        return this.destructionCount;
    }
    get state() {
        return this.currentState;
    }
    tryActivate(e) {
        var t;
        var i;
        var n;
        var r;
        if ('queued' !== this.currentState) {
            return {
                kind: 'unavailable'
            };
        }
        var o = e.filter(function (e) {
            return !e.isBreaking;
        });
        if (0 === o.length || 0 === this.destructionCount) {
            return {
                kind: 'no-wall'
            };
        }
        var s = a(o, function (e) {
            return e.distanceToCameraSquared();
        });
        var l = o
            .map(function (e, t) {
                return {
                    wall: e,
                    index: t,
                    distance: s.distanceToWallSquared(e)
                };
            })
            .sort(function (e, t) {
                return e.distance - t.distance || e.index - t.index;
            })
            .slice(0, this.destructionCount)
            .map(function (e) {
                return e.wall;
            });
        l.forEach(function (e) {
            return e.markBreaking();
        });
        this.currentState = 'hitting';
        null == (t = (i = this.hooks).onLeaveQueue) || t.call(i, this.id);
        null == (n = (r = this.hooks).onHitStarted) || n.call(r, this.id, s, l);
        return {
            kind: 'activated',
            target: s,
            walls: l
        };
    }
    completeHit() {
        var e;
        var t;
        return (
            'hitting' === this.currentState &&
            ((this.currentState = 'spent'), null == (e = (t = this.hooks).onSpent) || e.call(t, this.id), !0)
        );
    }
}
/*generateKey:*/
export class PropellerMechanic {
    currentState = 'queued';
    destructionCount = void 0;
    id;
    constructor(e, t) {
        this.id = e;
        this.destructionCount = Math.max(0, Math.floor(t));
    }
    get state() {
        return this.currentState;
    }
    tryActivate(e) {
        if ('queued' !== this.currentState) {
            return {
                kind: 'unavailable'
            };
        }
        if (0 === e.length || 0 === this.destructionCount) {
            return {
                kind: 'no-voxel'
            };
        }
        var t = a(e, function (e) {
            return e.distanceToCameraSquared();
        });
        var i = e
            .map(function (e, i) {
                return {
                    voxel: e,
                    index: i,
                    distance: t.distanceToVoxelSquared(e)
                };
            })
            .sort(function (e, t) {
                return e.distance - t.distance || e.index - t.index;
            })
            .slice(0, this.destructionCount)
            .map(function (e) {
                return e.voxel;
            });
        i.forEach(function (e) {
            return e.reserveForPropeller();
        });
        this.currentState = 'flying';
        return {
            kind: 'activated',
            target: t,
            voxels: i
        };
    }
    completeHit() {
        return 'flying' === this.currentState && ((this.currentState = 'spent'), !0);
    }
}
/*generateKey:*/
export class PilotMechanic {
    currentState = 'queued';
    hooks = void 0;
    id;
    constructor(e, t?) {
        void 0 === t && (t = {});
        this.id = e;
        this.hooks = t;
    }
    get state() {
        return this.currentState;
    }
    get canShoot() {
        return 'landed' === this.currentState;
    }
    tryBeginFlight(e) {
        var t;
        var i;
        return !(
            'queued' !== this.currentState ||
            !e() ||
            ((this.currentState = 'flying'), null == (t = (i = this.hooks).onFlightStarted) || t.call(i, this.id), 0)
        );
    }
    land() {
        var e;
        var t;
        return (
            'flying' === this.currentState &&
            ((this.currentState = 'landed'), null == (e = (t = this.hooks).onLanded) || e.call(t, this.id), !0)
        );
    }
    destroy() {
        var e;
        var t;
        return (
            'destroyed' !== this.currentState &&
            ((this.currentState = 'destroyed'), null == (e = (t = this.hooks).onDestroyed) || e.call(t, this.id), !0)
        );
    }
}
