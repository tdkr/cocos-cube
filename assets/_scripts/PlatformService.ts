/*uuid:d9d1af6e-31d1-455d-8509-b0e0b7c0ce21,compressedUuid:d9d1a9uMdFFXYUJsOC3wM4h*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
/*generateKey:*/
export class PlatformService {
    share;
    constructor(e?) {
        void 0 === e &&
            (e = function () {
                return Promise.resolve(!1);
            });
        this.share = e;
    }
    completeRewardAction = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            var r;
            var a;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                r = this.getPlatformName();
                                if ('visit' !== t) {
                                    e.next = 3;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    'douyin' === r || 'bilibili' === r
                                        ? this.invoke(this.getApi().navigateToScene, {
                                              scene: 'sidebar'
                                          })
                                        : 'web' === r
                                );
                            case 3:
                                if ('web' !== r) {
                                    e.next = 5;
                                    break;
                                }
                                return e.abrupt('return', !0);
                            case 5:
                                if ('favorite' !== t || 'wechat' !== r) {
                                    e.next = 7;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    this.invoke(this.getApi().checkIsAddedToMyMiniProgram, {}, function (e) {
                                        return !0 === e.added;
                                    })
                                );
                            case 7:
                                if ('desktop' !== t || ('douyin' !== r && 'bilibili' !== r)) {
                                    e.next = 15;
                                    break;
                                }
                                a = this.getApi();
                                e.next = 11;
                                return this.invoke(a.checkShortcut, {}, function (e) {
                                    var t = e.status;
                                    return (
                                        'exist' === t ||
                                        Boolean(t && 'object' == typeof t && 'exist' in t && !0 === t.exist)
                                    );
                                });
                            case 11:
                                e.t0 = e.sent;
                                if (e.t0) {
                                    e.next = 14;
                                    break;
                                }
                                e.t0 = this.invoke(a.addShortcut);
                            case 14:
                                return e.abrupt('return', e.t0);
                            case 15:
                                return e.abrupt(
                                    'return',
                                    'share' === t && ('douyin' === r || 'bilibili' === r) && this.share()
                                );
                            case 16:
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
    getPlatformName() {
        var e = globalThis;
        return e.bl ? 'bilibili' : e.tt ? 'douyin' : e.wx ? 'wechat' : 'web';
    }
    isMiniGame() {
        return 'web' !== this.getPlatformName();
    }
    vibrateShort() {
        var e = this.getPlatformName();
        var t = this.getApi().vibrateShort;
        if ('web' === e || !t) {
            return !1;
        }
        try {
            t(
                'wechat' === e
                    ? {
                          type: 'light'
                      }
                    : {}
            );
            return !0;
        } catch (e) {
            return !1;
        }
    }
    getHomeRewardIds() {
        switch (this.getPlatformName()) {
            case 'wechat':
                return ['favorite'];
            case 'douyin':
            case 'bilibili':
                return ['visit', 'desktop', 'share'];
            default:
                return ['visit', 'favorite', 'desktop', 'share'];
        }
    }
    getApi() {
        var e;
        var t;
        var i;
        var n = globalThis;
        var r = this.getPlatformName();
        return 'bilibili' === r
            ? null != (e = n.bl)
                ? e
                : {}
            : 'douyin' === r
              ? null != (t = n.tt)
                  ? t
                  : {}
              : null != (i = n.wx)
                ? i
                : {};
    }
    invoke(e, i?, n?) {
        void 0 === i && (i = {});
        void 0 === n &&
            (n = function () {
                return !0;
            });
        return e
            ? new Promise(function (r) {
                  e(
                      Object.assign({}, i, {
                          success: function (e) {
                              void 0 === e && (e = {});
                              return r(n(e));
                          },
                          fail: function () {
                              return r(!1);
                          }
                      })
                  );
              })
            : Promise.resolve(!1);
    }
}
