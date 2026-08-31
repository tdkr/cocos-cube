/*uuid:99b2eb04-1652-43e3-8381-ed7ea25d9f3c,compressedUuid:99b2esEFlJD44OB7X6iXZ88*/
import { asyncToGenerator } from './shared.utils';
import { ResultCode, GameRecorderState } from './types';
/*generateKey:*/
export class DouyinGameRecorder {
    currentState;
    pending = void 0;
    native;
    shareHandler;
    handleStart;
    handlePause;
    handleResume;
    handleStop;
    handleError;
    constructor(e, t) {
        var i = this;
        this.currentState = GameRecorderState.Idle;
        this.pending = void 0;
        this.handleStart = function () {
            i.currentState = GameRecorderState.Recording;
            i.finishExpected('start', {
                ok: !0
            });
        };
        this.handlePause = function () {
            i.currentState = GameRecorderState.Paused;
            i.finishExpected('pause', {
                ok: !0
            });
        };
        this.handleResume = function () {
            i.currentState = GameRecorderState.Recording;
            i.finishExpected('resume', {
                ok: !0
            });
        };
        this.handleStop = function (e) {
            i.currentState = GameRecorderState.Idle;
            var t = 'string' == typeof e ? e : null == e ? void 0 : e.videoPath;
            i.finishExpected(
                'stop',
                t
                    ? {
                          ok: !0,
                          videoPath: t
                      }
                    : i.failed('Game recorder stopped without a video path.')
            );
        };
        this.handleError = function (e) {
            i.currentState = GameRecorderState.Idle;
            i.finish(i.failed(e.errMsg || 'Game recorder failed.'));
        };
        this.native = e;
        this.shareHandler = t;
        e.onStart(this.handleStart);
        e.onPause(this.handlePause);
        e.onResume(this.handleResume);
        e.onStop(this.handleStop);
        e.onError(this.handleError);
    }
    get state() {
        return this.currentState;
    }
    async start(t) {
        var i;
        i = this;
        return (
            void 0 === t && (t = {}),
            this.currentState !== GameRecorderState.Idle
                ? this.failed('Game recorder is already active.')
                : void 0 !== t.durationSeconds && (t.durationSeconds <= 3 || t.durationSeconds > 300)
                  ? this.failed('Recording duration must be greater than 3 and at most 300 seconds.')
                  : this.begin('start', function () {
                        i.native.start({
                            duration: t.durationSeconds,
                            frameRate: t.frameRate,
                            isMarkOpen: t.watermark,
                            locTop: t.watermarkTop,
                            locLeft: t.watermarkLeft
                        });
                    })
        );
    }
    async pause() {
        var t;
        t = this;
        return this.currentState !== GameRecorderState.Recording
            ? this.failed('Game recorder is not recording.')
            : this.begin('pause', function () {
                  return t.native.pause();
              });
    }
    async resume() {
        var t;
        t = this;
        return this.currentState !== GameRecorderState.Paused
            ? this.failed('Game recorder is not paused.')
            : this.begin('resume', function () {
                  return t.native.resume();
              });
    }
    async stop() {
        var t;
        t = this;
        return this.currentState === GameRecorderState.Idle
            ? this.failed('Game recorder is not active.')
            : this.begin('stop', function () {
                  return t.native.stop();
              });
    }
    async share(t) {
        return this.shareHandler(t);
    }
    begin(e, t) {
        var n = this;
        return this.pending
            ? Promise.resolve(this.failed('Another recorder operation is still pending.'))
            : new Promise(function (r) {
                  n.pending = {
                      kind: e,
                      resolve: r
                  };
                  try {
                      t();
                  } catch (e) {
                      n.finish(
                          n.failed(
                              (function (e, t) {
                                  if (e && 'object' == typeof e && 'errMsg' in e) {
                                      var n = e.errMsg;
                                      if ('string' == typeof n && n) {
                                          return n;
                                      }
                                  }
                                  return e instanceof Error ? e.message : 'Game recorder action failed.';
                              })(e)
                          )
                      );
                  }
              });
    }
    finishExpected(e, t) {
        this.pending &&
            (this.pending.kind === e
                ? this.finish(t)
                : this.finish(this.failed("Unexpected recorder '" + e + "' event.")));
    }
    finish(e) {
        var t = this.pending;
        this.pending = void 0;
        null == t || t.resolve(e);
    }
    failed(e) {
        return {
            ok: !1,
            code: ResultCode.Failed,
            platform: 'douyin',
            message: e
        };
    }
}
/*generateKey:*/
export class SuccessfulGameRecorder {
    currentState;
    get state() {
        return this.currentState;
    }
    async start(t?) {
        return (
            void 0 === t && (t = {}),
            this.currentState !== GameRecorderState.Idle
                ? this.failed('Game recorder is already active.')
                : void 0 !== t.durationSeconds && (t.durationSeconds <= 3 || t.durationSeconds > 300)
                  ? this.failed('Recording duration must be greater than 3 and at most 300 seconds.')
                  : ((this.currentState = GameRecorderState.Recording),
                    {
                        ok: !0
                    })
        );
    }
    async pause() {
        return this.currentState !== GameRecorderState.Recording
            ? this.failed('Game recorder is not recording.')
            : ((this.currentState = GameRecorderState.Paused),
              {
                  ok: !0
              });
    }
    async resume() {
        return this.currentState !== GameRecorderState.Paused
            ? this.failed('Game recorder is not paused.')
            : ((this.currentState = GameRecorderState.Recording),
              {
                  ok: !0
              });
    }
    async stop() {
        return this.currentState === GameRecorderState.Idle
            ? this.failed('Game recorder is not active.')
            : ((this.currentState = GameRecorderState.Idle),
              {
                  ok: !0,
                  videoPath: 'preview://recording.mp4'
              });
    }
    async share(t) {
        return {
            ok: !0
        };
    }
    failed(e) {
        return {
            ok: !1,
            code: ResultCode.Failed,
            platform: 'browser',
            message: e
        };
    }
}
/*generateKey:*/
export class UnsupportedGameRecorder {
    state;
    platform;
    constructor(e) {
        this.state = GameRecorderState.Idle;
        this.platform = e;
    }
    async start(t) {
        return this.unsupported();
    }
    async pause() {
        return this.unsupported();
    }
    async resume() {
        return this.unsupported();
    }
    async stop() {
        return this.unsupported();
    }
    async share(t) {
        return this.unsupported();
    }
    unsupported() {
        return {
            ok: !1,
            code: ResultCode.Unsupported,
            platform: this.platform,
            message: 'Game recording is unavailable in the current runtime.'
        };
    }
}
