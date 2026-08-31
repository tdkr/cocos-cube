/*uuid:9e54136f-ced0-4034-a26a-e15a630b47c0,compressedUuid:9e541NvztBANKJq4VpjC0fA*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
import { PlatformKind } from './types';
export const PlatformPreloginBridgeVersion = 1;
export const PlatformPreloginGlobalKey = '__cubelandPlatformPrelogin';
export const PlatformPreloginLegacyGlobalKey = '__layaTemplatePlatformPrelogin';
export const PlatformPreloginCodeMaxAgeMs = 6e4;
export const PlatformPreloginWaitTimeoutMs = 1e4;
function h() {
    return asyncToGenerator(
        regeneratorRuntime().mark(function e(t, i) {
            var r;
            var a;
            var o;
            var s;
            var l;
            var h;
            var p;
            var m;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                r = globalThis;
                                a = g(r);
                                if (!f((o = a ? v(r, a) : void 0))) {
                                    e.next = 30;
                                    break;
                                }
                                if (o.platform === t && o.appId === i) {
                                    e.next = 4;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    (y(r, a), void b(t, 'prelogin:miss', 'reason=context-mismatch'))
                                );
                            case 4:
                                if (!o.consumed) {
                                    e.next = 6;
                                    break;
                                }
                                return e.abrupt('return', (y(r, a), void b(t, 'prelogin:miss', 'reason=consumed')));
                            case 6:
                                e.prev = 6;
                                o.consumed = !0;
                                e.next = 13;
                                break;
                            case 10:
                                e.prev = 10;
                                e.t0 = e.catch(6);
                                return e.abrupt('return', (y(r, a), void b(t, 'prelogin:miss', 'reason=unavailable')));
                            case 13:
                                y(r, a);
                                s = Date.now();
                                e.prev = 15;
                                e.next = 18;
                                return d(o.promise, PlatformPreloginWaitTimeoutMs);
                            case 18:
                                if ((l = e.sent)) {
                                    e.next = 21;
                                    break;
                                }
                                return e.abrupt(
                                    'return',
                                    void b(
                                        t,
                                        'prelogin:consume',
                                        'status=rejected wait=' + (Date.now() - s) + 'ms reason=timeout'
                                    )
                                );
                            case 21:
                                h = l.completedAt;
                                p = 'string' == typeof l.code ? l.code.trim() : '';
                                m = Date.now() - h;
                                return e.abrupt(
                                    'return',
                                    !l.ok || !p || !Number.isSafeInteger(h) || m < 0 || m > PlatformPreloginCodeMaxAgeMs
                                        ? void b(
                                              t,
                                              'prelogin:consume',
                                              'status=rejected wait=' +
                                                  (Date.now() - s) +
                                                  'ms reason=' +
                                                  (m > PlatformPreloginCodeMaxAgeMs ? 'stale' : 'failed')
                                          )
                                        : (b(
                                              t,
                                              'prelogin:consume',
                                              'status=ok wait=' + (Date.now() - s) + 'ms age=' + m + 'ms'
                                          ),
                                          p)
                                );
                            case 25:
                                e.prev = 25;
                                e.t1 = e.catch(15);
                                return e.abrupt(
                                    'return',
                                    void b(t, 'prelogin:consume', 'status=failed wait=' + (Date.now() - s) + 'ms')
                                );
                            case 28:
                                e.next = 31;
                                break;
                            case 30:
                                b(t, 'prelogin:miss', 'reason=unavailable');
                            case 31:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                null,
                [
                    [6, 10],
                    [15, 25]
                ]
            );
        })
    ).apply(this, arguments);
}
function d(e, t) {
    return p.apply(this, arguments);
}
function p() {
    return asyncToGenerator(
        regeneratorRuntime().mark(function e(t, i) {
            var r;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                r = function () {};
                                e.prev = 1;
                                e.next = 4;
                                return Promise.race([
                                    t,
                                    new Promise(function (e) {
                                        var t = setTimeout(e, i);
                                        r = function () {
                                            return clearTimeout(t);
                                        };
                                    })
                                ]);
                            case 4:
                                return e.abrupt('return', e.sent);
                            case 5:
                                e.prev = 5;
                                r();
                                return e.finish(5);
                            case 8:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                null,
                [[1, , 5, 8]]
            );
        })
    ).apply(this, arguments);
}
function f(e) {
    return (
        m(e) &&
        e.version === PlatformPreloginBridgeVersion &&
        (e.platform === PlatformKind.Bilibili ||
            e.platform === PlatformKind.Douyin ||
            e.platform === PlatformKind.Wechat) &&
        'string' == typeof e.appId &&
        Boolean(e.appId.trim()) &&
        Number.isSafeInteger(e.startedAt) &&
        'boolean' == typeof e.consumed &&
        m(e.promise) &&
        'function' == typeof e.promise.then
    );
}
function m(e) {
    return 'object' == typeof e && null !== e && !Array.isArray(e);
}
function g(e) {
    return void 0 !== v(e, PlatformPreloginGlobalKey)
        ? PlatformPreloginGlobalKey
        : void 0 !== v(e, PlatformPreloginLegacyGlobalKey)
          ? PlatformPreloginLegacyGlobalKey
          : void 0;
}
function v(e, t) {
    try {
        return e[t];
    } catch (e) {
        return;
    }
}
function y(e, t) {
    if (t) {
        try {
            delete e[t];
        } catch (e) {}
    }
}
function b(e, t, i?) {
    console.info('[PlatformLogin] event=' + t + ' platform=' + e + (i ? ' ' + i : ''));
}
export function consumePlatformPrelogin(e, t) {
    return h.apply(this, arguments);
}
export function discardPlatformPrelogin(e, t) {
    var i = globalThis;
    var n = g(i);
    var r = n ? v(i, n) : void 0;
    if (n && f(r) && r.platform === e && r.appId === t) {
        try {
            r.consumed = !0;
        } catch (e) {
            return;
        }
        y(i, n);
        b(e, 'prelogin:discard', 'reason=session-reused');
    }
}
export function logNativePlatformLoginEnd(e, t, i) {
    b(e, 'native:end', 'status=' + i + ' duration=' + (Date.now() - t) + 'ms');
}
export function logNativePlatformLoginStart(e) {
    var t = Date.now();
    b(e, 'native:start');
    return t;
}
