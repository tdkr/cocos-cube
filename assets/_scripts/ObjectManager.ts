/*uuid:4f3f4624-564d-4b97-a633-d35c5e939cac,compressedUuid:4f3f4YkVk1Ll6Yz01xek5ys*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { ColorType, parseColorType } from './ColorType';
import { GridManager } from './GridManager';
import {
    IceWrapperBlocker,
    ColorBoxBlocker,
    GiftWrapperBlocker,
    ShrinkingCoverTarget,
    LargeCubeTarget,
    getPlaypenScrewPositions,
    PlaypenBlocker,
    ScrewTarget
} from './SpecialObjectMechanics';
import { Targetable } from './Targetable';
import { WallBlocker } from './WallBlocker';
/*generateKey:*/
export class ObjectManager {
    targetables = [];
    blockers = [];
    walls = [];
    specialObjects = [];
    grid = new GridManager();
    specialDataByTargetId = new Map();
    specialDataByObjectId = new Map();
    targetablesById = new Map();
    specialObjectsById = new Map();
    pendingNewlyRevealedTargetables = new Set();
    constructor() {
        this.targetables = [];
        this.blockers = [];
        this.walls = [];
        this.specialObjects = [];
        this.grid = new GridManager();
        this.specialDataByTargetId = new Map();
        this.specialDataByObjectId = new Map();
        this.targetablesById = new Map();
        this.specialObjectsById = new Map();
        this.pendingNewlyRevealedTargetables = new Set();
    }
    get remainingTargetableCount() {
        return this.targetables.filter(function (e) {
            return !e.destroyed;
        }).length;
    }
    initialize(e) {
        var t = this;
        this.clear();
        e.layerData.forEach(function (e, i) {
            e.voxelPositions.forEach(function (n, a) {
                if (e.colorType === ColorType.None) {
                    var o = new WallBlocker('wall:' + i + ':' + a, n, function (e) {
                        return t.onBlockerDeactivated(e, !0);
                    });
                    t.walls.push(o);
                    return void t.addBlocker(o);
                }
                var s = new Targetable('voxel:' + i + ':' + a, 'Voxel', e.colorType, 1, [n]);
                t.addTargetable(s);
            });
        });
        e.specialObjects.forEach(function (e, i) {
            return t.addSpecialObject(e, i);
        });
        this.recordRevealedTargetables(this.grid.revealExteriorTargetables());
    }
    getTargetable(e) {
        return this.targetablesById.get(e);
    }
    consumeNewlyRevealedTargetables() {
        var e = Array.from(this.pendingNewlyRevealedTargetables);
        this.pendingNewlyRevealedTargetables.clear();
        return e;
    }
    getSpecialObject(e) {
        return this.specialObjectsById.get(e);
    }
    getWall(e) {
        return this.walls.find(function (t) {
            return t.id === e;
        });
    }
    breakWall(e) {
        var t;
        var i;
        return null != (t = null == (i = this.getWall(e)) ? void 0 : i.break()) && t;
    }
    revealAdjacentToWall(e) {
        var t = this.getWall(e);
        return !(
            null == t ||
            !t.active ||
            (this.recordRevealedTargetables(this.grid.revealAdjacentTo(t.positions)), 0)
        );
    }
    damageTarget(e, t) {
        var i;
        var n;
        void 0 === t && (t = 1);
        return null != (i = null == (n = this.targetablesById.get(e)) ? void 0 : n.damage(t)) && i;
    }
    damageTargetVisually(e, t?) {
        void 0 === t && (t = 1);
        var i = this.targetablesById.get(e);
        if (!i) {
            return !1;
        }
        var n = i.damageVisually(t);
        n && (this.grid.remove(i), this.recordRevealedTargetables(this.grid.revealAdjacentTo(i.positions)));
        return n;
    }
    onBlasterLeftQueue() {
        for (var e, i = [], n = createForOfIteratorHelperLoose(this.specialObjects); !(e = n()).done; ) {
            var r = e.value;
            r instanceof IceWrapperBlocker && r.onBlasterLeftQueue() && i.push(r);
        }
        return i;
    }
    onBulletsConsumed(e, i) {
        for (var n, r = [], a = createForOfIteratorHelperLoose(this.specialObjects); !(n = a()).done; ) {
            var o = n.value;
            o instanceof ColorBoxBlocker && o.onBulletsConsumed(e, i) > 0 && r.push(o);
        }
        return r;
    }
    tryReserveGiftCut(e, t) {
        var i = this.specialObjectsById.get(e);
        return i instanceof GiftWrapperBlocker && null !== i.reserveCut(t);
    }
    applyGiftCutVisual(e) {
        var t = this.specialObjectsById.get(e);
        return t instanceof GiftWrapperBlocker && t.applyCutVisually();
    }
    clear() {
        this.targetables.length = 0;
        this.blockers.length = 0;
        this.walls.length = 0;
        this.specialObjects.length = 0;
        this.specialDataByTargetId.clear();
        this.specialDataByObjectId.clear();
        this.targetablesById.clear();
        this.specialObjectsById.clear();
        this.pendingNewlyRevealedTargetables.clear();
        this.grid.clear();
    }
    addTargetable(e) {
        this.targetables.push(e);
        this.targetablesById.set(e.id, e);
        this.grid.add(e);
    }
    addBlocker(e) {
        this.blockers.push(e);
        this.grid.addBlocker(e);
    }
    addSpecialObject(e, i) {
        var n = this;
        var r = 'special:' + i + ':' + e.type;
        var a = (function (e) {
            return e.voxelPositions.length > 0 ? e.voxelPositions : [e.center];
        })(e);
        switch (e.type) {
            case 'LargeCube':
                var o = new LargeCubeTarget(r, 'LargeCube', e.colorType, e.hp, a);
                o.reveal();
                this.registerSpecialTarget(o, e);
                this.recordRevealedTargetables(this.grid.revealAdjacentTo(a));
                break;
            case 'IceWrapper':
                this.registerSpecialBlocker(
                    new IceWrapperBlocker(r, e.hp, a, function (e) {
                        return n.onBlockerDeactivated(e, !0);
                    }),
                    e
                );
                break;
            case 'GiftWrapper':
                this.registerSpecialBlocker(
                    new GiftWrapperBlocker(r, e.hp, a, function (e) {
                        return n.onBlockerDeactivated(e, !0);
                    }),
                    e
                );
                break;
            case 'Playpen':
                this.addPlaypen(r, e, a);
                break;
            case 'ShrinkingCover':
                var d = new ShrinkingCoverTarget(r, e.colorType, e.hp, a, e.size, function (e, i) {
                    for (var r, a = createForOfIteratorHelperLoose(i); !(r = a()).done; ) {
                        var o = r.value;
                        n.grid.removeTargetableAt(e, o);
                    }
                });
                d.reveal();
                this.registerSpecialTarget(d, e);
                this.recordRevealedTargetables(this.grid.revealAdjacentTo(a));
                break;
            case 'ColorBox':
                this.registerSpecialBlocker(
                    new ColorBoxBlocker(r, e.colorType, e.hp, a, function (e) {
                        return n.onBlockerDeactivated(e, !0);
                    }),
                    e
                );
        }
    }
    addPlaypen(e, t, i) {
        var n = this;
        var r = getPlaypenScrewPositions(t);
        var o = r.map(function (t, i) {
            return e + ':screw:' + i;
        });
        var s = new PlaypenBlocker(e, i, o, function (e) {
            return n.onBlockerDeactivated(e, !1);
        });
        this.registerSpecialBlocker(s, t);
        var l = Array.isArray(t.raw.screwColors) ? t.raw.screwColors : [];
        r.forEach(function (e, i) {
            var r = new ScrewTarget(o[i], parseColorType(l[i]), t.hp, [e], function (e) {
                return s.onScrewVisuallyDestroyed(e);
            });
            r.reveal();
            n.registerSpecialTarget(r, t);
        });
        this.recordRevealedTargetables(this.grid.revealAdjacentTo(i));
    }
    registerSpecialTarget(e, t) {
        this.addTargetable(e);
        this.specialObjects.push(e);
        this.specialObjectsById.set(e.id, e);
        this.specialDataByTargetId.set(e.id, t);
        this.specialDataByObjectId.set(e.id, t);
    }
    registerSpecialBlocker(e, t) {
        this.addBlocker(e);
        this.specialObjects.push(e);
        this.specialObjectsById.set(e.id, e);
        this.specialDataByObjectId.set(e.id, t);
    }
    onBlockerDeactivated(e, t) {
        this.grid.removeBlocker(e);
        t && this.recordRevealedTargetables(this.grid.revealAdjacentTo(e.positions));
    }
    recordRevealedTargetables(e) {
        for (var i, n = createForOfIteratorHelperLoose(e); !(i = n()).done; ) {
            var r = i.value;
            this.pendingNewlyRevealedTargetables.add(r);
        }
    }
}
