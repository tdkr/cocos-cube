/*uuid:532f14ab-b026-4d09-b120-9150d9efafe2,compressedUuid:532f1SrsCZNCbEgkVDZ76/i*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import {
    Tween,
    tween,
    isValid,
    UITransform,
    Graphics,
    Color,
    Sprite,
    Vec3,
    Node,
    BlockInputEvents,
    Mask,
    resources,
    SpriteFrame
} from 'cc';
import { loadStartupBundle, STARTUP_BUNDLES } from './StartupBundleLoader';
var g = 'sprite/loading_logo/spriteFrame';
function v(e, t) {
    var i = new Node(e);
    i.layer = t;
    i.addComponent(UITransform);
    return i;
}
function y(e, t, i) {
    loadStartupBundle(STARTUP_BUNDLES.home)
        .then(bundle => bundle.load(e, SpriteFrame, function (n, r) {
            n ? console.warn('[HomeLoadingTransition] Failed to load ' + e, n) : isValid(t, !0) && (i.spriteFrame = r);
        }))
        .catch(error => console.warn('[HomeUI] Cannot load home artwork', error));
}
/*generateKey:*/
export class HomeGameLoadingTransition {
    root = void 0;
    maskNode = void 0;
    maskGraphics = void 0;
    backgroundNode = void 0;
    patternNode = void 0;
    patternSprites = [];
    iconNode = void 0;
    maskRadius = {
        value: 0.5
    };
    openMaskRadius = 0.5;
    patternSpriteFrame = null;
    patternWidth = 0;
    patternHeight = 0;
    resolvePlay = null;
    parent;
    constructor(e) {
        var i;
        var n = this;
        this.parent = e;
        this.root = v('HomeGameLoadingTransition', e.layer);
        this.root.addComponent(BlockInputEvents);
        this.root.active = !1;
        e.addChild(this.root);
        this.maskNode = v('HomeGameLoadingCircleMask', e.layer);
        this.maskNode.setPosition(0, -190);
        this.maskGraphics = this.maskNode.addComponent(Graphics);
        this.maskGraphics.fillColor = new Color(255, 255, 255, 0);
        var r = this.maskNode.addComponent(Mask);
        r.type = Mask.Type.GRAPHICS_STENCIL;
        r.inverted = !0;
        this.root.addChild(this.maskNode);
        this.backgroundNode = v('HomeGameLoadingBackground', e.layer);
        this.backgroundNode.setPosition(0, 190);
        this.backgroundNode.addComponent(Graphics).fillColor = new Color(222, 151, 209, 255);
        this.maskNode.addChild(this.backgroundNode);
        var c = v('HomeGameLoadingBackgroundArtwork', e.layer);
        var h = c.addComponent(Sprite);
        h.sizeMode = Sprite.SizeMode.CUSTOM;
        this.backgroundNode.addChild(c);
        y('store_background/spriteFrame', c, h);
        this.patternNode = v('HomeGameLoadingPattern', e.layer);
        this.backgroundNode.addChild(this.patternNode);
        resources.load(g, SpriteFrame, function (e, i) {
            if (e) {
                console.warn('[HomeLoadingTransition] Failed to load ' + g, e);
            } else {
                if (isValid(n.patternNode, !0)) {
                    n.patternSpriteFrame = i;
                    for (var r, o = createForOfIteratorHelperLoose(n.patternSprites); !(r = o()).done; ) {
                        r.value.spriteFrame = i;
                    }
                }
            }
        });
        this.iconNode = v('HomeGameLoadingIcon', e.layer);
        null == (i = this.iconNode.getComponent(UITransform)) || i.setContentSize(340, 346);
        var b = this.iconNode.addComponent(Sprite);
        b.sizeMode = Sprite.SizeMode.CUSTOM;
        this.iconNode.active = !1;
        this.root.addChild(this.iconNode);
        y('level-transition-icon/spriteFrame', this.iconNode, b);
    }
    play() {
        var e = this;
        this.finishPlay();
        this.resize();
        Tween.stopAllByTarget(this.maskRadius);
        this.maskRadius.value = this.openMaskRadius;
        this.drawMaskCircle();
        this.iconNode.active = !1;
        this.root.active = !0;
        this.root.setSiblingIndex(this.parent.children.length - 1);
        this.startPatternScroll();
        var t = new Promise(function (t) {
            e.resolvePlay = t;
        });
        tween(this.maskRadius)
            .to(
                0.18,
                {
                    value: 0.5
                },
                {
                    easing: 'quadIn',
                    onUpdate: function () {
                        return e.drawMaskCircle();
                    }
                }
            )
            .call(function () {
                isValid(e.iconNode, !0) && (e.iconNode.active = !0);
                e.finishPlay();
            })
            .start();
        return t;
    }
    hide() {
        Tween.stopAllByTarget(this.maskRadius);
        Tween.stopAllByTarget(this.patternNode);
        this.finishPlay();
        this.root.active = !1;
    }
    destroy() {
        Tween.stopAllByTarget(this.maskRadius);
        Tween.stopAllByTarget(this.patternNode);
        this.finishPlay();
        isValid(this.root, !0) && this.root.destroy();
    }
    resize() {
        var e;
        var t;
        var i;
        var n;
        var r;
        var a;
        var u;
        var c = null == (e = this.parent.getComponent(UITransform)) ? void 0 : e.contentSize;
        var h = null != (t = null == c ? void 0 : c.width) ? t : 1080;
        var d = null != (i = null == c ? void 0 : c.height) ? i : 1920;
        null == (n = this.root.getComponent(UITransform)) || n.setContentSize(h, d);
        null == (r = this.backgroundNode.getComponent(UITransform)) || r.setContentSize(h, d);
        var p = this.backgroundNode.getChildByName('HomeGameLoadingBackgroundArtwork');
        null == p || null == (a = p.getComponent(UITransform)) || a.setContentSize(h, d);
        this.rebuildPattern(h, d);
        this.openMaskRadius = Math.hypot(0.5 * h, 0.5 * d + Math.abs(-190)) + 8;
        null == (u = this.maskNode.getComponent(UITransform)) ||
            u.setContentSize(2 * this.openMaskRadius, 2 * this.openMaskRadius);
        var f = this.backgroundNode.getComponent(Graphics);
        null == f || f.clear();
        f && ((f.fillColor = new Color(222, 151, 209, 255)), f.rect(0.5 * -h, 0.5 * -d, h, d), f.fill());
    }
    rebuildPattern(e, t) {
        var i;
        if (e !== this.patternWidth || t !== this.patternHeight) {
            this.patternWidth = e;
            this.patternHeight = t;
            for (var n = 0, r = [].concat(this.patternNode.children); n < r.length; n++) {
                r[n].destroy();
            }
            this.patternSprites.length = 0;
            null == (i = this.patternNode.getComponent(UITransform)) || i.setContentSize(e, t);
            for (var a = Math.ceil(t / 330) + 4, s = Math.ceil(e / 360) + 4, l = -2; l < a - 2; l += 1) {
                for (var c = 180 * Math.abs(l % 2), h = 0.5 * -t + 330 * l, d = -2; d < s - 2; d += 1) {
                    var p;
                    var f = v('LoadingPattern_' + l + '_' + d, this.parent.layer);
                    null == (p = f.getComponent(UITransform)) || p.setContentSize(125, 138);
                    f.setPosition(0.5 * -e + 360 * d + c, h);
                    f.angle = -45;
                    var m = f.addComponent(Sprite);
                    m.sizeMode = Sprite.SizeMode.CUSTOM;
                    m.spriteFrame = this.patternSpriteFrame;
                    this.patternNode.addChild(f);
                    this.patternSprites.push(m);
                }
            }
        }
    }
    startPatternScroll() {
        var e = this;
        Tween.stopAllByTarget(this.patternNode);
        this.patternNode.setPosition(0, 0, 0);
        tween(this.patternNode)
            .to(6, {
                position: new Vec3(180, 330, 0)
            })
            .call(function () {
                return e.patternNode.setPosition(0, 0, 0);
            })
            .union()
            .repeatForever()
            .start();
    }
    drawMaskCircle() {
        this.maskGraphics.clear();
        this.maskGraphics.circle(0, 0, this.maskRadius.value);
        this.maskGraphics.fill();
    }
    finishPlay() {
        var e;
        null == (e = this.resolvePlay) || e.call(this);
        this.resolvePlay = null;
    }
}
