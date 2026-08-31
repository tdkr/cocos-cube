/*uuid:e6baf7c5-6bed-47ca-b8e3-2c6eca74d680,compressedUuid:e6baffFa+1HyrjjLG7KdNaA*/
import { isValid, Node, director, AudioSource, AudioClip, sys } from 'cc';
import { SettingsState } from './SettingsState';
import { loadStartupBundle, STARTUP_BUNDLES } from './StartupBundleLoader';
var h = 'GameAudio';
var d = [0.3, 0.5];
var p = [0.6, 1.5];
var f = {
    button: 'audio/sfx/button',
    close: 'audio/sfx/close',
    tab: 'audio/sfx/button',
    popup: 'audio/sfx/popup',
    newItem: 'audio/sfx/UINewItem',
    difficultySurge: 'audio/sfx/UIHardPage',
    itemReward: 'audio/sfx/item_reward',
    coinReward: 'audio/sfx/get_coin',
    warning: 'audio/sfx/warning',
    mysteryReveal: 'audio/sfx/MysteryReveal',
    popSequence: 'audio/sfx/pop_sequence',
    refresh: 'audio/sfx/Refresh',
    up: 'audio/sfx/up',
    win: 'audio/sfx/Win_2',
    lose: 'audio/sfx/Loose_3',
    booster: 'audio/sfx/booster',
    vacuumRunning: 'audio/sfx/Booster_Vacuum_running',
    voxelBreak: 'audio/sfx/Move_1',
    iceBreak: 'audio/sfx/IceBreak_2',
    keyUnlock: 'audio/sfx/KeyLock_2',
    magnetCollect: 'audio/sfx/Obj_Key_collect',
    chainBreak: 'audio/sfx/Chained Shooters SFX',
    generatorBreak: 'audio/sfx/ShooterGenerator',
    giftBreak: 'audio/sfx/Gift Wrapper SFX',
    scissorsCut: 'audio/sfx/scissors_cut',
    playpenBreak: 'audio/sfx/Tool Box Close',
    colorBoxBreak: 'audio/sfx/Color Box SFX',
    largeCubeBreak: 'audio/sfx/Large Cube SFX',
    wallBreak: 'audio/sfx/Wall Breaker SFX',
    solve: 'audio/sfx/Solve',
    merge: 'audio/sfx/merge'
};
var m = {
    close: 0.65,
    win: 0.6,
    booster: 0.8,
    wallBreak: 0.5,
    solve: 0.6
};
function g(e) {
    var t;
    if ('voxelBreak' !== e) {
        return {
            path: f[e],
            volume: null != (t = m[e]) ? t : 1
        };
    }
    var i = v.apply(void 0, p);
    var n = 0.05 * Math.round(i / 0.05);
    var r = Math.round(100 * n);
    return {
        path: 100 === r ? f.voxelBreak : 'audio/sfx/Move_1_pitch_' + r,
        volume: v.apply(void 0, d)
    };
}
function v(e, t) {
    return e + Math.random() * (t - e);
}
/*generateKey:*/
export class GameAudio {
    node = null;
    musicSource = null;
    sfxSource = null;
    requestedMusicPath = null;
    activeSfxPlaybacks = [];
    lastSfxStartedAt = new Map();
    loopingSfxSources = new Map();
    loopingSfxRequestVersions = new Map();
    clips = new Map();
    loading = new Map();
    audioBundle = null;
    attach(e) {
        var t = e.scene;
        this.removeDuplicateAudioRoots(t);
        if (!(this.node && isValid(this.node, !0) && this.musicSource && this.sfxSource)) {
            this.node = new Node(h);
            t ? (t.addChild(this.node), director.addPersistRootNode(this.node)) : e.addChild(this.node);
            var o = new Node('MusicSource');
            var s = new Node('SfxSource');
            this.node.addChild(o);
            this.node.addChild(s);
            this.musicSource = o.addComponent(AudioSource);
            this.musicSource.playOnAwake = !1;
            this.requestedMusicPath = null;
            this.sfxSource = s.addComponent(AudioSource);
            this.sfxSource.playOnAwake = !1;
            this.activeSfxPlaybacks.length = 0;
            this.lastSfxStartedAt.clear();
        }
    }
    playHomeMusic() {
        this.playMusic('audio/music/home_bgm');
    }
    playGameplayMusic() {
        this.playMusic('audio/music/game_bgm');
    }
    playMusic(e) {
        var t = this;
        this.requestedMusicPath !== e &&
            (this.musicSource && (this.musicSource.stop(), (this.musicSource.clip = null)),
            (this.requestedMusicPath = e),
            this.loadClip(e, function (n) {
                t.requestedMusicPath === e &&
                    t.musicSource &&
                    t.node &&
                    isValid(t.node, !0) &&
                    ((t.musicSource.clip = n),
                    (t.musicSource.loop = !0),
                    (t.musicSource.volume = 0.35),
                    t.getSettings().musicEnabled && t.musicSource.play());
            }));
    }
    removeDuplicateAudioRoots(e) {
        var t = this;
        e &&
            e.children
                .filter(function (e) {
                    return e.name === h && e !== t.node;
                })
                .forEach(function (e) {
                    e.getComponentsInChildren(AudioSource).forEach(function (e) {
                        e.stop();
                        e.clip = null;
                    });
                    e.destroy();
                });
    }
    preloadGameplayAudio() {
        return this.getAudioBundle().then(function (e) {
            return new Promise<void>(function (t, i) {
                e.preloadDir('audio', AudioClip, function (e) {
                    e ? i(e) : t();
                });
            });
        });
    }
    syncMusicSetting(e?) {
        void 0 === e && (e = this.getSettings().musicEnabled);
        this.musicSource &&
            this.requestedMusicPath &&
            (e
                ? this.musicSource.clip && !this.musicSource.playing && this.musicSource.play()
                : this.musicSource.pause());
    }
    resumeAfterAd() {
        var e;
        var t;
        null == (e = this.sfxSource) || e.stop();
        this.activeSfxPlaybacks.length = 0;
        this.lastSfxStartedAt.clear();
        null != (t = this.musicSource) &&
            t.clip &&
            this.getSettings().musicEnabled &&
            (this.musicSource.stop(), this.musicSource.play());
    }
    playSfx(e) {
        var t = this;
        if (this.sfxSource && this.getSettings().soundEnabled) {
            var n = g(e);
            this.loadClip(n.path, function (r) {
                if (t.sfxSource && t.node && isValid(t.node, !0)) {
                    var a = Date.now();
                    t.pruneFinishedSfx(a);
                    t.shouldThrottleSfx(e, a) ||
                        (t.registerSfxPlayback(e, r, a),
                        'solve' === e ? t.playStandaloneSfx(r, n.volume) : t.sfxSource.playOneShot(r, n.volume));
                }
            });
        }
    }
    playLoopingSfx(e) {
        var t;
        var r = this;
        if (this.getSettings().soundEnabled) {
            var o = g(e);
            var s = (null != (t = this.loopingSfxRequestVersions.get(e)) ? t : 0) + 1;
            this.loopingSfxRequestVersions.set(e, s);
            this.destroyLoopingSfxSource(e);
            this.loadClip(o.path, function (t) {
                if (
                    r.loopingSfxRequestVersions.get(e) === s &&
                    r.node &&
                    isValid(r.node, !0) &&
                    r.getSettings().soundEnabled
                ) {
                    var l = new Node('LoopingSfx ' + e);
                    r.node.addChild(l);
                    var u = l.addComponent(AudioSource);
                    u.playOnAwake = !1;
                    u.clip = t;
                    u.loop = !0;
                    u.volume = o.volume;
                    r.loopingSfxSources.set(e, u);
                    u.play();
                }
            });
        } else {
            this.stopLoopingSfx(e);
        }
    }
    stopLoopingSfx(e) {
        var t;
        this.loopingSfxRequestVersions.set(e, (null != (t = this.loopingSfxRequestVersions.get(e)) ? t : 0) + 1);
        this.destroyLoopingSfxSource(e);
    }
    destroyLoopingSfxSource(e) {
        var t = this.loopingSfxSources.get(e);
        t && (t.stop(), (t.clip = null), t.node.destroy(), this.loopingSfxSources.delete(e));
    }
    pruneFinishedSfx(e) {
        for (var t = this.activeSfxPlaybacks.length - 1; t >= 0; t -= 1) {
            this.activeSfxPlaybacks[t].endsAt <= e && this.activeSfxPlaybacks.splice(t, 1);
        }
    }
    shouldThrottleSfx(e, t) {
        var i = this.activeSfxPlaybacks.some(function (t) {
            return t.sound === e;
        });
        var n = this.lastSfxStartedAt.get(e);
        return (
            !!(i && void 0 !== n && t - n < 30) ||
            ('voxelBreak' === e &&
                this.activeSfxPlaybacks.filter(function (t) {
                    return t.sound === e;
                }).length >= 3)
        );
    }
    registerSfxPlayback(e, t, i) {
        var n = 1e3 * t.getDuration();
        this.activeSfxPlaybacks.push({
            sound: e,
            endsAt: i + (n > 0 ? n : 1e3)
        });
        this.lastSfxStartedAt.set(e, i);
    }
    playStandaloneSfx(e, t) {
        if (this.node && isValid(this.node, !0)) {
            var r = new Node('SolveSfxPlayback');
            this.node.addChild(r);
            var o = r.addComponent(AudioSource);
            o.playOnAwake = !1;
            o.clip = e;
            o.loop = !1;
            o.volume = t;
            o.play();
            setTimeout(function () {
                isValid(r, !0) && r.destroy();
            }, 2e3);
        }
    }
    preloadSfx(e) {
        var t = this;
        var i = g(e);
        return new Promise<void>(function (e) {
            t.loadClip(i.path, function () {
                return e();
            });
        });
    }
    preloadUiAudio() {
        return Promise.all([
            this.preloadSfx('button'),
            this.preloadSfx('close'),
            this.preloadSfx('popup'),
            this.preloadSfx('newItem'),
            this.preloadSfx('itemReward')
        ]).then(function () {});
    }
    playUiSoundForName(e) {
        /Tab/i.test(e)
            ? this.playSfx('tab')
            : /Close|ReturnHome|ResultHome/i.test(e)
              ? this.playSfx('close')
              : this.playSfx('button');
    }
    getSettings() {
        return new SettingsState(sys.localStorage).getState();
    }
    loadClip(e, t) {
        var i = this;
        var n = this.clips.get(e);
        if (n) {
            t(n);
        } else {
            var r = this.loading.get(e);
            r
                ? r.push(t)
                : (this.loading.set(e, [t]),
                  this.getAudioBundle()
                      .then(function (t) {
                          t.load(e, AudioClip, function (t, n) {
                              var r;
                              var a = null != (r = i.loading.get(e)) ? r : [];
                              i.loading.delete(e);
                              !t && n
                                  ? (i.clips.set(e, n),
                                    a.forEach(function (e) {
                                        return e(n);
                                    }))
                                  : console.warn('[GameAudio] Failed to load ' + e, t);
                          });
                      })
                      .catch(function (t) {
                          i.loading.delete(e);
                          console.warn('[GameAudio] Failed to load bundle for ' + e, t);
                      }));
        }
    }
    getAudioBundle() {
        var e = this;
        return this.audioBundle
            ? Promise.resolve(this.audioBundle)
            : loadStartupBundle(STARTUP_BUNDLES.audio).then(function (t) {
                  e.audioBundle = t;
                  return t;
              });
    }
}
export const gameAudio = new GameAudio();
