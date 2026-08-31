/*uuid:7e2c4419-7071-41f5-885c-c4bb03291172,compressedUuid:7e2c4QZcHFB9YhcxLsDKRFy*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
import {
    PASS_UPGRADE_EXPERIENCE,
    PASS_ABTEST_UPGRADE_EXPERIENCE,
    PASS_CYCLE_DURATION_MS,
    PASS_MAX_TIER
} from './SaveService';
import { HOME_REWARD_SAVE_KEY } from './PlayerDataStorage';
var p = function (e, t) {
    return {
        kind: e,
        amount: t
    };
};
var f = function (...t: any[]) {
    return {
        kind: 'chest',
        amount: 1,
        contents: t
    };
};
var m = [
    {
        tier: 0,
        freeReward: p('infinite-stamina', 15),
        premiumReward: p('infinite-stamina', 30),
        premiumAdsRequired: 2
    },
    {
        tier: 1,
        freeReward: p('magnet', 1),
        premiumReward: p('shuffle', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 2,
        freeReward: p('coins', 50),
        premiumReward: p('coins', 200),
        premiumAdsRequired: 1
    },
    {
        tier: 3,
        freeReward: p('shuffle', 1),
        premiumReward: p('magnet', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 4,
        freeReward: p('coins', 50),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 5,
        freeReward: f(p('infinite-stamina', 15), p('magnet', 1)),
        premiumReward: f(p('infinite-stamina', 30), p('shuffle', 1)),
        premiumAdsRequired: 2
    },
    {
        tier: 6,
        freeReward: p('coins', 50),
        premiumReward: p('coins', 200),
        premiumAdsRequired: 1
    },
    {
        tier: 7,
        freeReward: p('magnet', 1),
        premiumReward: p('magnet', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 8,
        freeReward: p('coins', 100),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 9,
        freeReward: p('infinite-stamina', 15),
        premiumReward: p('infinite-stamina', 30),
        premiumAdsRequired: 2
    },
    {
        tier: 10,
        freeReward: f(p('coins', 100), p('magnet', 1)),
        premiumReward: f(p('coins', 300), p('vacuum', 1), p('shuffle', 1)),
        premiumAdsRequired: 2
    },
    {
        tier: 11,
        freeReward: p('shuffle', 1),
        premiumReward: p('magnet', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 12,
        freeReward: p('coins', 100),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 13,
        freeReward: p('magnet', 1),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 14,
        freeReward: p('coins', 100),
        premiumReward: p('infinite-stamina', 30),
        premiumAdsRequired: 2
    },
    {
        tier: 15,
        freeReward: f(p('infinite-stamina', 15), p('magnet', 1)),
        premiumReward: f(p('coins', 300), p('magnet', 2), p('shuffle', 1)),
        premiumAdsRequired: 2
    },
    {
        tier: 16,
        freeReward: p('shuffle', 1),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 17,
        freeReward: p('coins', 100),
        premiumReward: p('shuffle', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 18,
        freeReward: p('magnet', 1),
        premiumReward: p('infinite-stamina', 30),
        premiumAdsRequired: 2
    },
    {
        tier: 19,
        freeReward: p('infinite-stamina', 15),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 20,
        freeReward: f(p('coins', 100), p('shuffle', 1)),
        premiumReward: f(p('coins', 300), p('magnet', 2), p('shuffle', 1)),
        premiumAdsRequired: 2
    },
    {
        tier: 21,
        freeReward: p('coins', 100),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 22,
        freeReward: p('magnet', 1),
        premiumReward: p('shuffle', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 23,
        freeReward: p('coins', 100),
        premiumReward: p('infinite-stamina', 30),
        premiumAdsRequired: 2
    },
    {
        tier: 24,
        freeReward: p('infinite-stamina', 15),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 25,
        freeReward: f(p('magnet', 1), p('shuffle', 1)),
        premiumReward: f(p('coins', 300), p('magnet', 3), p('shuffle', 2)),
        premiumAdsRequired: 3
    },
    {
        tier: 26,
        freeReward: p('coins', 100),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 27,
        freeReward: p('magnet', 1),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 28,
        freeReward: p('shuffle', 1),
        premiumReward: p('magnet', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 29,
        freeReward: p('infinite-stamina', 15),
        premiumReward: p('shuffle', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 30,
        freeReward: f(p('coins', 300), p('magnet', 1), p('shuffle', 1)),
        premiumReward: f(p('coins', 1e3), p('infinite-stamina', 60), p('magnet', 3), p('shuffle', 3), p('vacuum', 2)),
        premiumAdsRequired: 5
    }
];
var v = [
    {
        tier: 0,
        freeReward: p('stamina', 5),
        premiumReward: p('infinite-stamina', 15),
        premiumAdsRequired: 1
    },
    {
        tier: 1,
        freeReward: p('coins', 30),
        premiumReward: p('shuffle', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 2,
        freeReward: p('magnet', 1),
        premiumReward: p('coins', 200),
        premiumAdsRequired: 1
    },
    {
        tier: 3,
        freeReward: p('coins', 30),
        premiumReward: p('magnet', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 4,
        freeReward: p('shuffle', 1),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 5,
        freeReward: p('stamina', 5),
        premiumReward: f(p('infinite-stamina', 15), p('shuffle', 1)),
        premiumAdsRequired: 2
    },
    {
        tier: 6,
        freeReward: p('coins', 30),
        premiumReward: p('coins', 200),
        premiumAdsRequired: 1
    },
    {
        tier: 7,
        freeReward: p('magnet', 1),
        premiumReward: p('magnet', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 8,
        freeReward: p('coins', 30),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 9,
        freeReward: p('stamina', 5),
        premiumReward: p('infinite-stamina', 15),
        premiumAdsRequired: 1
    },
    {
        tier: 10,
        freeReward: p('magnet', 1),
        premiumReward: f(p('coins', 300), p('vacuum', 1)),
        premiumAdsRequired: 2
    },
    {
        tier: 11,
        freeReward: p('shuffle', 1),
        premiumReward: p('magnet', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 12,
        freeReward: p('coins', 30),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 13,
        freeReward: p('magnet', 1),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 14,
        freeReward: p('coins', 30),
        premiumReward: p('infinite-stamina', 15),
        premiumAdsRequired: 1
    },
    {
        tier: 15,
        freeReward: p('stamina', 5),
        premiumReward: f(p('coins', 300), p('magnet', 1), p('shuffle', 1)),
        premiumAdsRequired: 2
    },
    {
        tier: 16,
        freeReward: p('shuffle', 1),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 17,
        freeReward: p('coins', 30),
        premiumReward: p('shuffle', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 18,
        freeReward: p('magnet', 1),
        premiumReward: p('infinite-stamina', 15),
        premiumAdsRequired: 1
    },
    {
        tier: 19,
        freeReward: p('stamina', 5),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 20,
        freeReward: p('shuffle', 1),
        premiumReward: f(p('coins', 300), p('magnet', 1), p('shuffle', 1)),
        premiumAdsRequired: 2
    },
    {
        tier: 21,
        freeReward: p('coins', 30),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 22,
        freeReward: p('magnet', 1),
        premiumReward: p('shuffle', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 23,
        freeReward: p('coins', 30),
        premiumReward: p('infinite-stamina', 15),
        premiumAdsRequired: 1
    },
    {
        tier: 24,
        freeReward: p('stamina', 5),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 25,
        freeReward: p('shuffle', 1),
        premiumReward: f(p('coins', 300), p('magnet', 2), p('shuffle', 1)),
        premiumAdsRequired: 3
    },
    {
        tier: 26,
        freeReward: p('coins', 30),
        premiumReward: p('vacuum', 1),
        premiumAdsRequired: 1
    },
    {
        tier: 27,
        freeReward: p('magnet', 1),
        premiumReward: p('coins', 300),
        premiumAdsRequired: 1
    },
    {
        tier: 28,
        freeReward: p('shuffle', 1),
        premiumReward: p('magnet', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 29,
        freeReward: p('stamina', 5),
        premiumReward: p('shuffle', 2),
        premiumAdsRequired: 2
    },
    {
        tier: 30,
        freeReward: f(p('magnet', 1), p('shuffle', 1)),
        premiumReward: f(p('coins', 600), p('infinite-stamina', 30), p('magnet', 2), p('shuffle', 2), p('vacuum', 1)),
        premiumAdsRequired: 5
    }
];
function b(e) {
    return 'shuffle' === e ? 'magicWand' : e;
}
function S(e) {
    var t = 0;
    var i = 0;
    var n = 0;
    var r = {
        magnet: 0,
        magicWand: 0,
        vacuum: 0
    };
    (function e(a) {
        var o;
        'chest' === a.kind
            ? null == (o = a.contents) || o.forEach(e)
            : 'coins' === a.kind
              ? (t += a.amount)
              : 'stamina' === a.kind
                ? (i += a.amount)
                : 'infinite-stamina' === a.kind
                  ? (n += a.amount)
                  : (r[b(a.kind)] += a.amount);
    })(e);
    return {
        coins: t,
        stamina: i,
        infiniteStaminaMinutes: n,
        inventory: r
    };
}
function w(e) {
    return {
        completedPlatformRewards: [],
        claimedPlatformRewards: [],
        visitRewardDayKey: R(e),
        shareRewardDayKey: R(e),
        passCycleStartMs: e,
        freePassClaims: [],
        premiumPassClaims: [],
        premiumAdProgress: {},
        tierZeroClaimRepairCompleted: !0
    };
}
function P(e) {
    return Array.isArray(e)
        ? Array.from(
              new Set(
                  e.filter(function (e) {
                      return 'visit' === e || 'favorite' === e || 'desktop' === e || 'share' === e;
                  })
              )
          )
        : [];
}
function C(e) {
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
                          return x(e);
                      })
              )
          )
        : [];
}
function k(e) {
    return T(e)
        ? Object.fromEntries(
              Object.entries(e)
                  .map(function (e) {
                      return [e[0], M(e[1], 0)];
                  })
                  .filter(function (e) {
                      var t = e[0];
                      return x(Number(t));
                  })
          )
        : {};
}
function x(e) {
    return Number.isInteger(e) && e >= 0 && e <= PASS_MAX_TIER;
}
function M(e, t) {
    return 'number' == typeof e && Number.isFinite(e) ? Math.max(0, Math.floor(e)) : t;
}
function R(e) {
    var t = new Date(e);
    return t.getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate();
}
function T(e) {
    return 'object' == typeof e && null !== e;
}
export const HOME_PLATFORM_REWARD_COINS = 300;
/*generateKey:*/
export const PASS_TIER_CONFIG = m.map(function (e) {
    return Object.assign({}, e, {
        upgradeExperience: PASS_UPGRADE_EXPERIENCE[e.tier]
    });
});
/*generateKey:*/
export const ABTEST_PASS_TIER_CONFIG = v.map(function (e) {
    return Object.assign({}, e, {
        upgradeExperience: PASS_ABTEST_UPGRADE_EXPERIENCE[e.tier]
    });
});
export const PASS_TIER_COUNT = PASS_TIER_CONFIG.length;
/*generateKey:*/
export class HomeRewardState {
    persisted = void 0;
    pendingPlatformRewards = new Set();
    pendingPassAds = new Set();
    saveService;
    storage;
    platformActions;
    rewardedAds;
    now;
    passNow;
    passTierConfig;
    constructor(e, t, i, n, r?, a?, o?) {
        void 0 === r && (r = Date.now);
        void 0 === a && (a = r);
        void 0 === o && (o = PASS_TIER_CONFIG);
        this.saveService = e;
        this.storage = t;
        this.platformActions = i;
        this.rewardedAds = n;
        this.now = r;
        this.passNow = a;
        this.passTierConfig = o;
        this.persisted = this.load();
        this.ensureCurrentVisitRewardDay();
        this.ensureCurrentPassCycle();
        this.persisted.tierZeroClaimRepairCompleted ||
            ((this.persisted.tierZeroClaimRepairCompleted = !0),
            this.persisted.freePassClaims.includes(0) &&
                ((this.persisted.freePassClaims = this.persisted.freePassClaims.filter(function (e) {
                    return 0 !== e;
                })),
                this.saveService.removeLegacyPassClaim(0, 'free', this.passNow())),
            this.flush());
        this.saveService.importPassClaims(
            this.persisted.freePassClaims,
            this.persisted.premiumPassClaims,
            this.passNow()
        );
    }
    completePlatformRewardAction = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                if ('visit' !== t) {
                                    e.next = 2;
                                    break;
                                }
                                return e.abrupt('return', !1);
                            case 2:
                                this.ensureCurrentPlatformRewardDay(t);
                                if (!this.isPlatformRewardCompleted(t) && !this.pendingPlatformRewards.has(t)) {
                                    e.next = 4;
                                    break;
                                }
                                return e.abrupt('return', !1);
                            case 4:
                                this.pendingPlatformRewards.add(t);
                                e.prev = 5;
                                e.next = 8;
                                return this.platformActions.completeRewardAction(t);
                            case 8:
                                e.t0 = !!e.sent;
                                if (!e.t0) {
                                    e.next = 11;
                                    break;
                                }
                                e.t0 = this.markPlatformRewardCompleted(t);
                            case 11:
                                return e.abrupt('return', e.t0);
                            case 12:
                                e.prev = 12;
                                this.pendingPlatformRewards.delete(t);
                                return e.finish(12);
                            case 15:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[5, , 12, 15]]
            );
        })
    );
    watchPremiumPassAd = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            var i;
            var r;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                if (x(t)) {
                                    e.next = 2;
                                    break;
                                }
                                return e.abrupt('return', !1);
                            case 2:
                                if (
                                    (i = this.getPassTierState(t)).unlocked &&
                                    !i.premiumClaimed &&
                                    !this.pendingPassAds.has(i.tier)
                                ) {
                                    e.next = 5;
                                    break;
                                }
                                return e.abrupt('return', !1);
                            case 5:
                                this.pendingPassAds.add(i.tier);
                                e.prev = 6;
                                e.next = 9;
                                return this.rewardedAds.show('pass-premium-' + i.tier);
                            case 9:
                                if (e.sent) {
                                    e.next = 11;
                                    break;
                                }
                                return e.abrupt('return', !1);
                            case 11:
                                r = Math.min(i.premiumAdsRequired, i.premiumAdsWatched + 1);
                                return e.abrupt(
                                    'return',
                                    ((this.persisted.premiumAdProgress[String(i.tier)] = r),
                                    r < i.premiumAdsRequired
                                        ? (this.flush(), !1)
                                        : !!this.saveService.claimPassReward(
                                              i.tier,
                                              'premium',
                                              S(i.premiumReward),
                                              this.passNow()
                                          ) &&
                                          (this.persisted.premiumPassClaims.includes(i.tier) ||
                                              (this.persisted.premiumPassClaims.push(i.tier), this.flush()),
                                          !0))
                                );
                            case 13:
                                e.prev = 13;
                                this.pendingPassAds.delete(i.tier);
                                return e.finish(13);
                            case 16:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[6, , 13, 16]]
            );
        })
    );
    get currentPassLevel() {
        return this.saveService.getPassProgress(this.passNow()).level;
    }
    get currentPassExperience() {
        return this.saveService.getPassProgress(this.passNow()).experience;
    }
    get currentPassExperienceRequired() {
        return this.currentPassLevel >= PASS_MAX_TIER
            ? 0
            : this.passTierConfig[this.currentPassLevel + 1].upgradeExperience;
    }
    get isPassUnlocked() {
        return this.saveService.getPassProgress(this.passNow()).unlocked;
    }
    get hasClaimablePassReward() {
        for (var e = 0; e <= this.currentPassLevel; e += 1) {
            var t = this.getPassTierState(e);
            if (t.unlocked && !t.freeClaimed) {
                return !0;
            }
        }
        return !1;
    }
    isPlatformRewardClaimed(e) {
        this.ensureCurrentPlatformRewardDay(e);
        return this.persisted.claimedPlatformRewards.includes(e);
    }
    isPlatformRewardCompleted(e) {
        this.ensureCurrentPlatformRewardDay(e);
        return this.persisted.completedPlatformRewards.includes(e) || this.persisted.claimedPlatformRewards.includes(e);
    }
    isPlatformRewardPending(e) {
        return this.pendingPlatformRewards.has(e);
    }
    isPlatformRewardClaimable(e) {
        return this.isPlatformRewardCompleted(e) && !this.isPlatformRewardClaimed(e);
    }
    markPlatformRewardCompleted(e) {
        return (
            !this.isPlatformRewardCompleted(e) && (this.persisted.completedPlatformRewards.push(e), this.flush(), !0)
        );
    }
    claimPlatformReward(e) {
        this.ensureCurrentPlatformRewardDay(e);
        return !(
            !this.isPlatformRewardCompleted(e) ||
            this.isPlatformRewardClaimed(e) ||
            (this.persisted.claimedPlatformRewards.push(e),
            this.saveService.addCoins(HOME_PLATFORM_REWARD_COINS),
            this.flush(),
            0)
        );
    }
    getPassTierState(e) {
        this.ensureCurrentPassCycle();
        var i = Math.min(PASS_MAX_TIER, Math.max(0, Math.floor(e)));
        var n = this.passTierConfig[i];
        var r = this.saveService.getPassProgress(this.passNow());
        return Object.assign({}, n, {
            unlocked: this.isPassUnlocked && i <= this.currentPassLevel,
            freeClaimed: r.freeClaims.includes(i) || this.persisted.freePassClaims.includes(i),
            premiumClaimed: r.premiumClaims.includes(i) || this.persisted.premiumPassClaims.includes(i),
            premiumAdsWatched: Math.min(n.premiumAdsRequired, M(this.persisted.premiumAdProgress[String(i)], 0))
        });
    }
    getInventoryCount(e) {
        return this.saveService.getState().inventory[b(e)];
    }
    isPremiumPassAdPending(e) {
        return this.pendingPassAds.has(Math.floor(e));
    }
    getVisiblePassTierStart(e?) {
        void 0 === e && (e = 6);
        var t = Math.min(PASS_TIER_COUNT, Math.max(1, Math.floor(e)));
        return Math.min(PASS_TIER_COUNT - t, Math.max(0, this.currentPassLevel - 1));
    }
    getPassRemainingMs() {
        this.ensureCurrentPassCycle();
        var e = this.saveService.getPassProgress(this.passNow());
        return Math.max(0, e.cycleStartMs + PASS_CYCLE_DURATION_MS - this.passNow());
    }
    claimFreePassReward(e) {
        if (!x(e)) {
            return !1;
        }
        var t = this.getPassTierState(e);
        return !(
            !t.unlocked ||
            t.freeClaimed ||
            !this.saveService.claimPassReward(t.tier, 'free', S(t.freeReward), this.passNow()) ||
            (this.persisted.freePassClaims.includes(t.tier) ||
                (this.persisted.freePassClaims.push(t.tier), this.flush()),
            0)
        );
    }
    ensureCurrentPassCycle() {
        var e = this.passNow();
        var t = this.saveService.getPassProgress(e);
        if (this.persisted.passCycleStartMs !== t.cycleStartMs) {
            var i = this.persisted.passCycleStartMs;
            var n = i > 0 && e >= i + PASS_CYCLE_DURATION_MS;
            this.persisted.passCycleStartMs = t.cycleStartMs;
            n &&
                ((this.persisted.freePassClaims = []),
                (this.persisted.premiumPassClaims = []),
                (this.persisted.premiumAdProgress = {}));
            this.flush();
        }
    }
    ensureCurrentShareRewardDay() {
        var e = R(this.now());
        this.persisted.shareRewardDayKey !== e &&
            ((this.persisted.shareRewardDayKey = e),
            (this.persisted.completedPlatformRewards = this.persisted.completedPlatformRewards.filter(function (e) {
                return 'share' !== e;
            })),
            (this.persisted.claimedPlatformRewards = this.persisted.claimedPlatformRewards.filter(function (e) {
                return 'share' !== e;
            })),
            this.flush());
    }
    ensureCurrentVisitRewardDay() {
        var e = R(this.now());
        this.persisted.visitRewardDayKey !== e &&
            ((this.persisted.visitRewardDayKey = e),
            (this.persisted.completedPlatformRewards = this.persisted.completedPlatformRewards.filter(function (e) {
                return 'visit' !== e;
            })),
            (this.persisted.claimedPlatformRewards = this.persisted.claimedPlatformRewards.filter(function (e) {
                return 'visit' !== e;
            })),
            this.flush());
    }
    ensureCurrentPlatformRewardDay(e) {
        'visit' === e ? this.ensureCurrentVisitRewardDay() : 'share' === e && this.ensureCurrentShareRewardDay();
    }
    load() {
        var e;
        var t;
        var i;
        var n;
        var r = this.storage.getItem(HOME_REWARD_SAVE_KEY);
        if (!r) {
            return w(this.now());
        }
        try {
            e = JSON.parse(r);
            t = this.now();
            n = P((i = T(e) ? e : {}).claimedPlatformRewards);
            return {
                completedPlatformRewards: Array.from(new Set([].concat(P(i.completedPlatformRewards), n))),
                claimedPlatformRewards: n,
                visitRewardDayKey: 'string' == typeof i.visitRewardDayKey ? i.visitRewardDayKey : '',
                shareRewardDayKey: 'string' == typeof i.shareRewardDayKey ? i.shareRewardDayKey : R(t),
                passCycleStartMs: M(i.passCycleStartMs, t),
                freePassClaims: C(i.freePassClaims),
                premiumPassClaims: C(i.premiumPassClaims),
                premiumAdProgress: k(i.premiumAdProgress),
                tierZeroClaimRepairCompleted: !0 === i.tierZeroClaimRepairCompleted
            };
        } catch (e) {
            return w(this.now());
        }
    }
    flush() {
        this.storage.setItem(HOME_REWARD_SAVE_KEY, JSON.stringify(this.persisted));
    }
}
