/*uuid:0d6f174f-ab44-4f33-a8a9-c4eb35d4c5a9,compressedUuid:0d6f1dPq0RPM6ipxOs11MWp*/
function i(e, t) {
    return Number.isFinite(e) ? Math.max(0, Math.floor(e)) : t;
}
/*generateKey:*/
export class Targetable {
    visible = !1;
    destroyed = !1;
    visuallyDestroyed = !1;
    maxHealth = void 0;
    visualHealth = void 0;
    id;
    kind;
    colorType;
    health;
    positions;
    constructor(e, t, n, r, a) {
        this.id = e;
        this.kind = t;
        this.colorType = n;
        this.health = r;
        this.positions = a;
        this.health = i(r, 1);
        this.maxHealth = this.health;
        this.visualHealth = this.health;
    }
    damage(e?) {
        void 0 === e && (e = 1);
        return (
            !!this.destroyed ||
            ((this.health = Math.max(0, this.health - i(e, 0))), (this.destroyed = 0 === this.health), this.destroyed)
        );
    }
    damageVisually(e?) {
        void 0 === e && (e = 1);
        if (this.visuallyDestroyed) {
            return !1;
        }
        var t = this.visualHealth - this.health;
        if (t <= 0) {
            return !1;
        }
        var n = Math.min(t, i(e, 0));
        if (n <= 0) {
            return !1;
        }
        var r = this.visualHealth;
        this.visualHealth = Math.max(this.health, this.visualHealth - n);
        this.onVisualHealthChanged(r, this.visualHealth);
        return 0 === this.visualHealth && ((this.visuallyDestroyed = !0), this.onVisuallyDestroyed(), !0);
    }
    destroyVisually() {
        return this.damageVisually(1);
    }
    reveal() {
        this.destroyed || (this.visible = !0);
    }
    onVisualHealthChanged(e, t) {}
    onVisuallyDestroyed(...args: any[]) {}
}
