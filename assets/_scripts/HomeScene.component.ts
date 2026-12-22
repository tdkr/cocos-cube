/*uuid:07fddbac-af3b-4e29-a571-1d0d7d6c803e,compressedUuid:07fddusrztOKaVxHQ19bIA+*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator, createForOfIteratorHelperLoose } from './shared.utils';
import {
    _decorator,
    Vec3,
    Node,
    Prefab,
    sys,
    director,
    Director,
    instantiate,
    assetManager,
    Sprite,
    isValid,
    Button,
    Tween,
    Graphics,
    tween,
    resources,
    SpriteFrame,
    UITransform,
    Label,
    ScrollView,
    Vec2,
    BlockInputEvents,
    screen,
    Component,
    Color,
    CCString
} from 'cc';
import { MemoryStorage, SaveService, PASS_ABTEST_UPGRADE_EXPERIENCE } from './SaveService';
import {
    prepareCloudPlayerStorage,
    HOME_ROUTE_KEY,
    HOME_ROUTE_TOAST_KEY,
    requestPlayerDataReset,
    flushPlayerStorage
} from './PlayerDataStorage';
import { adService, interstitialAdService } from './AdServiceRuntime';
import { PlatformService } from './PlatformService';
import { isAutoPlayEnabled } from './AutoPlayState';
import { gameAudio } from './GameAudio';
import {
    HomeRewardState,
    HOME_PLATFORM_REWARD_COINS,
    PASS_TIER_COUNT,
    ABTEST_PASS_TIER_CONFIG
} from './HomeRewardState';
import { HomeUiState } from './HomeUiState';
import { computeSafeInsets } from './SafeAreaLayout';
import { SettingsPopupController } from './SettingsPopupController';
import {
    prewarmPopupNode,
    playPopupElementGroups,
    playPopupOpenAnimation,
    setPopupContentScale
} from './PopupOpenAnimation';
import { showGlobalToast } from './GlobalToast';
import { RewardReceivedPopupController } from './RewardReceivedPopupController';
import { ensureSpineWasmLoaded } from './ManagedSpineEffect';
import { initializeSdk } from './SDKInit';
import { PS } from './PS';
import { PlatformKind, EntrySource } from './types';
import { STARTUP_BUNDLES, loadStartupBundle, loadSpriteFrame } from './StartupBundleLoader';
import {
    computeHomeViewportLayout,
    computePassViewportLayout,
    computeCoverScale,
    computeJourneyViewportLayout
} from './HomeViewportLayout';
import { JourneyPageController } from './JourneyPageController';
import { JourneyState, JOURNEY_ABTEST_REWARDS, JOURNEY_DEFAULT_REWARDS } from './JourneyState';
import { StaminaRecoveryPopupController } from './StaminaRecoveryPopupController';
import { HomeGameLoadingTransition } from './HomeGameLoadingTransition';
import { initializeRemoteLevelManifest } from './RemoteLevelManifest';
import { setRemoteLevelSource } from './LevelPath';
var ht = {
    5: 'sprite/box2/spriteFrame',
    10: 'sprite/box5/spriteFrame',
    15: 'sprite/box3/spriteFrame',
    20: 'sprite/box4/spriteFrame',
    25: 'sprite/box6/spriteFrame',
    30: 'sprite/box7/spriteFrame'
};
var dt = {
    money: 180,
    heart: 180,
    prop1: 222,
    prop2: 208,
    prop3: 198
};
var pt = new Vec3(-400, 0, 0);
var ft = new Vec3(400, 0, 0);
var mt = 864e5;
var gt = 'cubeland.debug.pass-time-offset-ms';
var vt = {
    'wx-hcnl2': 'icon3/spriteFrame',
    'wx-ylxc1': 'icon4/spriteFrame'
};
const { ccclass, property, executionOrder } = _decorator;
function yt(...t: any[]) {
    return t.filter(function (e) {
        return null !== e && e.active;
    });
}
function bt(e) {
    if (e < 1e3) {
        return String(e);
    }
    var t = e / 1e3;
    return (Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2)) + 'K';
}
function St(e) {
    e.overflow = Label.Overflow.SHRINK;
    e.enableWrapText = !1;
}
function wt(e) {
    var t = Math.max(0, Math.ceil(e / 1e3));
    return [Math.floor(t / 60), t % 60]
        .map(function (e) {
            return String(e).padStart(2, '0');
        })
        .join(':');
}
function Pt(e) {
    return 'infinite-stamina' === e.kind ? e.amount + '分钟' : 'x' + e.amount;
}
function Ct(e) {
    var t = Number(e.getItem(gt));
    return Number.isSafeInteger(t) && t >= 0 ? t : 0;
}
function kt(e) {
    return 'infinite-stamina' === e.kind ? e.amount + '分钟' : 'x' + e.amount;
}
function xt(e, t) {
    if ('infinite-stamina' === e) {
        return '无限体力' + t + '分钟';
    }
}
function Mt(e) {
    switch (e) {
        case 'coins':
            return 'sprite/money/spriteFrame';
        case 'infinite-stamina':
        case 'stamina':
            return 'sprite/heart/spriteFrame';
        case 'magnet':
            return 'sprite/prop1/spriteFrame';
        case 'magicWand':
        case 'shuffle':
            return 'sprite/prop2/spriteFrame';
        case 'vacuum':
            return 'sprite/prop3/spriteFrame';
        default:
            return null;
    }
}
/*generateKey:*/
@ccclass('HomeScene')
@executionOrder(120)
export class HomeScene extends Component {
    @property(CCString)
    mainSceneName = 'Main';
    @property(Node)
    safeAreaNode = null;
    @property(Prefab)
    homePagePrefab = null;
    @property(Prefab)
    storePagePrefab = null;
    @property(Prefab)
    topStatusPrefab = null;
    @property(Prefab)
    bottomTabBarPrefab = null;
    @property(Node)
    popupLayerNode = null;
    @property(Prefab)
    visitRewardPopupPrefab = null;
    @property(Prefab)
    favoriteRewardPopupPrefab = null;
    @property(Prefab)
    desktopRewardPopupPrefab = null;
    @property(Prefab)
    shareRewardPopupPrefab = null;
    @property(Prefab)
    passPagePrefab = null;
    @property(Prefab)
    storeItemPrefab = null;
    @property(Prefab)
    storeBackgroundLogoPrefab = null;
    @property(Prefab)
    settingsPopupPrefab = null;
    @property(Prefab)
    staminaRecoveryPopupPrefab = null;
    @property(Prefab)
    rewardReceivedPopupPrefab = null;
    playerStorage = new MemoryStorage();
    passTestTimeOffsetMs = 0;
    saveService = new SaveService(this.playerStorage);
    rewardedAds = {
        show: function (e) {
            return new Promise(function (t) {
                adService.showRewarded(
                    e,
                    function () {
                        return t(!0);
                    },
                    function () {
                        return t(!1);
                    }
                );
            });
        }
    };
    platformService = new PlatformService(
        asyncToGenerator(
            regeneratorRuntime().mark(function e() {
                return regeneratorRuntime().wrap(function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                e.next = 2;
                                return PS.platform.share({
                                    index: 0
                                });
                            case 2:
                                return e.abrupt('return', e.sent.ok);
                            case 3:
                            case 'end':
                                return e.stop();
                        }
                    }
                }, e);
            })
        )
    );
    state = new HomeUiState(this.saveService, this.rewardedAds, this.playerStorage);
    rewardState = new HomeRewardState(
        this.saveService,
        this.playerStorage,
        this.platformService,
        this.rewardedAds,
        Date.now,
        () => this.getPassTestNow()
    );
    clickBindings = [];
    storeItemNodes = [];
    storeSpritePaths = new Map();
    storeBackgroundLogoNodes = [];
    staminaHeartSpritePath = '';
    passRows = [];
    passContentBarTransform = null;
    passTopAlignedNodes = [];
    passChestSpritePaths = new Map();
    passChestContentsOverlay = null;
    activePassChestAnchor = null;
    passInfoCloseBottomOffset = 0;
    rewardButtonSlotPositions = [];
    homePageNode = null;
    storePageNode = null;
    journeyPageNode = null;
    topStatusNode = null;
    bottomTabBarNode = null;
    visitRewardPopupNode = null;
    favoriteRewardPopupNode = null;
    desktopRewardPopupNode = null;
    passPageNode = null;
    passScrollView = null;
    settingsPopupNode = null;
    shareRewardPopupNode = null;
    settingsPopup = null;
    staminaRecoveryPopup = null;
    rewardReceivedPopup = null;
    journeyState = null;
    journeyController = null;
    journeyPageLoadPromise = null;
    journeyBackgroundRequestId = 0;
    isJourneyBackgroundRestoreScheduled = !1;
    gameLoadingTransition = null;
    startButtonNode = null;
    startButtonAuthoredScale = null;
    startButtonShineNode = null;
    passRowHeight = 0;
    passRowVisibilityKey = '';
    isLoadingGame = !1;
    autoPlayEntryScheduled = !1;
    viewportLayoutKey = '';
    lastPassCountdownSecond = -1;
    lastStoreCountdownSecond = -1;
    lastStaminaSecond = -1;
    renderedStoreDayKey = '';
    playerDataReady = !1;
    hasDrawnFirstHomeFrame = !1;
    enteredWithJourneyBundleLoaded = !1;
    heldDefaultHomeBackground = null;
    disposePlatformShow = null;
    disposeStaminaSubscription = null;
    preloadDeferredBundles = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            var i;
            var r;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                e.prev = 0;
                                t = 0;
                                i = [
                                    STARTUP_BUNDLES.spineEffects,
                                    STARTUP_BUNDLES.audio,
                                    STARTUP_BUNDLES.extra,
                                    STARTUP_BUNDLES.result
                                ];
                            case 2:
                                if (!(t < i.length)) {
                                    e.next = 11;
                                    break;
                                }
                                r = i[t];
                                e.next = 6;
                                return loadStartupBundle(r);
                            case 6:
                                e.next = 8;
                                return new Promise(function (e) {
                                    return setTimeout(e, 0);
                                });
                            case 8:
                                t++;
                                e.next = 2;
                                break;
                            case 11:
                                e.next = 16;
                                break;
                            case 13:
                                e.prev = 13;
                                e.t0 = e.catch(0);
                                console.warn('[HomeUI] Deferred bundle preload failed', e.t0);
                            case 16:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                null,
                [[0, 13]]
            );
        })
    );
    restoreSelectedJourneyBackground = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            var i;
            var r;
            var a;
            var o;
            var s;
            var l;
            var u;
            var c;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                i = this.journeyState;
                                r = this.findDescendant(this.homePageNode, 'HomeBackground');
                                a = null != (t = null == r ? void 0 : r.getComponent(Sprite)) ? t : null;
                                if (!i || !a) {
                                    e.next = 21;
                                    break;
                                }
                                o = i.rewards.find(function (e) {
                                    return 'city' === e.type && e.id === i.selectedCityId;
                                });
                                if (
                                    !(s = null == o ? void 0 : o.backgroundSpritePath) ||
                                    'sprite/background_2/spriteFrame' === s
                                ) {
                                    e.next = 20;
                                    break;
                                }
                                l = ++this.journeyBackgroundRequestId;
                                e.prev = 5;
                                e.next = 8;
                                return loadStartupBundle(
                                    (function (e) {
                                        var t;
                                        var i = null == (t = e.match(/^city-assets\/([^/]+)\//)) ? void 0 : t[1];
                                        return i ? 'journey-city-' + i : STARTUP_BUNDLES.journey;
                                    })(s)
                                );
                            case 8:
                                u = e.sent;
                                e.next = 11;
                                return new Promise(function (e, t) {
                                    u.load(
                                        (function (e) {
                                            return e.replace(/^city-assets\/[^/]+\//, '');
                                        })(s),
                                        SpriteFrame,
                                        function (i, n) {
                                            !i && n
                                                ? e(n)
                                                : t(null != i ? i : new Error('Journey background load failed: ' + s));
                                        }
                                    );
                                });
                            case 11:
                                c = e.sent;
                                l === this.journeyBackgroundRequestId && isValid(a.node, !0) && (a.spriteFrame = c);
                                e.next = 18;
                                break;
                            case 15:
                                e.prev = 15;
                                e.t0 = e.catch(5);
                                console.warn('[HomeUI] Failed to restore Journey background', e.t0);
                                l === this.journeyBackgroundRequestId &&
                                    isValid(r, !0) &&
                                    this.heldDefaultHomeBackground &&
                                    (a.spriteFrame = this.heldDefaultHomeBackground);
                            case 18:
                                e.next = 21;
                                break;
                            case 20:
                                this.heldDefaultHomeBackground && (a.spriteFrame = this.heldDefaultHomeBackground);
                            case 21:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[5, 15]]
            );
        })
    );
    claimStoreItem = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            var i;
            var r;
            var a;
            var o;
            var s;
            var l;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                a = this.state.storeItems[t];
                                o = null != (i = this.storeItemNodes[t]) ? i : null;
                                s = this.findDescendant(o, 'Claim1');
                                l = null != (r = null == s ? void 0 : s.getComponent(Button)) ? r : null;
                                if (!a) {
                                    e.next = 16;
                                    break;
                                }
                                l && (l.interactable = !1);
                                e.prev = 3;
                                e.next = 6;
                                return this.state.claimStoreItem(a.id);
                            case 6:
                                e.t0 = e.sent;
                                if (!e.t0) {
                                    e.next = 9;
                                    break;
                                }
                                e.t0 = this.state.isStoreItemClaimed(a.id);
                            case 9:
                                e.t1 = e.t0;
                                if (!e.t1) {
                                    e.next = 12;
                                    break;
                                }
                                this.showStoreItemReward(a);
                            case 12:
                                this.refreshCoins();
                            case 13:
                                e.prev = 13;
                                this.refreshStoreItems();
                                return e.finish(13);
                            case 16:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[3, , 13, 16]]
            );
        })
    );
    refreshStoreByAd = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            var i;
            var r;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                (r =
                                    null !=
                                    (t =
                                        null == (i = this.findDescendant(this.storePageNode, 'StoreAdRefreshButton'))
                                            ? void 0
                                            : i.getComponent(Button))
                                        ? t
                                        : null) && (r.interactable = !1);
                                e.prev = 2;
                                e.next = 5;
                                return this.state.refreshStoreByAd();
                            case 5:
                                e.prev = 5;
                                r && (r.interactable = !this.state.isStoreRefreshPending);
                                this.lastStoreCountdownSecond = -1;
                                this.renderedStoreDayKey = '';
                                this.refreshStoreItems();
                                return e.finish(5);
                            case 8:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[2, , 5, 8]]
            );
        })
    );
    recoverStaminaByAd = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            var i;
            var r;
            var a;
            var o;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                null == (t = this.staminaRecoveryPopup) || t.setAdPending(!0);
                                e.prev = 1;
                                e.next = 4;
                                return this.rewardedAds.show('stamina-recovery');
                            case 4:
                                if (e.sent) {
                                    e.next = 6;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    void showGlobalToast(
                                        '请完整观看广告',
                                        null != (a = this.safeAreaNode) ? a : this.node
                                    )
                                );
                            case 6:
                                this.saveService.addStamina(5);
                                this.refreshCoins();
                                this.closePopup(
                                    null != (i = null == (r = this.staminaRecoveryPopup) ? void 0 : r.node) ? i : null
                                );
                            case 7:
                                e.prev = 7;
                                null == (o = this.staminaRecoveryPopup) || o.setAdPending(!1);
                                return e.finish(7);
                            case 10:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[1, , 7, 10]]
            );
        })
    );
    clearPlayerDataForDebug = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                e.prev = 0;
                                e.next = 3;
                                return requestPlayerDataReset(PS.cloud);
                            case 3:
                                e.next = 5;
                                return PS.platform.exitGame();
                            case 5:
                                !1 === (t = e.sent).ok &&
                                    (console.warn('[HomeUI] Mini-game exit failed.', t.message),
                                    director.loadScene('Loading'));
                                e.next = 12;
                                break;
                            case 9:
                                e.prev = 9;
                                e.t0 = e.catch(0);
                                console.warn(
                                    '[HomeUI] Remote player data clear failed; pending changes will retry.',
                                    e.t0
                                );
                            case 12:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                null,
                [[0, 9]]
            );
        })
    );
    completePlatformRewardAction = asyncToGenerator(
        regeneratorRuntime().mark(function e(t, i, r, a) {
            var o;
            var s;
            var l;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                (s =
                                    null == (o = this.findDescendant(i, r + 'ActionButton'))
                                        ? void 0
                                        : o.getComponent(Button)) && (s.interactable = !1);
                                e.prev = 2;
                                l = !1;
                                if ('visit' !== t) {
                                    e.next = 15;
                                    break;
                                }
                                e.next = 7;
                                return this.platformService.completeRewardAction(t);
                            case 7:
                                e.t0 = e.sent;
                                if (!e.t0) {
                                    e.next = 10;
                                    break;
                                }
                                e.t0 = 'web' === this.platformService.getPlatformName();
                            case 10:
                                e.t1 = e.t0;
                                if (!e.t1) {
                                    e.next = 13;
                                    break;
                                }
                                l = this.rewardState.markPlatformRewardCompleted(t);
                            case 13:
                                e.next = 18;
                                break;
                            case 15:
                                e.next = 17;
                                return this.rewardState.completePlatformRewardAction(t);
                            case 17:
                                l = e.sent;
                            case 18:
                                l && a && this.rewardState.claimPlatformReward(t);
                                this.refreshCoins();
                                this.refreshPlatformRewardPopup(t, i, r);
                                this.refreshHomeRewardRedDots();
                            case 19:
                                e.prev = 19;
                                s && !this.rewardState.isPlatformRewardCompleted(t) && (s.interactable = !0);
                                return e.finish(19);
                            case 22:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[2, , 19, 22]]
            );
        })
    );
    claimPremiumPassRow = asyncToGenerator(
        regeneratorRuntime().mark(function e(t, i) {
            var r;
            var a;
            var o;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                (a =
                                    null == (r = this.findDescendant(t, 'PassPremiumClaim1'))
                                        ? void 0
                                        : r.getComponent(Button)) && (a.interactable = !1);
                                o = this.rewardState.getPassTierState(i).premiumReward;
                                e.next = 5;
                                return this.rewardState.watchPremiumPassAd(i);
                            case 5:
                                if (!e.sent) {
                                    e.next = 16;
                                    break;
                                }
                                this.refreshPass();
                                e.prev = 7;
                                e.next = 10;
                                return flushPlayerStorage(this.playerStorage);
                            case 10:
                                e.next = 15;
                                break;
                            case 12:
                                e.prev = 12;
                                e.t0 = e.catch(7);
                                console.warn('[Pass] Immediate player data save failed', e.t0);
                            case 15:
                                this.showPassReward(o);
                            case 16:
                                this.refreshPass();
                            case 17:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[7, 12]]
            );
        })
    );
    getPassTestNow() {
        return Date.now() + this.passTestTimeOffsetMs;
    }
    onFirstHomeFrameDrawn() {
        var e;
        this.hasDrawnFirstHomeFrame = !0;
        this.playerDataReady && !this.enteredWithJourneyBundleLoaded && this.scheduleJourneyBackgroundRestore();
        null == (e = this.settingsPopup) || e.preloadAssets();
        for (
            var i = 0,
                n = [
                    this.settingsPopupNode,
                    this.visitRewardPopupNode,
                    this.favoriteRewardPopupNode,
                    this.desktopRewardPopupNode,
                    this.shareRewardPopupNode,
                    this.passPageNode
                ];
            i < n.length;
            i++
        ) {
            prewarmPopupNode(n[i]);
        }
        this.preloadDeferredBundles();
    }
    onTestJumpToLevel(e) {
        this.saveService.setLevelIndex(e);
        this.refreshStartLevel();
    }
    onTestAddCoins(e) {
        this.saveService.addCoins(e);
        this.refreshCoins();
        this.refreshStoreItems();
    }
    onTestAdvancePassTime(e) {
        this.passTestTimeOffsetMs += Math.max(0, Math.floor(e)) * mt;
        sys.localStorage.setItem(gt, String(this.passTestTimeOffsetMs));
        this.rewardState.getPassRemainingMs();
        this.refreshPass();
    }
    onTestClearData() {
        this.passTestTimeOffsetMs = 0;
        sys.localStorage.removeItem(gt);
        this.clearPlayerDataForDebug();
    }
    onLoad() {
        var e = this;
        this.createHomeUi();
        this.safeAreaNode && (this.gameLoadingTransition = new HomeGameLoadingTransition(this.safeAreaNode));
        this.createSettingsPopup();
        this.bindButton(this.topStatusNode, 'SettingButton', function () {
            return e.openSettings();
        });
        this.setupStartButtonShine();
        gameAudio.attach(this.node);
        gameAudio.preloadUiAudio();
        gameAudio.playHomeMusic();
        director.once(Director.EVENT_AFTER_DRAW, this.onFirstHomeFrameDrawn, this);
        this.initializePlayerData();
    }
    createHomeUi() {
        for (
            var e,
                t,
                i,
                n,
                r,
                a,
                o,
                s,
                l,
                u = this.findDescendant(this.safeAreaNode, 'PageLayer'),
                h = [
                    ['HomePage', this.homePagePrefab, u, !0, new Vec3()],
                    ['StorePage', this.storePagePrefab, u, !1, new Vec3()],
                    ['TopStatus', this.topStatusPrefab, this.safeAreaNode, !0, new Vec3()],
                    ['BottomTabBar', this.bottomTabBarPrefab, this.safeAreaNode, !0, new Vec3(0, -903.5)],
                    ['VisitRewardPopup', this.visitRewardPopupPrefab, this.popupLayerNode, !1, new Vec3()],
                    ['FavoriteRewardPopup', this.favoriteRewardPopupPrefab, this.popupLayerNode, !1, new Vec3()],
                    ['DesktopRewardPopup', this.desktopRewardPopupPrefab, this.popupLayerNode, !1, new Vec3()]
                ],
                d = new Map(),
                p = 0,
                f = h;
            p < f.length;
            p++
        ) {
            var m = f[p];
            var b = m[0];
            var S = m[1];
            var w = m[2];
            var P = m[3];
            var C = m[4];
            if (S && w) {
                var k = instantiate(S);
                k.active = P;
                k.setPosition(C);
                w.addChild(k);
                d.set(b, k);
            } else {
                console.error('[HomeUI] ' + b + ' prefab or parent is not bound in Home.scene');
            }
        }
        this.homePageNode = null != (e = d.get('HomePage')) ? e : null;
        this.storePageNode = null != (t = d.get('StorePage')) ? t : null;
        this.topStatusNode = null != (i = d.get('TopStatus')) ? i : null;
        this.bottomTabBarNode = null != (n = d.get('BottomTabBar')) ? n : null;
        this.visitRewardPopupNode = null != (r = d.get('VisitRewardPopup')) ? r : null;
        this.favoriteRewardPopupNode = null != (a = d.get('FavoriteRewardPopup')) ? a : null;
        this.desktopRewardPopupNode = null != (o = d.get('DesktopRewardPopup')) ? o : null;
        this.enteredWithJourneyBundleLoaded = null !== assetManager.getBundle(STARTUP_BUNDLES.journey);
        if (this.enteredWithJourneyBundleLoaded) {
            var x;
            var M;
            var R =
                null !=
                (x =
                    null == (M = this.findDescendant(this.homePageNode, 'HomeBackground'))
                        ? void 0
                        : M.getComponent(Sprite))
                    ? x
                    : null;
            R && ((this.heldDefaultHomeBackground = R.spriteFrame), (R.spriteFrame = null));
        }
        this.setupStoreBackgroundLogos();
        this.topStatusNode &&
            (null == (s = this.popupLayerNode) ? void 0 : s.parent) === this.safeAreaNode &&
            this.topStatusNode.setSiblingIndex(this.popupLayerNode.getSiblingIndex());
        this.bottomTabBarNode &&
            (null == (l = this.popupLayerNode) ? void 0 : l.parent) === this.safeAreaNode &&
            this.bottomTabBarNode.setSiblingIndex(this.popupLayerNode.getSiblingIndex());
    }
    async initializePlayerData() {
        var t;
        var i;
        var r;
        var a;
        var o;
        var s;
        var l;
        var u;
        i = this;
        await initializeSdk();
        await PS.seeg.getAbTest();
        this.playerStorage = prepareCloudPlayerStorage(PS.cloud) as any;
        isValid(this.node, !0) &&
            (this.applyVisitRewardVariantVisibility(),
            this.applyBilibiliVisitRewardArtwork(),
            this.applyFavoriteRewardVariantIcon(),
            (this.saveService = new SaveService(
                this.playerStorage,
                PS.seeg.usesTestGroupFeatures ? PASS_ABTEST_UPGRADE_EXPERIENCE : void 0
            )),
            null == (t = this.disposeStaminaSubscription) || t.call(this),
            (this.disposeStaminaSubscription = this.saveService.subscribe(function () {
                i.refreshCoins();
            })),
            (this.state = new HomeUiState(this.saveService, this.rewardedAds, this.playerStorage)),
            (this.rewardState = new HomeRewardState(
                this.saveService,
                this.playerStorage,
                this.platformService,
                this.rewardedAds,
                Date.now,
                () => this.getPassTestNow(),
                PS.seeg.usesTestGroupFeatures ? ABTEST_PASS_TIER_CONFIG : void 0
            )),
            (this.journeyState = new JourneyState(
                this.saveService,
                this.playerStorage,
                PS.seeg.usesTestGroupFeatures ? JOURNEY_ABTEST_REWARDS : JOURNEY_DEFAULT_REWARDS
            )),
            this.createStaminaRecoveryPopup(),
            this.createRewardReceivedPopup(),
            this.bindDouyinVisitRewardLifecycle(),
            this.createShareRewardPopup(),
            this.createPassPage(),
            this.createStoreItems(),
            this.applyViewportLayout(!0),
            this.refreshStartLevel(),
            this.bindButton(this.homePageNode, 'StartButton', function () {
                return i.openGame();
            }),
            this.bindButton(this.homePageNode, 'RewardButton1', function () {
                return i.openPass();
            }),
            this.bindButton(this.homePageNode, 'RewardButton2', function () {
                return i.openPlatformReward('visit');
            }),
            this.bindButton(this.homePageNode, 'RewardButton3', function () {
                return i.openPlatformReward('favorite');
            }),
            this.bindButton(this.homePageNode, 'RewardButton4', function () {
                return i.openPlatformReward('desktop');
            }),
            this.bindButton(this.homePageNode, 'RewardButton5', function () {
                i.openShareReward();
            }),
            this.bindButton(this.bottomTabBarNode, 'StoreTab', function () {
                return i.selectTab('store');
            }),
            this.bindButton(this.bottomTabBarNode, 'HomeTab', function () {
                return i.selectTab('home');
            }),
            this.bindButton(this.bottomTabBarNode, 'JourneyTab', function () {
                return i.selectTab('journey');
            }),
            this.bindButton(this.storePageNode, 'StoreAdRefreshButton', function () {
                i.refreshStoreByAd();
            }),
            this.bindButton(this.topStatusNode, 'HeartIcon', function () {
                return i.onStaminaIconClicked();
            }),
            this.bindButton(this.topStatusNode, 'CoinPill', function () {
                return i.selectTab('store');
            }),
            this.bindButton(this.topStatusNode, 'TestPanelButton', function () {
                return i.openTestPanel();
            }),
            this.bindPlatformRewardPopup(this.visitRewardPopupNode, 'visit', 'Visit'),
            this.bindPlatformRewardPopup(this.favoriteRewardPopupNode, 'favorite', 'Favorite'),
            this.bindPlatformRewardPopup(this.desktopRewardPopupNode, 'desktop', 'Desktop'),
            this.bindPlatformRewardPopup(this.shareRewardPopupNode, 'share', 'Share'),
            this.bindButton(this.passPageNode, 'PassCloseButton', function () {
                return i.closePopup(i.passPageNode);
            }),
            this.bindButton(this.passPageNode, 'InfoButton', function () {
                return i.showPassInfo();
            }),
            this.bindButton(this.passPageNode, 'PassInfoCloseButton', function () {
                return i.hidePassInfo();
            }),
            this.applyPlatformRewardVisibility(),
            this.closeAllPopups(),
            this.refreshCoins(),
            this.refreshPassCountdown(),
            this.refreshHomeRewardRedDots(),
            this.selectTab('home', !1),
            'store' === (s = sys.localStorage.getItem(HOME_ROUTE_KEY))
                ? (sys.localStorage.removeItem(HOME_ROUTE_KEY),
                  this.selectTab('store', !1),
                  (u = sys.localStorage.getItem(HOME_ROUTE_TOAST_KEY)) &&
                      (sys.localStorage.removeItem(HOME_ROUTE_TOAST_KEY),
                      showGlobalToast(u, null != (l = this.safeAreaNode) ? l : this.node)))
                : 'stamina' === s &&
                  (sys.localStorage.removeItem(HOME_ROUTE_KEY),
                  sys.localStorage.removeItem(HOME_ROUTE_TOAST_KEY),
                  this.openStaminaRecoveryPopup()),
            (this.playerDataReady = !0),
            this.scheduleAutoPlayEntry(),
            this.enteredWithJourneyBundleLoaded
                ? this.restoreSelectedJourneyBackground()
                : this.hasDrawnFirstHomeFrame && this.scheduleJourneyBackgroundRestore());
    }
    update(e) {
        var t;
        var i;
        this.updateStoreBackgroundLogos(e);
        if (this.playerDataReady) {
            this.applyViewportLayout(!1);
            var n = Math.floor(this.rewardState.getPassRemainingMs() / 1e3);
            if (n !== this.lastPassCountdownSecond) {
                var r;
                var a = this.lastPassCountdownSecond >= 0 && n > this.lastPassCountdownSecond;
                this.lastPassCountdownSecond = n;
                this.refreshPassCountdown();
                a && null != (r = this.passPageNode) && r.active && this.refreshPass();
            }
            var o = Math.floor(Date.now() / 1e3);
            o !== this.lastStaminaSecond &&
                ((this.lastStaminaSecond = o), this.saveService.refresh(), this.refreshCoins());
            if (null != (t = this.storePageNode) && t.active) {
                var s = Math.floor(this.state.getStoreRemainingMs() / 1e3);
                (s === this.lastStoreCountdownSecond && this.renderedStoreDayKey === this.state.storeDayKey) ||
                    ((this.lastStoreCountdownSecond = s), this.refreshStoreItems());
            }
            null != (i = this.passPageNode) &&
                i.active &&
                (this.updatePassRowVisibility(), this.updatePassChestContentsPosition());
        }
    }
    onDestroy() {
        var e;
        var t;
        var i;
        var n;
        var r;
        var a;
        var o;
        director.off(Director.EVENT_AFTER_DRAW, this.onFirstHomeFrameDrawn, this);
        null == (e = this.disposePlatformShow) || e.call(this);
        this.disposePlatformShow = null;
        null == (t = this.disposeStaminaSubscription) || t.call(this);
        this.disposeStaminaSubscription = null;
        null == (i = this.journeyController) || i.destroy();
        this.journeyController = null;
        null == (n = this.settingsPopup) || n.destroy();
        this.settingsPopup = null;
        null == (r = this.staminaRecoveryPopup) || r.destroy();
        this.staminaRecoveryPopup = null;
        null == (a = this.rewardReceivedPopup) || a.destroy();
        this.rewardReceivedPopup = null;
        null == (o = this.gameLoadingTransition) || o.destroy();
        this.gameLoadingTransition = null;
        for (var l, u = createForOfIteratorHelperLoose(this.clickBindings); !(l = u()).done; ) {
            var c = l.value;
            isValid(c.node, !0) && c.node.off(Button.EventType.CLICK, c.callback, this);
        }
        this.clickBindings.length = 0;
        this.storeItemNodes.length = 0;
        this.storeSpritePaths.clear();
        this.startButtonShineNode &&
            (Tween.stopAllByTarget(this.startButtonShineNode), (this.startButtonShineNode = null));
        this.startButtonNode &&
            (Tween.stopAllByTarget(this.startButtonNode),
            (this.startButtonNode = null),
            (this.startButtonAuthoredScale = null));
        for (var h = 0, d = ['StoreTab', 'HomeTab', 'JourneyTab']; h < d.length; h++) {
            var p = d[h];
            var g = this.findDescendant(this.bottomTabBarNode, p + 'Icon');
            g && Tween.stopAllByTarget(g);
        }
    }
    setupStartButtonShine() {
        var e;
        var t = this.findDescendant(this.homePageNode, 'StartButton');
        var i = this.findDescendant(this.homePageNode, 'StartButtonShine');
        var n = null != (e = null == i ? void 0 : i.getComponent(Graphics)) ? e : null;
        if (t && i && n) {
            n.clear();
            var r = function (e, t, i) {
                n.fillColor = new Color(255, 255, 255, i);
                n.moveTo(e - 55, -130);
                n.lineTo(t - 55, -130);
                n.lineTo(t + 55, 130);
                n.lineTo(e + 55, 130);
                n.close();
                n.fill();
            };
            r(-90, 90, 42);
            r(-38, 38, 78);
            this.startButtonNode = t;
            this.startButtonAuthoredScale = t.scale.clone();
            this.startButtonShineNode = i;
            Tween.stopAllByTarget(t);
            Tween.stopAllByTarget(i);
            this.playStartButtonPulse();
            this.playStartButtonShine();
        } else {
            console.warn('[HomeUI] Start button shine artwork is incomplete');
        }
    }
    playStartButtonPulse() {
        var e = this;
        var t = this.startButtonNode;
        var i = this.startButtonAuthoredScale;
        if (t && i && isValid(t, !0)) {
            t.setScale(i);
            var n = new Vec3(1.1 * i.x, 1.1 * i.y, i.z);
            tween(t)
                .to(
                    0.25,
                    {
                        scale: n
                    },
                    {
                        easing: 'sineOut'
                    }
                )
                .to(
                    0.25,
                    {
                        scale: i.clone()
                    },
                    {
                        easing: 'sineIn'
                    }
                )
                .delay(1.2)
                .call(function () {
                    return e.playStartButtonPulse();
                })
                .start();
        }
    }
    playStartButtonShine() {
        var e = this;
        var t = this.startButtonShineNode;
        t &&
            isValid(t, !0) &&
            (t.setPosition(pt),
            tween(t)
                .delay(0.25)
                .to(
                    0.9,
                    {
                        position: ft.clone()
                    },
                    {
                        easing: 'sineInOut'
                    }
                )
                .delay(1.6)
                .call(function () {
                    return e.playStartButtonShine();
                })
                .start());
    }
    bindButton(e, t, i) {
        var n = this.findDescendant(e, t);
        if (n) {
            if (n.getComponent(Button)) {
                var r = function () {
                    gameAudio.playUiSoundForName(t);
                    i();
                };
                n.on(Button.EventType.CLICK, r, this);
                this.clickBindings.push({
                    node: n,
                    callback: r
                });
            } else {
                console.warn('[HomeUI] Authored node has no Button component: ' + t);
            }
        } else {
            console.warn('[HomeUI] Missing authored node: ' + t);
        }
    }
    selectTab(e, t) {
        var i = this;
        void 0 === t && (t = !0);
        if ('journey' !== e || this.journeyController) {
            this.state.selectTab(e);
            ('store' !== e && 'journey' !== e) ||
                interstitialAdService.tryShowSecondarySurface(this.saveService.getState().levelIndex);
            'store' === e && this.refreshStoreItems();
            for (
                var n,
                    r,
                    a = {
                        store: this.storePageNode,
                        home: this.homePageNode,
                        journey: this.journeyPageNode
                    },
                    o = {
                        store: 'StoreTab',
                        home: 'HomeTab',
                        journey: 'JourneyTab'
                    },
                    s = 0,
                    l = Object.keys(a);
                s < l.length;
                s++
            ) {
                var u = l[s];
                var h = u === e;
                a[u] && (a[u].active = h);
                var d = this.findDescendant(this.bottomTabBarNode, o[u]);
                var p = this.findDescendant(d, o[u] + 'Selected');
                var f = this.findDescendant(d, o[u] + 'Icon');
                var m = this.findDescendant(d, o[u] + 'Text');
                p && (p.active = h);
                m && (m.active = h);
                if (f) {
                    Tween.stopAllByTarget(f);
                    f.setPosition(f.position.x, h ? 50 : 0, f.position.z);
                    var g = h ? 0.69 : 0.58;
                    var v = new Vec3(g, g, 1);
                    t
                        ? tween(f)
                              .to(0.18, {
                                  scale: v
                              })
                              .start()
                        : f.setScale(v);
                }
            }
            'journey' === e
                ? null == (n = this.journeyController) || n.show()
                : null == (r = this.journeyController) || r.hide();
        } else {
            this.ensureJourneyPage()
                .then(function () {
                    i.journeyController && i.selectTab(e, t);
                })
                .catch(function () {});
        }
    }
    createJourneyPage(e, t) {
        var i = this;
        if (!this.journeyPageNode || !this.journeyState) {
            throw new Error('[HomeUI] Journey page dependencies are unavailable');
        }
        this.journeyController = new JourneyPageController({
            pageNode: this.journeyPageNode,
            rewardPrefab: e,
            cityPrefab: t,
            state: this.journeyState,
            homeBackgroundNode: this.findDescendant(this.homePageNode, 'HomeBackground'),
            scheduleAfter: function (e, t) {
                return i.scheduleOnce(e, t);
            },
            onCoinsChanged: function () {
                return i.refreshCoins();
            },
            onItemRewardReceived: function (e) {
                var t;
                e.iconSpritePath &&
                    (null == (t = i.rewardReceivedPopup) ||
                        t.show({
                            iconSpritePath: e.iconSpritePath,
                            amount: e.amount,
                            labelText: xt(e.rewardKind, e.amount)
                        }));
            },
            onCityChanged: function () {
                var e;
                i.journeyBackgroundRequestId += 1;
                showGlobalToast('已切换城市', null != (e = i.safeAreaNode) ? e : i.node);
            }
        });
    }
    ensureJourneyPage() {
        var e = this;
        return this.journeyController
            ? Promise.resolve()
            : (this.journeyPageLoadPromise ||
                  (this.journeyPageLoadPromise = loadStartupBundle(STARTUP_BUNDLES.journey)
                      .then(function (t) {
                          return Promise.all([
                              e.loadJourneyPrefab(t, 'JourneyPage'),
                              e.loadJourneyPrefab(t, 'JourneyReward'),
                              e.loadJourneyPrefab(t, 'JourneyCity')
                          ]);
                      })
                      .then(function (t) {
                          var i = t[0];
                          var n = t[1];
                          var r = t[2];
                          if (isValid(e.node, !0)) {
                              var a = e.findDescendant(e.safeAreaNode, 'PageLayer');
                              if (!a) {
                                  throw new Error('[HomeUI] PageLayer is unavailable');
                              }
                              var o = instantiate(i);
                              o.active = !1;
                              o.setPosition(new Vec3());
                              a.addChild(o);
                              e.journeyPageNode = o;
                              e.createJourneyPage(n, r);
                              e.applyViewportLayout(!0);
                          }
                      })
                      .catch(function (t) {
                          var i;
                          e.journeyPageLoadPromise = null;
                          console.error('[HomeUI] Failed to load Journey page', t);
                          showGlobalToast('旅程加载失败，请重试', null != (i = e.safeAreaNode) ? i : e.node);
                          throw t;
                      })),
              this.journeyPageLoadPromise);
    }
    loadJourneyPrefab(e, t) {
        return new Promise(function (i, n) {
            e.load(t, Prefab, function (e, r) {
                !e && r ? i(r) : n(null != e ? e : new Error('Journey prefab load failed: ' + t));
            });
        });
    }
    scheduleJourneyBackgroundRestore() {
        var e = this;
        this.isJourneyBackgroundRestoreScheduled ||
            ((this.isJourneyBackgroundRestoreScheduled = !0),
            this.scheduleOnce(function () {
                e.isJourneyBackgroundRestoreScheduled = !1;
                e.restoreSelectedJourneyBackground();
            }, 0.5));
    }
    createStoreItems() {
        var e = this;
        if (this.storePageNode && this.storeItemPrefab) {
            for (
                var t = (function (e) {
                        function t(t) {
                            return e.apply(this, arguments);
                        }
                        t.toString = function () {
                            return e.toString();
                        };
                        return t;
                    })(function (t) {
                        var i = instantiate(e.storeItemPrefab);
                        i.name = 'DailyStoreItem' + (t + 1);
                        i.setPosition(350 * ((t % 3) - 1), t < 3 ? 265 : -275);
                        e.storePageNode.addChild(i);
                        e.storeItemNodes.push(i);
                        e.bindButton(i, 'Claim1', function () {
                            e.claimStoreItem(t);
                        });
                    }),
                    i = 0;
                i < this.state.storeItems.length;
                i += 1
            ) {
                t(i);
            }
            this.refreshStoreItems();
        } else {
            console.error('[HomeUI] StoreItem prefab is not bound in Home.scene');
        }
    }
    createSettingsPopup() {
        var e = this;
        if (this.popupLayerNode && this.settingsPopupPrefab) {
            this.settingsPopupNode = instantiate(this.settingsPopupPrefab);
            this.popupLayerNode.addChild(this.settingsPopupNode);
            this.settingsPopup = new SettingsPopupController(this.settingsPopupNode, {
                showReturnHome: !1,
                onClose: function () {
                    return e.closePopup(e.settingsPopupNode);
                },
                onTestToolsUnlocked: function () {
                    adService.setTestMode(!0);
                    var t = e.findDescendant(e.topStatusNode, 'TestPanelButton');
                    t && (t.active = !0);
                },
                testTools: {
                    getCurrentLevel: function () {
                        return e.saveService.getState().levelIndex;
                    },
                    onJumpToLevel: this.onTestJumpToLevel,
                    onAddCoins: this.onTestAddCoins,
                    getPassTimeOffsetDays: function () {
                        return Math.floor(e.passTestTimeOffsetMs / mt);
                    },
                    onAdvancePassTime: this.onTestAdvancePassTime,
                    onClearData: this.onTestClearData,
                    onRemoteLevelSourceChanged: function (e) {
                        setRemoteLevelSource(e);
                        initializeRemoteLevelManifest().catch(function (e) {
                            console.error('[HomeUI] Remote level manifest reload failed', e);
                        });
                    },
                    getAbTestGroupEnabled: function () {
                        return PS.seeg.isLevelAbTestGroup;
                    },
                    onAbTestGroupChanged: function (e) {
                        PS.seeg.setDebugAbTestGroup(e);
                        director.loadScene('Loading');
                    },
                    onAutoPlayChanged: function (t) {
                        t && e.scheduleAutoPlayEntry();
                    }
                }
            });
            var t = this.findDescendant(this.topStatusNode, 'TestPanelButton');
            t && (t.active = this.settingsPopup.isTestPanelUnlocked);
        } else {
            console.error('[HomeUI] SettingsPopup prefab is not bound in Home.scene');
        }
    }
    createStaminaRecoveryPopup() {
        var e;
        var t = this;
        if (this.popupLayerNode && this.staminaRecoveryPopupPrefab) {
            null == (e = this.staminaRecoveryPopup) || e.destroy();
            var i = instantiate(this.staminaRecoveryPopupPrefab);
            this.popupLayerNode.addChild(i);
            this.staminaRecoveryPopup = new StaminaRecoveryPopupController(i, this.saveService, {
                onClose: function () {
                    var e;
                    var i;
                    return t.closePopup(
                        null != (e = null == (i = t.staminaRecoveryPopup) ? void 0 : i.node) ? e : null
                    );
                },
                onCoinPurchase: function () {
                    return t.purchaseStaminaWithCoins();
                },
                onRewardedAd: function () {
                    t.recoverStaminaByAd();
                }
            });
        } else {
            console.error('[HomeUI] StaminaRecoveryPopup prefab is not bound in Home.scene');
        }
    }
    createRewardReceivedPopup() {
        var e;
        var t = this;
        if (this.popupLayerNode && this.rewardReceivedPopupPrefab) {
            null == (e = this.rewardReceivedPopup) || e.destroy();
            var i = instantiate(this.rewardReceivedPopupPrefab);
            this.popupLayerNode.addChild(i);
            this.rewardReceivedPopup = new RewardReceivedPopupController(i, {
                onVisibilityChanged: function () {
                    return t.refreshPopupLayerVisibility();
                }
            });
        } else {
            console.error('[HomeUI] RewardReceivedPopup prefab is not bound in Home.scene');
        }
    }
    showStoreItemReward(e) {
        var t;
        var i = Mt(e.rewardKind);
        i &&
            (null == (t = this.rewardReceivedPopup) ||
                t.show({
                    iconSpritePath: i,
                    amount: e.rewardAmount,
                    labelText: xt(e.rewardKind, e.rewardAmount)
                }));
    }
    showPassReward(e) {
        var t;
        var i = this;
        if ('chest' !== e.kind) {
            var n = Mt(e.kind);
            n &&
                (null == (t = this.rewardReceivedPopup) ||
                    t.show({
                        iconSpritePath: n,
                        amount: e.amount,
                        labelText: xt(e.kind, e.amount)
                    }));
        } else {
            var r;
            null == (r = e.contents) ||
                r.forEach(function (e) {
                    return i.showPassReward(e);
                });
        }
    }
    openStaminaRecoveryPopup() {
        var e;
        var t;
        var i;
        null == (e = this.staminaRecoveryPopup) || e.refresh();
        this.openPopup(null != (t = null == (i = this.staminaRecoveryPopup) ? void 0 : i.node) ? t : null);
    }
    onStaminaIconClicked() {
        var e = this.saveService.getStaminaSnapshot();
        'normal' === e.mode && e.current < e.max && this.openStaminaRecoveryPopup();
    }
    purchaseStaminaWithCoins() {
        var e;
        var t;
        var i;
        this.saveService.trySpendCoins(1500)
            ? (this.saveService.addStamina(5),
              this.refreshCoins(),
              this.closePopup(null != (e = null == (t = this.staminaRecoveryPopup) ? void 0 : t.node) ? e : null))
            : showGlobalToast('金币不足', null != (i = this.safeAreaNode) ? i : this.node);
    }
    createShareRewardPopup() {
        this.popupLayerNode && this.shareRewardPopupPrefab
            ? ((this.shareRewardPopupNode = instantiate(this.shareRewardPopupPrefab)),
              (this.shareRewardPopupNode.active = !1),
              this.popupLayerNode.addChild(this.shareRewardPopupNode))
            : console.error('[HomeUI] ShareRewardPopup prefab is not bound in Home.scene');
    }
    openSettings() {
        var e;
        this.openPopup(this.settingsPopupNode);
        null == (e = this.settingsPopup) || e.show();
    }
    openTestPanel() {
        var e;
        this.openPopup(this.settingsPopupNode);
        null == (e = this.settingsPopup) || e.showTestPanel(!0);
    }
    refreshStoreItems() {
        var e;
        var t;
        var i = this.state.storeItems;
        this.renderedStoreDayKey = this.state.storeDayKey;
        for (var n = 0; n < this.storeItemNodes.length; n += 1) {
            var r = this.storeItemNodes[n];
            var a = i[n];
            r.active = Boolean(a);
            a && this.renderStoreItem(r, a);
        }
        this.setLabel(
            this.storePageNode,
            'StoreRefreshCountdown',
            ((e = this.state.getStoreRemainingMs()),
            (t = Math.max(0, Math.ceil(e / 1e3))),
            [Math.floor(t / 3600), Math.floor((t % 3600) / 60), t % 60]
                .map(function (e) {
                    return String(e).padStart(2, '0');
                })
                .join(':'))
        );
    }
    renderStoreItem(e, t) {
        var i;
        var n;
        this.setLabel(e, 'StoreTitle1', t.title);
        this.setLabel(
            e,
            'StoreReward1',
            'coins' === t.rewardKind
                ? '+' + t.rewardAmount
                : 'infinite-stamina' === t.rewardKind
                  ? t.rewardAmount + '分钟'
                  : 'x' + t.rewardAmount
        );
        this.setStoreSprite(
            this.findDescendant(e, 'StoreIcon1'),
            'sprite/' + t.icon + '/spriteFrame',
            null != (i = dt[t.icon]) ? i : 180
        );
        var r = this.state.isStoreItemClaimed(t.id);
        var a = this.state.isStoreItemPending(t.id);
        var o = this.findDescendant(e, 'Claim1');
        var s = this.findDescendant(o, 'ClaimVideo');
        var l = this.findDescendant(o, 'ClaimCoin');
        var u = this.findDescendant(o, 'ClaimSoldOut');
        var c = null != (n = t.adsRequired) ? n : 1;
        var h = Math.max(0, c - this.state.getStoreItemAdProgress(t.id));
        this.setLabel(s, 'StoreAdProgress', h + '/' + c);
        s && (s.active = !r);
        l && (l.active = !1);
        u && (u.active = r);
        var d = null == o ? void 0 : o.getComponent(Button);
        d && (d.interactable = !r && !a);
    }
    setStoreSprite(e, t, i) {
        var n = this;
        var r = null == e ? void 0 : e.getComponent(Sprite);
        e &&
            r &&
            (this.storeSpritePaths.set(e, t),
            loadSpriteFrame(t, function (a, o) {
                if (!a && isValid(e, !0) && n.storeSpritePaths.get(e) === t) {
                    r.spriteFrame = o;
                    var s = e.getComponent(UITransform);
                    var l = o.originalSize;
                    s && l.width > 0 && s.setContentSize(i, (i * l.height) / l.width);
                }
            }));
    }
    setupStoreBackgroundLogos() {
        if (this.storePageNode && this.storeBackgroundLogoPrefab) {
            for (var e = 0; e < 8; e += 1) {
                for (var t = 0; t < 5; t += 1) {
                    var i = instantiate(this.storeBackgroundLogoPrefab);
                    i.name = 'StoreBackgroundLogo' + (this.storeBackgroundLogoNodes.length + 1);
                    i.setPosition(320 * (t - 2) + (e % 2) * 320 * 0.5, 300 * (e - 3.5));
                    this.storePageNode.addChild(i);
                    i.setSiblingIndex(this.storeBackgroundLogoNodes.length + 1);
                    this.storeBackgroundLogoNodes.push(i);
                }
            }
        } else {
            console.error('[HomeUI] StoreBackgroundLogo prefab is not bound in Home.scene');
        }
    }
    updateStoreBackgroundLogos(e) {
        var t;
        if (null != (t = this.storePageNode) && t.active && 0 !== this.storeBackgroundLogoNodes.length) {
            for (
                var i, n = 1600, r = 2400, a = createForOfIteratorHelperLoose(this.storeBackgroundLogoNodes);
                !(i = a()).done;
            ) {
                var o = i.value;
                var l = ((((o.position.x + 24 * e + 800) % n) + n) % n) - 800;
                var u = ((((o.position.y + 24 * e + 1200) % r) + r) % r) - 1200;
                o.setPosition(l, u, o.position.z);
            }
        }
    }
    bindPlatformRewardPopup(e, t, i) {
        var n = this;
        this.bindButton(e, i + 'CloseButton', function () {
            return n.closePopup(e);
        });
        'favorite' === t
            ? this.bindButton(e, i + 'ActionButton', function () {
                  n.closePopup(e);
                  n.completePlatformRewardAction(t, e, i, !1);
              })
            : this.bindButton(e, i + 'ActionButton', function () {
                  n.completePlatformRewardAction(t, e, i, 'desktop' === t);
              });
        'desktop' !== t &&
            this.bindButton(e, i + 'GetButton', function () {
                return n.claimPlatformReward(t, e, i);
            });
    }
    applyPlatformRewardVisibility() {
        for (
            var e = new Set(this.platformService.getHomeRewardIds()),
                t = [],
                i = 0,
                n = [
                    ['pass', 'RewardButton1'],
                    ['visit', 'RewardButton2'],
                    ['favorite', 'RewardButton3'],
                    ['desktop', 'RewardButton4'],
                    ['share', 'RewardButton5']
                ];
            i < n.length;
            i++
        ) {
            var r = n[i];
            var a = r[0];
            var o = r[1];
            var s = this.findDescendant(this.homePageNode, o);
            s &&
                t.push({
                    rewardId: a,
                    node: s
                });
        }
        this.rewardButtonSlotPositions.length !== t.length &&
            (this.rewardButtonSlotPositions = t.map(function (e) {
                return e.node.position.clone();
            }));
        for (var l = 0, u = 0, c = t; u < c.length; u++) {
            var h = c[u];
            var d = h.rewardId;
            var p = h.node;
            var f = 'pass' === d ? this.rewardState.isPassUnlocked : e.has(d);
            p.active = f;
            f && (p.setPosition(this.rewardButtonSlotPositions[l]), (l += 1));
        }
    }
    openPlatformReward(e) {
        var t = this.getPlatformRewardPopup(e);
        var i = 'visit' === e ? 'Visit' : 'favorite' === e ? 'Favorite' : 'desktop' === e ? 'Desktop' : 'Share';
        this.openPopup(t);
        this.refreshPlatformRewardPopup(e, t, i);
        t &&
            playPopupElementGroups([
                yt(this.findDescendant(t, i + 'CloseButton')),
                yt(this.findDescendant(t, i + 'ActionButton'), this.findDescendant(t, i + 'GetButton'))
            ]);
    }
    openShareReward() {
        this.rewardState.isPlatformRewardClaimed('share')
            ? PS.platform.share({
                  index: 0
              })
            : this.openPlatformReward('share');
    }
    claimPlatformReward(e, t, i) {
        var n;
        var r = this.rewardState.claimPlatformReward(e);
        this.refreshCoins();
        this.refreshPlatformRewardPopup(e, t, i);
        this.refreshHomeRewardRedDots();
        r &&
            'favorite' === e &&
            (null == (n = this.rewardReceivedPopup) ||
                n.show({
                    iconSpritePath: 'sprite/money/spriteFrame',
                    amount: HOME_PLATFORM_REWARD_COINS
                }));
    }
    bindDouyinVisitRewardLifecycle() {
        var e;
        var t = this;
        null == (e = this.disposePlatformShow) || e.call(this);
        this.disposePlatformShow = null;
        if (PS.platform.kind === PlatformKind.Douyin || PS.platform.kind === PlatformKind.Bilibili) {
            var i = function (e) {
                (e.entrySource !== EntrySource.DouyinSidebar && e.entrySource !== EntrySource.BilibiliSidebar) ||
                    (t.rewardState.markPlatformRewardCompleted('visit'),
                    t.refreshPlatformRewardPopup('visit', t.visitRewardPopupNode, 'Visit'),
                    t.refreshHomeRewardRedDots());
            };
            i(PS.platform.lifecycle.state.context);
            this.disposePlatformShow = PS.platform.lifecycle.onShow(i);
        }
    }
    applyVisitRewardVariantVisibility() {
        var e = PS.platform.kind === PlatformKind.Douyin ? PS.app.variantId : '';
        var t = this.findDescendant(this.visitRewardPopupNode, 'tt-fkss3');
        t && (t.active = 'tt-fkss3' === e);
        var i = this.findDescendant(this.visitRewardPopupNode, 'tt-cjscz1');
        i && (i.active = 'tt-cjscz1' === e);
    }
    applyBilibiliVisitRewardArtwork() {
        var e = this.findDescendant(this.visitRewardPopupNode, 'VisitBilibiliLogo');
        var t = PS.platform.kind === PlatformKind.Bilibili;
        e && (e.active = t);
        if (t) {
            var i = this.findDescendant(this.visitRewardPopupNode, 'VisitPopupArtwork');
            var n = null == i ? void 0 : i.getComponent(Sprite);
            i &&
                n &&
                resources.load('sprite/bilibili_sidebar_popup/spriteFrame', SpriteFrame, function (e, t) {
                    e
                        ? console.warn('[BilibiliSidebar] Failed to load popup artwork.', e)
                        : isValid(i, !0) && PS.platform.kind === PlatformKind.Bilibili && (n.spriteFrame = t);
                });
        }
    }
    applyFavoriteRewardVariantIcon() {
        var e = PS.app.variantId;
        var t = vt[e];
        var i = this.findDescendant(this.favoriteRewardPopupNode, 'FavoriteVariantIcon');
        var n = null == i ? void 0 : i.getComponent(Sprite);
        t &&
            i &&
            n &&
            loadStartupBundle(STARTUP_BUNDLES.home)
                .then(bundle => bundle.load(t, SpriteFrame, function (r, a) {
                    r
                        ? console.warn('[FavoriteReward] Failed to load variant icon ' + t, r)
                        : isValid(i, !0) && PS.app.variantId === e && (n.spriteFrame = a);
                }))
                .catch(error => console.warn('[HomeUI] Cannot load home artwork', error));
    }
    refreshPlatformRewardPopup(e, t, i) {
        var n;
        var r = this.rewardState.isPlatformRewardClaimed(e);
        var a = this.rewardState.isPlatformRewardCompleted(e);
        var o = null == (n = this.findDescendant(t, i + 'RewardStatus')) ? void 0 : n.getComponent(Label);
        if (o) {
            var s = 'share' === e || ('visit' === e && PS.platform.kind === PlatformKind.Bilibili);
            o.string = r ? '已领取' : s ? '+300' : '奖励 +300';
        }
        var l = this.findDescendant(t, i + 'ActionButton');
        l && (l.active = 'desktop' !== e ? !a : !r);
        var u = null == l ? void 0 : l.getComponent(Button);
        u && (u.interactable = !r && !this.rewardState.isPlatformRewardPending(e));
        if ('desktop' !== e) {
            var c = this.findDescendant(t, i + 'GetButton');
            c && (c.active = a);
            var h = null == c ? void 0 : c.getComponent(Button);
            h && (h.interactable = a && !r);
            var d = null == c ? void 0 : c.getComponent(Sprite);
            d && (d.grayscale = r);
        }
    }
    openPass() {
        var e = this;
        if (this.rewardState.isPassUnlocked && this.passPageNode) {
            var t = !this.saveService.hasShownPassRules();
            this.hidePassChestContents();
            this.hidePassInfo();
            this.openPopup(this.passPageNode);
            this.refreshPass();
            t && (this.saveService.markPassRulesShown(), this.showPassInfo());
            for (var i, n = [], r = createForOfIteratorHelperLoose(this.passRows); !(i = r()).done; ) {
                var a = i.value;
                var o = this.findDescendant(a, 'PassFreeClaim1');
                var l = this.findDescendant(a, 'PassPremiumClaim1');
                o && n.push(o);
                l && n.push(l);
            }
            playPopupElementGroups([yt(this.findDescendant(this.passPageNode, 'PassCloseButton')), n]);
            this.scheduleOnce(function () {
                return e.scrollPassToCurrentTier();
            }, 0);
        }
    }
    showPassInfo() {
        var e;
        var t;
        var i = this.findDescendant(this.passPageNode, 'PassInfoOverlay');
        i &&
            (this.hidePassChestContents(),
            (i.active = !0),
            i.setSiblingIndex((null != (e = null == (t = this.passPageNode) ? void 0 : t.children.length) ? e : 1) - 1),
            playPopupOpenAnimation(i, {
                animateContent: !1
            }),
            playPopupElementGroups([
                yt(this.findDescendant(i, 'PassInfoTitle')),
                yt(this.findDescendant(i, 'img1')),
                yt(this.findDescendant(i, 'img2')),
                yt(this.findDescendant(i, 'img3')),
                yt(this.findDescendant(i, 'img4')),
                yt(this.findDescendant(i, 'img5')),
                yt(this.findDescendant(i, 'PassInfoCloseHint'), this.findDescendant(i, 'PassInfoCloseButton'))
            ]));
    }
    hidePassInfo() {
        var e = this.findDescendant(this.passPageNode, 'PassInfoOverlay');
        e && (e.active = !1);
    }
    refreshPass() {
        var e;
        var t;
        var i =
            null == (e = this.findDescendant(this.passPageNode, 'PassCurrentLevel')) ? void 0 : e.getComponent(Label);
        i && (i.string = String(this.rewardState.currentPassLevel));
        var n =
            null == (t = this.findDescendant(this.passPageNode, 'PassProgressFill')) ? void 0 : t.getComponent(Sprite);
        if (n) {
            var r = this.rewardState.currentPassExperienceRequired;
            var a = r > 0 ? Math.min(1, this.rewardState.currentPassExperience / r) : 1;
            n.type = Sprite.Type.FILLED;
            n.fillType = Sprite.FillType.HORIZONTAL;
            n.fillStart = 0;
            n.fillRange = a;
        }
        this.refreshPassCountdown();
        for (var o = 0; o < this.passRows.length; o += 1) {
            this.refreshPassRow(this.passRows[o], o);
        }
        this.refreshPassContentProgress();
        this.refreshCoins();
        this.refreshHomeRewardRedDots();
    }
    refreshPassContentProgress() {
        if (this.passContentBarTransform && !(this.passRowHeight <= 0)) {
            var e = this.rewardState.currentPassExperienceRequired;
            var t = e > 0 ? Math.min(1, this.rewardState.currentPassExperience / e) : 0;
            var i = this.passRowHeight * Math.min(PASS_TIER_COUNT - 1, this.rewardState.currentPassLevel + t);
            this.passContentBarTransform.setContentSize(91, 2e3 + Math.max(1, i));
        }
    }
    refreshPassRow(e, t) {
        var i;
        var n;
        var r;
        var a;
        var o = this.rewardState.getPassTierState(t);
        this.setLabel(e, 'PassTier1', String(t));
        this.setLabel(e, 'PassFreeAmount1', Pt(o.freeReward));
        this.setLabel(e, 'PassPremiumAmount1', Pt(o.premiumReward));
        this.setLabel(
            e,
            'PassPremiumProgress1',
            o.premiumClaimed ? '已领取' : o.premiumAdsWatched + '/' + o.premiumAdsRequired
        );
        this.setLabel(e, 'PassFreeState1', o.unlocked && !o.freeClaimed ? '免费' : '');
        var s = this.findDescendant(e, 'PassFreeState1');
        s && (s.active = o.unlocked && !o.freeClaimed);
        var l = this.findDescendant(e, 'PassFreeButtonImage1');
        l && (l.active = o.unlocked && !o.freeClaimed);
        var u = this.findDescendant(e, 'PassFreeClaim1');
        u && (u.active = o.unlocked && !o.freeClaimed);
        var c = this.findDescendant(e, 'PassFreeClaimedOverlay1');
        c && (c.active = o.freeClaimed);
        var h = this.findDescendant(e, 'PassLevelBadge1');
        if (h) {
            h.active = !0;
            var d = this.findDescendant(h, 'active');
            d && (d.active = o.unlocked);
        }
        var p = t === this.rewardState.currentPassLevel + 1;
        var f = this.findDescendant(e, 'line');
        f && (f.active = p);
        var m = this.findDescendant(e, 'line1');
        m && (m.active = p);
        for (var g = 0, v = ['coins', 'magnet', 'shuffle', 'vacuum', 'chest', 'infinite-stamina']; g < v.length; g++) {
            var y = v[g];
            var b = this.findDescendant(e, 'PassFreeIcon-' + y + '-1');
            var w = this.findDescendant(e, 'PassPremiumIcon-' + y + '-1');
            b && (b.active = o.freeReward.kind === y || ('infinite-stamina' === y && 'stamina' === o.freeReward.kind));
            w &&
                (w.active =
                    o.premiumReward.kind === y || ('infinite-stamina' === y && 'stamina' === o.premiumReward.kind));
        }
        var P = this.findDescendant(e, 'PassLock1');
        P && (P.active = !o.unlocked);
        var C = this.findDescendant(e, 'PassVideo1');
        C && (C.active = o.unlocked && !o.premiumClaimed);
        var k = this.findDescendant(e, 'PassPremiumProgress1');
        k && (k.active = o.unlocked && !o.premiumClaimed);
        var x = this.findDescendant(e, 'PassPremiumClaim1');
        x && (x.active = o.unlocked && !o.premiumClaimed);
        var M = this.findDescendant(e, 'PassPremiumClaimedOverlay1');
        M && (M.active = o.premiumClaimed);
        var R = null == u ? void 0 : u.getComponent(Button);
        var T = null == x ? void 0 : x.getComponent(Button);
        R && (R.interactable = o.unlocked && !o.freeClaimed);
        T && (T.interactable = o.unlocked && !o.premiumClaimed && !this.rewardState.isPremiumPassAdPending(t));
        var B;
        var I = null == (i = this.findDescendant(e, 'PassFreeIcon-chest-1')) ? void 0 : i.getComponent(Button);
        var L = null == (n = this.findDescendant(e, 'PassPremiumIcon-chest-1')) ? void 0 : n.getComponent(Button);
        var E = null != (r = null == I ? void 0 : I.node) ? r : null;
        var N = null != (a = null == L ? void 0 : L.node) ? a : null;
        var A = 'chest' === o.freeReward.kind && !o.unlocked;
        var F = 'chest' === o.premiumReward.kind && !o.unlocked;
        'chest' === o.freeReward.kind && this.setPassChestSprite(E, 'sprite/box1/spriteFrame');
        'chest' === o.premiumReward.kind && this.setPassChestSprite(N, null != (B = ht[t]) ? B : ht[5]);
        I && (I.interactable = A);
        L && (L.interactable = F);
        this.activePassChestAnchor !== E || A || this.hidePassChestContents();
        this.activePassChestAnchor !== N || F || this.hidePassChestContents();
    }
    setPassChestSprite(e, t) {
        var i = this;
        e &&
            this.passChestSpritePaths.get(e) !== t &&
            (this.passChestSpritePaths.set(e, t),
            resources.load(t, SpriteFrame, function (n, r) {
                if (n) {
                    console.warn('[Pass] Failed to load chest sprite ' + t, n);
                } else {
                    var a = e.getComponent(Sprite);
                    a &&
                        isValid(e, !0) &&
                        i.passChestSpritePaths.get(e) === t &&
                        ((a.spriteFrame = r), i.configurePassRewardIcon(e));
                }
            }));
    }
    configurePassRewardIcons(e) {
        for (var t = 0, i = ['coins', 'magnet', 'shuffle', 'vacuum', 'chest', 'infinite-stamina']; t < i.length; t++) {
            var n = i[t];
            this.configurePassRewardIcon(this.findDescendant(e, 'PassFreeIcon-' + n + '-1'));
            this.configurePassRewardIcon(this.findDescendant(e, 'PassPremiumIcon-' + n + '-1'));
        }
    }
    configurePassRewardIcon(e) {
        var t;
        var i = null == e ? void 0 : e.getComponent(UITransform);
        var n = null == e ? void 0 : e.getComponent(Sprite);
        var r = null == n || null == (t = n.spriteFrame) ? void 0 : t.originalSize;
        i &&
            n &&
            r &&
            !(r.width <= 0) &&
            ((n.sizeMode = Sprite.SizeMode.CUSTOM), i.setContentSize(96, (96 * r.height) / r.width));
    }
    togglePassChestContents(e, t, i) {
        var n;
        var r = this.passChestContentsOverlay;
        e &&
            r &&
            !i &&
            'chest' === t.kind &&
            (this.activePassChestAnchor === e && r.active
                ? this.hidePassChestContents()
                : (this.hidePassChestContents(),
                  this.renderPassChestContents(r, null != (n = t.contents) ? n : []),
                  (r.active = !0),
                  (this.activePassChestAnchor = e),
                  this.updatePassChestContentsPosition()));
    }
    hidePassChestContents() {
        this.passChestContentsOverlay &&
            isValid(this.passChestContentsOverlay, !0) &&
            (this.passChestContentsOverlay.active = !1);
        this.activePassChestAnchor = null;
    }
    updatePassChestContentsPosition() {
        var e;
        var t = this.passChestContentsOverlay;
        var i = this.activePassChestAnchor;
        var n = null == (e = this.passPageNode) ? void 0 : e.getComponent(UITransform);
        var r = null == i ? void 0 : i.getComponent(UITransform);
        var a = null == t ? void 0 : t.getComponent(UITransform);
        if (null != t && t.active && i && i.activeInHierarchy && n && r && a) {
            var o = r.convertToWorldSpaceAR(Vec3.ZERO);
            var s = n.convertToNodeSpaceAR(o);
            var l = n.contentSize;
            var u = n.anchorPoint;
            var h = a.contentSize;
            var d = 0.5 * h.width;
            var p = 0.5 * h.height;
            var f = -l.width * u.x + d + 12;
            var m = l.width * (1 - u.x) - d - 12;
            var g = -l.height * u.y + p + 12;
            var v = l.height * (1 - u.y) - p - 12;
            var y = s.x + 0 * h.width;
            t.setPosition(
                Math.min(m, Math.max(f, y)),
                Math.min(v, Math.max(g, s.y - 0.5 * r.contentSize.height - p)),
                t.position.z
            );
        } else {
            null != t && t.active && this.hidePassChestContents();
        }
    }
    renderPassChestContents(e, t) {
        var i = this;
        var n = this.findDescendant(e, 'PassChestRewardTemplate');
        if (n) {
            for (var r, a = createForOfIteratorHelperLoose(e.children); !(r = a()).done; ) {
                var o = r.value;
                o !== n && o.destroy();
            }
            for (var l, u = [], c = [], h = createForOfIteratorHelperLoose(t.slice(0, 4)); !(l = h()).done; ) {
                var d = l.value;
                var p = Mt(d.kind);
                if (p) {
                    var f = instantiate(n);
                    f.name = 'PassChestReward' + (u.length + 1);
                    f.active = !0;
                    e.addChild(f);
                    this.setLabel(f, 'PassChestRewardAmount', kt(d));
                    u.push(f);
                    c.push(p);
                }
            }
            for (var m = Math.ceil(u.length / 2), v = 0; v < u.length; v += 1) {
                var S = Math.floor(v / 2);
                var w = v % 2;
                var P = Math.min(2, u.length - 2 * S);
                m > 1 && u[v].setScale(1, 1, 1);
                u[v].setPosition(130 * (w - 0.5 * (P - 1)), m > 1 ? 20 - 68 * S : -12, 0);
            }
            0 !== c.length &&
                resources.load(c, SpriteFrame, function (e, t) {
                    if (e) {
                        console.warn('[Pass] Failed to load chest content icons', e);
                    } else {
                        for (var n = 0; n < u.length; n += 1) {
                            var r = i.findDescendant(u[n], 'PassChestRewardIcon');
                            var a = null == r ? void 0 : r.getComponent(Sprite);
                            var o = null == r ? void 0 : r.getComponent(UITransform);
                            var s = t[n];
                            var l = null == s ? void 0 : s.originalSize;
                            r &&
                                a &&
                                o &&
                                s &&
                                l &&
                                !(l.width <= 0) &&
                                isValid(r, !0) &&
                                ((a.spriteFrame = s),
                                (a.sizeMode = Sprite.SizeMode.CUSTOM),
                                o.setContentSize(46, (46 * l.height) / l.width));
                        }
                    }
                });
        }
    }
    async claimFreePassRow(t) {
        var i;
        var r;
        i = this.rewardState.getPassTierState(t);
        if (this.rewardState.claimFreePassReward(t)) {
            r = i.freeReward;
            this.refreshPass();
            await flushPlayerStorage(this.playerStorage);
            this.showPassReward(r);
        }
    }
    setLabel(e, t, i) {
        var n;
        var r = null == (n = this.findDescendant(e, t)) ? void 0 : n.getComponent(Label);
        r && (r.string = i);
    }
    refreshPassCountdown() {
        var e;
        var t;
        var i;
        t = this.rewardState.getPassRemainingMs();
        i = Math.max(0, Math.ceil(t / 36e5));
        var n = Math.floor(i / 24) + '天' + (i % 24) + '时';
        this.setLabel(this.homePageNode, 'PassButtonCountdown', n);
        this.setLabel(this.passPageNode, 'PassCountdown', n);
        var r = null == (e = this.findDescendant(this.homePageNode, 'RewardButton1')) ? void 0 : e.getComponent(Button);
        r && (r.interactable = !0);
    }
    refreshHomeRewardRedDots() {
        for (
            var e = 0,
                t = [
                    ['RewardButton1RedDot', this.rewardState.hasClaimablePassReward],
                    ['RewardButton2RedDot', this.rewardState.isPlatformRewardClaimable('visit')],
                    ['RewardButton3RedDot', this.rewardState.isPlatformRewardClaimable('favorite')],
                    ['RewardButton4RedDot', this.rewardState.isPlatformRewardClaimable('desktop')],
                    ['RewardButton5RedDot', this.rewardState.isPlatformRewardClaimable('share')]
                ];
            e < t.length;
            e++
        ) {
            var i = t[e];
            var n = i[0];
            var r = i[1];
            var a = this.findDescendant(this.homePageNode, n);
            a && (a.active = r);
        }
    }
    getPlatformRewardPopup(e) {
        switch (e) {
            case 'visit':
                return this.visitRewardPopupNode;
            case 'favorite':
                return this.favoriteRewardPopupNode;
            case 'desktop':
                return this.desktopRewardPopupNode;
            case 'share':
                return this.shareRewardPopupNode;
        }
    }
    createPassPage() {
        var e;
        var t;
        var i;
        var n = this;
        if (this.popupLayerNode && this.passPagePrefab) {
            this.passPageNode = instantiate(this.passPagePrefab);
            this.passPageNode.active = !1;
            this.popupLayerNode.addChild(this.passPageNode);
            var r = this.findDescendant(this.passPageNode, 'PassInfoCloseHint');
            var a = this.passPageNode.getComponent(UITransform);
            r && a && (this.passInfoCloseBottomOffset = 0.5 * a.contentSize.height + r.position.y);
            this.passChestContentsOverlay = this.findDescendant(this.passPageNode, 'PassChestContentsOverlay');
            (e = this.passTopAlignedNodes).push.apply(
                e,
                this.passPageNode.children
                    .filter(function (e) {
                        return (
                            !e.name.startsWith('PassBackground') &&
                            'PassScroll' !== e.name &&
                            e !== n.passChestContentsOverlay &&
                            'PassInfoOverlay' !== e.name
                        );
                    })
                    .map(function (e) {
                        return {
                            node: e,
                            authoredPosition: e.position.clone()
                        };
                    })
            );
            var o = this.findDescendant(this.passPageNode, 'PassContent');
            var s = this.findDescendant(o, 'PassRewardRow');
            var l = null == o ? void 0 : o.getComponent(UITransform);
            var u = null == s ? void 0 : s.getComponent(UITransform);
            if (o && s && l && u) {
                this.passRowHeight = u.contentSize.height;
                var c = new Node('line');
                c.layer = o.layer;
                var d = this.passRowHeight * (PASS_TIER_COUNT - 1) + 4e3;
                c.addComponent(UITransform).setContentSize(91, d);
                var p = c.addComponent(Sprite);
                p.sizeMode = Sprite.SizeMode.CUSTOM;
                c.setPosition(0, -this.passRowHeight * PASS_TIER_COUNT * 0.5 + 0.5 * this.passRowHeight, 0);
                var f = new Node('bar');
                f.layer = o.layer;
                this.passContentBarTransform = f.addComponent(UITransform);
                this.passContentBarTransform.setAnchorPoint(0.5, 1);
                this.passContentBarTransform.setContentSize(91, 1);
                var m = f.addComponent(Sprite);
                m.sizeMode = Sprite.SizeMode.CUSTOM;
                f.setPosition(0, 0.5 * d, 0);
                c.addChild(f);
                o.addChild(c);
                resources.load(
                    ['sprite/progress1_bar1/spriteFrame', 'sprite/progress1_bar2/spriteFrame'],
                    SpriteFrame,
                    function (e, t) {
                        !e && isValid(c, !0) && 2 === t.length
                            ? ((p.spriteFrame = t[0]), (m.spriteFrame = t[1]))
                            : console.warn('[HomeUI] Failed to load pass content progress line', e);
                    }
                );
                for (var v = 0; v < PASS_TIER_COUNT; v += 1) {
                    var S = instantiate(s);
                    S.name = 'PassRewardRow' + v;
                    S.setPosition(0, -this.passRowHeight * (v + 0.5), S.position.z);
                    o.addChild(S);
                    this.configurePassRewardIcons(S);
                    this.passRows.push(S);
                }
                c.setSiblingIndex(0);
                this.refreshPassContentProgress();
                s.active = !1;
                s.destroy();
                for (
                    var w = function (e) {
                            var t = n.passRows[e];
                            n.bindButton(t, 'PassFreeClaim1', function () {
                                return n.claimFreePassRow(e);
                            });
                            n.bindButton(t, 'PassPremiumClaim1', function () {
                                n.claimPremiumPassRow(t, e);
                            });
                            n.bindButton(t, 'PassFreeIcon-chest-1', function () {
                                var i = n.rewardState.getPassTierState(e);
                                n.togglePassChestContents(
                                    n.findDescendant(t, 'PassFreeIcon-chest-1'),
                                    i.freeReward,
                                    i.unlocked
                                );
                            });
                            n.bindButton(t, 'PassPremiumIcon-chest-1', function () {
                                var i = n.rewardState.getPassTierState(e);
                                n.togglePassChestContents(
                                    n.findDescendant(t, 'PassPremiumIcon-chest-1'),
                                    i.premiumReward,
                                    i.unlocked
                                );
                            });
                        },
                        P = 0;
                    P < this.passRows.length;
                    P += 1
                ) {
                    w(P);
                }
                l.setContentSize(l.contentSize.width, this.passRowHeight * PASS_TIER_COUNT);
                this.passScrollView =
                    null !=
                    (t =
                        null == (i = this.findDescendant(this.passPageNode, 'PassScroll'))
                            ? void 0
                            : i.getComponent(ScrollView))
                        ? t
                        : null;
                this.updatePassRowVisibility(!0);
            } else {
                console.error('[HomeUI] PassPage prefab is missing PassContent or PassRewardRow');
            }
        } else {
            console.error('[HomeUI] PassPage prefab is not bound in Home.scene');
        }
    }
    updatePassRowVisibility(e?) {
        var t;
        var i;
        void 0 === e && (e = !1);
        if (this.passScrollView && !(this.passRowHeight <= 0) && 0 !== this.passRows.length) {
            var n =
                null !=
                (t = null == (i = this.passScrollView.node.getComponent(UITransform)) ? void 0 : i.contentSize.height)
                    ? t
                    : 0;
            if (!(n <= 0)) {
                var r = Math.max(0, this.passScrollView.getScrollOffset().y);
                var a = Math.max(0, Math.floor(r / this.passRowHeight) - 1);
                var o = Math.min(this.passRows.length - 1, Math.ceil((r + n) / this.passRowHeight));
                var s = this.rewardState.currentPassLevel;
                var l = a + ':' + o + ':' + s;
                if (e || l !== this.passRowVisibilityKey) {
                    this.passRowVisibilityKey = l;
                    for (var u = 0; u < this.passRows.length; u += 1) {
                        this.passRows[u].active = u <= s || (u >= a && u <= o);
                    }
                }
            }
        }
    }
    scrollPassToCurrentTier() {
        var e;
        var t;
        var i;
        var n;
        var r = this.findDescendant(this.passPageNode, 'PassScroll');
        var a = null == r ? void 0 : r.getComponent(ScrollView);
        var o =
            null != (e = null == r || null == (t = r.getComponent(UITransform)) ? void 0 : t.contentSize.height)
                ? e
                : 0;
        var s =
            null !=
            (i =
                null == (n = this.findDescendant(r, 'PassContent')) || null == (n = n.getComponent(UITransform))
                    ? void 0
                    : n.contentSize.height)
                ? i
                : 0;
        if (!(!a || this.passRowHeight <= 0 || o <= 0)) {
            var l = Math.max(1, Math.floor(o / this.passRowHeight));
            var u = this.rewardState.getVisiblePassTierStart(l);
            var c = Math.min(Math.max(0, s - o), u * this.passRowHeight);
            a.scrollToOffset(new Vec2(0, c), 0);
        }
    }
    openPopup(e) {
        this.closeAllPopups();
        e &&
            (this.popupLayerNode && (this.popupLayerNode.active = !0),
            null != e.getComponent(BlockInputEvents) || e.addComponent(BlockInputEvents),
            (e.active = !0),
            interstitialAdService.tryShowSecondarySurface(this.saveService.getState().levelIndex),
            e !== this.settingsPopupNode && e !== this.passPageNode && playPopupOpenAnimation(e));
    }
    closePopup(e) {
        e && (e.active = !1);
        this.refreshPopupLayerVisibility();
    }
    refreshPopupLayerVisibility() {
        var e;
        var t;
        this.popupLayerNode &&
            (this.popupLayerNode.active = [
                this.visitRewardPopupNode,
                this.favoriteRewardPopupNode,
                this.desktopRewardPopupNode,
                this.shareRewardPopupNode,
                this.passPageNode,
                this.settingsPopupNode,
                null == (e = this.staminaRecoveryPopup) ? void 0 : e.node,
                null == (t = this.rewardReceivedPopup) ? void 0 : t.node
            ].some(function (e) {
                return null == e ? void 0 : e.active;
            }));
    }
    closeAllPopups() {
        var e;
        null == (e = this.rewardReceivedPopup) || e.dismissAll();
        for (
            var t = 0,
                i = [
                    this.visitRewardPopupNode,
                    this.favoriteRewardPopupNode,
                    this.desktopRewardPopupNode,
                    this.shareRewardPopupNode,
                    this.passPageNode,
                    this.settingsPopupNode,
                    null == (n = this.staminaRecoveryPopup) ? void 0 : n.node
                ];
            t < i.length;
            t++
        ) {
            var n;
            var r = i[t];
            r && (r.active = !1);
        }
        this.popupLayerNode && (this.popupLayerNode.active = !1);
    }
    refreshCoins() {
        var e;
        var t;
        var i;
        var n = null == (e = this.findDescendant(this.topStatusNode, 'CoinValue')) ? void 0 : e.getComponent(Label);
        n && (St(n), (n.string = bt(this.state.coins)));
        var r = null == (t = this.findDescendant(this.passPageNode, 'PassCoinValue')) ? void 0 : t.getComponent(Label);
        r && (St(r), (r.string = bt(this.state.coins)));
        var a = this.saveService.getStaminaSnapshot();
        var o = 'infinite' === a.mode;
        var s = o ? wt(a.infiniteRemainingMs) : a.current >= a.max ? '已满' : wt(a.regenRemainingMs);
        this.refreshStaminaIcon(o);
        o || this.setLabel(this.topStatusNode, 'HeartValue', String(a.current));
        this.setLabel(this.topStatusNode, 'StaminaValue', s);
        null == (i = this.staminaRecoveryPopup) || i.refresh();
    }
    refreshStaminaIcon(e) {
        var t = this;
        var i = this.findDescendant(this.topStatusNode, 'HeartIcon');
        var n = this.findDescendant(i, 'HeartValue');
        n && (n.active = !e);
        var r = null == i ? void 0 : i.getComponent(Sprite);
        if (i && r) {
            var a = e ? 'sprite/heart_infinite/spriteFrame' : 'sprite/heart/spriteFrame';
            a !== this.staminaHeartSpritePath &&
                ((this.staminaHeartSpritePath = a),
                resources.load(a, SpriteFrame, function (e, n) {
                    !e && isValid(i, !0) && a === t.staminaHeartSpritePath && (r.spriteFrame = n);
                }));
        }
    }
    refreshStartLevel() {
        var e = this;
        var t = this.findDescendant(this.homePageNode, 'StartLevelText');
        var i = this.findDescendant(t, 'StartLevelDigit1');
        var n = this.findDescendant(t, 'StartTextDi');
        var r = this.findDescendant(t, 'StartTextGuan');
        if (t && i && n && r) {
            var a = String(this.saveService.getState().levelIndex).split('');
            var o = a.map(function (e, n) {
                if (0 === n) {
                    return i;
                }
                var r = instantiate(i);
                r.name = 'StartLevelDigit' + (n + 1);
                r.active = !1;
                t.addChild(r);
                return r;
            });
            var s = a.map(function (e) {
                return 'text_' + e + '/spriteFrame';
            });
            loadStartupBundle(STARTUP_BUNDLES.home)
                .then(bundle => bundle.load(s, SpriteFrame, function (i, a) {
                    if (!i && isValid(t, !0) && a.length === o.length) {
                        for (var s = 0; s < o.length; s += 1) {
                            var l;
                            var u = o[s];
                            var c = u.getComponent(Sprite);
                            var h = a[s];
                            if (!isValid(u, !0) || !c || !h) {
                                return;
                            }
                            c.spriteFrame = h;
                            null == (l = u.getComponent(UITransform)) || l.setContentSize(h.rect.width, h.rect.height);
                            u.active = !0;
                        }
                        e.layoutStartLevelText(t, [n].concat(o, [r]));
                    } else {
                        console.warn('[HomeUI] Failed to load start level digits', i);
                    }
                }))
                .catch(error => console.warn('[HomeUI] Cannot load home artwork', error));
        } else {
            console.warn('[HomeUI] Start level artwork is incomplete');
        }
    }
    layoutStartLevelText(e, t) {
        var i;
        var n = t.map(function (e) {
            var t;
            var i;
            return null != (t = null == (i = e.getComponent(UITransform)) ? void 0 : i.contentSize) ? t : null;
        });
        if (
            !n.some(function (e) {
                return !e;
            })
        ) {
            for (
                var r = n.reduce(function (e, t) {
                        return e + t.width;
                    }, 0),
                    a = n.reduce(function (e, t) {
                        return Math.max(e, t.height);
                    }, 0),
                    o = 0.5 * -r,
                    s = 0;
                s < t.length;
                s += 1
            ) {
                var l = t[s];
                var u = n[s];
                l.setPosition(o + 0.5 * u.width, l.position.y, l.position.z);
                o += u.width;
            }
            null == (i = e.getComponent(UITransform)) || i.setContentSize(r, a);
        }
    }
    applyViewportLayout(e) {
        var t;
        var i;
        var n;
        var r;
        var a;
        var o;
        var l;
        var u;
        var c;
        var h;
        var d;
        var f;
        var m;
        var g = this.node.getComponent(UITransform);
        if (g) {
            var v = g.contentSize.width;
            var y = screen.windowSize;
            var b = (v * Math.max(1, y.height)) / Math.max(1, y.width);
            var S = computeSafeInsets(b, sys.getSafeAreaRect(!1));
            var w = v + ':' + b + ':' + S.top + ':' + S.bottom;
            if (e || w !== this.viewportLayoutKey) {
                this.viewportLayoutKey = w;
                for (
                    var P = computeHomeViewportLayout(v, b, {
                            top: S.top,
                            bottom: S.bottom
                        }),
                        C = Math.min(1, P.visibleHeight / 1920),
                        k = Math.max(0, Math.min(1, (1920 - P.visibleHeight) / 480)),
                        x = 0,
                        R = [
                            this.safeAreaNode,
                            this.findDescendant(this.safeAreaNode, 'PageLayer'),
                            this.popupLayerNode,
                            this.homePageNode,
                            this.storePageNode,
                            this.journeyPageNode,
                            this.visitRewardPopupNode,
                            this.favoriteRewardPopupNode,
                            this.desktopRewardPopupNode,
                            this.shareRewardPopupNode,
                            this.passPageNode,
                            this.settingsPopupNode,
                            null == (t = this.staminaRecoveryPopup) ? void 0 : t.node
                        ];
                    x < R.length;
                    x++
                ) {
                    var T;
                    var B = R[x];
                    null == B ||
                        null == (T = B.getComponent(UITransform)) ||
                        T.setContentSize(P.visibleWidth, P.visibleHeight);
                }
                null == (i = this.settingsPopup) || i.resize(P.visibleWidth, P.visibleHeight);
                null == (n = this.staminaRecoveryPopup) || n.resize(P.visibleWidth, P.visibleHeight);
                null == (r = this.rewardReceivedPopup) || r.resize(P.visibleWidth, P.visibleHeight);
                for (var I = 0, E = ['PassInfoOverlay', 'PassInfoDimmer']; I < E.length; I++) {
                    var N;
                    var A = E[I];
                    null == (N = this.findDescendant(this.passPageNode, A)) ||
                        null == (N = N.getComponent(UITransform)) ||
                        N.setContentSize(P.visibleWidth, P.visibleHeight);
                }
                var F = this.findDescendant(this.passPageNode, 'PassInfoCloseHint');
                var D = this.findDescendant(this.passPageNode, 'PassInfoCloseButton');
                if (F && D) {
                    var V;
                    var G = this.passInfoCloseBottomOffset + (125 - this.passInfoCloseBottomOffset) * k;
                    var _ = 0.5 * -P.visibleHeight + G;
                    F.setPosition(F.position.x, _, F.position.z);
                    D.setPosition(F.position);
                    var O;
                    var U = null == (V = F.getComponent(UITransform)) ? void 0 : V.contentSize;
                    U && (null == (O = D.getComponent(UITransform)) || O.setContentSize(U));
                }
                for (
                    var H,
                        z = computePassViewportLayout(P.visibleHeight),
                        j = createForOfIteratorHelperLoose(this.passTopAlignedNodes);
                    !(H = j()).done;
                ) {
                    var W = H.value;
                    var q = W.node;
                    var K = W.authoredPosition;
                    q.setPosition(K.x, K.y + z.topOffset, K.z);
                }
                var Y = this.findDescendant(this.passPageNode, 'PassScroll');
                null == Y || Y.setPosition(0, z.scrollY, Y.position.z);
                null == Y ||
                    null == (a = Y.getComponent(UITransform)) ||
                    a.setContentSize(P.visibleWidth, z.scrollHeight);
                var J = this.findDescendant(Y, 'PassContent');
                null == J || J.setPosition(0, z.contentTopY, J.position.z);
                null == (o = this.topStatusNode) || o.setPosition(0, P.topStatusY);
                null == (l = this.bottomTabBarNode) || l.setPosition(0, P.bottomTabBarY);
                null == (u = this.findDescendant(this.homePageNode, 'StartButton')) || u.setPosition(0, P.startButtonY);
                for (
                    var Q = [
                            [this.homePageNode, 'HomeBackground'],
                            [this.storePageNode, 'StoreBackground'],
                            [this.journeyPageNode, 'JourneyBackground'],
                            [this.passPageNode, 'PassBackground']
                        ],
                        X = computeCoverScale(720, 1440, P.visibleWidth, P.visibleHeight),
                        $ = 0,
                        ee = Q;
                    $ < ee.length;
                    $++
                ) {
                    var te;
                    var ie = ee[$];
                    var re = ie[0];
                    var ae = ie[1];
                    null == (te = this.findDescendant(re, ae)) || te.setScale(X, X, 1);
                }
                for (
                    var oe,
                        se = createForOfIteratorHelperLoose([
                            [this.visitRewardPopupNode, 'VisitDimmer'],
                            [this.favoriteRewardPopupNode, 'FavoriteDimmer'],
                            [this.desktopRewardPopupNode, 'DesktopDimmer'],
                            [this.shareRewardPopupNode, 'ShareDimmer']
                        ]);
                    !(oe = se()).done;
                ) {
                    var le;
                    var ue = oe.value;
                    var ce = ue[0];
                    var he = ue[1];
                    null == (le = this.findDescendant(ce, he)) ||
                        null == (le = le.getComponent(UITransform)) ||
                        le.setContentSize(P.visibleWidth, P.visibleHeight);
                }
                for (
                    var de = 0,
                        ve = [
                            this.visitRewardPopupNode,
                            this.favoriteRewardPopupNode,
                            this.desktopRewardPopupNode,
                            this.shareRewardPopupNode
                        ];
                    de < ve.length;
                    de++
                ) {
                    setPopupContentScale(ve[de], C);
                }
                null == (c = this.findDescendant(this.storePageNode, 'StoreAwning')) ||
                    c.setPosition(0, 0.5 * P.visibleHeight - 168);
                for (
                    var ye = 265 + -95 * k, be = 65 * k - 275, Se = 1 + -0.38 * k, we = 0;
                    we < this.storeItemNodes.length;
                    we += 1
                ) {
                    var Pe = this.storeItemNodes[we];
                    Pe.setScale(Se, Se, 1);
                    Pe.setPosition(Pe.position.x, we < 3 ? ye : be, Pe.position.z);
                }
                var Ce = this.findDescendant(this.storePageNode, 'StoreRefresh');
                null == Ce || Ce.setScale(C, C, 1);
                if (Ce) {
                    var ke;
                    var xe;
                    var Me = 0.5 * P.visibleHeight - 495;
                    var Re = null != (ke = this.storeItemNodes[0]) ? ke : null;
                    var Te = null != (xe = null == Re ? void 0 : Re.getComponent(UITransform)) ? xe : null;
                    var Be = Ce.getComponent(UITransform);
                    var Ie =
                        Re && Te && Be
                            ? Re.position.y +
                              Te.contentSize.height * Math.abs(Re.scale.y) * (1 - Te.anchorY) +
                              24 +
                              Be.contentSize.height * Math.abs(Ce.scale.y) * Be.anchorY
                            : Me;
                    Ce.setPosition(0, k > 0 ? Ie : Me);
                }
                var Le = this.findDescendant(this.storePageNode, 'StoreAdRefreshButton');
                null == Le || Le.setScale(C, C, 1);
                null == Le || Le.setPosition(0, 210 * k - 650);
                null == (h = this.findDescendant(this.passPageNode, 'PopupAnimatedContent')) || h.setScale(C, C, 1);
                var Ee = computeJourneyViewportLayout(P.visibleHeight);
                null == (d = this.findDescendant(this.journeyPageNode, 'JourneyHeader')) ||
                    d.setPosition(0, Ee.headerY);
                var Ne = this.findDescendant(this.journeyPageNode, 'JourneyScroll');
                null == Ne || Ne.setPosition(0, Ee.scrollY, Ne.position.z);
                null == Ne || null == (f = Ne.getComponent(UITransform)) || f.setContentSize(930, Ee.scrollHeight);
                null == (m = this.journeyController) || m.resize();
            }
        }
    }
    findDescendant(e, t) {
        if (!(e instanceof Node && isValid(e, !0))) {
            return null;
        }
        if (e.name === t) {
            return e;
        }
        for (var i, n = createForOfIteratorHelperLoose(e.children); !(i = n()).done; ) {
            var r = i.value;
            var a = this.findDescendant(r, t);
            if (a) {
                return a;
            }
        }
        return null;
    }
    openGame() {
        var e;
        var t;
        var i = this;
        if (!this.isLoadingGame) {
            var n = this.saveService.getState().levelIndex;
            if (this.saveService.canEnterLevel(n)) {
                this.isLoadingGame = !0;
                var r =
                    null != (e = null == (t = this.gameLoadingTransition) ? void 0 : t.play()) ? e : Promise.resolve();
                var a = ensureSpineWasmLoaded().catch(function (e) {
                    console.warn('[HomeUI] Spine runtime unavailable; gameplay effects disabled', e);
                });
                gameAudio.playGameplayMusic();
                loadStartupBundle(STARTUP_BUNDLES.firstGame)
                    .then(function (e) {
                        return e.loadScene(i.mainSceneName, function (e, t) {
                            var n;
                            if (e || !t) {
                                i.isLoadingGame = !1;
                                null == (n = i.gameLoadingTransition) || n.hide();
                                gameAudio.playHomeMusic();
                                return void console.error('[HomeUI] Failed to load scene ' + i.mainSceneName, e);
                            }
                            Promise.all([r, a]).then(function () {
                                return director.runScene(t);
                            });
                        });
                    })
                    .catch(function (e) {
                        var t;
                        i.isLoadingGame = !1;
                        null == (t = i.gameLoadingTransition) || t.hide();
                        gameAudio.playHomeMusic();
                        console.error('[HomeUI] Failed to load first-game bundle', e);
                    });
            } else {
                this.openStaminaRecoveryPopup();
            }
        }
    }
    scheduleAutoPlayEntry() {
        var e = this;
        this.playerDataReady &&
            isAutoPlayEnabled() &&
            !this.autoPlayEntryScheduled &&
            !this.isLoadingGame &&
            ((this.autoPlayEntryScheduled = !0),
            this.scheduleOnce(function () {
                e.autoPlayEntryScheduled = !1;
                isAutoPlayEnabled() && e.openGame();
            }, 1.8));
    }
}
