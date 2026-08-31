/*uuid:f86011e7-1c02-425c-9e27-337b9427d5b2,compressedUuid:f8601HnHAJCXJ4nM3uUJ9Wy*/
import { createForOfIteratorHelperLoose } from './shared.utils';
var r = 'seeg_loaded_once';
function a(e) {
    return Number.isFinite(e) && e >= 0;
}
function o(e) {
    return Number.isInteger(e) && e >= 0;
}
/*generateKey:*/
export class Tracker {
    runtime = void 0;
    accepting = void 0;
    pending = [];
    overflowWarned = !1;
    configured;
    storage;
    constructor(e, t) {
        this.configured = e;
        this.storage = t;
        this.accepting = e;
    }
    event(e, i?) {
        void 0 === i && (i = {});
        var n = e.trim();
        n ? this.send('reportEvent', n, Object.assign({}, i)) : this.warnInvalid('Event name must not be empty.');
    }
    context(e) {
        this.send('setSuperProperties', Object.assign({}, e));
    }
    user(e, i?) {
        void 0 === i && (i = 'set');
        this.send('reportUserInfo', 'once' === i ? 'user_setOnce' : 'user_set', Object.assign({}, e));
    }
    loadComplete(e) {
        if (a(e)) {
            var t = !0 !== this.storage.getBool(r);
            t && this.storage.setBool(r, !0);
            this.send('trackLoadComplete', {
                first: t,
                duration: Math.floor(e / 1e3)
            });
        } else {
            this.warnInvalid('Load duration must be a non-negative number of milliseconds.');
        }
    }
    guideStart(e, i?, n?) {
        void 0 === i && (i = !1);
        o(e)
            ? this.send(
                  'trackGuideStart',
                  Object.assign(
                      {
                          id: e
                      },
                      i
                          ? {
                                first: !0
                            }
                          : {},
                      n
                          ? {
                                extra: Object.assign({}, n)
                            }
                          : {}
                  )
              )
            : this.warnInvalid('Guide ID must be a non-negative integer.');
    }
    guideEnd(e, i?, n?) {
        void 0 === i && (i = !1);
        o(e)
            ? this.send(
                  'trackGuideEnd',
                  Object.assign(
                      {
                          id: e
                      },
                      i
                          ? {
                                last: !0
                            }
                          : {},
                      n
                          ? {
                                extra: Object.assign({}, n)
                            }
                          : {}
                  )
              )
            : this.warnInvalid('Guide ID must be a non-negative integer.');
    }
    levelStart(e, t) {
        this.level('trackLevelStart', e, t);
    }
    levelPass(e, t) {
        this.level('trackLevelPass', e, t);
    }
    levelLose(e, t) {
        this.level('trackLevelLose', e, t);
    }
    levelQuit(e, t) {
        this.level('trackLevelQuit', e, t);
    }
    levelReplay(e, t) {
        this.level('trackLevelReplay', e, t);
    }
    levelRevive(e, t) {
        this.level('trackLevelRevive', e, t);
    }
    levelProgress(e, i, n) {
        a(i)
            ? this.level(
                  'trackLevelProgress',
                  e,
                  Object.assign({}, n, {
                      progress: i
                  })
              )
            : this.warnInvalid('Level progress must be a non-negative number.');
    }
    levelProp(e, t, i) {
        var n = t.trim();
        n
            ? this.level('trackLevelPropUse', e, i, {
                  prop: n
              })
            : this.warnInvalid('Level prop name must not be empty.');
    }
    levelOperate(e, t, i) {
        var n = t.trim();
        n
            ? this.level('trackLevelOperate', e, i, {
                  operate: n
              })
            : this.warnInvalid('Level operation name must not be empty.');
    }
    attach(e) {
        if (this.accepting) {
            this.runtime = e;
            for (var t, n = this.pending.splice(0), r = createForOfIteratorHelperLoose(n); !(t = r()).done; ) {
                var a = t.value;
                this.invoke(e, a);
            }
        }
    }
    attachSeeg(e) {
        this.attach(e);
    }
    stop() {
        this.accepting = !1;
        this.runtime = void 0;
        this.pending.length = 0;
    }
    createRewardedVideoReporter(e, i) {
        var n = this;
        if (this.configured) {
            var r = 'rewarded_' + e;
            var a = function (e) {
                return (null == e ? void 0 : e.trim()) || r;
            };
            var o = function (t) {
                return {
                    adUnitId: i,
                    placement: 'rewarded',
                    position: e,
                    positionTag: a(t),
                    scene: a(t)
                };
            };
            var s = function (e, i) {
                var n;
                var r;
                return Object.assign({}, o(i), {
                    errCode: null != (n = null != (r = e.errCode) ? r : e.errNo) ? n : -1,
                    errMsg: e.errMsg || 'Rewarded video ad failed.'
                });
            };
            return {
                start: function (e) {
                    return n.send('trackAdStart', o(e));
                },
                load: function (e) {
                    return n.send('trackAdLoad', o(e));
                },
                loadFail: function (e, t) {
                    return n.send('trackAdLoadFail', s(e, t));
                },
                show: function (e) {
                    return n.send('trackAdShow', o(e));
                },
                showFail: function (e, t) {
                    return n.send('trackAdShowFail', s(e, t));
                },
                cancel: function (e) {
                    return n.send('trackAdCancel', o(e));
                },
                end: function (e) {
                    return n.send('trackAdEnd', o(e));
                }
            };
        }
    }
    level(e, i, n, r?) {
        o(i)
            ? void 0 === (null == n ? void 0 : n.durationSeconds) || a(n.durationSeconds)
                ? void 0 === (null == n ? void 0 : n.progress) || a(n.progress)
                    ? void 0 === (null == n ? void 0 : n.reviveCount) || o(n.reviveCount)
                        ? void 0 === (null == n ? void 0 : n.rewardedCount) || o(n.rewardedCount)
                            ? this.send(
                                  e,
                                  Object.assign(
                                      {
                                          level: i
                                      },
                                      r,
                                      null != n && n.mode
                                          ? {
                                                mode: n.mode
                                            }
                                          : {},
                                      null != n && n.name
                                          ? {
                                                name: n.name
                                            }
                                          : {},
                                      void 0 !== (null == n ? void 0 : n.progress)
                                          ? {
                                                progress: n.progress
                                            }
                                          : {},
                                      void 0 !== (null == n ? void 0 : n.durationSeconds)
                                          ? {
                                                useTime: n.durationSeconds
                                            }
                                          : {},
                                      void 0 !== (null == n ? void 0 : n.reviveCount)
                                          ? {
                                                reviveCount: n.reviveCount
                                            }
                                          : {},
                                      void 0 !== (null == n ? void 0 : n.revived)
                                          ? {
                                                revive: n.revived
                                            }
                                          : {},
                                      void 0 !== (null == n ? void 0 : n.rewardedCount)
                                          ? {
                                                rvCount: n.rewardedCount
                                            }
                                          : {},
                                      void 0 !== (null == n ? void 0 : n.isReviveShow)
                                          ? {
                                                isReviveShow: n.isReviveShow
                                            }
                                          : {},
                                      null != n && n.reason && 'trackLevelQuit' === e
                                          ? {
                                                quitType: n.reason
                                            }
                                          : {},
                                      null != n && n.reason && 'trackLevelReplay' === e
                                          ? {
                                                replayType: n.reason
                                            }
                                          : {},
                                      null != n && n.extra
                                          ? {
                                                extra: Object.assign({}, n.extra)
                                            }
                                          : {}
                                  )
                              )
                            : this.warnInvalid('Level rewarded-video count must be a non-negative integer.')
                        : this.warnInvalid('Level revive count must be a non-negative integer.')
                    : this.warnInvalid('Level progress must be a non-negative number.')
                : this.warnInvalid('Level duration must be a non-negative number of seconds.')
            : this.warnInvalid('Level must be a non-negative integer.');
    }
    send(e, ...i) {
        if (this.accepting) {
            var r = {
                method: e,
                args: i
            };
            this.runtime
                ? this.invoke(this.runtime, r)
                : (this.pending.length >= 64 &&
                      (this.pending.shift(),
                      this.overflowWarned ||
                          ((this.overflowWarned = !0),
                          console.warn('[track] Pending report queue exceeded 64; oldest events will be dropped.'))),
                  this.pending.push(r));
        }
    }
    invoke(e, t) {
        try {
            var i = e[t.method];
            'function' == typeof i && i.apply(e, t.args);
        } catch (e) {
            console.warn('[track] ' + t.method + ' failed.', e);
        }
    }
    warnInvalid(e) {
        console.warn('[track] ' + e);
    }
}
