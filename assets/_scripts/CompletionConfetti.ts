/*uuid:40d70d59-54da-41de-89a6-3ae6a6d68633,compressedUuid:40d701ZVNpB3ommOuam1oYz*/
import { Rect, UITransform, Vec3, SpriteFrame, isValid, Sprite, Node, UIOpacity, tween } from 'cc';
import { STARTUP_BUNDLES, loadStartupBundle } from './StartupBundleLoader';
var p = 'sprite/completion-fx/world-confetti/spriteFrame';
var f = [
    new Rect(8, 86, 18, 34),
    new Rect(38, 84, 20, 38),
    new Rect(75, 88, 22, 34),
    new Rect(104, 86, 20, 36),
    new Rect(4, 51, 27, 23),
    new Rect(35, 50, 25, 24),
    new Rect(68, 50, 25, 24),
    new Rect(99, 51, 27, 23)
];
/*generateKey:*/
export class CompletionConfetti {
    root = void 0;
    worldSource = null;
    pendingWorldBursts = [];
    loadPromise = null;
    constructor(e) {
        this.root = new Node('CompletionConfetti');
        e.addChild(this.root);
        this.root.layer = e.layer;
        this.root.addComponent(UITransform);
        console.log('[CompletionConfetti] created', {
            parent: e.name,
            layer: this.root.layer,
            activeInHierarchy: this.root.activeInHierarchy
        });
    }
    resize(e, t) {
        var i;
        null == (i = this.root.getComponent(UITransform)) || i.setContentSize(e, t);
        console.log('[CompletionConfetti] resized', {
            width: e,
            height: t
        });
    }
    playWorldBurst(e) {
        console.log('[CompletionConfetti] world play requested', {
            origin: e,
            ready: Boolean(this.worldSource),
            activeInHierarchy: this.root.activeInHierarchy
        });
        if (!this.worldSource) {
            this.pendingWorldBursts.push(e.clone());
            this.ensureAssetsLoaded();
            return void console.log('[CompletionConfetti] world play queued', this.pendingWorldBursts.length);
        }
        for (var t = 0; t < 30; t += 1) {
            var i = Math.random() * Math.PI * 2;
            var n = 80 + 180 * Math.random();
            this.spawn(
                this.createFrame(this.worldSource, f[t % f.length]),
                e,
                new Vec3(e.x + Math.cos(i) * n, e.y + Math.sin(i) * n + 60, 0),
                0.55 + 0.25 * Math.random(),
                30 + 18 * Math.random(),
                27 * t
            );
        }
        this.logSpawnResult('world', 30);
    }
    destroy() {
        this.root.destroy();
    }
    ensureAssetsLoaded() {
        var e = this;
        this.loadPromise ||
            (console.log('[CompletionConfetti] loading result assets', {
                bundle: STARTUP_BUNDLES.result,
                world: p
            }),
            (this.loadPromise = loadStartupBundle(STARTUP_BUNDLES.result)
                .then(function (e) {
                    return new Promise(function (t, i) {
                        e.load(p, SpriteFrame, function (e, n) {
                            !e && n ? t(n) : i(null != e ? e : new Error('Missing ' + p));
                        });
                    });
                })
                .then(function (t) {
                    isValid(e.root, !0) &&
                        ((t.packable = !1),
                        (e.worldSource = t),
                        console.log('[CompletionConfetti] world asset loaded', {
                            rect: t.rect,
                            originalSize: t.originalSize,
                            textureReady: Boolean(t.texture)
                        }),
                        e.pendingWorldBursts.splice(0).forEach(function (t) {
                            return e.playWorldBurst(t);
                        }));
                })
                .catch(function (t) {
                    e.loadPromise = null;
                    console.error('[CompletionConfetti] result assets failed to load', t);
                })));
        return this.loadPromise;
    }
    createFrame(e, t) {
        var i = new SpriteFrame();
        i.texture = e.texture;
        i.rect = t;
        i.packable = !1;
        return i;
    }
    logSpawnResult(e, t) {
        var i;
        var n;
        var r;
        var a;
        var o = null != (i = this.root.children[0]) ? i : null;
        console.log('[CompletionConfetti] ' + e + ' spawned', {
            count: t,
            totalChildren: this.root.children.length,
            rootLayer: this.root.layer,
            rootActiveInHierarchy: this.root.activeInHierarchy,
            firstChild: o
                ? {
                      layer: o.layer,
                      activeInHierarchy: o.activeInHierarchy,
                      position: o.position,
                      spriteEnabled: null != (n = null == (r = o.getComponent(Sprite)) ? void 0 : r.enabled) && n,
                      hasSpriteFrame: Boolean(null == (a = o.getComponent(Sprite)) ? void 0 : a.spriteFrame)
                  }
                : null
        });
    }
    spawn(e, t, i, r, a, o, h?, d?) {
        void 0 === h && (h = 0);
        void 0 === d && (d = 0.7);
        var p = new Node('ConfettiPiece');
        this.root.addChild(p);
        p.layer = this.root.layer;
        p.setPosition(t);
        p.angle = o;
        p.addComponent(UITransform).setContentSize(a, a * (e.rect.height / e.rect.width));
        var f = p.addComponent(Sprite);
        f.sizeMode = Sprite.SizeMode.CUSTOM;
        f.spriteFrame = e;
        var m = p.addComponent(UIOpacity);
        m.opacity = 255;
        tween(m)
            .delay(h + r * d)
            .to(r * (1 - d), {
                opacity: 0
            })
            .start();
        tween(p)
            .delay(h)
            .to(r, {
                position: i,
                angle: o + 360 + 720 * Math.random()
            })
            .call(function () {
                return p.destroy();
            })
            .start();
    }
}
