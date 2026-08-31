/*uuid:ec6071b6-7b49-4826-86eb-fc6cecda2e72,compressedUuid:ec607G2e0lIJobr/Gzs2i5y*/
import { isValid, Vec3, sp, assetManager, Node, UITransform } from 'cc';
import { loadStartupBundle, STARTUP_BUNDLES } from './StartupBundleLoader';
var p = null;
var f = null;
function m() {
    var e = sp;
    return e && 'function' == typeof e.loadWasmModuleSpine
        ? (p ||
              (p = e.loadWasmModuleSpine().catch(function (e) {
                  p = null;
                  throw e;
              })),
          p)
        : (null != f ||
              (f = new Error('Spine runtime is unavailable in the current preview; Spine effects are disabled')),
          Promise.reject(f));
}
export const ensureSpineWasmLoaded = m;
class g {
    stopped = !1;
    timer = null;
    onStop = null;
    constructor(e) {
        this.onStop = e;
    }
    stop() {
        this.stopped || ((this.stopped = !0), this.onStop(this));
    }
}
/*generateKey:*/
export class ManagedSpineEffect {
    resourcePath = void 0;
    nodeName = void 0;
    animation = void 0;
    maxPoolSize = void 0;
    skeletonData = null;
    loadPromise = null;
    delayed = new Set();
    pending = new Set();
    active = new Map();
    pool = [];
    releaseSequence = 0;
    destroyed = !1;
    constructor(e) {
        var t;
        var i;
        this.resourcePath = e.resourcePath;
        this.nodeName = e.nodeName;
        this.animation = null != (t = e.animation) ? t : 'idle';
        this.maxPoolSize = Math.max(0, Math.floor(null != (i = e.maxPoolSize) ? i : 2));
    }
    playOnce(e, t?) {
        void 0 === t && (t = {});
        return this.request(e, !1, t);
    }
    playLoop(e, t?) {
        void 0 === t && (t = {});
        return this.request(e, !0, t);
    }
    stopAll() {
        var e = new Set();
        this.delayed.forEach(function (t) {
            return e.add(t);
        });
        this.pending.forEach(function (t) {
            return e.add(t);
        });
        this.active.forEach(function (t, i) {
            return e.add(i);
        });
        e.forEach(function (e: any) {
            return e.stop();
        });
        this.releaseDataIfIdle();
    }
    destroy() {
        if (this.destroyed) {
            return;
        }
        this.destroyed = !0;
        this.stopAll();
        this.pool.forEach(function (e) {
            return e.node.destroy();
        });
        this.pool.length = 0;
        var t = this.skeletonData;
        this.skeletonData = null;
        if (t) {
            try {
                assetManager.releaseAsset(t as any);
            } catch (err) {}
        }
    }
    request(e, i, a) {
        var o;
        var s = this;
        this.releaseSequence += 1;
        var l = new g(function (e) {
            return s.stopHandle(e);
        });
        if (this.destroyed || !isValid(e, !0)) {
            l.stop();
            return l;
        }
        var u = a.position
            ? Object.assign({}, a, {
                  position: new Vec3(a.position.x, a.position.y, a.position.z)
              })
            : a;
        var c = 1e3 * Math.max(0, null != (o = u.delaySeconds) ? o : 0);
        c > 0
            ? (this.delayed.add(l),
              (l.timer = setTimeout(function () {
                  l.timer = null;
                  s.delayed.delete(l);
                  s.beginRequest(l, e, i, u);
              }, c)))
            : this.beginRequest(l, e, i, u);
        return l;
    }
    beginRequest(e, t, i, r) {
        var a = this;
        e.stopped || this.destroyed || !isValid(t, !0)
            ? e.stop()
            : (this.pending.add(e),
              this.ensureData().then(function (o) {
                  a.pending.delete(e);
                  if (!o || e.stopped || a.destroyed || !isValid(t, !0)) {
                      e.stop();
                      return void a.releaseDataIfIdle();
                  }
                  a.startPlayback(e, t, o, i, r);
              }));
    }
    ensureData() {
        var e = this;
        return this.skeletonData
            ? Promise.resolve(this.skeletonData)
            : (this.loadPromise ||
                  (this.loadPromise = Promise.all([m(), loadStartupBundle(STARTUP_BUNDLES.spineEffects)])
                      .then(function (t) {
                          var i = t[1];
                          return new Promise(function (t) {
                              i.load(e.resourcePath, sp.SkeletonData, function (i, n) {
                                  if (i || !n) {
                                      console.error('[ManagedSpineEffect] Failed to load ' + e.resourcePath, i);
                                      return void t(null);
                                  }
                                  t(n);
                              });
                          });
                      })
                      .then(function (t: any) {
                          return t
                              ? e.destroyed
                                  ? (assetManager.releaseAsset(t), null)
                                  : ((e.skeletonData = t), t)
                              : null;
                      })
                      .catch(function (t) {
                          console.error('[ManagedSpineEffect] Spine runtime failed for ' + e.resourcePath, t);
                          return null;
                      })
                      .finally(function () {
                          e.loadPromise = null;
                          e.releaseDataIfIdle();
                      })),
              this.loadPromise);
    }
    startPlayback(e, t, i, n, r) {
        var a = this.acquire(t, r);
        this.active.set(e, a);
        try {
            a.skeletonData = i;
            a.premultipliedAlpha = !1;
            a.node.active = !0;
            a.setCompleteListener(
                n
                    ? function () {}
                    : function () {
                          e.stopped ||
                              e.timer ||
                              (e.timer = setTimeout(function () {
                                  e.timer = null;
                                  e.stop();
                              }, 0));
                      }
            );
            a.setAnimation(0, this.animation, n);
        } catch (t) {
            console.error('[ManagedSpineEffect] Failed to play ' + this.animation + ' from ' + this.resourcePath, t);
            try {
                a.skeletonData = null;
            } catch (t2) {}
            e.stop();
        }
    }
    acquire(e, t) {
        var i;
        var o;
        var u;
        var c;
        var h;
        var d;
        var p = null != (i = this.pool.pop()) ? i : null;
        if (!p || !isValid(p.node, !0)) {
            var f = new Node(this.nodeName);
            f.active = !1;
            f.addComponent(UITransform);
            p = f.addComponent(sp.Skeleton);
        }
        var m = p.node;
        e.addChild(m);
        m.layer = e.layer;
        m.setPosition(null != (o = t.position) ? o : Vec3.ZERO);
        var g = null != (u = t.scale) ? u : 1;
        m.setScale(t.flipX ? -g : g, g, 1);
        null == (c = m.getComponent(UITransform)) ||
            c.setContentSize(null != (h = t.width) ? h : 1, null != (d = t.height) ? d : 1);
        void 0 !== t.siblingIndex && m.setSiblingIndex(t.siblingIndex);
        return p;
    }
    stopHandle(e) {
        e.timer && (clearTimeout(e.timer), (e.timer = null));
        this.delayed.delete(e);
        this.pending.delete(e);
        var t = this.active.get(e);
        t && (this.active.delete(e), this.recycle(t));
        this.releaseDataIfIdle();
    }
    recycle(e) {
        try {
            e.clearTracks();
        } catch (t) {}
        try {
            e.setCompleteListener(function () {});
        } catch (t) {}
        try {
            e.skeletonData = null;
        } catch (t) {}
        e.node.active = !1;
        isValid(e.node, !0) &&
            (e.node.removeFromParent(),
            !this.destroyed && this.pool.length < this.maxPoolSize ? this.pool.push(e) : e.node.destroy());
    }
    releaseDataIfIdle() {
        // 注意：这里刻意不再释放 skeletonData（不再调用 assetManager.releaseAsset）。
        // 原实现会在空闲时释放数据，但连续跳关时反复加载/释放 spine 资源，
        // 会触发 spine WASM 运行时内存越界（createSpineSkeletonDataWithBinary memory access out of bounds）。
        // 因此改为缓存 skeletonData，仅在 destroy() 时释放，避免 WASM 内存反复分配/释放。
        if (!(this.pending.size > 0 || this.active.size > 0)) {
            this.pool.forEach(function (e) {
                return e.node.destroy();
            });
            this.pool.length = 0;
        }
    }
}
