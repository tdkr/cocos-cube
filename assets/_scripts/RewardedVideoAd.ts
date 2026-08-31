/*uuid:2a2a79f7-fc53-4c62-9daa-ccdc4292317f,compressedUuid:2a2a7n3/FNMYp2qzNxCkjF/*/
import { regeneratorRuntime } from './shared.utils';
import { inheritsLoose, wrapNativeSuper, asyncToGenerator } from './shared.utils';
import { ResultCode, PlatformKind } from './types';
var c: any = (function (e: any): any {
    function i() {
        return e.apply(this, arguments) || this;
    }
    inheritsLoose(i, e);
    return i;
})(wrapNativeSuper(Error));
function h(e, t) {
    if (e && 'object' == typeof e && 'errMsg' in e) {
        var n = e.errMsg;
        if ('string' == typeof n && n) {
            return n;
        }
    }
    return e instanceof Error ? e.message : t;
}
function d(e, t) {
    if (e && 'object' == typeof e) {
        var n = e;
        return Object.assign(
            {},
            'number' == typeof n.errCode
                ? {
                      errCode: n.errCode
                  }
                : {},
            'number' == typeof n.errNo
                ? {
                      errNo: n.errNo
                  }
                : {},
            {
                errMsg:
                    'string' == typeof n.errMsg && n.errMsg
                        ? n.errMsg
                        : 'string' == typeof n.message && n.message
                          ? n.message
                          : t
            }
        );
    }
    return {
        errMsg: h(e, t)
    };
}
function p(e, t) {
    var i;
    var n;
    return {
        errCode: null != (i = t.errCode) ? i : null == e ? void 0 : e.errCode,
        errNo: null != (n = t.errNo) ? n : null == e ? void 0 : e.errNo,
        errMsg: t.errMsg || (null == e ? void 0 : e.errMsg)
    };
}
function f(e, t, i) {
    if (e) {
        try {
            e.start(i);
            e.showFail(
                {
                    errMsg: t
                },
                i
            );
        } catch (e) {
            console.warn('[rewarded-video] Reporter failed.', e);
        }
    }
}
/*generateKey:*/
export class NativeRewardedVideoAd {
    loaded = !1;
    destroyed = !1;
    showing = !1;
    loadTask = void 0;
    lastLoadError = void 0;
    pendingShow = void 0;
    reportAttempt = void 0;
    cancelLoadWait = void 0;
    native;
    platform;
    options;
    handleLoad;
    handleError;
    handleClose;
    constructor(e, t, i) {
        var n = this;
        this.loaded = !1;
        this.destroyed = !1;
        this.showing = !1;
        this.loadTask = void 0;
        this.lastLoadError = void 0;
        this.pendingShow = void 0;
        this.reportAttempt = void 0;
        this.cancelLoadWait = void 0;
        this.handleLoad = function () {
            n.loaded = !0;
            n.lastLoadError = void 0;
        };
        this.handleError = function (e) {
            n.loaded = !1;
            if (n.showing) {
                n.showing = !1;
                var t = n.reportAttempt;
                t && n.reportFailure(t, 'show', e);
                n.finishShow(n.failed(e.errMsg || 'Rewarded video ad failed.'));
            } else {
                n.lastLoadError = p(n.lastLoadError, e);
            }
        };
        this.handleClose = function (e) {
            var t = n.reportAttempt;
            if (n.showing && n.pendingShow && t && !t.terminal) {
                var i =
                    null == e
                        ? n.platform === PlatformKind.Wechat
                        : ('number' == typeof e.count && e.count > 0) || !0 === e.isEnded;
                var r =
                    i && 'number' == typeof (null == e ? void 0 : e.count) && Number.isFinite(e.count) && e.count > 0
                        ? Math.max(e.count, 1)
                        : i
                          ? 1
                          : 0;
                n.loaded = !1;
                n.showing = !1;
                n.reportTerminal(t, function (e) {
                    return i ? e.end(t.positionTag) : e.cancel(t.positionTag);
                });
                n.finishShow({
                    ok: !0,
                    completed: i,
                    count: r
                });
                n.options.reloadAfterClose && !n.destroyed && n.load();
            }
        };
        this.native = e;
        this.platform = t;
        this.options = i;
        null == e.onLoad || e.onLoad(this.handleLoad);
        null == e.onError || e.onError(this.handleError);
        null == e.onClose || e.onClose(this.handleClose);
        i.nativeAutoLoads || this.load();
    }
    show = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            var i;
            var r;
            var a;
            var o;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                i = this;
                                if (!this.destroyed) {
                                    e.next = 3;
                                    break;
                                }
                                return e.abrupt('return', this.failed('Rewarded video ad has been destroyed.'));
                            case 3:
                                if (!this.pendingShow) {
                                    e.next = 5;
                                    break;
                                }
                                return e.abrupt('return', this.failed('Rewarded video ad is already showing.'));
                            case 5:
                                r = {
                                    loadReported: !1,
                                    terminal: !1,
                                    positionTag: t
                                };
                                this.reportAttempt = r;
                                this.report(function (e) {
                                    return e.start(r.positionTag);
                                });
                                a = new Promise(function (e) {
                                    i.pendingShow = e;
                                });
                                e.next = 10;
                                return this.displayWithRetry(r);
                            case 10:
                                o = e.sent;
                                return e.abrupt(
                                    'return',
                                    !1 === o.ok
                                        ? (this.reportFailure(r, 'show', d(o, 'Rewarded video ad display failed.')),
                                          this.finishShow(o),
                                          a)
                                        : (this.destroyed
                                              ? (this.reportFailure(r, 'show', {
                                                    errMsg: 'Rewarded video ad has been destroyed.'
                                                }),
                                                this.finishShow(this.failed('Rewarded video ad has been destroyed.')))
                                              : ((this.showing = !0),
                                                (this.loaded = !1),
                                                this.report(function (e) {
                                                    return e.show(r.positionTag);
                                                })),
                                          a)
                                );
                            case 12:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this
            );
        })
    );
    displayWithRetry = asyncToGenerator(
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
                                if (!this.loadTask) {
                                    e.next = 10;
                                    break;
                                }
                                e.next = 3;
                                return this.loadTask;
                            case 3:
                                if (!(i = e.sent).ok) {
                                    e.next = 8;
                                    break;
                                }
                                this.reportLoad(t);
                                e.next = 10;
                                break;
                            case 8:
                                if (!this.destroyed) {
                                    e.next = 10;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    (this.reportFailure(
                                        t,
                                        'load',
                                        null != (r = this.lastLoadError) ? r : d(i, 'Rewarded video ad loading failed.')
                                    ),
                                    i)
                                );
                            case 10:
                                if (!this.destroyed) {
                                    e.next = 12;
                                    break;
                                }
                                return e.abrupt('return', this.failed('Rewarded video ad has been destroyed.'));
                            case 12:
                                this.loaded && this.reportLoad(t);
                                e.prev = 13;
                                e.next = 16;
                                return this.native.show();
                            case 16:
                                this.reportLoad(t);
                                return e.abrupt('return', {
                                    ok: !0
                                });
                            case 20:
                                e.prev = 20;
                                e.t0 = e.catch(13);
                                this.loaded = !1;
                            case 23:
                                this.lastLoadError = void 0;
                                e.next = 26;
                                return this.load();
                            case 26:
                                if ((o = e.sent).ok) {
                                    e.next = 29;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    (this.reportFailure(
                                        t,
                                        'load',
                                        null != (a = this.lastLoadError) ? a : d(o, 'Rewarded video ad loading failed.')
                                    ),
                                    o)
                                );
                            case 29:
                                this.reportLoad(t);
                                if (!this.destroyed) {
                                    e.next = 31;
                                    break;
                                }
                                return e.abrupt('return', this.failed('Rewarded video ad has been destroyed.'));
                            case 31:
                                e.prev = 31;
                                e.next = 34;
                                return this.native.show();
                            case 34:
                                return e.abrupt('return', {
                                    ok: !0
                                });
                            case 37:
                                e.prev = 37;
                                e.t1 = e.catch(31);
                                l = d(e.t1, 'Rewarded video ad display failed.');
                                return e.abrupt(
                                    'return',
                                    (this.reportFailure(t, 'show', l),
                                    this.failed(null != (s = l.errMsg) ? s : 'Rewarded video ad display failed.'))
                                );
                            case 41:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [
                    [13, 20],
                    [31, 37]
                ]
            );
        })
    );
    async load() {
        var t;
        var i;
        if (this.destroyed) {
            return this.failed('Rewarded video ad has been destroyed.');
        }
        if (this.loaded) {
            return {
                ok: !0
            };
        }
        if (this.showing) {
            return this.failed('Rewarded video ad is currently showing.');
        }
        if (this.loadTask) {
            return this.loadTask;
        }
        t = this.loadNative();
        this.loadTask = t;
        i = await t;
        return (this.loadTask === t && (this.loadTask = void 0), i);
    }
    destroy() {
        var e;
        var t;
        var i;
        if (!this.destroyed) {
            this.destroyed = !0;
            this.showing = !1;
            null == (e = this.cancelLoadWait) || e.call(this);
            var n = this.reportAttempt;
            n &&
                this.reportFailure(n, 'show', {
                    errMsg: 'Rewarded video ad was destroyed.'
                });
            this.finishShow(this.failed('Rewarded video ad was destroyed.'));
            this.disposeNative();
            null == (t = (i = this.options).onInvalidated) || t.call(i);
        }
    }
    invalidate() {
        var e;
        var t;
        this.destroyed ||
            ((this.destroyed = !0),
            (this.showing = !1),
            this.disposeNative(),
            null == (e = (t = this.options).onInvalidated) || e.call(t));
    }
    disposeNative() {
        var e;
        var t;
        var i;
        var n;
        var r;
        var a;
        null == (e = (t = this.native).offLoad) || e.call(t, this.handleLoad);
        null == (i = (n = this.native).offError) || i.call(n, this.handleError);
        null == (r = (a = this.native).offClose) || r.call(a, this.handleClose);
        try {
            var o;
            var s;
            Promise.resolve(null == (o = (s = this.native).destroy) ? void 0 : o.call(s)).catch(function (e) {});
        } catch (e) {}
    }
    async loadNative() {
        var t;
        var i;
        this.lastLoadError = void 0;
        await this.waitForLoad(this.native.load());
        return this.destroyed
            ? this.failed('Rewarded video ad has been destroyed.')
            : ((this.loaded = !0),
              {
                  ok: !0
              });
    }
    waitForLoad(e) {
        var t = this;
        return new Promise(function (i, n) {
            var r;
            var a = !1;
            var o = function () {
                t.cancelLoadWait === l && (t.cancelLoadWait = void 0);
            };
            var s = function () {
                void 0 !== r && (window['clearTimeout'](r), (r = void 0));
            };
            var l = function () {
                a || ((a = !0), s(), o(), n(new Error('Rewarded video ad has been destroyed.')));
            };
            t.cancelLoadWait = l;
            e.then(
                function (e) {
                    a || ((a = !0), s(), o(), i(e));
                },
                function (e) {
                    a || ((a = !0), s(), o(), n(e));
                }
            );
            r = setTimeout(function () {
                a || ((a = !0), o(), n(new c('Rewarded video ad loading timed out after 10 seconds.')));
            }, 1e4);
        });
    }
    reportLoad(e) {
        e.terminal ||
            e.loadReported ||
            ((e.loadReported = !0),
            this.report(function (t) {
                return t.load(e.positionTag);
            }));
    }
    reportFailure(e, t, i) {
        this.reportTerminal(e, function (n) {
            return 'load' === t ? n.loadFail(i, e.positionTag) : n.showFail(i, e.positionTag);
        });
    }
    reportTerminal(e, t) {
        e.terminal || ((e.terminal = !0), this.report(t), this.reportAttempt === e && (this.reportAttempt = void 0));
    }
    report(e) {
        var t = this.options.reporter;
        if (t) {
            try {
                e(t);
            } catch (e) {
                console.warn('[rewarded-video] Reporter failed.', e);
            }
        }
    }
    finishShow(e) {
        var t = this.pendingShow;
        this.pendingShow = void 0;
        null == t || t(e);
    }
    failed(e) {
        return {
            ok: !1,
            code: ResultCode.Failed,
            platform: this.platform,
            message: e
        };
    }
}
/*generateKey:*/
export class UnsupportedRewardedVideoAd {
    platform;
    reporter;
    constructor(e, t) {
        this.platform = e;
        this.reporter = t;
    }
    async load() {
        return this.unsupported();
    }
    async show(t) {
        return (f(this.reporter, 'Rewarded video ads are unavailable in the current runtime.', t), this.unsupported());
    }
    destroy(...args: any[]) {}
    unsupported() {
        return {
            ok: !1,
            code: ResultCode.Unsupported,
            platform: this.platform,
            message: 'Rewarded video ads are unavailable in the current runtime.'
        };
    }
}
/*generateKey:*/
export class FailedRewardedVideoAd {
    platform;
    message;
    reporter;
    constructor(e, t, i) {
        this.platform = e;
        this.message = t;
        this.reporter = i;
    }
    async load() {
        return this.failed();
    }
    async show(t) {
        return (f(this.reporter, this.message, t), this.failed());
    }
    destroy(...args: any[]) {}
    failed() {
        return {
            ok: !1,
            code: ResultCode.Failed,
            platform: this.platform,
            message: this.message
        };
    }
}
