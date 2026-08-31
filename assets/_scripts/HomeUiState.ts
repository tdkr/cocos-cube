/*uuid:6970af08-ebc0-447d-be15-da052f3ea62f,compressedUuid:6970a8I68BEfb4V2gUvPqYv*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
import { STAMINA_VIDEO_REWARD, MemoryStorage } from './SaveService';
import { DAILY_STORE_SAVE_KEY } from './PlayerDataStorage';
function c(e) {
    var t = new Date(e);
    return t.getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate();
}
function h(e) {
    var t = new Date(e);
    return new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1).getTime();
}
function d(e) {
    return 'number' == typeof e && Number.isFinite(e) && e > 0 ? e : 0;
}
function p(e) {
    for (var t = [].concat(HOME_STORE_ITEMS), i = []; i.length < 6 && t.length > 0; ) {
        for (
            var n = t.reduce(function (e, t) {
                    return e + t.weight;
                }, 0),
                r = Math.max(0, Math.min(0.999999999, e())) * n,
                a = t.length - 1,
                o = 0;
            o < t.length;
            o += 1
        ) {
            if ((r -= t[o].weight) < 0) {
                a = o;
                break;
            }
        }
        i.push(t[a].id);
        t.splice(a, 1);
    }
    return i;
}
function f(e) {
    return Array.isArray(e)
        ? Array.from(
              new Set(
                  e.filter(function (e) {
                      return Number.isInteger(e);
                  })
              )
          )
        : [];
}
function m(e) {
    if (!g(e)) {
        return {};
    }
    for (var t = {}, i = 0, n = Object.entries(e); i < n.length; i++) {
        var r = n[i];
        var a = r[0];
        var o = r[1];
        Number.isInteger(o) && (o as any) >= 0 && (t[a] = o);
    }
    return t;
}
function g(e) {
    return 'object' == typeof e && null !== e;
}
export const HOME_STORE_ITEMS = [
    {
        id: 1,
        title: '金币',
        icon: 'money',
        rewardKind: 'coins',
        rewardAmount: 300,
        purchaseKind: 'ad',
        adsRequired: 1,
        weight: 4e3
    },
    {
        id: 2,
        title: '体力',
        icon: 'heart',
        rewardKind: 'stamina',
        rewardAmount: STAMINA_VIDEO_REWARD,
        purchaseKind: 'ad',
        adsRequired: 1,
        weight: 1e3
    },
    {
        id: 3,
        title: '任意指',
        icon: 'prop1',
        rewardKind: 'magnet',
        rewardAmount: 1,
        purchaseKind: 'ad',
        adsRequired: 1,
        weight: 1e3
    },
    {
        id: 4,
        title: '随机重排',
        icon: 'prop2',
        rewardKind: 'magicWand',
        rewardAmount: 1,
        purchaseKind: 'ad',
        adsRequired: 1,
        weight: 1e3
    },
    {
        id: 7,
        title: '吸尘器',
        icon: 'prop3',
        rewardKind: 'vacuum',
        rewardAmount: 1,
        purchaseKind: 'ad',
        adsRequired: 1,
        weight: 1e3
    },
    {
        id: 8,
        title: '无限体力',
        icon: 'heart',
        rewardKind: 'infinite-stamina',
        rewardAmount: 15,
        purchaseKind: 'ad',
        adsRequired: 2,
        weight: 500
    },
    {
        id: 10,
        title: '任意指',
        icon: 'prop1',
        rewardKind: 'magnet',
        rewardAmount: 2,
        purchaseKind: 'ad',
        adsRequired: 2,
        weight: 500
    },
    {
        id: 11,
        title: '随机重排',
        icon: 'prop2',
        rewardKind: 'magicWand',
        rewardAmount: 2,
        purchaseKind: 'ad',
        adsRequired: 2,
        weight: 500
    },
    {
        id: 14,
        title: '吸尘器',
        icon: 'prop3',
        rewardKind: 'vacuum',
        rewardAmount: 2,
        purchaseKind: 'ad',
        adsRequired: 2,
        weight: 500
    }
];
export const HOME_JOURNEY_ITEMS = [
    {
        id: 'journey-1',
        title: '上海',
        levelLabel: '第1关',
        state: 'completed'
    },
    {
        id: 'journey-2',
        title: '城市旅程',
        levelLabel: '关卡 5',
        state: 'completed'
    },
    {
        id: 'journey-3',
        title: '城市旅程',
        levelLabel: '关卡 10',
        state: 'current'
    },
    {
        id: 'journey-4',
        title: '城市旅程',
        levelLabel: '关卡 15',
        state: 'locked'
    },
    {
        id: 'journey-5',
        title: '城市旅程',
        levelLabel: '关卡 20',
        state: 'locked'
    }
];
/*generateKey:*/
export class MockRewardedAdService {
    async show(t) {
        return !0;
    }
}
/*generateKey:*/
export class HomeUiState {
    selectedTab = 'home';
    pendingStoreItems = new Set();
    storeRefreshPending = !1;
    recoveryRewardPending = !1;
    persistedStore = void 0;
    saveService;
    rewardedAdService;
    storage;
    now;
    random;
    constructor(e, t, i?, n?, r?) {
        void 0 === i && (i = new MemoryStorage());
        void 0 === n && (n = Date.now);
        void 0 === r && (r = Math.random);
        this.saveService = e;
        this.rewardedAdService = t;
        this.storage = i;
        this.now = n;
        this.random = r;
        this.persistedStore = this.loadDailyStore();
        this.ensureCurrentDailyStore();
    }
    refreshStoreByAd = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                if (!this.storeRefreshPending) {
                                    e.next = 2;
                                    break;
                                }
                                return e.abrupt('return', !1);
                            case 2:
                                this.storeRefreshPending = !0;
                                e.prev = 3;
                                e.next = 6;
                                return this.rewardedAdService.show('daily-store-refresh');
                            case 6:
                                e.t0 = !!e.sent;
                                if (!e.t0) {
                                    e.next = 9;
                                    break;
                                }
                                e.t0 = (this.replaceDailyStore(), !0);
                            case 9:
                                return e.abrupt('return', e.t0);
                            case 10:
                                e.prev = 10;
                                this.storeRefreshPending = !1;
                                return e.finish(10);
                            case 13:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[3, , 10, 13]]
            );
        })
    );
    claimRecoveryReward = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                if (!this.recoveryRewardPending) {
                                    e.next = 2;
                                    break;
                                }
                                return e.abrupt('return', !1);
                            case 2:
                                this.recoveryRewardPending = !0;
                                e.prev = 3;
                                e.next = 6;
                                return this.rewardedAdService.show('stamina-recovery');
                            case 6:
                                e.t0 = !!e.sent;
                                if (!e.t0) {
                                    e.next = 9;
                                    break;
                                }
                                e.t0 = (this.saveService.addStamina(STAMINA_VIDEO_REWARD), !0);
                            case 9:
                                return e.abrupt('return', e.t0);
                            case 10:
                                e.prev = 10;
                                this.recoveryRewardPending = !1;
                                return e.finish(10);
                            case 13:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[3, , 10, 13]]
            );
        })
    );
    claimStoreItem = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            var i;
            var r;
            var a;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                this.ensureCurrentDailyStore();
                                if (
                                    (i = this.storeItems.find(function (e) {
                                        return e.id === t;
                                    })) &&
                                    !this.isStoreItemClaimed(t) &&
                                    !this.pendingStoreItems.has(t)
                                ) {
                                    e.next = 4;
                                    break;
                                }
                                return e.abrupt('return', !1);
                            case 4:
                                this.pendingStoreItems.add(t);
                                e.prev = 5;
                                e.next = 8;
                                return this.rewardedAdService.show('daily-store-' + i.id);
                            case 8:
                                if (e.sent) {
                                    e.next = 10;
                                    break;
                                }
                                return e.abrupt('return', !1);
                            case 10:
                                a = this.getStoreItemAdProgress(i.id) + 1;
                                return e.abrupt(
                                    'return',
                                    ((this.persistedStore.adProgress[String(i.id)] = a),
                                    a < (null != (r = i.adsRequired) ? r : 1)
                                        ? (this.flushDailyStore(), !0)
                                        : (this.grantStoreReward(i),
                                          this.persistedStore.claimedItemIds.push(i.id),
                                          this.flushDailyStore(),
                                          !0))
                                );
                            case 12:
                                e.prev = 12;
                                this.pendingStoreItems.delete(t);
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
    get coins() {
        return this.saveService.getState().coins;
    }
    get storeItems() {
        this.ensureCurrentDailyStore();
        return this.persistedStore.itemIds
            .map(function (e) {
                return HOME_STORE_ITEMS.find(function (t) {
                    return t.id === e;
                });
            })
            .filter(function (e) {
                return Boolean(e);
            });
    }
    get storeDayKey() {
        this.ensureCurrentDailyStore();
        return this.persistedStore.dayKey + ':' + this.persistedStore.refreshAtMs;
    }
    get isRecoveryRewardPending() {
        return this.recoveryRewardPending;
    }
    get isStoreRefreshPending() {
        return this.storeRefreshPending;
    }
    selectTab(e) {
        this.selectedTab = e;
    }
    getStoreRemainingMs() {
        this.ensureCurrentDailyStore();
        return Math.max(0, this.persistedStore.refreshAtMs - this.now());
    }
    isStoreItemPending(e) {
        return this.pendingStoreItems.has(e);
    }
    isStoreItemClaimed(e) {
        this.ensureCurrentDailyStore();
        return this.persistedStore.claimedItemIds.includes(e);
    }
    getStoreItemAdProgress(e) {
        var t;
        this.ensureCurrentDailyStore();
        return Math.max(0, Math.floor(null != (t = this.persistedStore.adProgress[String(e)]) ? t : 0));
    }
    grantStoreReward(e) {
        switch (e.rewardKind) {
            case 'coins':
                return void this.saveService.addCoins(e.rewardAmount);
            case 'stamina':
                return void this.saveService.addStamina(e.rewardAmount);
            case 'infinite-stamina':
                return void this.saveService.addInfiniteStaminaMinutes(e.rewardAmount);
            default:
                this.saveService.addInventory(e.rewardKind, e.rewardAmount);
        }
    }
    ensureCurrentDailyStore() {
        var e;
        var t = this.now();
        var i = c(t);
        var n =
            6 === (e = this.persistedStore.itemIds).length &&
            6 === new Set(e).size &&
            e.every(function (e) {
                return HOME_STORE_ITEMS.some(function (t) {
                    return t.id === e;
                });
            });
        if (2 === this.persistedStore.catalogVersion && n && this.persistedStore.dayKey === i) {
            var r = h(t);
            this.persistedStore.refreshAtMs !== r && ((this.persistedStore.refreshAtMs = r), this.flushDailyStore());
        } else {
            this.replaceDailyStore();
        }
    }
    replaceDailyStore() {
        var e = this.now();
        this.persistedStore = {
            catalogVersion: 2,
            dayKey: c(e),
            refreshAtMs: h(e),
            itemIds: p(this.random),
            claimedItemIds: [],
            adProgress: {}
        };
        this.flushDailyStore();
    }
    loadDailyStore() {
        var e = this.storage.getItem(DAILY_STORE_SAVE_KEY);
        if (e) {
            try {
                var t = JSON.parse(e);
                if (g(t)) {
                    return {
                        catalogVersion: Number.isInteger(t.catalogVersion) ? t.catalogVersion : 0,
                        dayKey: 'string' == typeof t.dayKey ? t.dayKey : '',
                        refreshAtMs: d(t.refreshAtMs),
                        itemIds: f(t.itemIds),
                        claimedItemIds: f(t.claimedItemIds),
                        adProgress: m(t.adProgress)
                    };
                }
            } catch (e) {}
        }
        return {
            catalogVersion: 0,
            dayKey: '',
            refreshAtMs: 0,
            itemIds: [],
            claimedItemIds: [],
            adProgress: {}
        };
    }
    flushDailyStore() {
        this.storage.setItem(DAILY_STORE_SAVE_KEY, JSON.stringify(this.persistedStore));
    }
}
