/*uuid:bb16acc8-73cd-43e3-8474-503235637d51,compressedUuid:bb16azIc81D44R0UDI1Y31R*/
import { regeneratorRuntime } from './shared.utils';
import { createForOfIteratorHelperLoose, asyncToGenerator } from './shared.utils';
import { EntrySource, ResultCode, PlatformKind } from './types';
import { AppLifecycleController } from './AppLifecycle';
import { DouyinGameRecorder, UnsupportedGameRecorder } from './GameRecorder';
import { applyPreferredFrameRate } from './FrameRate';
import { captureImage } from './ImageCapture';
import { resolveSlotIndex } from './Platform';
import { consumePlatformPrelogin, logNativePlatformLoginStart, logNativePlatformLoginEnd } from './PlatformPrelogin';
import { UnsupportedRewardedVideoAd, NativeRewardedVideoAd, FailedRewardedVideoAd } from './RewardedVideoAd';
function C(e) {
    if (e) {
        return Object.entries(e)
            .map(function (e) {
                var t = e[0];
                var i = e[1];
                return encodeURIComponent(t) + '=' + encodeURIComponent(String(i));
            })
            .join('&');
    }
}
/*generateKey:*/
export class DouyinPlatform {
    kind;
    lifecycleController = void 0;
    rewardedAds = new Map();
    networkListeners = new Set();
    memoryWarningListeners = new Set();
    updateListeners = new Set();
    gameRecorder = void 0;
    updateManager = void 0;
    updateEnabled = !1;
    updateReady = !1;
    networkStatusSubscribed = !1;
    memoryWarningSubscribed = !1;
    config;
    tracker;
    login = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            var i;
            var r;
            var a;
            var o;
            var s;
            var l;
            var u;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                i = this;
                                if (null != (r = globalThis.tt) && r.login && r.getEnvInfoSync) {
                                    e.next = 3;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    this.unsupported('Login is unavailable in the current runtime.')
                                );
                            case 3:
                                e.prev = 3;
                                o = null == (a = r.getEnvInfoSync().microapp) ? void 0 : a.appId;
                                t = 'string' == typeof o ? o.trim() : void 0;
                                e.next = 11;
                                break;
                            case 8:
                                e.prev = 8;
                                e.t0 = e.catch(3);
                                return e.abrupt(
                                    'return',
                                    this.failed(this.getThrownMessage(e.t0, 'Douyin environment info failed.'))
                                );
                            case 11:
                                if (t) {
                                    e.next = 13;
                                    break;
                                }
                                return e.abrupt('return', this.failed('Douyin app ID is unavailable.'));
                            case 13:
                                e.next = 15;
                                return consumePlatformPrelogin(PlatformKind.Douyin, t);
                            case 15:
                                if (!(s = e.sent)) {
                                    e.next = 18;
                                    break;
                                }
                                return e.abrupt('return', {
                                    ok: !0,
                                    code: s,
                                    appId: t,
                                    source: 'prelogin'
                                });
                            case 18:
                                l = r.login.bind(r);
                                u = logNativePlatformLoginStart(PlatformKind.Douyin);
                                return e.abrupt(
                                    'return',
                                    new Promise(function (e) {
                                        try {
                                            l({
                                                success: function (n) {
                                                    var r = 'string' == typeof n.code ? n.code.trim() : '';
                                                    if (!r) {
                                                        logNativePlatformLoginEnd(PlatformKind.Douyin, u, 'failed');
                                                        return void e(i.failed('Douyin login returned an empty code.'));
                                                    }
                                                    logNativePlatformLoginEnd(PlatformKind.Douyin, u, 'ok');
                                                    e({
                                                        ok: !0,
                                                        code: r,
                                                        appId: t,
                                                        source: 'native'
                                                    });
                                                },
                                                fail: function (t) {
                                                    logNativePlatformLoginEnd(PlatformKind.Douyin, u, 'failed');
                                                    e(i.failed(i.getErrorMessage(t, 'Douyin login failed.')));
                                                }
                                            });
                                        } catch (t) {
                                            logNativePlatformLoginEnd(PlatformKind.Douyin, u, 'failed');
                                            e(i.failed(i.getThrownMessage(t, 'Douyin login failed.')));
                                        }
                                    })
                                );
                            case 20:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[3, 8]]
            );
        })
    );
    showRewardedVideo = asyncToGenerator(
        regeneratorRuntime().mark(function e(t, i) {
            var r;
            var a;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                if (void 0 !== (r = resolveSlotIndex(t, this.config.rewardedVideos.length))) {
                                    e.next = 3;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    this.failed('Invalid rewarded video index: ' + String(null != t ? t : 0) + '.')
                                );
                            case 3:
                                (a = this.rewardedAds.get(r)) ||
                                    ((a = this.createRewardedVideoAd(r)), this.rewardedAds.set(r, a));
                                e.prev = 5;
                                e.next = 8;
                                return a.show(i);
                            case 8:
                                return e.abrupt('return', e.sent);
                            case 9:
                                e.prev = 9;
                                return e.finish(9);
                            case 11:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[5, , 9, 11]]
            );
        })
    );
    captureImage = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                e.prev = 0;
                                e.t0 = !0;
                                e.next = 4;
                                return captureImage(t);
                            case 4:
                                e.t1 = e.sent;
                                return e.abrupt('return', {
                                    ok: e.t0,
                                    text: e.t1
                                });
                            case 8:
                                e.prev = 8;
                                e.t2 = e.catch(0);
                                return e.abrupt(
                                    'return',
                                    this.failed(this.getThrownMessage(e.t2, 'Image capture failed.'))
                                );
                            case 11:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[0, 8]]
            );
        })
    );
    share = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            var r;
            var a;
            var o;
            var s;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                r = 'number' == typeof t ? t : null == t ? void 0 : t.index;
                                if (void 0 !== (a = resolveSlotIndex(r, this.config.shares.length))) {
                                    e.next = 3;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    this.failed('Invalid share index: ' + String(null != r ? r : 0) + '.')
                                );
                            case 3:
                                o = this.config.shares[a];
                                s = 'object' == typeof t ? t.query : void 0;
                                e.prev = 4;
                                e.next = 7;
                                return this.callShare({
                                    title: o.title,
                                    desc: o.description,
                                    templateId: o.templateId,
                                    query: C(s)
                                });
                            case 7:
                                return e.abrupt('return', e.sent);
                            case 8:
                                e.prev = 8;
                                return e.finish(8);
                            case 10:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[4, , 8, 10]]
            );
        })
    );
    handleShow;
    handleHide;
    handleNetworkStatusChange;
    handleMemoryWarning;
    handleUpdateReady;
    handleUpdateFailed;
    handleRuntimeError;
    handleUnhandledRejection;
    constructor(e, t) {
        var i;
        var n;
        var r;
        var o;
        var s;
        var l = this;
        this.kind = PlatformKind.Douyin;
        this.lifecycleController = void 0;
        this.rewardedAds = new Map();
        this.networkListeners = new Set();
        this.memoryWarningListeners = new Set();
        this.updateListeners = new Set();
        this.gameRecorder = void 0;
        this.updateManager = void 0;
        this.updateEnabled = !1;
        this.updateReady = !1;
        this.networkStatusSubscribed = !1;
        this.memoryWarningSubscribed = !1;
        this.handleShow = function (e) {
            applyPreferredFrameRate(globalThis.tt, l.config.preferredFrameRate, 'Douyin');
            l.lifecycleController.handleShow(l.toLaunchContext(e));
        };
        this.handleHide = function () {
            l.lifecycleController.handleHide();
        };
        this.handleNetworkStatusChange = function (e) {
            for (
                var t, i = l.toNetworkStatus(e), n = createForOfIteratorHelperLoose(l.networkListeners);
                !(t = n()).done;
            ) {
                (0, t.value)(i);
            }
        };
        this.handleMemoryWarning = function (e) {
            for (
                var t = 'number' == typeof e.level && Number.isFinite(e.level) ? e.level : null,
                    i = 0,
                    n = Array.from(l.memoryWarningListeners);
                i < n.length;
                i++
            ) {
                var r = n[i];
                try {
                    (r as any)(t);
                } catch (e) {
                    console.error('Douyin memory warning listener failed.', e);
                }
            }
        };
        this.handleUpdateReady = function () {
            l.updateReady = !0;
            for (var e = 0, t = Array.from(l.updateListeners); e < t.length; e++) {
                var i = t[e];
                l.notifyUpdateListener(i);
            }
        };
        this.handleUpdateFailed = function () {
            l.updateReady = !1;
            console.warn('[platform:douyin] update download failed.');
        };
        this.handleRuntimeError = function (e) {
            console.error('[platform:douyin] runtime error.', l.getThrownMessage(e, 'Unknown runtime error.'));
        };
        this.handleUnhandledRejection = function (e) {
            console.error(
                '[platform:douyin] unhandled promise rejection.',
                l.getThrownMessage(e.reason, 'Unknown rejection reason.')
            );
        };
        this.config = e;
        this.tracker = t;
        this.lifecycleController = new AppLifecycleController(
            this.toLaunchContext(
                null == (i = globalThis.tt) || null == i.getLaunchOptionsSync ? void 0 : i.getLaunchOptionsSync()
            )
        );
        applyPreferredFrameRate(globalThis.tt, this.config.preferredFrameRate, 'Douyin');
        null == (n = globalThis.tt) || null == n.onShow || n.onShow(this.handleShow);
        null == (r = globalThis.tt) || null == r.onHide || r.onHide(this.handleHide);
        null == (o = globalThis.tt) || null == o.onError || o.onError(this.handleRuntimeError);
        null == (s = globalThis.tt) ||
            null == s.onUnhandledRejection ||
            s.onUnhandledRejection(this.handleUnhandledRejection);
        this.refreshMenuShare();
    }
    get lifecycle() {
        return this.lifecycleController;
    }
    get recorder() {
        var e = this;
        if (!this.gameRecorder) {
            var t;
            var i =
                null == (t = globalThis.tt) || null == t.getGameRecorderManager ? void 0 : t.getGameRecorderManager();
            this.gameRecorder = i
                ? new DouyinGameRecorder(i, function (t) {
                      return e.shareRecordedVideo(t);
                  })
                : new UnsupportedGameRecorder(this.kind);
        }
        return this.gameRecorder;
    }
    refreshMenuShare() {
        var e = this.config.shares[0];
        var t = globalThis.tt;
        e &&
            t &&
            (null == t.onShareAppMessage ||
                t.onShareAppMessage(function () {
                    return {
                        title: e.title,
                        desc: e.description,
                        templateId: e.templateId
                    };
                }),
            null == t.showShareMenu || t.showShareMenu());
    }
    reportInteractive(e) {}
    createRewardedVideoAd(e) {
        var t = this;
        var i = this.config.rewardedVideos[e];
        var n = this.tracker.createRewardedVideoReporter(e, i.adUnitId);
        try {
            var r;
            var a;
            var o =
                null == (r = globalThis.tt) || null == r.createRewardedVideoAd
                    ? void 0
                    : r.createRewardedVideoAd({
                          adUnitId: i.adUnitId
                      });
            return o
                ? (a = new NativeRewardedVideoAd(o, this.kind, {
                      nativeAutoLoads: !1,
                      reloadAfterClose: !0,
                      reporter: n,
                      onInvalidated: function () {
                          t.rewardedAds.get(e) === a && t.rewardedAds.delete(e);
                      }
                  }))
                : new UnsupportedRewardedVideoAd(this.kind, n);
        } catch (e) {
            return new FailedRewardedVideoAd(
                this.kind,
                this.getThrownMessage(e, 'Rewarded video ad creation failed.'),
                n
            );
        }
    }
    async checkShortcut() {
        var t;
        var i;
        t = this;
        i = globalThis.tt;
        return null != i && i.checkShortcut
            ? new Promise(function (e) {
                  try {
                      null == i.checkShortcut ||
                          i.checkShortcut({
                              success: function (t) {
                                  return e({
                                      ok: !0,
                                      exists: t.status.exist,
                                      needUpdate: t.status.needUpdate
                                  });
                              },
                              fail: function (i) {
                                  return e(t.failed(t.getErrorMessage(i, 'Desktop shortcut check failed.')));
                              }
                          });
                  } catch (i) {
                      e(t.failed(t.getThrownMessage(i, 'Desktop shortcut check failed.')));
                  }
              })
            : this.unsupported('Desktop shortcuts are unavailable in the current runtime.');
    }
    async addShortcut() {
        var t;
        var i;
        i = null == (t = globalThis.tt) ? void 0 : t.addShortcut;
        return i
            ? this.callAction(i, {})
            : this.unsupported('Desktop shortcuts are unavailable in the current runtime.');
    }
    async checkSidebar() {
        var t;
        var i;
        i = this;
        return null != (t = globalThis.tt) && t.checkScene
            ? new Promise(function (e) {
                  try {
                      var t;
                      null == (t = globalThis.tt) ||
                          null == t.checkScene ||
                          t.checkScene({
                              scene: 'sidebar',
                              success: function (t) {
                                  return e({
                                      ok: !0,
                                      available: t.isExist
                                  });
                              },
                              fail: function (t) {
                                  return e(i.failed(i.getErrorMessage(t, 'Sidebar availability check failed.')));
                              }
                          });
                  } catch (t) {
                      e(i.failed(i.getThrownMessage(t, 'Sidebar availability check failed.')));
                  }
              })
            : this.unsupported('Sidebar is unavailable in the current runtime.');
    }
    async openSidebar() {
        var t;
        return null != (t = globalThis.tt) && t.navigateToScene
            ? this.callAction(globalThis.tt.navigateToScene, {
                  scene: 'sidebar'
              })
            : this.unsupported('Sidebar is unavailable in the current runtime.');
    }
    getSafeArea() {
        var e;
        var t;
        var i;
        var n;
        var r = this.getSystemInfo();
        if (!r) {
            return null;
        }
        if (!r.safeArea) {
            return {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                width: null != (i = r.screenWidth) ? i : 0,
                height: null != (n = r.screenHeight) ? n : 0
            };
        }
        var a = null != (e = r.screenWidth) ? e : r.safeArea.right;
        var o = null != (t = r.screenHeight) ? t : r.safeArea.bottom;
        return {
            top: r.safeArea.top,
            right: Math.max(0, a - r.safeArea.right),
            bottom: Math.max(0, o - r.safeArea.bottom),
            left: r.safeArea.left,
            width: r.safeArea.width,
            height: r.safeArea.height
        };
    }
    getDeviceInfo() {
        var e = this.getSystemInfo();
        return {
            platform: this.kind,
            language: null == e ? void 0 : e.language,
            pixelRatio: null == e ? void 0 : e.pixelRatio,
            screenWidth: null == e ? void 0 : e.screenWidth,
            screenHeight: null == e ? void 0 : e.screenHeight
        };
    }
    async getNetworkStatus() {
        var t;
        var i;
        t = this;
        i = globalThis.tt;
        return null != i && i.getNetworkType
            ? new Promise(function (e) {
                  try {
                      null == i.getNetworkType ||
                          i.getNetworkType({
                              success: function (i) {
                                  e(
                                      t.toNetworkStatus({
                                          networkType: i.networkType
                                      })
                                  );
                              },
                              fail: function () {
                                  e(null);
                              }
                          });
                  } catch (t) {
                      e(null);
                  }
              })
            : null;
    }
    onNetworkStatusChange(e) {
        var t = this;
        var i = globalThis.tt;
        if (null == i || !i.onNetworkStatusChange) {
            return function () {};
        }
        var n = function (t) {
            e(t);
        };
        this.networkListeners.add(n);
        this.networkStatusSubscribed ||
            (i.onNetworkStatusChange(this.handleNetworkStatusChange), (this.networkStatusSubscribed = !0));
        var r = !0;
        return function () {
            r &&
                ((r = !1),
                t.networkListeners.delete(n),
                0 === t.networkListeners.size &&
                    t.networkStatusSubscribed &&
                    i.offNetworkStatusChange &&
                    (i.offNetworkStatusChange(t.handleNetworkStatusChange), (t.networkStatusSubscribed = !1)));
        };
    }
    onMemoryWarning(e) {
        var t = this;
        var i = globalThis.tt;
        if (null == i || !i.onMemoryWarning) {
            return function () {};
        }
        var n = function (t) {
            e(t);
        };
        this.memoryWarningListeners.add(n);
        this.memoryWarningSubscribed ||
            (i.onMemoryWarning(this.handleMemoryWarning), (this.memoryWarningSubscribed = !0));
        var r = !0;
        return function () {
            r &&
                ((r = !1),
                t.memoryWarningListeners.delete(n),
                0 === t.memoryWarningListeners.size &&
                    t.memoryWarningSubscribed &&
                    i.offMemoryWarning &&
                    (i.offMemoryWarning(t.handleMemoryWarning), (t.memoryWarningSubscribed = !1)));
        };
    }
    async vibrate(t) {
        var i;
        var r;
        var a;
        a =
            'long' === (null == t ? void 0 : t.type)
                ? null == (i = globalThis.tt)
                    ? void 0
                    : i.vibrateLong
                : null == (r = globalThis.tt)
                  ? void 0
                  : r.vibrateShort;
        return a ? this.callAction(a, {}) : this.unsupported('Vibration is unavailable in the current runtime.');
    }
    async setClipboard(t) {
        var i;
        return null != (i = globalThis.tt) && i.setClipboardData
            ? this.callAction(globalThis.tt.setClipboardData, {
                  data: t
              })
            : this.unsupported('Clipboard writing is unavailable in the current runtime.');
    }
    async getClipboard() {
        var t;
        var i;
        i = this;
        return null != (t = globalThis.tt) && t.getClipboardData
            ? new Promise(function (e) {
                  try {
                      var t;
                      null == (t = globalThis.tt) ||
                          null == t.getClipboardData ||
                          t.getClipboardData({
                              success: function (t) {
                                  e({
                                      ok: !0,
                                      text: t.data
                                  });
                              },
                              fail: function (t) {
                                  e(i.failed(i.getErrorMessage(t, 'Clipboard reading failed.')));
                              }
                          });
                  } catch (t) {
                      e(i.failed(i.getThrownMessage(t, 'Clipboard reading failed.')));
                  }
              })
            : this.unsupported('Clipboard reading is unavailable in the current runtime.');
    }
    async showToast(t) {
        var i;
        return null != (i = globalThis.tt) && i.showToast
            ? this.callAction(globalThis.tt.showToast, {
                  title: t.title,
                  duration: t.durationMs
              })
            : this.unsupported('Toast is unavailable in the current runtime.');
    }
    showLoading(e) {
        var t;
        null == (t = globalThis.tt) ||
            null == t.showLoading ||
            t.showLoading({
                title: null == e ? void 0 : e.title
            });
    }
    hideLoading() {
        var e;
        null == (e = globalThis.tt) || null == e.hideLoading || e.hideLoading();
    }
    async exitGame() {
        var t;
        return null != (t = globalThis.tt) && t.exitMiniProgram
            ? this.callAction(globalThis.tt.exitMiniProgram, {})
            : this.unsupported('Mini-game exit is unavailable in the current runtime.');
    }
    enableUpdate() {
        if (!this.updateEnabled) {
            var e;
            this.updateEnabled = !0;
            try {
                var t;
                e = null == (t = globalThis.tt) || null == t.getUpdateManager ? void 0 : t.getUpdateManager();
            } catch (e) {
                return;
            }
            if (e) {
                this.updateManager = e;
                try {
                    null == e.onUpdateReady || e.onUpdateReady(this.handleUpdateReady);
                } catch (e) {}
                try {
                    null == e.onUpdateFailed || e.onUpdateFailed(this.handleUpdateFailed);
                } catch (e) {}
            }
        }
    }
    onUpdateReady(e) {
        var t = this;
        var i = function () {
            e();
        };
        this.updateListeners.add(i);
        this.updateReady && this.notifyUpdateListener(i);
        var n = !0;
        return function () {
            n && ((n = !1), t.updateListeners.delete(i));
        };
    }
    async applyUpdate() {
        var t;
        if (!(t = this.updateManager)) {
            return this.unsupported('Update manager is unavailable in the current runtime.');
        }
        if (!this.updateReady) {
            return this.failed('No update is ready to apply.');
        }
        return (
            t.applyUpdate(),
            {
                ok: !0
            }
        );
    }
    getSystemInfo() {
        var e;
        return null != (e = globalThis.tt) && e.getSystemInfoSync ? globalThis.tt.getSystemInfoSync() : null;
    }
    toLaunchContext(e) {
        var i;
        var n = null != (i = null == e ? void 0 : e.query) ? i : {};
        return Object.assign(
            {
                scene: void 0 === (null == e ? void 0 : e.scene) ? '' : String(e.scene),
                query: Object.assign({}, n),
                entrySource: this.resolveEntrySource(e)
            },
            null != e && e.referrerInfo
                ? {
                      referrer: {
                          appId: e.referrerInfo.appId,
                          extraData: e.referrerInfo.extraData ? Object.assign({}, e.referrerInfo.extraData) : void 0
                      }
                  }
                : {}
        );
    }
    resolveEntrySource(e) {
        return void 0 !== (t = null == e ? void 0 : e.scene) && String(t).trim().endsWith('1020')
            ? EntrySource.DouyinDesktop
            : 'homepage' === (null == e ? void 0 : e.launch_from) && 'sidebar_card' === e.location
              ? EntrySource.DouyinSidebar
              : EntrySource.Normal;
        var t;
    }
    notifyUpdateListener(e) {
        try {
            e();
        } catch (e) {}
    }
    async shareRecordedVideo(t) {
        return this.callShare({
            channel: 'video',
            title: t.title,
            desc: t.description,
            templateId: t.templateId,
            query: C(t.query),
            extra: {
                videoPath: t.videoPath,
                videoTopics: t.topics,
                hashtag_list: t.topics,
                withVideoId: !0
            }
        });
    }
    async callShare(i) {
        var r;
        var a;
        r = this;
        a = globalThis.tt;
        return null != a && a.shareAppMessage
            ? new Promise(function (e) {
                  try {
                      null == a.shareAppMessage ||
                          a.shareAppMessage(
                              Object.assign({}, i, {
                                  success: function () {
                                      return e({
                                          ok: !0
                                      });
                                  },
                                  fail: function (t) {
                                      return e({
                                          ok: !1,
                                          code: 10502 === t.errNo ? ResultCode.Canceled : ResultCode.Failed,
                                          platform: r.kind,
                                          message: r.getErrorMessage(t, 'Sharing failed.')
                                      });
                                  }
                              })
                          );
                  } catch (t) {
                      e(r.failed(r.getThrownMessage(t, 'Sharing failed.')));
                  }
              })
            : this.unsupported('Sharing is unavailable in the current runtime.');
    }
    toNetworkStatus(e) {
        var t;
        var i = e.networkType || 'unknown';
        var n = null != (t = e.isConnected) ? t : 'none' !== i;
        return {
            type: i,
            isConnected: n,
            isWeak: n && ('2g' === i || '3g' === i)
        };
    }
    async callAction(i, r) {
        var a;
        a = this;
        return new Promise(function (e) {
            try {
                i(
                    Object.assign({}, r, {
                        success: function () {
                            return e({
                                ok: !0
                            });
                        },
                        fail: function (t) {
                            e(a.failed(a.getErrorMessage(t, 'Douyin system action failed.')));
                        }
                    })
                );
            } catch (t) {
                e(a.failed(a.getThrownMessage(t, 'Douyin system action failed.')));
            }
        });
    }
    unsupported(e) {
        return {
            ok: !1,
            code: ResultCode.Unsupported,
            platform: this.kind,
            message: e
        };
    }
    failed(e) {
        return {
            ok: !1,
            code: ResultCode.Failed,
            platform: this.kind,
            message: e
        };
    }
    getErrorMessage(e, t) {
        return (null == e ? void 0 : e.errMsg) || t;
    }
    getThrownMessage(e, t) {
        return e instanceof Error
            ? e.message
            : 'string' == typeof e && e.length > 0
              ? e
              : 'object' == typeof e &&
                  null !== e &&
                  'errMsg' in e &&
                  'string' == typeof e.errMsg &&
                  e.errMsg.length > 0
                ? e.errMsg
                : t;
    }
}
