/*uuid:52a01850-e516-49a1-9c93-7d6538c5aaec,compressedUuid:52a01hQ5RZJoZyTfWU4xars*/
/*generateKey:*/
export class Placeable {
    state = 'queued';
    dockIndex = -1;
    _hidden = void 0;
    _iceHp = void 0;
    id;
    type;
    column;
    row;
    pilot;
    chained;
    constructor(e, t, i, n, r, a, o, s) {
        this.id = e;
        this.type = t;
        this.column = i;
        this.row = n;
        this.pilot = o;
        this.chained = s;
        this._hidden = r;
        this._iceHp = Math.max(0, Math.floor(a));
    }
    get hidden() {
        return this._hidden;
    }
    get iceHp() {
        return this._iceHp;
    }
    get isFrontRow() {
        return 'queued' === this.state && 0 === this.row;
    }
    reveal() {
        return !!this._hidden && ((this._hidden = !1), !0);
    }
    damageIce(e?) {
        void 0 === e && (e = 1);
        var t = Math.max(0, Math.floor(e));
        return this._iceHp <= 0 || 0 === t
            ? 'none'
            : ((this._iceHp = Math.max(0, this._iceHp - t)), 0 === this._iceHp ? 'broken' : 'hit');
    }
    markDocked(e) {
        this.reveal();
        this.state = 'docked';
        this.dockIndex = e;
        this.column = -1;
        this.row = -1;
    }
    markUtilityHeld() {
        this.state = 'utility';
        this.dockIndex = -1;
        this.column = -1;
        this.row = -1;
    }
    markResolving() {
        this.state = 'resolving';
    }
    markRemoved() {
        this.state = 'removed';
        this.dockIndex = -1;
        this.column = -1;
        this.row = -1;
    }
}
/*generateKey:*/
export class KeyPlaceable extends Placeable {
    keyState = 'queued';
    targetLockId = null;
    color;
    constructor(t, i, n, r, a, o, s, l, u) {
        super(t, i, n, r, a, o, s, l);
        this.color = u;
    }
    beginUnlock(e) {
        this.targetLockId = e.id;
        this.keyState = 'moving';
        this.markResolving();
    }
    beginUnlocking() {
        'moving' === this.keyState && (this.keyState = 'unlocking');
    }
    completeUnlock() {
        this.keyState = 'consumed';
        this.markRemoved();
    }
    park() {
        this.keyState = 'parked';
        this.markUtilityHeld();
    }
}
/*generateKey:*/
export class LockPlaceable extends Placeable {
    lockState = 'queued';
    color;
    constructor(t, i, n, r, a, o, s, l, u) {
        super(t, i, n, r, a, o, s, l);
        this.color = u;
    }
    beginUnlock() {
        this.lockState = 'unlocking';
        this.markResolving();
    }
    completeUnlock() {
        this.lockState = 'removed';
        this.markRemoved();
    }
}
