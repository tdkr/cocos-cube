/*uuid:678b1ace-f7a3-4049-89da-1828a0347d78,compressedUuid:678b1rO96NASYnaGCigNH14*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
function c() {
    return asyncToGenerator(
        regeneratorRuntime().mark(function e(t, i, r, a, o) {
            var s;
            var l;
            var c;
            var m;
            var g;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                if ('function' == typeof fetch) {
                                    e.next = 2;
                                    break;
                                }
                                throw new HttpError('No HTTP transport is available in the current runtime.', 0);
                            case 2:
                                s = 'function' == typeof AbortController ? new AbortController() : void 0;
                                l = setTimeout(function () {
                                    return null == s ? void 0 : s.abort();
                                }, o);
                                e.prev = 3;
                                e.next = 6;
                                return fetch(t, {
                                    method: i,
                                    body: r,
                                    headers: a,
                                    signal: null == s ? void 0 : s.signal
                                });
                            case 6:
                                c = e.sent;
                                e.t0 = d;
                                e.next = 10;
                                return c.text();
                            case 10:
                                e.t1 = e.sent;
                                m = (0, e.t0)(e.t1);
                                if (c.ok) {
                                    e.next = 14;
                                    break;
                                }
                                throw p(c.status, m, c.statusText);
                            case 14:
                                return e.abrupt('return', h(m));
                            case 17:
                                e.prev = 17;
                                e.t2 = e.catch(3);
                                if (!(e.t2 instanceof HttpError)) {
                                    e.next = 21;
                                    break;
                                }
                                throw e.t2;
                            case 21:
                                g = e.t2 instanceof Error && 'AbortError' === e.t2.name;
                                throw new HttpError(g ? 'Request timed out.' : f(e.t2), 0, void 0, g);
                            case 23:
                                e.prev = 23;
                                clearTimeout(l);
                                return e.finish(23);
                            case 26:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                null,
                [[3, 17, 23, 26]]
            );
        })
    ).apply(this, arguments);
}
function h(e) {
    return e && 'object' == typeof e && 'data' in e ? e.data : e;
}
function d(e) {
    if ('string' != typeof e || !e) {
        return e;
    }
    try {
        return JSON.parse(e);
    } catch (t) {
        return e;
    }
}
function p(e, t, n) {
    var r =
        t && 'object' == typeof t && 'message' in t && 'string' == typeof t.message
            ? t.message
            : e > 0
              ? 'HTTP ' + e + (n ? ' ' + n : '')
              : n || 'Request failed.';
    return new HttpError(r, e, t);
}
function f(e) {
    return e instanceof Error ? e.message : String(e);
}
/*generateKey:*/
export class HttpMethod {
    static Get = 'GET';
    static Post = 'POST';
    static Put = 'PUT';
    static Delete = 'DELETE';
    static Patch = 'PATCH';
    static Head = 'HEAD';
}
export class HttpError extends Error {
    status: any;
    response: any;
    timedOut: any;
    constructor(t, i, n?, r?) {
        super(t);
        void 0 === r && (r = !1);
        this.status = i;
        this.response = n;
        this.timedOut = r;
    }
}
/*generateKey:*/
export class HttpClient {
    baseUrl = void 0;
    timeoutMs = void 0;
    constructor(e) {
        var t;
        this.baseUrl = e.baseUrl.replace(/\/+$/, '');
        this.timeoutMs = null != (t = e.timeoutMs) ? t : 1e4;
    }
    send = asyncToGenerator(
        regeneratorRuntime().mark(function e(t, i, r, a) {
            var s;
            var m;
            var g;
            var v;
            var y;
            var b;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                v = (function (e, t) {
                                    return e ? (t.startsWith('/') ? '' + e + t : e + '/' + t) : t;
                                })(this.baseUrl, i);
                                y = Object.assign(
                                    {
                                        'Content-Type': 'application/json'
                                    },
                                    a
                                );
                                g = globalThis;
                                b =
                                    null != (s = g.tt) && s.request
                                        ? g.tt
                                        : null != (m = g.wx) && m.request
                                          ? g.wx
                                          : void 0;
                                return e.abrupt(
                                    'return',
                                    null != b && b.request
                                        ? (function (e, t, i, n, r, a) {
                                              return new Promise(function (o, s) {
                                                  var l;
                                                  var c = !1;
                                                  var m = setTimeout(function () {
                                                      if (!c) {
                                                          c = !0;
                                                          try {
                                                              var e;
                                                              null == (e = l) || null == e.abort || e.abort();
                                                          } catch (e) {}
                                                          s(new HttpError('Request timed out.', 0, void 0, !0));
                                                      }
                                                  }, a);
                                                  var g = function (e) {
                                                      c || ((c = !0), clearTimeout(m), e());
                                                  };
                                                  try {
                                                      l =
                                                          null == e.request
                                                              ? void 0
                                                              : e.request({
                                                                    url: t,
                                                                    method: i,
                                                                    data: n,
                                                                    header: r,
                                                                    timeout: a,
                                                                    dataType: 'json',
                                                                    success: function (e) {
                                                                        return g(function () {
                                                                            var t =
                                                                                'number' == typeof e.statusCode
                                                                                    ? e.statusCode
                                                                                    : 0;
                                                                            var i = d(e.data);
                                                                            t < 200 || t >= 300
                                                                                ? s(p(t, i, e.errMsg))
                                                                                : o(h(i));
                                                                        });
                                                                    },
                                                                    fail: function (e) {
                                                                        return g(function () {
                                                                            var t = e.errMsg || 'Request failed.';
                                                                            s(
                                                                                new HttpError(
                                                                                    t,
                                                                                    0,
                                                                                    d(e.data),
                                                                                    /timeout/i.test(t)
                                                                                )
                                                                            );
                                                                        });
                                                                    }
                                                                });
                                                  } catch (e) {
                                                      g(function () {
                                                          return s(new HttpError(f(e), 0));
                                                      });
                                                  }
                                              });
                                          })(
                                              b,
                                              v,
                                              t,
                                              t === HttpMethod.Get || t === HttpMethod.Head ? void 0 : r,
                                              y,
                                              this.timeoutMs
                                          )
                                        : (function (e, t, i, n, r) {
                                              return c.apply(this, arguments);
                                          })(
                                              v,
                                              t,
                                              t === HttpMethod.Get || t === HttpMethod.Head || void 0 === r
                                                  ? void 0
                                                  : JSON.stringify(r),
                                              y,
                                              this.timeoutMs
                                          )
                                );
                            case 2:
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
}
