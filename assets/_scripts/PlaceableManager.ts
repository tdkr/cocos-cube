/*uuid:e20f2501-da69-44e7-8d58-3c2717de2fc1,compressedUuid:e20f2UB2mlE541YPCcX3i/B*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { BlasterType } from './BlasterType';
import { ColorType } from './ColorType';
import { BlasterController } from './BlasterController';
import { KeyPlaceable, LockPlaceable } from './Placeable';
export const CHAIN_BREAK_DURATION_SECONDS = 1.05;
export const KEY_MOVE_DURATION_SECONDS = 0.375;
export const KEY_UNLOCK_DURATION_SECONDS = 0.5;
export const LOCK_REMOVE_DELAY_SECONDS = 0.4;
/*generateKey:*/
export class PlaceableManager {
    columns = [];
    placeablesById = new Map();
    blasters = [];
    chainGroups = [];
    utilityPlaceables = [];
    pendingKeyUnlocks = [];
    queueChanged = !1;
    pendingChainBreakCount = 0;
    pendingIceBreakCount = 0;
    pendingIceBreakBlasterIds = [];
    pendingRevealedBlasterIds = [];
    row: any;
    keyState: any;
    isFrontRow: any;
    constructor() {
        this.columns = [];
        this.placeablesById = new Map();
        this.blasters = [];
        this.chainGroups = [];
        this.utilityPlaceables = [];
        this.pendingKeyUnlocks = [];
        this.queueChanged = !1;
        this.pendingChainBreakCount = 0;
        this.pendingIceBreakCount = 0;
        this.pendingIceBreakBlasterIds = [];
        this.pendingRevealedBlasterIds = [];
    }
    get utilityHolding() {
        return this.utilityPlaceables;
    }
    consumeQueueChanged() {
        var e = this.queueChanged;
        this.queueChanged = !1;
        return e;
    }
    consumeChainBreakCount() {
        var e = this.pendingChainBreakCount;
        this.pendingChainBreakCount = 0;
        return e;
    }
    consumeIceBreakCount() {
        var e = this.pendingIceBreakCount;
        this.pendingIceBreakCount = 0;
        return e;
    }
    consumeIceBreakBlasterIds() {
        return this.pendingIceBreakBlasterIds.splice(0);
    }
    consumeRevealedBlasterIds() {
        return this.pendingRevealedBlasterIds.splice(0);
    }
    initialize(e) {
        var t = this;
        this.clear();
        e.forEach(function (e, i) {
            t.columns[i] = e.map(function (e, n) {
                var r = t.createPlaceable(e, i, n);
                t.placeablesById.set(r.id, r);
                r instanceof BlasterController && t.blasters.push(r);
                return r;
            });
        });
        this.buildRelationshipGroups();
        this.resolveFrontTransitions();
    }
    getFrontPlaceables() {
        return this.columns
            .map(function (e) {
                return e[0];
            })
            .filter(function (e) {
                return void 0 !== e;
            });
    }
    tryMoveFrontToDock(e, t) {
        var i;
        return null != (i = this.tryMoveFrontGroupToDock(e, t)[0]) ? i : null;
    }
    tryMoveFrontGroupToDock(e, t) {
        var i = this.columns[e];
        var n = null == i ? void 0 : i[0];
        return i && n instanceof BlasterController ? this.tryMoveBlasterGroupToDock(n, t) : [];
    }
    tryMoveBlasterGroupToDock(e, t, i?) {
        var n = this;
        void 0 === i && (i = !1);
        if ('queued' !== e.state) {
            return [];
        }
        var r = [].concat(e.connectedGroup).sort(function (e, t) {
            var i = e.column - t.column;
            return 0 !== i ? i : e.row - t.row;
        });
        if (
            r.some(function (e) {
                return !e.isPlaceable(i);
            })
        ) {
            return [];
        }
        var a = r.map(function (e) {
            return e.column;
        });
        if (!t.tryPlaceGroup(r)) {
            return [];
        }
        var o = new Set();
        r.forEach(function (e, t) {
            var i;
            var r = a[t];
            var s = n.columns[r];
            var l = null != (i = null == s ? void 0 : s.indexOf(e)) ? i : -1;
            l >= 0 && (s.splice(l, 1), o.add(r));
        });
        o.forEach(function (e) {
            return n.reindexColumn(e);
        });
        r.forEach(function (e) {
            n.notifyBlasterLeftQueue(e);
        });
        this.resolveFrontTransitions();
        return r;
    }
    shuffleQueuedBlasters(e?) {
        var t = this;
        void 0 === e && (e = Math.random);
        var i = this.getQueuedPlaceables().filter(function (e) {
            return (
                e instanceof BlasterController &&
                e.row <= 4 &&
                e.type === BlasterType.Normal &&
                !e.hidden &&
                0 === e.iceHp &&
                !e.pilot &&
                !e.isConnected &&
                'broken' === e.chainState &&
                e.secondaryColor === ColorType.None &&
                !e.isMega
            );
        });
        if (0 === i.length) {
            return [];
        }
        for (var n = [].concat(i), s = n.length - 1; s > 0; s -= 1) {
            var l = Math.min(s, Math.max(0, Math.floor(e() * (s + 1))));
            var u = [n[l], n[s]];
            n[s] = u[0];
            n[l] = u[1];
        }
        for (
            var c = {
                    column: n[0].column,
                    row: n[0].row
                },
                h = 0;
            h < n.length - 1;
            h += 1
        ) {
            n[h].column = n[h + 1].column;
            n[h].row = n[h + 1].row;
        }
        n[n.length - 1].column = c.column;
        n[n.length - 1].row = c.row;
        var d = this.getQueuedPlaceables();
        this.columns.forEach(function (e) {
            e.length = 0;
        });
        d.forEach(function (e) {
            t.columns[e.column].push(e);
        });
        this.columns.forEach(function (e, i) {
            e.sort(function (e, t) {
                return e.row - t.row;
            });
            t.reindexColumn(i);
        });
        this.resolveFrontTransitions();
        return n;
    }
    notifyBlasterLeftQueue(e) {
        e.type === BlasterType.Normal && this.damageAllIce();
    }
    getPlaceable(e) {
        var t = 'number' == typeof e ? this.runtimeId(e) : e;
        return this.placeablesById.get(t);
    }
    takeFromQueue(e) {
        for (var t = 'number' == typeof e ? this.runtimeId(e) : e, i = 0; i < this.columns.length; i += 1) {
            var n = this.columns[i];
            var r = n.findIndex(function (e) {
                return e.id === t;
            });
            if (!(r < 0)) {
                var a = n.splice(r, 1)[0];
                this.reindexColumn(i);
                this.resolveFrontTransitions();
                return a;
            }
        }
        return null;
    }
    getQueuedPlaceables() {
        return this.columns.flat();
    }
    tick(e) {
        for (var i, n = [], r = createForOfIteratorHelperLoose(this.chainGroups); !(i = r()).done; ) {
            i.value.forEach(function (t) {
                t.tickChainBreak(e) && n.push(t);
            });
        }
        this.tickKeyUnlocks(e);
        return n;
    }
    resolveBreakingChains() {
        for (var e, i = [], n = createForOfIteratorHelperLoose(this.chainGroups); !(e = n()).done; ) {
            e.value.forEach(function (e) {
                e.resolveChainBreak() && i.push(e);
            });
        }
        return i;
    }
    getColumn(e) {
        var t;
        return null != (t = this.columns[e]) ? t : [];
    }
    clear() {
        this.columns.length = 0;
        this.placeablesById.clear();
        this.blasters.length = 0;
        this.chainGroups.length = 0;
        this.utilityPlaceables.length = 0;
        this.pendingKeyUnlocks.length = 0;
        this.queueChanged = !1;
        this.pendingChainBreakCount = 0;
        this.pendingIceBreakCount = 0;
        this.pendingIceBreakBlasterIds.length = 0;
        this.pendingRevealedBlasterIds.length = 0;
    }
    createPlaceable(e, t, i) {
        var n = this;
        var a = this.runtimeId(e.id);
        return e.type === BlasterType.Key
            ? new KeyPlaceable(a, e.type, t, i, e.isHidden, e.iceHp, e.isPilot, e.isChained, e.color)
            : e.type === BlasterType.Lock
              ? new LockPlaceable(a, e.type, t, i, e.isHidden, e.iceHp, e.isPilot, e.isChained, e.color)
              : new BlasterController(
                    a,
                    e.type,
                    t,
                    i,
                    e.isHidden,
                    e.iceHp,
                    e.isPilot,
                    e.isChained,
                    e.color,
                    e.secondaryColor,
                    e.bulletCount,
                    e.connectedBlasterIds.map(function (e) {
                        return n.runtimeId(e);
                    }),
                    e.chainedBlasterIds.map(function (e) {
                        return n.runtimeId(e);
                    })
                );
    }
    reindexColumn(e) {
        var t;
        null == (t = this.columns[e]) ||
            t.forEach(function (t, i) {
                t.column = e;
                t.row = i;
            });
    }
    buildRelationshipGroups() {
        var e;
        this.buildGroups(function (e) {
            return e.connectedBlasterIds;
        }).forEach(function (e) {
            return e.forEach(function (t) {
                return t.setConnectedGroup(e);
            });
        });
        var t = this.buildGroups(function (e) {
            return e.chainedBlasterIds;
        }).filter(function (e) {
            return (
                e.length > 1 ||
                e.some(function (e) {
                    return e.chained;
                })
            );
        });
        t.forEach(function (e) {
            return e.forEach(function (t) {
                return t.setChainGroup(e);
            });
        });
        (e = this.chainGroups).push.apply(e, t);
    }
    buildGroups(e) {
        var t = this;
        var i = new Map();
        this.blasters.forEach(function (e) {
            return i.set(e, new Set());
        });
        this.blasters.forEach(function (n) {
            e(n).forEach(function (e) {
                var r;
                var a;
                var s = t.placeablesById.get(e);
                s instanceof BlasterController &&
                    (null == (r = i.get(n)) || r.add(s), null == (a = i.get(s)) || a.add(n));
            });
        });
        var n = new Set();
        var r = [];
        this.blasters.forEach(function (e) {
            if (!n.has(e)) {
                var t = [];
                var a = [e];
                for (n.add(e); a.length > 0; ) {
                    var o;
                    var s = a.shift();
                    t.push(s);
                    null == (o = i.get(s)) ||
                        o.forEach(function (e) {
                            n.has(e) || (n.add(e), a.push(e));
                        });
                }
                r.push(t);
            }
        });
        return r;
    }
    resolveFrontTransitions() {
        var e;
        var t = this;
        do {
            this.getFrontPlaceables().forEach(function (e) {
                e instanceof BlasterController && e.reveal() && t.pendingRevealedBlasterIds.push(e.id);
            });
            e = this.resolveOneUtilityKey() || this.resolveOneFrontKey();
        } while (e);
        this.evaluateChainGroups();
    }
    resolveOneFrontKey() {
        var e = this;
        var t = this.getFrontPlaceables().find(function (e) {
            return e instanceof KeyPlaceable && 'queued' === e.keyState;
        });
        if (!t) {
            return !1;
        }
        var i = this.findAvailableFrontLock();
        var n = new Set();
        i ? this.beginKeyUnlock(t, i) : (this.removeQueuedPlaceable(t, n), t.park(), this.utilityPlaceables.push(t));
        n.forEach(function (t) {
            return e.reindexColumn(t);
        });
        return !0;
    }
    resolveOneUtilityKey() {
        var e = this.utilityPlaceables.find(function (e) {
            return 'parked' === e.keyState;
        });
        var t = this.findAvailableFrontLock();
        if (!e || !t) {
            return !1;
        }
        var i = this.utilityPlaceables.indexOf(e);
        i >= 0 && this.utilityPlaceables.splice(i, 1);
        this.beginKeyUnlock(e, t);
        return !0;
    }
    findAvailableFrontLock() {
        return this.columns.flat().find(function (e) {
            return e instanceof LockPlaceable && 0 === e.row && 'queued' === e.lockState;
        });
    }
    beginKeyUnlock(e, t) {
        e.beginUnlock(t);
        t.beginUnlock();
        this.pendingKeyUnlocks.push({
            key: e,
            lock: t,
            elapsed: 0,
            keyRemoved: !1
        });
    }
    tickKeyUnlocks(e) {
        for (
            var t = this,
                i = Math.max(0, e),
                n = KEY_MOVE_DURATION_SECONDS + KEY_UNLOCK_DURATION_SECONDS,
                r = n + LOCK_REMOVE_DELAY_SECONDS,
                a = new Set(),
                o = this.pendingKeyUnlocks.length - 1;
            o >= 0;
            o -= 1
        ) {
            var s = this.pendingKeyUnlocks[o];
            s.elapsed += i;
            s.elapsed >= KEY_MOVE_DURATION_SECONDS && s.key.beginUnlocking();
            !s.keyRemoved &&
                s.elapsed >= n &&
                (this.removeQueuedPlaceable(s.key, a), s.key.completeUnlock(), (s.keyRemoved = !0));
            s.elapsed < r ||
                (this.removeQueuedPlaceable(s.lock, a), s.lock.completeUnlock(), this.pendingKeyUnlocks.splice(o, 1));
        }
        0 !== a.size &&
            (a.forEach(function (e) {
                return t.reindexColumn(e);
            }),
            (this.queueChanged = !0),
            this.resolveFrontTransitions());
    }
    removeQueuedPlaceable(e, t) {
        var i;
        var n = e.column;
        var r = this.columns[n];
        var a = null != (i = null == r ? void 0 : r.indexOf(e)) ? i : -1;
        a >= 0 && (r.splice(a, 1), t.add(n));
    }
    damageAllIce() {
        var e = this;
        this.blasters.forEach(function (t) {
            'broken' === t.damageIce() && ((e.pendingIceBreakCount += 1), e.pendingIceBreakBlasterIds.push(t.id));
        });
    }
    evaluateChainGroups() {
        var e = this;
        this.chainGroups.forEach(function (t) {
            var i;
            if (
                'locked' === (null == (i = t[0]) ? void 0 : i.chainState) &&
                t.every(function (e) {
                    return e.isFrontRow;
                })
            ) {
                var n = !1;
                t.forEach(function (e) {
                    n = e.beginChainBreak(CHAIN_BREAK_DURATION_SECONDS) || n;
                });
                n && (e.pendingChainBreakCount += 1);
            }
        });
    }
    runtimeId(e) {
        return 'blaster:' + e;
    }
}
