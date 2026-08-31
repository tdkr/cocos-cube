/*uuid:d3bc98fa-2ee8-4ca0-ab83-abc17c6dd67c,compressedUuid:d3bc9j6LuhMoKuDq8F8bdZ8*/
import { BlasterType } from './BlasterType';
import { ColorType } from './ColorType';
import { Placeable } from './Placeable';
/*generateKey:*/
export class BlasterController extends Placeable {
    connectedGroupMembers = void 0;
    chainGroupMembers = void 0;
    chainBreakRemaining = 0;
    secondaryBulletCount = 0;
    chainState = void 0;
    color = void 0;
    secondaryColor = void 0;
    bulletCount;
    connectedBlasterIds;
    chainedBlasterIds;
    isMega;
    constructor(t, i, r, a, o, s, l, u, c, h, d, p?, f?, m?) {
        super(t, i, r, a, o, s, l, u);
        void 0 === p && (p = []);
        void 0 === f && (f = []);
        void 0 === m && (m = !1);
        this.bulletCount = d;
        this.connectedBlasterIds = p;
        this.chainedBlasterIds = f;
        this.isMega = m;
        this.connectedGroupMembers = [this];
        this.chainGroupMembers = [this];
        this.chainState = u || f.length > 0 ? 'locked' : 'broken';
        this.color = 0 !== h ? h : c;
        this.secondaryColor = 0 !== h ? c : 0;
        this.secondaryBulletCount = 0 !== this.secondaryColor ? d : 0;
    }
    static canCreateMega(e?) {
        var t: any[] = Array.from(new Set(e));
        return (
            3 === e.length &&
            3 === t.length &&
            !t.some(function (e: any) {
                return !e.isMegaMergeSourceEligible;
            }) &&
            !t.some(function (e: any) {
                return e.color !== t[0].color;
            }) &&
            t.filter(function (e: any) {
                return e.isMega;
            }).length <= 1
        );
    }
    static createMega(e?, t?) {
        var i: any[] = Array.from(new Set(t));
        return BlasterController.canCreateMega(t)
            ? new BlasterController(
                  e,
                  i[0].type,
                  -1,
                  -1,
                  !1,
                  0,
                  !1,
                  !1,
                  i[0].color,
                  ColorType.None,
                  i.reduce(function (e: any, t: any) {
                      return e + t.bulletCount;
                  }, 0),
                  [],
                  [],
                  !0
              )
            : null;
    }
    get connectedGroup() {
        return this.connectedGroupMembers;
    }
    get chainGroup() {
        return this.chainGroupMembers;
    }
    get chainBreakRemainingSeconds() {
        return this.chainBreakRemaining;
    }
    get isConnected() {
        return this.connectedGroupMembers.length > 1;
    }
    get isExhausted() {
        return this.bulletCount <= 0;
    }
    get isMegaMergeEligible() {
        return !this.isMega && this.isMegaMergeSourceEligible;
    }
    get isMegaMergeSourceEligible() {
        return (
            this.type === BlasterType.Normal &&
            !this.hidden &&
            0 === this.iceHp &&
            !this.pilot &&
            'broken' === this.chainState &&
            !this.isConnected &&
            'broken' === this.chainState &&
            this.secondaryColor === ColorType.None &&
            this.bulletCount > 0
        );
    }
    isPlaceable(e?) {
        void 0 === e && (e = !1);
        return 'queued' === this.state && (e || 0 === this.row) && 0 === this.iceHp && 'broken' === this.chainState;
    }
    setConnectedGroup(e) {
        this.connectedGroupMembers = [].concat(e);
    }
    clearConnectedGroup() {
        this.connectedGroupMembers.forEach(function (e) {
            e.connectedGroupMembers = [e];
        });
    }
    setChainGroup(e) {
        this.chainGroupMembers = [].concat(e);
        (e.length > 1 || this.chained || this.chainedBlasterIds.length > 0) && (this.chainState = 'locked');
    }
    clearChainGroup() {
        this.chainGroupMembers = [this];
        this.chainBreakRemaining = 0;
        this.chainState = 'broken';
    }
    beginChainBreak(e) {
        return (
            'locked' === this.chainState &&
            ((this.chainState = 'breaking'), (this.chainBreakRemaining = Math.max(0, e)), !0)
        );
    }
    tickChainBreak(e) {
        return (
            'breaking' === this.chainState &&
            ((this.chainBreakRemaining = Math.max(0, this.chainBreakRemaining - Math.max(0, e))),
            !(this.chainBreakRemaining > 1e-9 || ((this.chainState = 'broken'), 0)))
        );
    }
    resolveChainBreak() {
        return 'breaking' === this.chainState && ((this.chainBreakRemaining = 0), (this.chainState = 'broken'), !0);
    }
    consumeBullet() {
        return !(this.bulletCount <= 0 || ((this.bulletCount -= 1), 0));
    }
    consumeBulletsExternally(e, t) {
        var i = Math.max(0, Math.floor(t));
        if (0 === i) {
            return 0;
        }
        if (this.color === e) {
            var n = Math.min(this.bulletCount, i);
            this.bulletCount -= n;
            0 === this.bulletCount && this.revealSecondaryColor();
            return n;
        }
        if (this.secondaryColor !== e) {
            return 0;
        }
        var r = Math.min(this.secondaryBulletCount, i);
        this.secondaryBulletCount -= r;
        0 === this.secondaryBulletCount && (this.secondaryColor = ColorType.None);
        return r;
    }
    revealSecondaryColor() {
        return !(
            this.bulletCount > 0 ||
            0 === this.secondaryColor ||
            ((this.color = this.secondaryColor),
            (this.secondaryColor = 0),
            (this.bulletCount = this.secondaryBulletCount),
            (this.secondaryBulletCount = 0),
            0)
        );
    }
    canTarget(e) {
        return !this.hidden && this.bulletCount > 0 && !e.destroyed && e.colorType === this.color;
    }
}
