/*uuid:bd2b90cf-c782-47d3-a079-90eff9a7c473,compressedUuid:bd2b9DPx4JH06B5kO/5p8Rz*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { PLAYER_SAVE_KEY } from './PlayerDataStorage';
export const PASS_EXPERIENCE_PER_WIN = 2;
export const PASS_EXPERIENCE_FIRST_COMPLETED_LEVEL = 1;
export const PASS_CYCLE_DURATION_MS = 12096e5;
export const PASS_MAX_TIER = 30;
export const PASS_MAX_BONUS_COINS = 5e3;
export const PASS_UPGRADE_EXPERIENCE = [
    0, 1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40
];
export const PASS_ABTEST_UPGRADE_EXPERIENCE = [
    0, 10, 10, 20, 20, 20, 20, 30, 30, 30, 30, 30, 30, 30, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40,
    40, 40
];
export const STAMINA_MAX = 5;
export const STAMINA_REGEN_INTERVAL_MS = 9e5;
export const STAMINA_VIDEO_REWARD = 5;
export const STAMINA_FREE_LEVEL_COUNT = 2;
export const STAMINA_INFINITE_15_MINUTES = 15;
export const STAMINA_INFINITE_10_MINUTES = 10;
export const STAMINA_INFINITE_30_MINUTES = 30;
var m = new Set();
var g = {
    levelIndex: 1,
    roundIndex: 1,
    coins: 0,
    stamina: 5,
    staminaRegenStartMs: 0,
    staminaLastObservedAtMs: 0,
    infiniteStaminaUntilMs: 0,
    passProgress: {
        unlocked: !0,
        cycleStartMs: 0,
        level: 0,
        experience: 0,
        bonusCoinsGranted: 0,
        freeClaims: [],
        premiumClaims: []
    },
    inventory: {
        magnet: 0,
        magicWand: 0,
        vacuum: 0
    },
    lastResult: null,
    lastGameplayUnlockLevelShown: 0,
    megaMergeGuideShown: !1,
    passRulesShown: !1,
    completionShareRewardDayKey: ''
};
function v() {
    return Object.assign({}, g, {
        passProgress: b(g.passProgress, !0),
        inventory: Object.assign({}, g.inventory)
    });
}
function y(e) {
    var t = R(e) ? e : {};
    return {
        unlocked: !0,
        cycleStartMs: k(t.cycleStartMs, 0, 0),
        level: Math.min(PASS_MAX_TIER, k(t.level, 0, 0)),
        experience: k(t.experience, 0, 0),
        bonusCoinsGranted: Math.min(PASS_MAX_BONUS_COINS, k(t.bonusCoinsGranted, 0, 0)),
        freeClaims: S(t.freeClaims),
        premiumClaims: S(t.premiumClaims)
    };
}
function b(e, i?) {
    void 0 === i && (i = !1);
    var n = Object.assign({}, e, {
        freeClaims: [].concat(e.freeClaims),
        premiumClaims: [].concat(e.premiumClaims)
    });
    i ||
        Object.defineProperties(n, {
            freeClaims: {
                value: n.freeClaims,
                enumerable: !1
            },
            premiumClaims: {
                value: n.premiumClaims,
                enumerable: !1
            }
        });
    return n;
}
function S(e) {
    return Array.isArray(e)
        ? Array.from(
              new Set(
                  e
                      .filter(function (e) {
                          return Number.isInteger(e);
                      })
                      .map(function (e) {
                          return Math.floor(e);
                      })
                      .filter(function (e) {
                          return e >= 0 && e <= PASS_MAX_TIER;
                      })
              )
          )
        : [];
}
function w(e, t) {
    for (var i, r = !1, a = createForOfIteratorHelperLoose(S(t)); !(i = a()).done; ) {
        var o = i.value;
        e.includes(o) || (e.push(o), (r = !0));
    }
    return r;
}
function P(e) {
    var t = R(e) ? e : {};
    return {
        magnet: k(t.magnet, 0, 0),
        magicWand: k(t.magicWand, 0, 0),
        vacuum: k(t.vacuum, 0, 0)
    };
}
function C(e) {
    var t = new Date(e);
    return t.getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate();
}
function k(e, t, i) {
    return 'number' == typeof e && Number.isFinite(e) ? Math.max(i, Math.floor(e)) : t;
}
function x(e) {
    return 'number' == typeof e && Number.isFinite(e) && e >= 0 ? Math.floor(e) : g.stamina;
}
function M(e) {
    return 'win' === e || 'fail' === e ? e : null;
}
function R(e) {
    return 'object' == typeof e && null !== e;
}
/*generateKey:*/
export class MemoryStorage {
    values = new Map();
    constructor() {
        this.values = new Map();
    }
    getItem(e) {
        var t;
        return null != (t = this.values.get(e)) ? t : null;
    }
    setItem(e, t) {
        this.values.set(e, t);
    }
    removeItem(e) {
        this.values.delete(e);
    }
}
/*generateKey:*/
export class SaveService {
    state = void 0;
    storage;
    passUpgradeExperience;
    constructor(e, t?) {
        void 0 === t && (t = PASS_UPGRADE_EXPERIENCE);
        this.storage = e;
        this.passUpgradeExperience = t;
        this.state = this.load();
    }
    getState() {
        this.settleStamina(Date.now());
        var e = Object.assign({}, this.state, {
            passProgress: b(this.state.passProgress),
            inventory: Object.assign({}, this.state.inventory)
        });
        Object.defineProperties(e, {
            staminaRegenStartMs: {
                value: this.state.staminaRegenStartMs,
                enumerable: !1
            },
            staminaLastObservedAtMs: {
                value: this.state.staminaLastObservedAtMs,
                enumerable: !1
            },
            lastGameplayUnlockLevelShown: {
                value: this.state.lastGameplayUnlockLevelShown,
                enumerable: !1
            },
            completionShareRewardDayKey: {
                value: this.state.completionShareRewardDayKey,
                enumerable: !1
            }
        });
        return e;
    }
    setLevelIndex(e) {
        this.state.levelIndex = Math.max(1, Math.floor(e));
        this.flush();
    }
    addCoins(e) {
        var t = k(this.state.coins, g.coins, 0);
        this.state.coins = Math.max(0, t + Math.floor(e));
        this.flush();
    }
    trySpendCoins(e) {
        var t = Math.max(0, Math.floor(e));
        var i = k(this.state.coins, g.coins, 0);
        return !(i < t || ((this.state.coins = i - t), this.flush(), 0));
    }
    addStamina(e) {
        this.settleStamina(Date.now());
        var t = k(this.state.stamina, g.stamina, 0);
        this.state.stamina = Math.max(0, t + Math.floor(e));
        this.normalizeStaminaClock(Date.now());
        this.flush();
        this.emit();
    }
    addInfiniteStaminaMinutes(e, t?) {
        void 0 === t && (t = Date.now());
        this.settleStamina(t);
        var i = 60 * Math.max(0, Math.floor(e)) * 1e3;
        var n = k(this.state.infiniteStaminaUntilMs, 0, 0);
        this.state.infiniteStaminaUntilMs = Math.max(t, n) + i;
        this.state.staminaLastObservedAtMs = t;
        this.flush();
        this.emit(t);
    }
    getInfiniteStaminaRemainingMs(e?) {
        void 0 === e && (e = Date.now());
        return Math.max(0, k(this.state.infiniteStaminaUntilMs, 0, 0) - e);
    }
    consumeStamina(e?, t?) {
        void 0 === e && (e = 1);
        void 0 === t && (t = Date.now());
        this.settleStamina(t);
        var i = k(this.state.stamina, g.stamina, 0);
        return this.getInfiniteStaminaRemainingMs(t) > 0
            ? i
            : ((this.state.stamina = Math.max(0, i - Math.max(0, Math.floor(e)))),
              this.normalizeStaminaClock(t),
              this.flush(),
              this.emit(t),
              this.state.stamina);
    }
    tryEnterLevel(e, t?) {
        void 0 === t && (t = Date.now());
        return null !== this.enterLevel(e, t);
    }
    enterLevel(e, t?) {
        void 0 === t && (t = Date.now());
        this.settleStamina(t);
        if (!this.canEnterLevel(e, t)) {
            return null;
        }
        var i = Math.max(1, Math.floor(e));
        var n = {
            charged: i > STAMINA_FREE_LEVEL_COUNT && this.getInfiniteStaminaRemainingMs(t) <= 0,
            staminaBefore: this.state.stamina,
            regenStartMsBefore: this.state.staminaRegenStartMs
        };
        return i <= STAMINA_FREE_LEVEL_COUNT || this.getInfiniteStaminaRemainingMs(t) > 0
            ? (this.emit(t), n)
            : ((this.state.stamina -= 1), this.normalizeStaminaClock(t), this.flush(), this.emit(t), n);
    }
    refundCompletedLevelEntry(e, t?) {
        void 0 === t && (t = Date.now());
        e.charged &&
            ((this.state.stamina = Math.max(this.state.stamina, e.staminaBefore)),
            (this.state.staminaRegenStartMs = e.regenStartMsBefore),
            (this.state.staminaLastObservedAtMs = Math.min(t, this.state.staminaLastObservedAtMs || t)),
            this.settleStamina(t),
            this.flush(),
            this.emit(t));
    }
    canEnterLevel(e, t?) {
        void 0 === t && (t = Date.now());
        this.settleStamina(t);
        return this.getInfiniteStaminaRemainingMs(t) > 0 || this.state.stamina > 0;
    }
    getStaminaSnapshot(e?) {
        void 0 === e && (e = Date.now());
        this.settleStamina(e);
        var t = this.getInfiniteStaminaRemainingMs(e);
        var i = k(this.state.stamina, g.stamina, 0);
        return {
            current: i,
            max: STAMINA_MAX,
            regenStartMs: this.state.staminaRegenStartMs,
            infiniteUntilMs: this.state.infiniteStaminaUntilMs,
            mode: t > 0 ? 'infinite' : 'normal',
            regenRemainingMs:
                i < STAMINA_MAX && this.state.staminaRegenStartMs > 0
                    ? Math.max(0, this.state.staminaRegenStartMs + STAMINA_REGEN_INTERVAL_MS - e)
                    : 0,
            infiniteRemainingMs: t
        };
    }
    subscribe(e) {
        var t = this;
        var i = function () {
            t.state = t.load();
            e(t.getState(), t.getStaminaSnapshot());
        };
        m.add(i);
        return function () {
            return m.delete(i);
        };
    }
    refresh(e?) {
        void 0 === e && (e = Date.now());
        this.state = this.load();
        return this.getStaminaSnapshot(e);
    }
    getPassProgress(e?) {
        void 0 === e && (e = Date.now());
        this.ensureCurrentPassCycle(e) && this.flush();
        return b(this.state.passProgress);
    }
    importPassClaims(e, t, i?) {
        void 0 === i && (i = Date.now());
        var n = this.state.passProgress;
        var r = this.ensureCurrentPassCycle(i);
        r = w(n.freeClaims, e) || r;
        (r = w(n.premiumClaims, t) || r) && this.flush();
    }
    removeLegacyPassClaim(e, t, i?) {
        void 0 === i && (i = Date.now());
        var n = this.ensureCurrentPassCycle(i);
        var r = 'free' === t ? this.state.passProgress.freeClaims : this.state.passProgress.premiumClaims;
        var a = r.indexOf(Math.floor(e));
        a >= 0 && (r.splice(a, 1), (n = !0));
        n && this.flush();
    }
    claimPassReward(e, t, i, n) {
        var r;
        var a;
        var o;
        void 0 === n && (n = Date.now());
        var s = this.ensureCurrentPassCycle(n);
        var l = Math.floor(e);
        var c = this.state.passProgress;
        if (!Number.isInteger(e) || l < 0 || l > PASS_MAX_TIER || !c.unlocked || l > c.level) {
            s && this.flush();
            return !1;
        }
        var h = 'free' === t ? c.freeClaims : c.premiumClaims;
        if (h.includes(l)) {
            return !1;
        }
        h.push(l);
        this.state.coins = Math.max(0, this.state.coins + Math.max(0, Math.floor(null != (r = i.coins) ? r : 0)));
        var d = Math.max(0, Math.floor(null != (a = i.stamina) ? a : 0));
        d > 0 && (this.settleStamina(n), (this.state.stamina += d), this.normalizeStaminaClock(n));
        var p = Math.max(0, Math.floor(null != (o = i.infiniteStaminaMinutes) ? o : 0));
        if (p > 0) {
            this.settleStamina(n);
            var f = k(this.state.infiniteStaminaUntilMs, 0, 0);
            this.state.infiniteStaminaUntilMs = Math.max(n, f) + 60 * p * 1e3;
            this.state.staminaLastObservedAtMs = n;
        }
        for (var m = 0, g = Object.keys(null != (v = i.inventory) ? v : {}); m < g.length; m++) {
            var v;
            var y;
            var b;
            var S = g[m];
            var w = Math.max(0, Math.floor(null != (y = null == (b = i.inventory) ? void 0 : b[S]) ? y : 0));
            this.state.inventory[S] = k(this.state.inventory[S], 0, 0) + w;
        }
        this.flush();
        (d > 0 || p > 0) && this.emit(n);
        return !0;
    }
    recordPassLevelCompleted(e, t?) {
        void 0 === t && (t = Date.now());
        var i = this.ensureCurrentPassCycle(t);
        var n = Math.max(1, Math.floor(e));
        var r = this.state.passProgress;
        if (n >= PASS_EXPERIENCE_FIRST_COMPLETED_LEVEL) {
            r.experience += PASS_EXPERIENCE_PER_WIN;
            i = !0;
            for (; r.level < PASS_MAX_TIER; ) {
                var a = this.passUpgradeExperience[r.level + 1];
                if (r.experience < a) {
                    break;
                }
                r.experience -= a;
                r.level += 1;
            }
            if (r.level === PASS_MAX_TIER && r.experience > 0) {
                var l = PASS_MAX_BONUS_COINS - r.bonusCoinsGranted;
                var h = Math.min(l, r.experience);
                this.state.coins += h;
                r.bonusCoinsGranted += h;
                r.experience = 0;
            }
        }
        i && this.flush();
        return b(r);
    }
    addInventory(e, t) {
        var i = k(this.state.inventory[e], 0, 0);
        this.state.inventory[e] = Math.max(0, i + Math.floor(t));
        this.flush();
    }
    tryConsumeInventory(e, t?) {
        void 0 === t && (t = 1);
        var i = Math.max(0, Math.floor(t));
        var n = k(this.state.inventory[e], 0, 0);
        return !(n < i || ((this.state.inventory[e] = n - i), this.flush(), 0));
    }
    canClaimDailyCompletionShareReward(e?) {
        void 0 === e && (e = Date.now());
        return this.state.completionShareRewardDayKey !== C(e);
    }
    claimDailyCompletionShareReward(e?) {
        void 0 === e && (e = Date.now());
        var t = C(e);
        return (
            this.state.completionShareRewardDayKey !== t &&
            ((this.state.completionShareRewardDayKey = t),
            (this.state.inventory.magnet = k(this.state.inventory.magnet, 0, 0) + 1),
            this.flush(),
            !0)
        );
    }
    setLastResult(e) {
        this.state.lastResult = e;
        this.flush();
    }
    hasShownGameplayUnlock(e) {
        return this.state.lastGameplayUnlockLevelShown >= Math.max(0, Math.floor(e));
    }
    markGameplayUnlockShown(e) {
        var t = Math.max(0, Math.floor(e));
        t <= this.state.lastGameplayUnlockLevelShown || ((this.state.lastGameplayUnlockLevelShown = t), this.flush());
    }
    hasShownMegaMergeGuide() {
        return this.state.megaMergeGuideShown;
    }
    markMegaMergeGuideShown() {
        this.state.megaMergeGuideShown || ((this.state.megaMergeGuideShown = !0), this.flush());
    }
    hasShownPassRules() {
        return this.state.passRulesShown;
    }
    markPassRulesShown() {
        this.state.passRulesShown || ((this.state.passRulesShown = !0), this.flush());
    }
    reset() {
        this.state = Object.assign({}, g, {
            passProgress: b(g.passProgress, !0),
            inventory: Object.assign({}, g.inventory)
        });
        this.flush();
        this.emit();
    }
    reload() {
        this.state = this.load();
        this.emit();
    }
    settleStamina(e) {
        var t = k(this.state.staminaLastObservedAtMs, 0, 0);
        var i = k(this.state.staminaRegenStartMs, 0, 0);
        var n = k(this.state.stamina, g.stamina, 0);
        this.state.stamina = n;
        if ((t > 0 && e < t) || i > e) {
            this.state.staminaRegenStartMs = n < STAMINA_MAX ? e : 0;
            this.state.staminaLastObservedAtMs = e;
            this.flush();
            return !0;
        }
        if (n >= STAMINA_MAX) {
            return (
                0 !== this.state.staminaRegenStartMs &&
                ((this.state.staminaRegenStartMs = 0), (this.state.staminaLastObservedAtMs = e), this.flush(), !0)
            );
        }
        var r = i;
        if (r <= 0) {
            this.state.staminaRegenStartMs = e;
            this.state.staminaLastObservedAtMs = e;
            this.flush();
            return !0;
        }
        var a = Math.floor(Math.max(0, e - r) / STAMINA_REGEN_INTERVAL_MS);
        if (a <= 0) {
            return !1;
        }
        var o = Math.min(STAMINA_MAX, n + a);
        this.state.stamina = o;
        this.state.staminaRegenStartMs = o >= STAMINA_MAX ? 0 : r + a * STAMINA_REGEN_INTERVAL_MS;
        this.state.staminaLastObservedAtMs = e;
        this.flush();
        return !0;
    }
    normalizeStaminaClock(e) {
        this.state.stamina >= STAMINA_MAX
            ? (this.state.staminaRegenStartMs = 0)
            : this.state.staminaRegenStartMs <= 0 && (this.state.staminaRegenStartMs = e);
        this.state.staminaLastObservedAtMs = e;
    }
    emit(e?) {
        m.forEach(function (e: any) {
            return e();
        });
    }
    load() {
        var e;
        var t;
        var i = this.storage.getItem(PLAYER_SAVE_KEY);
        if (!i) {
            return v();
        }
        try {
            return {
                levelIndex: k((t = R((e = JSON.parse(i))) ? e : {}).levelIndex, g.levelIndex, 1),
                roundIndex: k(t.roundIndex, g.roundIndex, 1),
                coins: k(t.coins, g.coins, 0),
                stamina: x(t.stamina),
                staminaRegenStartMs: k(t.staminaRegenStartMs, 0, 0),
                staminaLastObservedAtMs: k(t.staminaLastObservedAtMs, 0, 0),
                infiniteStaminaUntilMs: k(t.infiniteStaminaUntilMs, 0, 0),
                passProgress: y(t.passProgress),
                inventory: P(t.inventory),
                lastResult: M(t.lastResult),
                lastGameplayUnlockLevelShown: k(t.lastGameplayUnlockLevelShown, 0, 0),
                megaMergeGuideShown: !0 === t.megaMergeGuideShown,
                passRulesShown: !0 === t.passRulesShown,
                completionShareRewardDayKey:
                    'string' == typeof t.completionShareRewardDayKey ? t.completionShareRewardDayKey : ''
            };
        } catch (e) {
            return v();
        }
    }
    flush() {
        this.storage.setItem(PLAYER_SAVE_KEY, JSON.stringify(this.state));
    }
    ensureCurrentPassCycle(e) {
        var t = this.state.passProgress;
        return t.cycleStartMs <= 0
            ? ((t.cycleStartMs = e), !0)
            : !(
                  e < t.cycleStartMs + PASS_CYCLE_DURATION_MS ||
                  ((t.cycleStartMs = e),
                  (t.level = 0),
                  (t.experience = 0),
                  (t.bonusCoinsGranted = 0),
                  (t.freeClaims = []),
                  (t.premiumClaims = []),
                  0)
              );
    }
}
