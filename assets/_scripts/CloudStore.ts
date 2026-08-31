/*uuid:2f268767-1a90-457b-9df9-b9c256410319,compressedUuid:2f268dnGpBFe535ucJWQQMZ*/
import { regeneratorRuntime } from './shared.utils';
import { createForOfIteratorHelperLoose, inheritsLoose, wrapNativeSuper, asyncToGenerator } from './shared.utils';
import { PlatformKind } from './types';
import { HttpError, HttpMethod } from './HttpClient';
import { discardPlatformPrelogin } from './PlatformPrelogin';
import { createCloudSessionHint, CloudSessionHintKey } from './CloudTypes';
var g = 'browser-local';
var v = 'cloud_session';
var y = 'cloud_snapshot';
var b = 'cloud_outbox';
var S = 'cloud_browser_remote';
var w = /^[A-Za-z0-9_-]+$/;
var P = /^[a-f0-9]{64}$/;
var C = 1048576;
var k = [1e3, 3e3, 1e4];
var x: any = (function (e: any): any {
    function t() {
        return e.apply(this, arguments) || this;
    }
    inheritsLoose(t, e);
    return t;
})(wrapNativeSuper(Error));
var M: any = (function (e: any): any {
    function t() {
        return e.apply(this, arguments) || this;
    }
    inheritsLoose(t, e);
    return t;
})(wrapNativeSuper(Error));
var R: any = (function (e: any): any {
    function t() {
        return e.apply(this, arguments) || this;
    }
    inheritsLoose(t, e);
    return t;
})(wrapNativeSuper(Error));
function T(e, i) {
    for (var n = Se(), r = 0, a = Object.keys(e); r < a.length; r++) {
        var o;
        var s = a[r];
        (null == (o = i[s]) ? void 0 : o.revision) === e[s].revision && (n[s] = Object.assign({}, e[s]));
    }
    return n;
}
function B(e, t) {
    for (var i = Se(), n = [], r = 0, a = Object.keys(t); r < a.length; r++) {
        var o = a[r];
        var s = t[o];
        'set' === s.op ? (i[o] = s.value) : n.push(o);
    }
    return {
        base_epoch: e.epoch,
        base_version: e.version,
        set: i,
        remove: n
    };
}
function I(e, t) {
    for (var i = 0, n = Object.keys(t); i < n.length; i++) {
        var r = n[i];
        var a = t[r];
        if ('set' === a.op) {
            if (e.values[r] !== a.value) {
                return !1;
            }
        } else {
            if (void 0 !== e.values[r]) {
                return !1;
            }
        }
    }
    return !0;
}
function L(e, t, i) {
    var n;
    try {
        he((n = H(t.values, i)));
    } catch (e) {
        return !1;
    }
    for (var r = 0, a = W(i); r < a.length; r++) {
        var o = a[r];
        if (e.values[o] !== n[o]) {
            return !1;
        }
    }
    return !0;
}
function E(e) {
    if (!me(e) || 'boolean' != typeof e.claimed) {
        return null;
    }
    var t = U(e.state);
    return t
        ? {
              claimed: e.claimed,
              state: t
          }
        : null;
}
function N(e, t) {
    return (
        !(e.state.epoch < t.epoch) &&
        (e.claimed
            ? e.state.epoch === t.epoch && e.state.version === be(t.version, 'cloud version')
            : e.state.epoch > t.epoch || e.state.version >= t.version)
    );
}
function A(e, t, i, n, r, o, s) {
    if (!e || e !== t) {
        throw new x('Cloud claim user changed before retry.');
    }
    if (i.epoch !== n.epoch) {
        throw new x('Cloud claim epoch changed before retry.');
    }
    for (var l = 0, u = W(o); l < u.length; l++) {
        if (r[u[l]]) {
            throw new x('Cloud claim conflicts with pending local changes.');
        }
    }
    for (var c = 0, h = Object.keys(o.set); c < h.length; c++) {
        var d = h[c];
        var p = n.values[d];
        if (p !== i.values[d] && p !== o.set[d]) {
            throw new x('Cloud claim set value changed before retry.');
        }
    }
    for (var f, m = createForOfIteratorHelperLoose(o.remove); !(f = m()).done; ) {
        var g = f.value;
        var v = n.values[g];
        if (v !== i.values[g] && void 0 !== v) {
            throw new x('Cloud claim remove value changed before retry.');
        }
    }
    s && he(H(n.values, o));
}
function F(e, t) {
    return e instanceof HttpError && e.status === t;
}
function D(e, t, i?) {
    console.info('[CloudAuth] event=' + t + ' platform=' + e + (i ? ' ' + i : ''));
}
function V(e) {
    if (e === PlatformKind.Bilibili || e === PlatformKind.Douyin || e === PlatformKind.Wechat) {
        return e;
    }
    throw new Error('Unsupported native cloud platform: ' + e + '.');
}
function G(e, t, i?) {
    var n: any = {
        'X-Platform': e,
        'X-App-Id': t
    };
    i && (n.Authorization = 'Bearer ' + i);
    return n;
}
function _(e, t, i) {
    return me(e) &&
        1 === e.version &&
        e.platform === t &&
        ge(e.appId) &&
        'string' == typeof e.token &&
        P.test(e.token) &&
        ge(e.userId) &&
        ve(e.expiresAt) &&
        !(e.expiresAt <= i)
        ? {
              version: 1,
              platform: t,
              appId: e.appId,
              token: e.token,
              userId: e.userId,
              expiresAt: e.expiresAt
          }
        : null;
}
function O(e, t, i, n) {
    if (
        !(
            me(e) &&
            e.platform === t &&
            !1 === e.anonymous &&
            'string' == typeof e.token &&
            P.test(e.token) &&
            ge(e.user_id) &&
            ve(e.expires_in)
        )
    ) {
        return null;
    }
    var r = (function (e, t) {
        return !Number.isSafeInteger(e) || e < 0 || t > Math.floor((Number.MAX_SAFE_INTEGER - e) / 1e3)
            ? null
            : e + 1e3 * t;
    })(n, e.expires_in);
    var a = U(e.state);
    return null !== r && a
        ? {
              session: {
                  version: 1,
                  platform: t,
                  appId: i,
                  token: e.token,
                  userId: e.user_id,
                  expiresAt: r
              },
              state: a
          }
        : null;
}
function U(e) {
    return me(e)
        ? oe({
              epoch: e.epoch,
              version: e.version,
              isNew: e.is_new,
              values: e.values
          })
        : null;
}
function H(e, t) {
    for (var i, n = Pe(e), r = createForOfIteratorHelperLoose(t.remove); !(i = r()).done; ) {
        delete n[i.value];
    }
    for (var o = 0, s = Object.keys(t.set); o < s.length; o++) {
        var l = s[o];
        n[l] = t.set[l];
    }
    for (var u = 0, c = Object.keys(t.add); u < c.length; u++) {
        var h = c[u];
        var d = z(n[h]);
        n[h] = JSON.stringify(j(d, t.add[h]));
    }
    return n;
}
function z(e) {
    if (void 0 === e) {
        return 0;
    }
    var t;
    try {
        t = JSON.parse(e);
    } catch (e) {
        throw new x('Cloud claim add base is not valid JSON.');
    }
    if ('number' != typeof t || !Number.isSafeInteger(t)) {
        throw new x('Cloud claim add base is not a safe integer.');
    }
    return t;
}
function j(e, t) {
    var i = e + t;
    if (!Number.isSafeInteger(i)) {
        throw new x('Cloud claim add result exceeds the safe integer range.');
    }
    return i;
}
function W(e) {
    return [].concat(Object.keys(e.add), Object.keys(e.set), e.remove);
}
function q(e, i) {
    if (i.epoch !== e.snapshot.epoch || i.version < e.snapshot.version) {
        return {
            snapshot: $(i),
            outbox: Q(i.epoch, i.version)
        };
    }
    for (var n = Se(), r = 0, a = Object.keys(e.outbox.changes); r < a.length; r++) {
        var o = a[r];
        var s = e.outbox.changes[o];
        var l = e.snapshot.values[o];
        var u = 'set' === s.op ? s.value : void 0;
        var c = i.values[o];
        c !== u && c === l && (n[o] = Object.assign({}, s));
    }
    return {
        snapshot: $(i),
        outbox: {
            version: 1,
            baseEpoch: i.epoch,
            baseVersion: i.version,
            changes: n
        }
    };
}
function K() {
    return {
        epoch: 1,
        version: 0,
        isNew: !0,
        values: Se()
    };
}
function Y(e, t) {
    return {
        version: 1,
        userId: e,
        state: $(t)
    };
}
function J(e, t) {
    return {
        version: 1,
        state: $(e),
        claims: Z(t)
    };
}
function Q(e, t) {
    return {
        version: 1,
        baseEpoch: e,
        baseVersion: t,
        changes: Se()
    };
}
function X() {
    return {
        version: 1,
        once: Se(),
        daily: Se()
    };
}
function Z(e) {
    return {
        version: 1,
        once: Pe(e.once),
        daily: Pe(e.daily)
    };
}
function $(e) {
    return Object.assign({}, e, {
        values: Pe(e.values)
    });
}
function ee(e) {
    for (var i = Se(), n = 0, r = Object.keys(e); n < r.length; n++) {
        var a = r[n];
        i[a] = Object.assign({}, e[a]);
    }
    return i;
}
function te(e, t) {
    for (var i = Pe(e), n = 0, r = Object.keys(t); n < r.length; n++) {
        var a = r[n];
        var o = t[a];
        'set' === o.op ? (i[a] = o.value) : delete i[a];
    }
    return i;
}
function ie(e) {
    if (!w.test(e) || ke(e) > 64) {
        throw new Error('Invalid cloud key: ' + e + '.');
    }
}
function ne(e) {
    var t = JSON.stringify(e);
    if (void 0 === t) {
        throw new Error('Cloud values must be JSON serializable.');
    }
    if (ke(t) > 16384) {
        throw new Error('Cloud value exceeds 16KB.');
    }
    return t;
}
function re(e) {
    if (!me(e) || 1 !== e.version || !ge(e.userId)) {
        return null;
    }
    var t = oe(e.state);
    return t ? Y(e.userId, t) : null;
}
function ae(e) {
    var t = me(e) ? oe(e.state) : null;
    var i = me(e) ? le(e.claims) : null;
    return me(e) && 1 === e.version && t && i ? J(t, i) : null;
}
function oe(e) {
    return me(e) &&
        ve(e.epoch) &&
        ye(e.version) &&
        'boolean' == typeof e.isNew &&
        (function (e) {
            if (!me(e)) {
                return !1;
            }
            var t = Object.keys(e);
            if (t.length > 200) {
                return !1;
            }
            for (var i = 0, n = 0, r = t; n < r.length; n++) {
                var a = r[n];
                if (!ce(a) || !ue(e[a])) {
                    return !1;
                }
                if ((i += ke(e[a])) > C) {
                    return !1;
                }
            }
            return !0;
        })(e.values)
        ? {
              epoch: e.epoch,
              version: e.version,
              isNew: e.isNew,
              values: Pe(e.values)
          }
        : null;
}
function se(e) {
    if (!(me(e) && 1 === e.version && ve(e.baseEpoch) && ye(e.baseVersion) && me(e.changes))) {
        return null;
    }
    for (var t = Se(), i = 0, n = Object.keys(e.changes); i < n.length; i++) {
        var r = n[i];
        var a = e.changes[r];
        if (
            !ce(r) ||
            !me(a) ||
            ('set' !== a.op && 'remove' !== a.op) ||
            !ve(a.revision) ||
            ('set' === a.op && !ue(a.value))
        ) {
            return null;
        }
        t[r] =
            'set' === a.op
                ? {
                      op: 'set',
                      value: a.value,
                      revision: a.revision
                  }
                : {
                      op: 'remove',
                      revision: a.revision
                  };
    }
    return {
        version: 1,
        baseEpoch: e.baseEpoch,
        baseVersion: e.baseVersion,
        changes: t
    };
}
function le(e) {
    if (!me(e) || 1 !== e.version || !me(e.once) || !me(e.daily)) {
        return null;
    }
    var t = Object.keys(e.once);
    var i = Object.keys(e.daily);
    if (t.length + i.length > 200) {
        return null;
    }
    for (var n = Se(), r = Se(), a = 0, o = t; a < o.length; a++) {
        var s = o[a];
        if (!ce(s) || !0 !== e.once[s]) {
            return null;
        }
        n[s] = !0;
    }
    for (var l = 0, u = i; l < u.length; l++) {
        var c = u[l];
        if (!ce(c) || 'string' != typeof e.daily[c] || !Ce(e.daily[c])) {
            return null;
        }
        r[c] = e.daily[c];
    }
    return {
        version: 1,
        once: n,
        daily: r
    };
}
function ue(e) {
    if ('string' != typeof e || ke(e) > 16384) {
        return !1;
    }
    try {
        JSON.parse(e);
        return !0;
    } catch (e) {
        return !1;
    }
}
function ce(e) {
    return w.test(e) && ke(e) <= 64;
}
function he(e) {
    var t = Object.keys(e);
    if (t.length > 200) {
        throw new R('Cloud state exceeds 200 keys.');
    }
    for (var i = 0, n = 0, r = t; n < r.length; n++) {
        if ((i += ke(e[r[n]])) > C) {
            throw new R('Cloud state exceeds 1MB.');
        }
    }
}
function de(e, t) {
    var i = Pe(e);
    he(i);
    for (var n, r = createForOfIteratorHelperLoose(t); !(n = r()).done; ) {
        he((i = pe(i, n.value)));
    }
}
function pe(e, t) {
    for (var i, n = Pe(e), r = createForOfIteratorHelperLoose(t.remove); !(i = r()).done; ) {
        delete n[i.value];
    }
    for (var o = 0, s = Object.keys(t.set); o < s.length; o++) {
        var l = s[o];
        n[l] = t.set[l];
    }
    for (var u = 0, c = Object.keys(t.add); u < c.length; u++) {
        n[c[u]] = '-9007199254740991';
    }
    return n;
}
function fe(e) {
    var t = Object.keys(e);
    if (t.length > 200) {
        return !1;
    }
    for (var i = 0, n = 0, r = t; n < r.length; n++) {
        if ((i += ke(e[r[n]])) > C) {
            return !1;
        }
    }
    return !0;
}
function me(e) {
    return null !== e && 'object' == typeof e && !Array.isArray(e);
}
function ge(e) {
    return 'string' == typeof e && e.length > 0 && e.trim() === e;
}
function ve(e) {
    return 'number' == typeof e && Number.isSafeInteger(e) && e > 0;
}
function ye(e) {
    return 'number' == typeof e && Number.isSafeInteger(e) && e >= 0;
}
function be(e, t) {
    if (!Number.isSafeInteger(e) || e >= Number.MAX_SAFE_INTEGER) {
        throw new Error(t + ' exceeds the safe integer range.');
    }
    return e + 1;
}
function Se() {
    return Object.create(null);
}
function we(e, t, i) {
    return {
        add: e,
        set: t,
        remove: i
    };
}
function Pe(e) {
    for (var t = Se(), i = 0, n = Object.keys(e); i < n.length; i++) {
        var r = n[i];
        t[r] = e[r];
    }
    return t;
}
function Ce(e) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e)) {
        return !1;
    }
    var t = new Date(e + 'T00:00:00Z');
    return !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === e;
}
function ke(e) {
    for (var t = 0, i = 0; i < e.length; i++) {
        var n = e.charCodeAt(i);
        n < 128
            ? (t += 1)
            : n < 2048
              ? (t += 2)
              : n >= 55296 && n <= 56319 && e.charCodeAt(i + 1) >= 56320 && e.charCodeAt(i + 1) <= 57343
                ? ((t += 4), (i += 1))
                : (t += 3);
    }
    return t;
}
/*generateKey:*/
export class CloudStore {
    currentStatus = 'idle';
    currentUserId = null;
    snapshot = null;
    outbox;
    values;
    nextRevision = 1;
    browserClaims;
    pendingClaims = [];
    loadPromise = null;
    savePromise = null;
    resetPromise = null;
    nativeMutationTail;
    browserClaimTail;
    saveTimerScheduled = !1;
    saveTimer = void 0;
    retryDelayIndex = 0;
    destroyed = !1;
    disposeOnHide = void 0;
    disposeOnShow = void 0;
    platform;
    storage;
    http;
    lifecycle;
    constructor(e, t, i, n) {
        var r = this;
        this.outbox = Q(1, 0);
        this.values = Se();
        this.browserClaims = X();
        this.nativeMutationTail = Promise.resolve();
        this.browserClaimTail = Promise.resolve();
        this.platform = e;
        this.storage = t;
        this.http = i;
        this.lifecycle = n;
        this.disposeOnHide = n.onHide(function () {
            return r.handleHide();
        });
        this.disposeOnShow = n.onShow(function () {
            return r.handleShow();
        });
    }
    resetNativeState = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            var i;
            var r;
            var a;
            var o;
            var s;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                i = $(this.snapshot);
                                r = !1;
                            case 1:
                                if ((a = this.readNativeSession())) {
                                    e.next = 9;
                                    break;
                                }
                                if (!r) {
                                    e.next = 5;
                                    break;
                                }
                                throw new Error('Native cloud session recovery failed.');
                            case 5:
                                e.next = 7;
                                return this.recoverNativeSession(t);
                            case 7:
                                a = e.sent;
                                r = !0;
                            case 9:
                                if (a.userId === t) {
                                    e.next = 11;
                                    break;
                                }
                                throw new x('Cloud account changed during reset.');
                            case 11:
                                e.prev = 11;
                                e.t0 = U;
                                e.next = 15;
                                return this.http.send(
                                    HttpMethod.Post,
                                    '/player/reset',
                                    void 0,
                                    G(a.platform, a.appId, a.token)
                                );
                            case 15:
                                e.t1 = e.sent;
                                if (
                                    (o = (0, e.t0)(e.t1)) &&
                                    !(o.epoch <= i.epoch) &&
                                    0 === o.version &&
                                    o.isNew &&
                                    0 === Object.keys(o.values).length
                                ) {
                                    e.next = 19;
                                    break;
                                }
                                throw new M('Invalid player reset response.');
                            case 19:
                                s = Q(o.epoch, o.version);
                                return e.abrupt(
                                    'return',
                                    (this.storage.remove(y),
                                    this.storage.remove(b),
                                    this.installNativeState(a.userId, o, s),
                                    void (this.retryDelayIndex = 0))
                                );
                            case 23:
                                e.prev = 23;
                                e.t2 = e.catch(11);
                                if (!F(e.t2, 401) || r) {
                                    e.next = 31;
                                    break;
                                }
                                this.clearNativeSession();
                                e.next = 29;
                                return this.recoverNativeSession(t);
                            case 29:
                                r = !0;
                                return e.abrupt('continue', 32);
                            case 31:
                                throw e.t2;
                            case 32:
                                e.next = 1;
                                break;
                            case 34:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[11, 23]]
            );
        })
    );
    claim = asyncToGenerator(
        regeneratorRuntime().mark(function e(t, i, r) {
            var o;
            var s;
            var l;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                o = this;
                                this.assertReady();
                                ie(t);
                                if ('once' === i || 'daily' === i) {
                                    e.next = 3;
                                    break;
                                }
                                throw new Error('Invalid cloud claim period: ' + String(i) + '.');
                            case 3:
                                s = (function (e) {
                                    if (!me(e)) {
                                        throw new Error('Cloud mutation must be an object.');
                                    }
                                    for (var t = 0, i = Object.keys(e); t < i.length; t++) {
                                        var n = i[t];
                                        if ('add' !== n && 'set' !== n && 'remove' !== n) {
                                            throw new Error('Invalid cloud mutation operation: ' + n + '.');
                                        }
                                    }
                                    var r = Se();
                                    var o = Se();
                                    var s = [];
                                    var l = Se();
                                    var u = function (e) {
                                        ie(e);
                                        if (l[e]) {
                                            throw new Error('Cloud mutation key overlaps operations: ' + e + '.');
                                        }
                                        l[e] = !0;
                                    };
                                    if (void 0 !== e.add) {
                                        if (!me(e.add)) {
                                            throw new Error('Cloud mutation add must be an object.');
                                        }
                                        for (var c = 0, h = Object.keys(e.add); c < h.length; c++) {
                                            var d = h[c];
                                            u(d);
                                            var p = e.add[d];
                                            if ('number' != typeof p || !Number.isSafeInteger(p)) {
                                                throw new Error(
                                                    'Cloud mutation add delta must be a safe integer: ' + d + '.'
                                                );
                                            }
                                            r[d] = p;
                                        }
                                    }
                                    if (void 0 !== e.set) {
                                        if (!me(e.set)) {
                                            throw new Error('Cloud mutation set must be an object.');
                                        }
                                        for (var f = 0, m = Object.keys(e.set); f < m.length; f++) {
                                            var g = m[f];
                                            u(g);
                                            o[g] = ne(e.set[g]);
                                        }
                                    }
                                    if (void 0 !== e.remove) {
                                        if (!Array.isArray(e.remove)) {
                                            throw new Error('Cloud mutation remove must be an array.');
                                        }
                                        for (var v, y = createForOfIteratorHelperLoose(e.remove); !(v = y()).done; ) {
                                            var b = v.value;
                                            if ('string' != typeof b) {
                                                throw new Error('Cloud mutation remove keys must be strings.');
                                            }
                                            u(b);
                                            s.push(b);
                                        }
                                    }
                                    return we(r, o, s);
                                })(r);
                                de(this.values, [].concat(this.pendingClaims, [s]));
                                this.pendingClaims.push(s);
                                e.prev = 5;
                                e.next = 8;
                                return this.save();
                            case 8:
                                if (this.platform.kind === PlatformKind.Browser) {
                                    e.next = 14;
                                    break;
                                }
                                e.next = 11;
                                return this.enqueueNativeMutation(function () {
                                    return o.claimNativeState(t, i, s);
                                });
                            case 11:
                                e.t0 = e.sent;
                                e.next = 17;
                                break;
                            case 14:
                                e.next = 16;
                                return this.enqueueBrowserClaim(function () {
                                    return o.claimBrowserState(t, i, s);
                                });
                            case 16:
                                e.t0 = e.sent;
                            case 17:
                                return e.abrupt('return', e.t0);
                            case 20:
                                e.prev = 20;
                                e.t1 = e.catch(5);
                                e.t1 instanceof x
                                    ? (this.currentStatus = 'conflict')
                                    : e.t1 instanceof R ||
                                      F(e.t1, 400) ||
                                      F(e.t1, 413) ||
                                      (this.currentStatus = 'unavailable');
                                throw e.t1;
                            case 23:
                                e.prev = 23;
                                (l = this.pendingClaims.indexOf(s)) >= 0 && this.pendingClaims.splice(l, 1);
                                return e.finish(23);
                            case 27:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[5, 20, 23, 27]]
            );
        })
    );
    claimNativeState = asyncToGenerator(
        regeneratorRuntime().mark(function e(t, i, r) {
            var a;
            var o;
            var s;
            var l;
            var u;
            var c;
            var h;
            var p;
            var f;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                o = this.currentUserId;
                                s = $(this.snapshot);
                                l = !1;
                                u = !1;
                                c = null;
                            case 1:
                                c &&
                                    (A(
                                        o,
                                        this.currentUserId,
                                        s,
                                        this.snapshot,
                                        this.outbox.changes,
                                        r,
                                        'conflict' === c
                                    ),
                                    (c = null));
                                if (!(h = this.readNativeSession())) {
                                    e.next = 58;
                                    break;
                                }
                                p = $(this.snapshot);
                                e.prev = 5;
                                e.t0 = E;
                                e.next = 9;
                                return this.http.send(
                                    HttpMethod.Post,
                                    '/player/claim',
                                    {
                                        base_epoch: p.epoch,
                                        base_version: p.version,
                                        id: t,
                                        period: i,
                                        add: ((a = r.add), Pe(a)),
                                        set: Pe(r.set),
                                        remove: [].concat(r.remove)
                                    },
                                    G(h.platform, h.appId, h.token)
                                );
                            case 9:
                                e.t1 = e.sent;
                                if ((f = (0, e.t0)(e.t1)) && N(f, p) && (!f.claimed || L(f.state, p, r))) {
                                    e.next = 13;
                                    break;
                                }
                                throw new M('Invalid player claim response.');
                            case 13:
                                e.prev = 13;
                                this.persistNativeClaimResult(h.userId, f.state);
                                e.next = 22;
                                break;
                            case 17:
                                e.prev = 17;
                                e.t2 = e.catch(13);
                                if (!(e.t2 instanceof x)) {
                                    e.next = 21;
                                    break;
                                }
                                throw e.t2;
                            case 21:
                                throw new M('Failed to persist player claim response.');
                            case 22:
                                return e.abrupt('return', {
                                    claimed: f.claimed
                                });
                            case 25:
                                e.prev = 25;
                                e.t3 = e.catch(5);
                                if (!F(e.t3, 401)) {
                                    e.next = 35;
                                    break;
                                }
                                this.clearNativeSession();
                                if (!l) {
                                    e.next = 30;
                                    break;
                                }
                                throw e.t3;
                            case 30:
                                e.next = 32;
                                return this.recoverNativeSession();
                            case 32:
                                l = !0;
                                c = 'recovery';
                                return e.abrupt('continue', 65);
                            case 35:
                                if (!F(e.t3, 409)) {
                                    e.next = 55;
                                    break;
                                }
                                if (!u) {
                                    e.next = 38;
                                    break;
                                }
                                throw new x('Repeated cloud claim conflict.');
                            case 38:
                                u = !0;
                                e.prev = 39;
                                e.next = 42;
                                return this.refreshNativeState(h);
                            case 42:
                                e.next = 53;
                                break;
                            case 44:
                                e.prev = 44;
                                e.t4 = e.catch(39);
                                if (F(e.t4, 401)) {
                                    e.next = 48;
                                    break;
                                }
                                throw e.t4;
                            case 48:
                                this.clearNativeSession();
                                if (!l) {
                                    e.next = 50;
                                    break;
                                }
                                throw e.t4;
                            case 50:
                                e.next = 52;
                                return this.recoverNativeSession();
                            case 52:
                                l = !0;
                            case 53:
                                c = 'conflict';
                                return e.abrupt('continue', 65);
                            case 55:
                                throw e.t3;
                            case 56:
                                e.next = 65;
                                break;
                            case 58:
                                if (!l) {
                                    e.next = 60;
                                    break;
                                }
                                throw new Error('Native cloud session recovery failed.');
                            case 60:
                                e.next = 62;
                                return this.recoverNativeSession();
                            case 62:
                                h = e.sent;
                                l = !0;
                                c = 'recovery';
                            case 65:
                                e.next = 1;
                                break;
                            case 67:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [
                    [5, 25],
                    [13, 17],
                    [39, 44]
                ]
            );
        })
    );
    requestNativeState = asyncToGenerator(
        regeneratorRuntime().mark(function e(t) {
            var i;
            var r;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                i = Date.now();
                                D(t.platform, 'state:start');
                                e.prev = 2;
                                e.t0 = U;
                                e.next = 6;
                                return this.http.send(
                                    HttpMethod.Get,
                                    '/player/state',
                                    void 0,
                                    G(t.platform, t.appId, t.token)
                                );
                            case 6:
                                e.t1 = e.sent;
                                if ((r = (0, e.t0)(e.t1))) {
                                    e.next = 10;
                                    break;
                                }
                                throw new Error('Invalid player state response.');
                            case 10:
                                return e.abrupt(
                                    'return',
                                    (D(t.platform, 'state:end', 'status=ok duration=' + (Date.now() - i) + 'ms'), r)
                                );
                            case 13:
                                e.prev = 13;
                                e.t2 = e.catch(2);
                                D(t.platform, 'state:end', 'status=failed duration=' + (Date.now() - i) + 'ms');
                                throw e.t2;
                            case 16:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[2, 13]]
            );
        })
    );
    loginNative = asyncToGenerator(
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
                                i = !1;
                            case 1:
                                r = Date.now();
                                D(t, 'platform-code:start');
                                e.next = 5;
                                return this.platform.login();
                            case 5:
                                if (!('message' in (a = e.sent))) {
                                    e.next = 8;
                                    break;
                                }
                                D(t, 'platform-code:end', 'status=failed duration=' + (Date.now() - r) + 'ms');
                                throw new Error(a.message);
                            case 8:
                                if (ge(a.code) && ge(a.appId)) {
                                    e.next = 10;
                                    break;
                                }
                                D(t, 'platform-code:end', 'status=failed duration=' + (Date.now() - r) + 'ms');
                                throw new Error('Invalid platform login response.');
                            case 10:
                                D(
                                    t,
                                    'platform-code:end',
                                    'status=ok source=' + a.source + ' duration=' + (Date.now() - r) + 'ms'
                                );
                                o = Date.now();
                                D(t, 'exchange:start', 'source=' + a.source);
                                s = void 0;
                                e.prev = 14;
                                e.next = 17;
                                return this.http.send(
                                    HttpMethod.Post,
                                    '/auth/login',
                                    {
                                        code: a.code,
                                        include_state: !0
                                    },
                                    G(t, a.appId)
                                );
                            case 17:
                                s = e.sent;
                                e.next = 26;
                                break;
                            case 20:
                                e.prev = 20;
                                e.t0 = e.catch(14);
                                D(
                                    t,
                                    'exchange:end',
                                    'status=failed source=' + a.source + ' duration=' + (Date.now() - o) + 'ms'
                                );
                                if (i || 'prelogin' !== a.source || !F(e.t0, 401)) {
                                    e.next = 25;
                                    break;
                                }
                                i = !0;
                                D(t, 'prelogin:fallback', 'reason=exchange-401');
                                return e.abrupt('continue', 30);
                            case 25:
                                throw e.t0;
                            case 26:
                                if ((l = O(s, t, a.appId, Date.now()))) {
                                    e.next = 29;
                                    break;
                                }
                                D(
                                    t,
                                    'exchange:end',
                                    'status=invalid source=' + a.source + ' duration=' + (Date.now() - o) + 'ms'
                                );
                                throw new Error('Invalid cloud login response.');
                            case 29:
                                return e.abrupt(
                                    'return',
                                    (this.persistNativeSession(l.session),
                                    D(
                                        t,
                                        'exchange:end',
                                        'status=ok source=' + a.source + ' duration=' + (Date.now() - o) + 'ms'
                                    ),
                                    l)
                                );
                            case 30:
                                e.next = 1;
                                break;
                            case 32:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this,
                [[14, 20]]
            );
        })
    );
    get status() {
        return this.currentStatus;
    }
    get isNew() {
        return 'ready' === this.currentStatus && this.snapshot ? this.snapshot.isNew : null;
    }
    get userId() {
        return 'ready' === this.currentStatus ? this.currentUserId : null;
    }
    get stateEpoch() {
        return 'ready' === this.currentStatus && this.snapshot ? this.snapshot.epoch : null;
    }
    start() {
        return this.load().catch(function () {});
    }
    destroy() {
        this.destroyed || ((this.destroyed = !0), this.clearSaveTimer(), this.disposeOnHide(), this.disposeOnShow());
    }
    load() {
        var e = this;
        if ('ready' === this.currentStatus) {
            this.retryDelayIndex = 0;
            return Promise.resolve();
        }
        if (this.loadPromise) {
            return this.loadPromise;
        }
        var t = this.performLoad();
        this.loadPromise = t;
        t.then(
            function () {
                return e.clearLoadPromise(t);
            },
            function () {
                return e.clearLoadPromise(t);
            }
        );
        return t;
    }
    async performLoad() {
        this.currentStatus = 'loading';
        this.currentUserId = null;
        if (this.platform.kind === PlatformKind.Browser) {
            this.loadBrowserState();
            this.currentUserId = g;
            this.currentStatus = 'ready';
            this.retryDelayIndex = 0;
            this.scheduleDirtySave();
            return;
        }
        await this.loadNativeState();
        this.currentStatus = 'ready';
        this.retryDelayIndex = 0;
        this.scheduleDirtySave();
    }
    get(e) {
        this.assertReady();
        ie(e);
        var t = this.values[e];
        return void 0 === t ? void 0 : JSON.parse(t);
    }
    set(e, t) {
        this.assertReady();
        if (!this.resetPromise) {
            ie(e);
            var i = ne(t);
            var n = Se();
            n[e] = i;
            de(this.values, [we(Se(), n, [])].concat(this.pendingClaims));
            var r = this.nextRevision;
            var a = be(r, 'cloud revision');
            var o = this.withChange(e, {
                op: 'set',
                value: i,
                revision: r
            });
            this.persistOutbox(o);
            this.outbox = o;
            this.values[e] = i;
            this.nextRevision = a;
            this.scheduleDirtySave();
        }
    }
    remove(e) {
        this.assertReady();
        if (!this.resetPromise) {
            ie(e);
            var t = this.nextRevision;
            var i = be(t, 'cloud revision');
            var n = this.withChange(e, {
                op: 'remove',
                revision: t
            });
            this.persistOutbox(n);
            this.outbox = n;
            delete this.values[e];
            this.nextRevision = i;
            this.scheduleDirtySave();
        }
    }
    save() {
        var e = this;
        this.assertReady();
        if (this.savePromise) {
            return this.savePromise.then(function () {
                return e.hasDirtyChanges() ? e.save() : void 0;
            });
        }
        this.clearSaveTimer();
        var t = this.performSave();
        this.savePromise = t;
        t.then(
            function () {
                return e.finishSaveAttempt(t);
            },
            function (i) {
                return e.finishSaveAttempt(t, i);
            }
        );
        return t;
    }
    reset() {
        var e = this;
        this.assertReady();
        if (this.platform.kind === PlatformKind.Browser) {
            this.resetBrowserStateForDebug();
            return Promise.resolve();
        }
        if (this.resetPromise) {
            return this.resetPromise;
        }
        var t = this.currentUserId;
        if (!t) {
            return Promise.reject(new x('Cloud reset account is unavailable.'));
        }
        this.clearSaveTimer();
        var i = this.snapshot;
        var n = Q(i.epoch, i.version);
        this.storage.remove(b);
        this.storage.remove(y);
        this.outbox = n;
        this.values = Pe(i.values);
        var r = this.enqueueNativeMutation(function () {
            return e.resetNativeState(t);
        });
        this.resetPromise = r;
        r.then(
            function () {
                return e.finishReset(r);
            },
            function () {
                return e.finishReset(r);
            }
        );
        return r;
    }
    resetBrowserStateForDebug() {
        this.assertReady();
        if (this.platform.kind !== PlatformKind.Browser) {
            throw new Error('Browser cloud debug reset is unavailable on native platforms.');
        }
        if (this.savePromise || this.pendingClaims.length > 0) {
            throw new Error('Cannot reset Browser cloud state while a mutation is pending.');
        }
        this.clearSaveTimer();
        var e = K();
        var t = Q(e.epoch, e.version);
        var i = X();
        this.storage.setJson(S, J(e, i));
        this.storage.setJson(y, Y(g, e));
        this.storage.setJson(b, t);
        this.installNativeState(g, e, t);
        this.browserClaims = i;
        this.retryDelayIndex = 0;
    }
    async performSave() {
        var t;
        t = this;
        if (this.platform.kind !== PlatformKind.Browser) {
            await this.enqueueNativeMutation(function () {
                return t.saveNativeState();
            });
            return;
        }
        this.saveBrowserState();
    }
    saveBrowserState() {
        var e = this.snapshot;
        var t = ee(this.outbox.changes);
        if (0 !== Object.keys(t).length) {
            var i = {
                epoch: e.epoch,
                version: be(e.version, 'cloud version'),
                isNew: !1,
                values: te(e.values, t)
            };
            this.storage.setJson(S, J(i, this.browserClaims));
            this.persistNativeMutationResult(g, i, t);
        }
    }
    async saveNativeState() {
        var t;
        var i;
        var r;
        var a;
        var o;
        var s;
        var l;
        t = ee(this.outbox.changes);
        if (0 !== Object.keys(t).length) {
            i = !1;
            r = !1;
        }
    }
    finishReset(e) {
        this.resetPromise === e && (this.resetPromise = null);
    }
    async claimBrowserState(t, i, r) {
        var a;
        var o;
        var s;
        var l;
        var u;
        var c;
        o = (function (e) {
            void 0 === e && (e = Date.now());
            var t = new Date(e + 288e5);
            return (
                t.getUTCFullYear() +
                '-' +
                String(t.getUTCMonth() + 1).padStart(2, '0') +
                '-' +
                String(t.getUTCDate()).padStart(2, '0')
            );
        })();
        if ('once' === i ? !0 === this.browserClaims.once[t] : this.browserClaims.daily[t] === o) {
            return {
                claimed: !1
            };
        }
        if (
            !(
                ('once' === i ? !0 === this.browserClaims.once[t] : void 0 !== this.browserClaims.daily[t]) ||
                ((a = this.browserClaims), !(Object.keys(a.once).length + Object.keys(a.daily).length >= 200))
            )
        ) {
            throw new R('Cloud claims exceed 200 markers.');
        }
        s = $(this.snapshot);
        he((l = H(s.values, r)));
        u = {
            epoch: s.epoch,
            version: be(s.version, 'cloud version'),
            isNew: !1,
            values: l
        };
        c = Z(this.browserClaims);
        return (
            'once' === i ? (c.once[t] = !0) : (c.daily[t] = o),
            this.storage.setJson(S, J(u, c)),
            this.persistNativeClaimResult(g, u),
            (this.browserClaims = c),
            {
                claimed: !0
            }
        );
    }
    readNativeSession() {
        return _(this.storage.getJson(v), V(this.platform.kind), Date.now());
    }
    async recoverNativeSession(t) {
        var i;
        this.clearNativeSession();
        i = await this.loginNative(V(this.platform.kind));
        if (!(!t || i.session.userId === t)) {
            this.clearNativeSession();
            throw new x('Cloud account changed during session recovery.');
        }
        return (this.reconcileAndPersistNativeState(i.session.userId, i.state), i.session);
    }
    async refreshNativeState(t) {
        var i;
        i = await this.requestNativeState(t);
        this.reconcileAndPersistNativeState(t.userId, i);
    }
    reconcileAndPersistNativeState(e, t) {
        if (this.platform.kind !== PlatformKind.Browser) {
            this.storage.remove(y);
            this.storage.remove(b);
            return void this.installNativeState(e, t, Q(t.epoch, t.version));
        }
        var i = q(this.loadNativeLocalState(e, t), t);
        he(te(i.snapshot.values, i.outbox.changes));
        this.platform.kind === PlatformKind.Browser &&
            (this.storage.setJson(y, Y(e, i.snapshot)), this.storage.setJson(b, i.outbox));
        this.installNativeState(e, i.snapshot, i.outbox);
    }
    persistNativeMutationResult(e, t, i) {
        if (!this.shouldIgnoreSupersededState(e, t)) {
            for (var n = ee(this.outbox.changes), r = 0, a = Object.keys(i); r < a.length; r++) {
                var o;
                var s = a[r];
                (null == (o = n[s]) ? void 0 : o.revision) === i[s].revision && delete n[s];
            }
            var l = {
                version: 1,
                baseEpoch: t.epoch,
                baseVersion: t.version,
                changes: n
            };
            he(te(t.values, l.changes));
            this.platform.kind === PlatformKind.Browser &&
                (this.storage.setJson(y, Y(e, t)), this.storage.setJson(b, l));
            this.installNativeState(e, t, l);
        }
    }
    persistNativeClaimResult(e, t) {
        if (!this.shouldIgnoreSupersededState(e, t)) {
            var i = q(
                {
                    snapshot: $(this.snapshot),
                    outbox: this.outbox
                },
                t
            );
            he(te(i.snapshot.values, i.outbox.changes));
            this.platform.kind === PlatformKind.Browser &&
                (this.storage.setJson(y, Y(e, i.snapshot)), this.storage.setJson(b, i.outbox));
            this.installNativeState(e, i.snapshot, i.outbox);
        }
    }
    shouldIgnoreSupersededState(e, t) {
        var i = this.snapshot;
        if (!i || this.currentUserId !== e) {
            throw new M('Cloud response belongs to a stale user.');
        }
        if (t.epoch < i.epoch) {
            return !0;
        }
        if (t.epoch === i.epoch && t.version < i.version) {
            return !0;
        }
        if (
            t.epoch === i.epoch &&
            t.version === i.version &&
            !(function (e, t) {
                if (e.epoch !== t.epoch || e.version !== t.version || e.isNew !== t.isNew) {
                    return !1;
                }
                var i = Object.keys(e.values);
                var n = Object.keys(t.values);
                return (
                    i.length === n.length &&
                    i.every(function (i) {
                        return e.values[i] === t.values[i];
                    })
                );
            })(t, i)
        ) {
            throw new M('Cloud response conflicts with the current snapshot.');
        }
        return !1;
    }
    assertReady() {
        if ('ready' !== this.currentStatus || !this.snapshot) {
            throw new Error('CloudStore is not ready (status: ' + this.currentStatus + ').');
        }
    }
    enqueueNativeMutation(e) {
        var t = this.nativeMutationTail.then(e);
        this.nativeMutationTail = t.then(
            function () {},
            function () {}
        );
        return t;
    }
    enqueueBrowserClaim(e) {
        var t = this.browserClaimTail.then(e);
        this.browserClaimTail = t.then(
            function () {},
            function () {}
        );
        return t;
    }
    finishSaveAttempt(e, t?) {
        if (this.savePromise === e) {
            this.savePromise = null;
            if (void 0 === t) {
                this.retryDelayIndex = 0;
                return void (this.hasDirtyChanges() && this.scheduleDirtySave());
            }
            this.handleSaveFailure(t);
        }
    }
    handleSaveFailure(e) {
        this.clearSaveTimer();
        if (e instanceof x) {
            this.currentStatus = 'conflict';
            this.retryDelayIndex = 0;
            return void console.warn('[cloud] save failed status=conflict.', e.message);
        }
        if (
            (function (e) {
                return e instanceof HttpError && (e.timedOut || 0 === e.status || 503 === e.status);
            })(e) &&
            this.hasDirtyChanges() &&
            this.lifecycle.state.isForeground &&
            this.retryDelayIndex < k.length
        ) {
            var t = k[this.retryDelayIndex];
            this.retryDelayIndex += 1;
            return void this.scheduleDirtySave(t);
        }
        this.currentStatus = 'unavailable';
        this.retryDelayIndex = 0;
        console.warn(
            '[cloud] save failed status=unavailable.',
            e instanceof Error ? e.message : 'Unknown cloud save error.'
        );
    }
    hasDirtyChanges() {
        return Object.keys(this.outbox.changes).length > 0;
    }
    scheduleDirtySave(e?) {
        var t = this;
        void 0 === e && (e = 1e3);
        !this.destroyed &&
            !this.saveTimerScheduled &&
            this.hasDirtyChanges() &&
            this.lifecycle.state.isForeground &&
            ((this.saveTimerScheduled = !0),
            (this.saveTimer = setTimeout(function () {
                return t.onSaveTimer();
            }, e)));
    }
    clearSaveTimer() {
        this.saveTimerScheduled &&
            (void 0 !== this.saveTimer && (window['clearTimeout'](this.saveTimer), (this.saveTimer = void 0)),
            (this.saveTimerScheduled = !1));
    }
    onSaveTimer() {
        this.saveTimer = void 0;
        this.saveTimerScheduled = !1;
        !this.destroyed &&
            this.lifecycle.state.isForeground &&
            'ready' === this.currentStatus &&
            this.hasDirtyChanges() &&
            this.save().catch(function () {});
    }
    handleHide() {
        this.clearSaveTimer();
        'ready' === this.currentStatus && this.hasDirtyChanges() && this.save().catch(function () {});
    }
    handleShow() {
        var e = this;
        !this.destroyed &&
            this.hasDirtyChanges() &&
            ('ready' !== this.currentStatus
                ? 'unavailable' === this.currentStatus &&
                  this.load()
                      .then(function () {
                          return e.hasDirtyChanges() ? e.save() : void 0;
                      })
                      .catch(function () {})
                : this.save().catch(function () {}));
    }
    clearLoadPromise(e) {
        this.loadPromise === e && (this.loadPromise = null);
    }
    withChange(e, i) {
        var n = ee(this.outbox.changes);
        n[e] = i;
        return Object.assign({}, this.outbox, {
            changes: n
        });
    }
    persistOutbox(e) {
        this.platform.kind === PlatformKind.Browser && this.storage.setJson(b, e);
    }
    async loadNativeState() {
        var t;
        var i;
        var r;
        var a;
        var o;
        var s;
        i = V(this.platform.kind);
        r = this.storage.getJson(v);
        if ((a = _(r, i, Date.now()))) {
            this.persistNativeSessionHint(a);
            D(i, 'session:hit');
            t = await this.requestNativeState(a);
            discardPlatformPrelogin(i, a.appId);
            this.storage.remove(y);
            this.storage.remove(b);
            this.installNativeState(a.userId, t, Q(t.epoch, t.version));
            return;
        }
        D(i, 'session:miss', 'reason=' + (null === r ? 'missing' : 'invalid'));
        null !== r ? this.clearNativeSession() : this.clearNativeSessionHint();
        s = await this.loginNative(i);
        a = s.session;
        t = s.state;
        this.storage.remove(y);
        this.storage.remove(b);
        this.installNativeState(a.userId, t, Q(t.epoch, t.version));
    }
    persistNativeSession(e) {
        this.storage.setJson(v, e);
        this.persistNativeSessionHint(e);
    }
    persistNativeSessionHint(e) {
        var t;
        var i;
        var n = createCloudSessionHint(e);
        try {
            var r = this.storage.getJson(CloudSessionHintKey);
            i = n;
            if (
                me((t = r)) &&
                t.version === i.version &&
                t.platform === i.platform &&
                t.appId === i.appId &&
                t.expiresAt === i.expiresAt
            ) {
                return;
            }
            this.storage.setJson(CloudSessionHintKey, n);
        } catch (t) {
            D(e.platform, 'session-hint:write', 'status=failed');
        }
    }
    clearNativeSession() {
        try {
            this.storage.remove(v);
        } finally {
            this.clearNativeSessionHint();
        }
    }
    clearNativeSessionHint() {
        try {
            this.storage.remove(CloudSessionHintKey);
        } catch (e) {
            D(V(this.platform.kind), 'session-hint:remove', 'status=failed');
        }
    }
    loadNativeLocalState(e, i) {
        var n = this;
        var r = this.storage.getJson(y);
        var a = re(r);
        var o = this.storage.getJson(b);
        var s = null !== r || null !== this.storage.getString(y);
        var l = null !== o || null !== this.storage.getString(b);
        var u = function () {
            s && n.storage.remove(y);
            l && n.storage.remove(b);
            return {
                snapshot: $(i),
                outbox: Q(i.epoch, i.version)
            };
        };
        if (!a || a.userId !== e) {
            return u();
        }
        var c = a.state;
        var h = se(o);
        if (h) {
            if (h.baseEpoch !== c.epoch || h.baseVersion > c.version) {
                return u();
            }
            h.baseVersion !== c.version &&
                (h = (function (e, i) {
                    for (var n = Se(), r = 0, a = Object.keys(e.changes); r < a.length; r++) {
                        var o = a[r];
                        var s = e.changes[o];
                        var l = 'set' === s.op ? s.value : void 0;
                        i.values[o] !== l && (n[o] = Object.assign({}, s));
                    }
                    return {
                        version: 1,
                        baseEpoch: i.epoch,
                        baseVersion: i.version,
                        changes: n
                    };
                })(h, c));
        } else {
            if (l) {
                return u();
            }
            h = Q(c.epoch, c.version);
        }
        return fe(te(c.values, h.changes))
            ? {
                  snapshot: c,
                  outbox: h
              }
            : u();
    }
    installNativeState(e, t, i) {
        this.currentUserId = e;
        this.snapshot = $(t);
        this.outbox = (function (e) {
            return {
                version: 1,
                baseEpoch: e.baseEpoch,
                baseVersion: e.baseVersion,
                changes: ee(e.changes)
            };
        })(i);
        this.values = te(t.values, i.changes);
        this.nextRevision = (function (e) {
            for (var t = 0, i = 0, n = Object.keys(e); i < n.length; i++) {
                var r = n[i];
                t = Math.max(t, e[r].revision);
            }
            return be(t, 'cloud revision');
        })(i.changes);
    }
    loadBrowserState() {
        var e;
        var i = (function (e) {
            var i = re(e);
            var n = me(e) ? se(e.outbox) : null;
            var r = me(e) ? le(e.claims) : null;
            return i &&
                i.userId === g &&
                n &&
                r &&
                n.baseEpoch === i.state.epoch &&
                n.baseVersion === i.state.version &&
                fe(te(i.state.values, n.changes))
                ? Object.assign({}, i, {
                      outbox: n,
                      claims: r
                  })
                : null;
        })(this.storage.getJson(y));
        var n = this.storage.getJson(S);
        var r = null != (e = ae(n)) ? e : i ? J(i.state, i.claims) : J(K(), X());
        ae(n) || this.storage.setJson(S, r);
        i && (this.storage.setJson(y, Y(g, i.state)), this.storage.setJson(b, i.outbox));
        this.browserClaims = r.claims;
        this.reconcileAndPersistNativeState(g, r.state);
    }
}
