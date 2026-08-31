/*uuid:8424044e-49c0-41ee-9aa3-48bc910d619f,compressedUuid:84240ROScBB7pqjSLyRDWGf*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { vec3Key } from './VecTypes';
import { GridCell } from './GridCell';
var o = [
    {
        x: -1,
        y: 0,
        z: 0
    },
    {
        x: 1,
        y: 0,
        z: 0
    },
    {
        x: 0,
        y: -1,
        z: 0
    },
    {
        x: 0,
        y: 1,
        z: 0
    },
    {
        x: 0,
        y: 0,
        z: -1
    },
    {
        x: 0,
        y: 0,
        z: 1
    }
];
/*generateKey:*/
export class GridManager {
    cells = new Map();
    revision = 0;
    get occupancyRevision() {
        return this.revision;
    }
    add(e) {
        for (var i, n = createForOfIteratorHelperLoose(e.positions); !(i = n()).done; ) {
            var r = i.value;
            this.getOrCreateCell(r).addTargetable(e);
        }
        this.revision += 1;
    }
    remove(e) {
        for (var i, n = createForOfIteratorHelperLoose(e.positions); !(i = n()).done; ) {
            var r;
            var a = i.value;
            null == (r = this.getCell(a)) || r.removeTargetable(e);
        }
        this.revision += 1;
    }
    removeTargetableAt(e, t) {
        var i;
        null == (i = this.getCell(t)) || i.removeTargetable(e);
        this.revision += 1;
    }
    addBlocker(e) {
        for (var i, n = createForOfIteratorHelperLoose(e.positions); !(i = n()).done; ) {
            var r = i.value;
            this.getOrCreateCell(r).addBlocker(e);
        }
        this.revision += 1;
    }
    removeBlocker(e) {
        for (var i, n = createForOfIteratorHelperLoose(e.positions); !(i = n()).done; ) {
            var r;
            var a = i.value;
            null == (r = this.getCell(a)) || r.removeBlocker(e);
        }
        this.revision += 1;
    }
    getCell(e) {
        return this.cells.get(vec3Key(e));
    }
    getOccupiedCells() {
        var e = [];
        this.cells.forEach(function (t) {
            (0 === t.targetables.length && 0 === t.blockers.length) ||
                e.push({
                    position: t.position,
                    targetables: t.targetables,
                    blockers: t.blockers
                });
        });
        return e;
    }
    revealAdjacentTo(e) {
        for (var i, n = new Set(), r = createForOfIteratorHelperLoose(e); !(i = r()).done; ) {
            for (var a = i.value, s = 0, l = o; s < l.length; s++) {
                for (
                    var u,
                        c = l[s],
                        h = {
                            x: a.x + c.x,
                            y: a.y + c.y,
                            z: a.z + c.z
                        },
                        d = this.getCell(h),
                        p = createForOfIteratorHelperLoose(null != (f = null == d ? void 0 : d.targetables) ? f : []);
                    !(u = p()).done;
                ) {
                    var f;
                    var m = u.value;
                    m.visible || m.destroyed || (m.reveal(), m.visible && n.add(m));
                }
            }
        }
        return Array.from(n);
    }
    findVisibleTargetables() {
        for (var e, i = new Set(), n = createForOfIteratorHelperLoose(this.cells.values()); !(e = n()).done; ) {
            var r = e.value;
            if (!r.blocked) {
                for (var a, o = createForOfIteratorHelperLoose(r.targetables); !(a = o()).done; ) {
                    var s = a.value;
                    s.visible && !s.destroyed && i.add(s);
                }
            }
        }
        return Array.from(i);
    }
    findVisibleTargetable(e) {
        for (var i, n = createForOfIteratorHelperLoose(this.cells.values()); !(i = n()).done; ) {
            var r = i.value;
            if (!r.blocked) {
                for (var a, o = createForOfIteratorHelperLoose(r.targetables); !(a = o()).done; ) {
                    var s = a.value;
                    if (s.visible && !s.destroyed && e(s)) {
                        return s;
                    }
                }
            }
        }
    }
    revealExteriorTargetables() {
        for (
            var e, i = this, n = new Set(), r = [], a = createForOfIteratorHelperLoose(this.cells.values());
            !(e = a()).done;
        ) {
            for (var o, s = e.value, l = createForOfIteratorHelperLoose(s.targetables); !(o = l()).done; ) {
                var u = o.value;
                n.has(u) ||
                    (n.add(u),
                    u.visible ||
                        u.destroyed ||
                        !u.positions.some(function (e) {
                            return i.hasEmptyNeighbor(e);
                        }) ||
                        (u.reveal(), u.visible && r.push(u)));
            }
        }
        return r;
    }
    clear() {
        this.cells.clear();
        this.revision += 1;
    }
    getOrCreateCell(e) {
        var t = vec3Key(e);
        var i = this.cells.get(t);
        i ||
            ((i = new GridCell({
                x: e.x,
                y: e.y,
                z: e.z
            })),
            this.cells.set(t, i));
        return i;
    }
    hasEmptyNeighbor(e) {
        var t = this;
        return o.some(function (i) {
            var n = t.getCell({
                x: e.x + i.x,
                y: e.y + i.y,
                z: e.z + i.z
            });
            return !n || (0 === n.targetables.length && !n.blocked);
        });
    }
}
