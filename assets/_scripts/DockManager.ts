/*uuid:fbc8d5f4-b8d3-47d4-ab1d-5b5efd52c2fd,compressedUuid:fbc8dX0uNNH1KsdW179UsL9*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { BlasterController } from './BlasterController';
/*generateKey:*/
export class DockManager {
    slots = [];
    constructor() {
        this.slots = [];
    }
    get slotCount() {
        return this.slots.length;
    }
    get emptyCount() {
        return this.slots.filter(function (e) {
            return null === e;
        }).length;
    }
    get occupied() {
        return this.slots.filter(function (e) {
            return null !== e;
        });
    }
    initialize(e) {
        var t = Math.max(0, Math.floor(e));
        this.slots = Array.from(
            {
                length: t
            },
            function () {
                return null;
            }
        );
    }
    addSlot() {
        this.slots.push(null);
        return this.slots.length - 1;
    }
    tryPlace(e) {
        return this.tryPlaceGroup([e]);
    }
    tryPlaceGroup(e) {
        var t = Array.from(new Set(e));
        if (
            0 === t.length ||
            t.length !== e.length ||
            t.some(function (e: any) {
                return 'queued' !== e.state;
            }) ||
            t.length > this.emptyCount
        ) {
            return !1;
        }
        var i = [].concat(this.slots);
        if (t.length > 1) {
            var n = i.filter(function (e) {
                return null !== e;
            });
            i = [].concat(
                n,
                Array.from({
                    length: i.length - n.length
                }).fill(null)
            );
        }
        for (var r = 0, a = t; r < a.length; r++) {
            var o = a[r];
            var s = i.findIndex(function (e) {
                return null === e;
            });
            i[s] = o;
        }
        this.slots = i;
        this.slots.forEach(function (e, t) {
            return null == e ? void 0 : e.markDocked(t);
        });
        return !0;
    }
    findMegaMergeCandidate() {
        for (var e, i = new Map(), n = createForOfIteratorHelperLoose(this.slots); !(e = n()).done; ) {
            var a;
            var o = e.value;
            if (o instanceof BlasterController && o.isMegaMergeSourceEligible) {
                var s = null != (a = i.get(o.color)) ? a : [];
                s.push(o);
                i.set(o.color, s);
            }
        }
        for (var l, u = createForOfIteratorHelperLoose(i.values()); !(l = u()).done; ) {
            var c = l.value;
            var h = c.find(function (e) {
                return e.isMega;
            });
            var d = c.filter(function (e) {
                return e.isMegaMergeEligible;
            });
            if (h && d.length >= 2) {
                return [h].concat(d.slice(0, 2));
            }
            if (d.length >= 3) {
                return d.slice(0, 3);
            }
        }
        return null;
    }
    firstAvailableAfterRelease(e) {
        var t = this;
        var i = Array.from(new Set(e));
        if (
            i.length !== e.length ||
            i.some(function (e) {
                return !t.slots.includes(e);
            })
        ) {
            return -1;
        }
        var n = new Set(i);
        return this.slots.findIndex(function (e) {
            return null === e || (null !== e && n.has(e));
        });
    }
    replaceWithMega(e, t) {
        if (
            3 !== e.length ||
            !t.isMega ||
            'queued' !== t.state ||
            !BlasterController.canCreateMega(e) ||
            e.some(function (e) {
                return e.color !== t.color;
            })
        ) {
            return -1;
        }
        var i = this.firstAvailableAfterRelease(e);
        if (i < 0) {
            return -1;
        }
        var n = [].concat(this.slots);
        e.forEach(function (e) {
            n[n.indexOf(e)] = null;
        });
        n[i] = t;
        this.slots = n;
        e.forEach(function (e) {
            return e.markRemoved();
        });
        t.markDocked(i);
        return i;
    }
    release(e) {
        var t = this;
        var i = e instanceof BlasterController && e.isConnected ? [].concat(e.connectedGroup) : [e];
        if (
            e instanceof BlasterController &&
            e.isConnected &&
            e.connectedGroup.some(function (e) {
                return !e.isExhausted;
            })
        ) {
            return !1;
        }
        var n = i.map(function (e) {
            return t.slots.findIndex(function (t) {
                return t === e;
            });
        });
        return (
            !n.some(function (e) {
                return e < 0;
            }) &&
            (n.forEach(function (e) {
                var i = t.slots[e];
                t.slots[e] = null;
                null == i || i.markRemoved();
            }),
            !0)
        );
    }
    removeAll() {
        var e = Array.from(new Set(this.occupied));
        this.slots = this.slots.map(function () {
            return null;
        });
        e.forEach(function (e) {
            return e.markRemoved();
        });
        return e;
    }
    removeFirstOccupied(e) {
        for (
            var t = this, i = Math.max(0, Math.floor(e)), n = new Set(), a = 0;
            a < this.slots.length && n.size < i;
            a += 1
        ) {
            var o = this.slots[a];
            o &&
                !n.has(o) &&
                (o instanceof BlasterController && o.isConnected ? o.connectedGroup : [o]).forEach(function (e) {
                    t.slots.includes(e) && n.add(e);
                });
        }
        var s = [];
        this.slots.forEach(function (e, i) {
            e && n.has(e) && ((t.slots[i] = null), e.markRemoved(), s.push(e));
        });
        return s;
    }
    clear() {
        this.slots = [];
    }
}
