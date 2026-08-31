/*uuid:2cda22c4-f6d6-4d56-9f76-0f4f6a8535e1,compressedUuid:2cda2LE9tZNVp92D09qhTXh*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
import {
    _decorator,
    TTFFont,
    SpriteFrame,
    director,
    view,
    Node,
    Layers,
    UITransform,
    Sprite,
    Label,
    Color,
    HorizontalTextAlignment,
    VerticalTextAlignment,
    LabelOutline,
    Component
} from 'cc';
import { initializeSdk } from './SDKInit';
import { PS } from './PS';
import { PLAYER_CLOUD_KEYS } from './PlayerDataStorage';
import { loadStartupBundle, STARTUP_BUNDLES } from './StartupBundleLoader';
import { initializeRemoteLevelManifest } from './RemoteLevelManifest';
import { initializeLatinFont } from './LatinFont';
import { initializeBlasterNumberFonts } from './BlasterNumberFont';
import { ProjectConfig } from './ProjectConfig';
import { shouldStartInFirstGame } from './StartupSceneRouting';
const { ccclass, property } = _decorator;
/*generateKey:*/
@ccclass('LoadingScreen')
export class LoadingScreen extends Component {
    @property(TTFFont)
    latinFont = null;
    @property(SpriteFrame)
    wxHcnl2Logo = null;
    @property(SpriteFrame)
    wxYlxc1Logo = null;
    @property(SpriteFrame)
    ttCglss2Logo = null;
    @property(SpriteFrame)
    ttCgdcm1Logo = null;
    @property(SpriteFrame)
    ttQqnxq2Logo = null;
    @property(SpriteFrame)
    ttJygq1Logo = null;
    @property(SpriteFrame)
    ttCjscz1Logo = null;
    @property(SpriteFrame)
    ttFkss3Logo = null;
    @property(SpriteFrame)
    progressFrame = null;
    @property(SpriteFrame)
    progressFill = null;
    loadAttempt = 0;
    loadStartedAtMs = 0;
    loadCompleteReported = !1;
    completedStartupWeight = 0;
    displayedProgress = 0;
    progressFillSprite = null;
    progressLabel = null;
    onLoad() {
        initializeLatinFont(this.latinFont);
        initializeBlasterNumberFonts();
        this.applyViewportLayout();
        this.createLoadingView();
        this.setProgress(0);
    }
    start() {
        this.loadStartedAtMs = Date.now();
        this.loadInitialScene();
    }
    loadInitialScene() {
        var e = this;
        this.loadAttempt += 1;
        this.completedStartupWeight = 0;
        Promise.all([
            this.trackStartupTask(initializeSdk(), 0.25),
            this.trackStartupTask(initializeRemoteLevelManifest(), 0.25),
            this.trackStartupTask(loadStartupBundle(STARTUP_BUNDLES.firstGame), 0.25)
        ])
            .then(
                asyncToGenerator(
                    regeneratorRuntime().mark(function t(i) {
                        var r;
                        var a;
                        var o;
                        var s;
                        return regeneratorRuntime().wrap(function (t) {
                            for (;;) {
                                switch ((t.prev = t.next)) {
                                    case 0:
                                        a = i[2];
                                        o = shouldStartInFirstGame({
                                            cloudPlayerSave: null != (r = PS.cloud.get(PLAYER_CLOUD_KEYS[0])) ? r : null
                                        });
                                        s = o ? 'Main' : 'Home';
                                        return t.abrupt(
                                            'return',
                                            (o
                                                ? Promise.resolve(a)
                                                : e.trackStartupTask(loadStartupBundle(STARTUP_BUNDLES.home), 0.15)
                                            ).then(function (t) {
                                                return new Promise(function (i, n) {
                                                    o && e.setProgress(0.9);
                                                    t.loadScene(
                                                        s,
                                                        function (t, i) {
                                                            var n = i > 0 ? t / i : 0;
                                                            e.setProgress(0.9 + 0.1 * n);
                                                        },
                                                        function (e, t) {
                                                            !e && t
                                                                ? i(t)
                                                                : n(
                                                                      null != e
                                                                          ? e
                                                                          : new Error('Scene load failed: ' + s)
                                                                  );
                                                        }
                                                    );
                                                });
                                            })
                                        );
                                    case 2:
                                    case 'end':
                                        return t.stop();
                                }
                            }
                        }, t);
                    })
                )
            )
            .then(function (t) {
                e.setProgress(1);
                if (!e.loadCompleteReported) {
                    e.loadCompleteReported = !0;
                    var i = Date.now() - e.loadStartedAtMs;
                    PS.track.loadComplete(i);
                    PS.platform.reportInteractive(i);
                }
                director.runScene(t as any);
            })
            .catch(function (t) {
                console.warn('[Loading] Login or initial scene load failed', t);
                e.loadAttempt >= 3 ||
                    e.scheduleOnce(function () {
                        return e.loadInitialScene();
                    }, 1);
            });
    }
    trackStartupTask(e, t) {
        var i = this;
        return e.then(function (e) {
            i.completedStartupWeight += t;
            i.setProgress(i.completedStartupWeight);
            return e;
        });
    }
    createLoadingView() {
        var e = this.node.getChildByName('LoadingCanvas');
        if (e) {
            var t = this.logoForVariant(ProjectConfig.variantId);
            if (t) {
                var i = t.originalSize;
                var n = i.width > 0 ? (680 * i.height) / i.width : 0;
                var r = this.createSpriteNode('VariantLogo', t, 680, n);
                var a = view.getVisibleSize().height;
                r.setPosition(0, Math.min(720, 0.5 * a - 200));
                e.addChild(r);
            } else {
                console.warn("[Loading] No logo configured for variant '" + ProjectConfig.variantId + "'.");
            }
            if (this.progressFrame && this.progressFill) {
                var o = this.progressFrame.originalSize;
                var s = o.width;
                var l = o.height;
                var u = new Node('ProgressBar');
                u.layer = Layers.Enum.UI_2D;
                var c = view.getVisibleSize().height;
                u.setPosition(0, Math.max(-900, 0.5 * -c + 110));
                u.addComponent(UITransform).setContentSize(s, l);
                e.addChild(u);
                u.addChild(this.createSpriteNode('ProgressFrame', this.progressFrame, s, l));
                var h = this.progressFill.rect;
                var P = this.progressFill.offset;
                var C = this.createSpriteNode('ProgressFill', this.progressFill, h.width, h.height);
                C.setPosition(P.x, P.y);
                this.progressFillSprite = C.getComponent(Sprite);
                this.progressFillSprite &&
                    ((this.progressFillSprite.trim = !0),
                    (this.progressFillSprite.type = Sprite.Type.FILLED),
                    (this.progressFillSprite.fillType = Sprite.FillType.HORIZONTAL),
                    (this.progressFillSprite.fillStart = 0),
                    (this.progressFillSprite.fillRange = 0));
                u.addChild(C);
                var k = new Node('ProgressLabel');
                k.layer = Layers.Enum.UI_2D;
                k.setPosition(0, 16);
                k.addComponent(UITransform).setContentSize(s, l);
                var x = k.addComponent(Label);
                x.fontSize = 48;
                x.lineHeight = 58;
                x.color = Color.WHITE;
                x.horizontalAlign = HorizontalTextAlignment.CENTER;
                x.verticalAlign = VerticalTextAlignment.CENTER;
                var M = k.addComponent(LabelOutline);
                M.color = new Color(111, 52, 30, 255);
                M.width = 8;
                u.addChild(k);
                this.progressLabel = x;
            } else {
                console.warn('[Loading] Progress art is missing.');
            }
        } else {
            console.warn('[Loading] LoadingCanvas is missing.');
        }
    }
    applyViewportLayout() {
        var e;
        var t = this.node.getChildByName('LoadingCanvas');
        var i = null == t ? void 0 : t.getChildByName('LoadingBackground');
        if (t && i) {
            var n = view.getVisibleSize();
            null == (e = t.getComponent(UITransform)) || e.setContentSize(n);
            var r = Math.max(n.width / 1080, n.height / 2400);
            i.setScale(r, r, 1);
        }
    }
    logoForVariant(e) {
        switch (e) {
            case 'wx-hcnl2':
                return this.wxHcnl2Logo;
            case 'wx-ylxc1':
                return this.wxYlxc1Logo;
            case 'tt-cglss2':
                return this.ttCglss2Logo;
            case 'tt-cgdcm1':
                return this.ttCgdcm1Logo;
            case 'tt-qqnxq2':
                return this.ttQqnxq2Logo;
            case 'tt-jygq1':
                return this.ttJygq1Logo;
            case 'tt-cjscz1':
                return this.ttCjscz1Logo;
            case 'bili-fkss':
            case 'tt-fkss3':
                return this.ttFkss3Logo;
            default:
                return null;
        }
    }
    createSpriteNode(e, t, i, n) {
        var r = new Node(e);
        r.layer = Layers.Enum.UI_2D;
        r.addComponent(UITransform).setContentSize(i, n);
        var a = r.addComponent(Sprite);
        a.sizeMode = Sprite.SizeMode.CUSTOM;
        a.spriteFrame = t;
        return r;
    }
    setProgress(e) {
        this.displayedProgress = Math.max(this.displayedProgress, Math.min(1, Math.max(0, e)));
        this.progressFillSprite && (this.progressFillSprite.fillRange = this.displayedProgress);
        this.progressLabel && (this.progressLabel.string = Math.round(100 * this.displayedProgress) + '%');
    }
}
