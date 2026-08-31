/*uuid:51cc0e56-c22f-4e3d-a9a8-49ce5851275f,compressedUuid:51cc05Wwi9OPamoSc5YUSdf*/
import { regeneratorRuntime } from './shared.utils';
import { createForOfIteratorHelperLoose, asyncToGenerator } from './shared.utils';
import {
    Tween,
    isValid,
    ScrollView,
    Button,
    UITransform,
    instantiate,
    Label,
    Sprite,
    SpriteFrame,
    resources,
    Vec2,
    tween,
    Widget
} from 'cc';
import { gameAudio } from './GameAudio';
import { STARTUP_BUNDLES, loadStartupBundle } from './StartupBundleLoader';
import {
    getVisibleJourneyIndices,
    formatJourneyRewardLabel,
    computeAspectFitSize,
    getJourneyScrollOffset,
    buildJourneyLayout
} from './JourneyLayout';
var M = 0.48;
function R(e) {
    return 'sprite/background_2/spriteFrame' === e;
}
function T(e) {
    return e.startsWith('city-assets/');
}
function B(e, t, i) {
    var n = I(e, t).getComponent(Label);
    n && (n.string = i);
}
function I(e, t) {
    var i = N(e, t);
    if (!i) {
        throw new Error('[JourneyPage] Missing authored node: ' + t);
    }
    return i;
}
function L(e, t) {
    var i = e.getComponent(t);
    if (!i) {
        throw new Error('[JourneyPage] Missing component on ' + e.name);
    }
    return i;
}
function E(e, t) {
    var i;
    return null != (i = e.getComponent(t)) ? i : e.addComponent(t);
}
function N(e, i) {
    if (e.name === i) {
        return e;
    }
    for (var n, r = createForOfIteratorHelperLoose(e.children); !(n = r()).done; ) {
        var a = N(n.value, i);
        if (a) {
            return a;
        }
    }
    return null;
}
/*generateKey:*/
export class JourneyPageController {
    pageNode = void 0;
    rewardPrefab = void 0;
    cityPrefab = void 0;
    state = void 0;
    homeBackgroundNode = void 0;
    scheduleAfter = void 0;
    onCoinsChanged = void 0;
    onItemRewardReceived = void 0;
    onCityChanged = void 0;
    layout = void 0;
    activeNodes = new Map();
    nodeIndices = new Map();
    rewardPool = [];
    cityPool = [];
    cityClickCallbacks = new Map();
    defaultSpriteFrames = new Map();
    authoredSpriteBounds = new Map();
    requestedSpritePaths = new Map();
    scrollNode = void 0;
    scrollView = void 0;
    contentNode = void 0;
    contentTransform = void 0;
    lineNode = void 0;
    lineTransform = void 0;
    barNode = void 0;
    barTransform = void 0;
    displayedRewardIndex = void 0;
    runToken = 0;
    isAnimating = !1;
    constructor(e) {
        this.pageNode = e.pageNode;
        this.rewardPrefab = e.rewardPrefab;
        this.cityPrefab = e.cityPrefab;
        this.state = e.state;
        this.layout = buildJourneyLayout(this.state.rewards);
        this.homeBackgroundNode = e.homeBackgroundNode;
        this.scheduleAfter = e.scheduleAfter;
        this.onCoinsChanged = e.onCoinsChanged;
        this.onItemRewardReceived = e.onItemRewardReceived;
        this.onCityChanged = e.onCityChanged;
        this.displayedRewardIndex = this.state.lastPresentedIndex;
        this.scrollNode = I(this.pageNode, 'JourneyScroll');
        this.scrollView = L(this.scrollNode, ScrollView);
        this.contentNode = I(this.scrollNode, 'JourneyContent');
        this.contentTransform = L(this.contentNode, UITransform);
        this.lineNode = I(this.contentNode, 'line');
        this.lineTransform = L(this.lineNode, UITransform);
        this.barNode = I(this.lineNode, 'bar');
        this.barTransform = L(this.barNode, UITransform);
        var i = this.lineNode.getComponent(Widget);
        var n = this.barNode.getComponent(Widget);
        i && (i.enabled = !1);
        n && (n.enabled = !1);
        this.scrollNode.on(ScrollView.EventType.SCROLLING, this.onScrolling, this);
        this.resize();
        this.applySelectedBackground();
    }
    animatePendingRewards = asyncToGenerator(
        regeneratorRuntime().mark(function e(i, r) {
            var a;
            var o;
            var s;
            var l;
            var u;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                s = this;
                                l = regeneratorRuntime().mark(function e() {
                                    var t;
                                    var i;
                                    return regeneratorRuntime().wrap(function (e) {
                                        for (;;) {
                                            switch ((e.prev = e.next)) {
                                                case 0:
                                                    t = o.value;
                                                    if (r === s.runToken && s.pageNode.activeInHierarchy) {
                                                        e.next = 3;
                                                        break;
                                                    }
                                                    return e.abrupt(
                                                        'return',
                                                        ((s.isAnimating = !1),
                                                        {
                                                            v: void 0
                                                        })
                                                    );
                                                case 3:
                                                    i = s.state.rewards.findIndex(function (e) {
                                                        return e.id === t.id;
                                                    });
                                                    s.scrollToIndex(i, M);
                                                    s.animateProgressHeight(s.progressHeightForIndex(i), M);
                                                    e.next = 8;
                                                    return s.wait(M);
                                                case 8:
                                                    return e.abrupt(
                                                        'return',
                                                        r === s.runToken && s.pageNode.activeInHierarchy
                                                            ? ((s.displayedRewardIndex = i),
                                                              s.renderVisible(),
                                                              s.state.present(t.id)
                                                                  ? void ('city' === t.type
                                                                        ? (s.renderVisible(), s.applyBackground(t))
                                                                        : (s.renderVisible(),
                                                                          s.onItemRewardReceived(t),
                                                                          s.onCoinsChanged()))
                                                                  : 0)
                                                            : ((s.isAnimating = !1),
                                                              {
                                                                  v: void 0
                                                              })
                                                    );
                                                case 9:
                                                case 'end':
                                                    return e.stop();
                                            }
                                        }
                                    }, e);
                                });
                                u = createForOfIteratorHelperLoose(i);
                            case 1:
                                if ((o = u()).done) {
                                    e.next = 11;
                                    break;
                                }
                                return e.delegateYield(l(), 't1', 3);
                            case 3:
                                e.t2 = a = e.t1;
                                e.t0 = 0 !== e.t2;
                                if (!e.t0) {
                                    e.next = 7;
                                    break;
                                }
                                e.t0 = a;
                            case 7:
                                if (!e.t0) {
                                    e.next = 9;
                                    break;
                                }
                                return e.abrupt('return', a.v);
                            case 9:
                                e.next = 1;
                                break;
                            case 11:
                                this.isAnimating = !1;
                            case 12:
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
    onScrolling() {
        this.renderVisible();
    }
    show() {
        var e = this;
        if (!this.isAnimating) {
            var t = ++this.runToken;
            var i = [].concat(this.state.pendingRewards);
            this.displayedRewardIndex = this.state.lastPresentedIndex;
            this.setProgressHeight(this.progressHeightForIndex(this.displayedRewardIndex));
            var n = i.length > 0 ? this.displayedRewardIndex : this.state.nextUnlockIndex;
            this.scrollToIndex(n, 0);
            this.renderVisible();
            this.applySelectedBackground();
            0 !== i.length &&
                ((this.isAnimating = !0),
                this.scheduleAfter(function () {
                    e.animatePendingRewards(i, t);
                }, 0.05));
        }
    }
    hide() {
        this.runToken += 1;
        this.isAnimating = !1;
        Tween.stopAllByTarget(this.barTransform);
    }
    resize() {
        this.contentTransform.setContentSize(this.contentTransform.width, this.layout.contentHeight);
        this.lineTransform.setContentSize(this.lineTransform.width, this.layout.lineHeight);
        this.lineNode.setPosition(0, this.layout.lineCenterY);
        this.barTransform.setAnchorPoint(0.5, 0);
        this.barNode.setPosition(0, this.layout.barBottomY);
        this.setProgressHeight(this.progressHeightForIndex(this.displayedRewardIndex));
        this.pageNode.activeInHierarchy && this.renderVisible();
    }
    destroy() {
        var e = this;
        this.runToken += 1;
        isValid(this.scrollNode, !0) && this.scrollNode.off(ScrollView.EventType.SCROLLING, this.onScrolling, this);
        isValid(this.barTransform, !0) && Tween.stopAllByTarget(this.barTransform);
        this.activeNodes.clear();
        this.nodeIndices.clear();
        this.cityClickCallbacks.forEach(function (t, i) {
            isValid(i, !0) && i.off(Button.EventType.CLICK, t, e);
        });
        this.cityClickCallbacks.clear();
        this.rewardPool.length = 0;
        this.cityPool.length = 0;
    }
    renderVisible() {
        var e;
        var i;
        var n = this;
        if (isValid(this.contentNode, !0)) {
            var r = null != (e = null == (i = this.scrollNode.getComponent(UITransform)) ? void 0 : i.height) ? e : 0;
            var a = Math.max(0, this.scrollView.getScrollOffset().y);
            var s = getVisibleJourneyIndices(this.layout, a, r, 180);
            var l = new Set(s);
            this.activeNodes.forEach(function (e, t) {
                l.has(t) || n.recycleNode(t, e);
            });
            for (var c, h = createForOfIteratorHelperLoose(s); !(c = h()).done; ) {
                var d;
                var p = c.value;
                var f = this.layout.items[p];
                var m = null != (d = this.activeNodes.get(p)) ? d : this.acquireNode(f.reward, p);
                m.setPosition(0, f.localY);
                this.configureNode(m, f.reward, p);
            }
        }
    }
    acquireNode(e, t) {
        var i;
        var n = 'city' === e.type ? this.cityPool : this.rewardPool;
        var r = 'city' === e.type ? this.cityPrefab : this.rewardPrefab;
        var a = null != (i = n.pop()) ? i : instantiate(r);
        a.active = !0;
        a.parent !== this.contentNode && this.contentNode.addChild(a);
        'city' === e.type && this.bindCityClickTarget(a, a);
        this.activeNodes.set(t, a);
        this.nodeIndices.set(a, t);
        return a;
    }
    recycleNode(e, t) {
        this.activeNodes.delete(e);
        this.nodeIndices.delete(t);
        t.active = !1;
        ('city' === this.layout.items[e].reward.type ? this.cityPool : this.rewardPool).push(t);
    }
    configureNode(e, t, i) {
        this.nodeIndices.set(e, i);
        if ('item' === t.type) {
            e.name = 'JourneyReward-' + t.id;
            B(e, 'level', '关卡\n' + t.level);
            this.configureRewardLabel(e, t);
            this.applySpritePath(I(e, 'icon'), t.iconSpritePath, !0);
            var n = this.state.isItemRewardClaimed(t.id);
            var r = I(e, 'claimedMask');
            this.applySpritePath(r, t.iconSpritePath, !0);
            r.active = n;
            return void (I(e, 'check').active = n);
        }
        e.name = 'JourneyCity-' + t.id;
        B(e, 'city', t.city);
        B(e, 'level', '第' + t.level + '关解锁');
        var a = i <= this.displayedRewardIndex;
        var o = t.id === this.state.selectedCityId;
        E(e, Button).interactable = a;
        I(e, 'active').active = a;
        I(e, 'visit').active = a && !o;
        I(e, 'lockedMask').active = !a;
        I(e, 'lock').active = !a;
        this.applySpritePath(I(e, 'bg'), t.cardSpritePath);
    }
    bindCityClickTarget(e, t) {
        var i = this;
        E(e, Button);
        if (!this.cityClickCallbacks.has(e)) {
            var n = function () {
                gameAudio.playUiSoundForName(e.name);
                i.onCityClicked(t);
            };
            e.on(Button.EventType.CLICK, n, this);
            this.cityClickCallbacks.set(e, n);
        }
    }
    onCityClicked(e) {
        var t = this.nodeIndices.get(e);
        if (!(void 0 === t || t > this.displayedRewardIndex)) {
            var i = this.state.rewards[t];
            'city' === i.type &&
                this.state.selectCity(i.id) &&
                (this.applyBackground(i), this.renderVisible(), this.onCityChanged());
        }
    }
    applySelectedBackground() {
        var e = this;
        var t = this.state.rewards.find(function (t) {
            return 'city' === t.type && t.id === e.state.selectedCityId;
        });
        t && this.applyBackground(t);
    }
    applyBackground(e) {
        this.homeBackgroundNode &&
            e.backgroundSpritePath &&
            this.applySpritePath(this.homeBackgroundNode, e.backgroundSpritePath);
    }
    configureRewardLabel(e, t) {
        var i = I(e, 'num');
        var n = i.getComponent(Label);
        if (n) {
            var r = i.getComponent(UITransform);
            r && r.setContentSize(200, r.height);
            n.overflow = Label.Overflow.SHRINK;
            n.string = formatJourneyRewardLabel(t);
        }
    }
    applySpritePath(e, t, i?) {
        var n = this;
        void 0 === i && (i = !1);
        var r = e.getComponent(Sprite);
        if (r) {
            this.defaultSpriteFrames.has(r) || this.defaultSpriteFrames.set(r, r.spriteFrame);
            if (!this.authoredSpriteBounds.has(r)) {
                var a = e.getComponent(UITransform);
                a &&
                    this.authoredSpriteBounds.set(r, {
                        width: a.width,
                        height: a.height
                    });
            }
            this.requestedSpritePaths.set(r, t);
            if (!t) {
                var s;
                var l = null != (s = this.defaultSpriteFrames.get(r)) ? s : null;
                r.spriteFrame = l;
                return void (i && l && this.fitSpriteToAuthoredBounds(r, l));
            }
            var c = function (e, a) {
                !e &&
                    n.requestedSpritePaths.get(r) === t &&
                    isValid(r.node, !0) &&
                    a &&
                    ((r.spriteFrame = a), i && n.fitSpriteToAuthoredBounds(r, a));
            };
            if (R(t) || T(t)) {
                var h = R(t)
                    ? STARTUP_BUNDLES.home
                    : (function (e) {
                          var t;
                          var i = null == (t = e.match(/^city-assets\/([^/]+)\//)) ? void 0 : t[1];
                          return i ? 'journey-city-' + i : STARTUP_BUNDLES.journey;
                      })(t);
                loadStartupBundle(h)
                    .then(function (e) {
                        n.requestedSpritePaths.get(r) === t &&
                            isValid(r.node, !0) &&
                            e.load(
                                T(t)
                                    ? (function (e) {
                                          return e.replace(/^city-assets\/[^/]+\//, '');
                                      })(t)
                                    : t,
                                SpriteFrame,
                                c
                            );
                    })
                    .catch(function (e) {
                        console.warn('[Journey] ' + h + ' bundle is unavailable for sprite', t, e);
                    });
            } else {
                resources.load(t, SpriteFrame, c);
            }
        }
    }
    fitSpriteToAuthoredBounds(e, t) {
        var i = e.node.getComponent(UITransform);
        var n = this.authoredSpriteBounds.get(e);
        if (i && n) {
            var r = t.originalSize;
            var a = r.width > 0 ? r.width : t.rect.width;
            var o = r.height > 0 ? r.height : t.rect.height;
            var s = computeAspectFitSize(n.width, n.height, a, o);
            e.sizeMode = Sprite.SizeMode.CUSTOM;
            i.setContentSize(s.width, s.height);
        }
    }
    scrollToIndex(e, t) {
        var i;
        var n;
        var r = null != (i = null == (n = this.scrollNode.getComponent(UITransform)) ? void 0 : n.height) ? i : 0;
        var a = getJourneyScrollOffset(this.layout, e, r);
        this.scrollView.scrollToOffset(new Vec2(0, a), t, !0);
        0 === t && this.renderVisible();
    }
    progressHeightForIndex(e) {
        var t;
        var i;
        return null !=
            (t =
                null == (i = this.layout.items[Math.max(0, Math.min(this.layout.items.length - 1, e))])
                    ? void 0
                    : i.progressHeight)
            ? t
            : 0;
    }
    setProgressHeight(e) {
        this.barTransform.setContentSize(this.barTransform.width, Math.max(1, e));
    }
    animateProgressHeight(e, t) {
        Tween.stopAllByTarget(this.barTransform);
        tween(this.barTransform)
            .to(
                t,
                {
                    height: Math.max(1, e)
                },
                {
                    easing: 'quadIn'
                }
            )
            .start();
    }
    wait(e) {
        var t = this;
        return new Promise(function (i) {
            return t.scheduleAfter(i, e);
        });
    }
}
