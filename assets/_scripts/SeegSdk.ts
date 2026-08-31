/*uuid:76f4d810-d715-4129-8aed-a6f6af053108,compressedUuid:76f4dgQ1xVBKYrtpvavBTEI*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
import { PlatformKind, ResultCode } from './types';
function u(e) {
    if (e && 'object' == typeof e && 'errMsg' in e) {
        var t = e.errMsg;
        if ('string' == typeof t && t) {
            return t;
        }
    }
    return e instanceof Error ? e.message : 'Official SEEG initialization failed.';
}
/*generateKey:*/
export class SeegStatus {
    static Disabled = 'disabled';
    static Idle = 'idle';
    static Starting = 'starting';
    static Ready = 'ready';
    static Simulated = 'simulated';
    static Failed = 'failed';
}
/*generateKey:*/
export class SeegSdk {
    currentStatus = void 0;
    startPromise = void 0;
    abTestPromise = void 0;
    currentAbTest = 0;
    debugAbTestGroup = null;
    configured;
    platformKind;
    tracker;
    constructor(e, t, i) {
        this.configured = e;
        this.platformKind = t;
        this.tracker = i;
        this.currentStatus = e ? SeegStatus.Idle : SeegStatus.Disabled;
        e || i.stop();
    }
    loadAbTest = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            var i;
            var r;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                t = this;
                                if (this.configured && this.platformKind !== PlatformKind.Browser) {
                                    e.next = 3;
                                    break;
                                }
                                return e.abrupt('return', 0);
                            case 3:
                                e.next = 5;
                                return this.start();
                            case 5:
                                i = e.sent;
                                r = globalThis.seeg;
                                return e.abrupt(
                                    'return',
                                    i.ok && r && 'function' == typeof r.getLoginData
                                        ? new Promise(function (e) {
                                              var i = !1;
                                              var n = function (n) {
                                                  i ||
                                                      ((i = !0),
                                                      window['clearTimeout'](a),
                                                      (t.currentAbTest = n),
                                                      e(t.abTest));
                                              };
                                              var a = setTimeout(function () {
                                                  console.warn(
                                                      '[seeg] GetLoginData timed out; using the default AB group.'
                                                  );
                                                  n(0);
                                              }, 1e4);
                                              try {
                                                  r.getLoginData({
                                                      success: function (e) {
                                                          var t = Number(null == e ? void 0 : e.abTest);
                                                          n(Number.isFinite(t) ? t : 0);
                                                      },
                                                      fail: function (e) {
                                                          console.warn(
                                                              '[seeg] GetLoginData failed; using the default AB group.',
                                                              e
                                                          );
                                                          n(0);
                                                      }
                                                  });
                                              } catch (e) {
                                                  console.warn(
                                                      '[seeg] GetLoginData failed; using the default AB group.',
                                                      e
                                                  );
                                                  n(0);
                                              }
                                          })
                                        : 0
                                );
                            case 8:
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
    get enabled() {
        return this.configured;
    }
    get status() {
        return this.currentStatus;
    }
    get abTest() {
        return null === this.debugAbTestGroup ? this.currentAbTest : this.debugAbTestGroup ? 1 : 0;
    }
    get isLevelAbTestGroup() {
        return 0 !== this.abTest;
    }
    get usesTestGroupFeatures() {
        return !0;
    }
    setDebugAbTestGroup(e) {
        this.debugAbTestGroup = e;
    }
    start() {
        var e = this;
        if (this.startPromise) {
            return this.startPromise;
        }
        if (!this.configured) {
            this.startPromise = Promise.resolve({
                ok: !0
            });
            return this.startPromise;
        }
        if (this.platformKind === PlatformKind.Browser) {
            this.currentStatus = SeegStatus.Simulated;
            this.startPromise = Promise.resolve({
                ok: !0
            });
            return this.startPromise;
        }
        var t = globalThis.seeg;
        return t && 'function' == typeof t.initSdk
            ? ((this.currentStatus = SeegStatus.Starting),
              (this.startPromise = new Promise(function (i) {
                  var n = !1;
                  var r = setTimeout(function () {
                      a(e.fail('Official SEEG initialization timed out.'));
                  }, 1e4);
                  var a = function (a) {
                      n ||
                          ((n = !0),
                          window['clearTimeout'](r),
                          (e.currentStatus = a.ok ? SeegStatus.Ready : SeegStatus.Failed),
                          a.ok ? e.tracker.attachSeeg(t) : e.tracker.stop(),
                          i(a));
                  };
                  try {
                      null == t.setSdkEvent ||
                          t.setSdkEvent({
                              appReview: function (e) {
                                  return e(5);
                              },
                              sdkInterstitial: function () {}
                          });
                      null == t.initSdk ||
                          t.initSdk({
                              success: function () {
                                  return a({
                                      ok: !0
                                  });
                              },
                              fail: function (t) {
                                  return a(e.fail(u(t)));
                              }
                          });
                  } catch (t) {
                      a(e.fail(u(t)));
                  }
              })),
              this.startPromise)
            : Promise.resolve(this.fail('Official SEEG runtime was not injected into this package.'));
    }
    getAbTest() {
        return null !== this.debugAbTestGroup
            ? Promise.resolve(this.abTest)
            : (this.abTestPromise || (this.abTestPromise = this.loadAbTest()), this.abTestPromise);
    }
    fail(e) {
        console.warn('[seeg] ' + e);
        this.currentStatus = SeegStatus.Failed;
        return {
            ok: !1,
            code: ResultCode.Failed,
            platform: this.platformKind,
            message: e
        };
    }
}
