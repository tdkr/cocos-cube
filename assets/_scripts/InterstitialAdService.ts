/*uuid:606701ef-44c6-4dc0-a7da-7ade29b35d76,compressedUuid:60670HvRMZNwKfaet4ps112*/
import { asyncToGenerator } from './shared.utils';
function a(e) {
    return 'number' == typeof e && Number.isFinite(e) && e >= 0 ? e : 0;
}
/*generateKey:*/
export class InterstitialAdService {
    startedAt = void 0;
    clickCounts = new Map();
    showing = !1;
    enabled;
    storageKeyPrefix;
    storage;
    play;
    now;
    constructor(e, t, i, n, r?) {
        void 0 === r && (r = Date.now);
        this.enabled = e;
        this.storageKeyPrefix = t;
        this.storage = i;
        this.play = n;
        this.now = r;
        this.startedAt = r();
    }
    get storageKey() {
        return this.storageKeyPrefix + '.interstitial.daily';
    }
    runAfterClick(e, t, i) {
        var n;
        var r = this;
        if (!this.enabled || t < e.minLevel) {
            i();
        } else {
            var a = Math.min(e.clicks, (null != (n = this.clickCounts.get(e.placement)) ? n : 0) + 1);
            this.clickCounts.set(e.placement, a);
            a < e.clicks
                ? i()
                : this.tryShow(e.placement).then(function (t) {
                      t && r.clickCounts.set(e.placement, 0);
                      i();
                  });
        }
    }
    tryShowSecondarySurface(e) {
        e < 3 || this.tryShow('home-secondary-surface', 12e4);
    }
    async tryShow(t, i?) {
        var r;
        var a;
        void 0 === i && (i = 6e4);
        r = this.now();
        if (!this.canShow(r, i)) {
            return !1;
        }
        this.showing = !0;
        a = await this.play(t);
        return (a && this.recordDisplay(r), a);
    }
    canShow(e, t) {
        if (!this.enabled || this.showing || e - this.startedAt < 3e4) {
            return !1;
        }
        var i = this.readDailyState(e);
        return i.count < 10 && e - i.lastShownAt >= t;
    }
    recordDisplay(e) {
        var t = this.readDailyState(e);
        this.storage.setItem(
            this.storageKey,
            JSON.stringify({
                day: t.day,
                count: t.count + 1,
                lastShownAt: e
            })
        );
    }
    readDailyState(e) {
        var t;
        var i;
        var n = (t = new Date(e)).getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate();
        try {
            var r = this.storage.getItem(this.storageKey);
            var o = r ? JSON.parse(r) : null;
            if ((null == o ? void 0 : o.day) === n) {
                return {
                    day: n,
                    count: ((i = o.count), 'number' == typeof i && Number.isInteger(i) && i >= 0 ? i : 0),
                    lastShownAt: a(o.lastShownAt)
                };
            }
        } catch (e) {}
        return {
            day: n,
            count: 0,
            lastShownAt: 0
        };
    }
}
