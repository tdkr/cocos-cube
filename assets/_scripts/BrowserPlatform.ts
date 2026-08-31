/*uuid:c844c5a5-7158-47b1-b3f6-d74cc8ea21dc,compressedUuid:c844cWlcVhHsbP210zI6iHc*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
import { ResultCode, PlatformKind, EntrySource } from './types';
import { AppLifecycleController } from './AppLifecycle';
import { SuccessfulGameRecorder } from './GameRecorder';
import { captureImage } from './ImageCapture';
import { resolveSlotIndex } from './Platform';
function p(e, t) {
    return e instanceof Error ? e.message : t;
}
/*generateKey:*/
export class BrowserPlatform {
    kind;
    recorder;
    lifecycleController;
    clipboardText;
    shortcutExists;
    config;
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
                                return e.abrupt('return', this.failed(p(e.t2, 'Image capture failed.')));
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
    handleVisibilityChange;
    handleRuntimeError;
    handleUnhandledRejection;
    constructor(e) {
        var t = this;
        this.kind = PlatformKind.Browser;
        this.recorder = new SuccessfulGameRecorder();
        this.lifecycleController = new AppLifecycleController({
            scene: 'preview',
            query: {},
            entrySource: EntrySource.Normal
        });
        this.clipboardText = '';
        this.shortcutExists = !1;
        this.handleVisibilityChange = function () {
            'visible' === document.visibilityState
                ? t.lifecycleController.handleShow(t.lifecycleController.state.context)
                : t.lifecycleController.handleHide();
        };
        this.handleRuntimeError = function (e) {
            var t;
            console.error('[platform:browser] runtime error.', null != (t = e.error) ? t : e.message);
        };
        this.handleUnhandledRejection = function (e) {
            console.error('[platform:browser] unhandled promise rejection.', e.reason);
        };
        this.config = e;
        'undefined' != typeof document && document.addEventListener('visibilitychange', this.handleVisibilityChange);
        'undefined' != typeof window &&
            (window.addEventListener('error', this.handleRuntimeError),
            window.addEventListener('unhandledrejection', this.handleUnhandledRejection));
    }
    get lifecycle() {
        return this.lifecycleController;
    }
    async login() {
        return {
            ok: !0,
            code: 'browser-code',
            appId: this.config.variantId || 'browser-app',
            source: 'browser'
        };
    }
    async showRewardedVideo(t) {
        return void 0 === resolveSlotIndex(t, this.config.rewardedVideos.length)
            ? this.failed('Invalid rewarded video index: ' + String(null != t ? t : 0) + '.')
            : {
                  ok: !0,
                  completed: !0,
                  count: 1
              };
    }
    async share(t) {
        var i;
        var r;
        var a;
        var s;
        i = 'number' == typeof t ? t : null == t ? void 0 : t.index;
        if (void 0 === (r = resolveSlotIndex(i, this.config.shares.length))) {
            return this.failed('Invalid share index: ' + String(null != i ? i : 0) + '.');
        }
        a = this.config.shares[r];
        if (!(s = 'undefined' != typeof window['navigator'] ? window['navigator'].share : void 0)) {
            return {
                ok: !0
            };
        }
        await s.call(window['navigator'], {
            title: a.title,
            text: a.description
        });
        return {
            ok: !0
        };
    }
    refreshMenuShare(...args: any[]) {}
    reportInteractive(e) {}
    async checkShortcut() {
        return {
            ok: !0,
            exists: this.shortcutExists,
            needUpdate: !1
        };
    }
    async addShortcut() {
        return (
            (this.shortcutExists = !0),
            {
                ok: !0
            }
        );
    }
    async checkSidebar() {
        return {
            ok: !0,
            available: !0
        };
    }
    async openSidebar() {
        return (
            this.lifecycleController.handleHide(),
            this.lifecycleController.handleShow(
                Object.assign({}, this.lifecycleController.state.context, {
                    entrySource: EntrySource.DouyinSidebar
                })
            ),
            {
                ok: !0
            }
        );
    }
    getSafeArea() {
        return {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            width: 'undefined' != typeof window ? window.innerWidth : 0,
            height: 'undefined' != typeof window ? window.innerHeight : 0
        };
    }
    getDeviceInfo() {
        return {
            platform: this.kind,
            userAgent: 'undefined' != typeof window['navigator'] ? window['navigator'].userAgent : void 0,
            language: 'undefined' != typeof window['navigator'] ? window['navigator'].language : void 0,
            pixelRatio: 'undefined' != typeof window ? window.devicePixelRatio : void 0,
            screenWidth: 'undefined' != typeof window ? window.screen.width : void 0,
            screenHeight: 'undefined' != typeof window ? window.screen.height : void 0
        };
    }
    async getNetworkStatus() {
        var t;
        t = 'undefined' == typeof window['navigator'] || window['navigator'].onLine;
        return {
            type: t ? 'unknown' : 'none',
            isConnected: t,
            isWeak: !1
        };
    }
    onNetworkStatusChange(e) {
        if ('undefined' == typeof window) {
            return function () {};
        }
        var t = function () {
            var t = window['navigator'].onLine;
            e({
                type: t ? 'unknown' : 'none',
                isConnected: t,
                isWeak: !1
            });
        };
        window.addEventListener('online', t);
        window.addEventListener('offline', t);
        return function () {
            window.removeEventListener('online', t);
            window.removeEventListener('offline', t);
        };
    }
    onMemoryWarning(e) {
        return function () {};
    }
    async vibrate(t) {
        return 'undefined' == typeof window['navigator'] || 'function' != typeof window['navigator'].vibrate
            ? this.unsupported('Vibration is unavailable in the current runtime.')
            : (window['navigator'].vibrate('long' === (null == t ? void 0 : t.type) ? 400 : 50),
              {
                  ok: !0
              });
    }
    async setClipboard(t) {
        var i;
        this.clipboardText = t;
        await (null == (i = window['navigator']) || null == (i = i.clipboard) ? void 0 : i.writeText(t));
        return {
            ok: !0
        };
    }
    async getClipboard() {
        var t;
        var i;
        i = await (null == (t = window['navigator']) || null == (t = t.clipboard) ? void 0 : t.readText());
        return {
            ok: !0,
            text: null != i ? i : this.clipboardText
        };
    }
    async showToast(t) {
        return (
            console.info('[toast] ' + t.title),
            {
                ok: !0
            }
        );
    }
    showLoading(e) {}
    hideLoading(...args: any[]) {}
    async exitGame() {
        return this.unsupported('Mini-game exit is unavailable in browser preview.');
    }
    enableUpdate(...args: any[]) {}
    onUpdateReady(e) {
        return function () {};
    }
    async applyUpdate() {
        return this.unsupported('Update manager is unavailable in browser preview.');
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
}
