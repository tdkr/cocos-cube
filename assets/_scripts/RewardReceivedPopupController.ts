/*uuid:235373d9-35de-408d-a237-c88567d4fb1d,compressedUuid:23537PZNd5AjaI3yIVn1Psd*/
import { UITransform, isValid, Button, Sprite, Label } from 'cc';
import { gameAudio } from './GameAudio';
import { setPopupContentScale, playPopupOpenAnimation, playPopupElementGroups } from './PopupOpenAnimation';
import { ManagedSpineEffect } from './ManagedSpineEffect';
import { loadSpriteFrame } from './StartupBundleLoader';
function f(e, t) {
    var i = e.getChildByPath(t);
    if (!i) {
        throw new Error('[RewardReceivedPopup] Missing authored node: ' + t);
    }
    return i;
}
/*generateKey:*/
export class RewardReceivedPopupController {
    node = void 0;
    dimmer = void 0;
    itemIcon = void 0;
    amountLabel = void 0;
    confirmButtonNode = void 0;
    rewardGlowSpine = new ManagedSpineEffect({
        resourcePath: 'spine/旋转闪光/UINoviceBattlePassView_giftLight',
        nodeName: 'RewardIconGlowSpine',
        maxPoolSize: 1
    });
    rewardGlowHandle = null;
    queue = [];
    currentRequest = null;
    requestedIconPath = '';
    options;
    onConfirmClicked = () => {
        gameAudio.playUiSoundForName(this.confirmButtonNode.name);
        this.confirmCurrent();
    };
    constructor(e, t?) {
        void 0 === t && (t = {});
        this.options = t;
        this.node = e;
        this.node.active = !1;
        this.dimmer = f(e, 'RewardReceivedDimmer');
        this.itemIcon = (function (e) {
            var t = e.getComponent(Sprite);
            if (!t) {
                throw new Error('[RewardReceivedPopup] ' + e.name + ' is missing Sprite');
            }
            return t;
        })(f(e, 'PopupAnimatedContent/RewardItemIcon'));
        this.amountLabel = (function (e) {
            var t = e.getComponent(Label);
            if (!t) {
                throw new Error('[RewardReceivedPopup] ' + e.name + ' is missing Label');
            }
            return t;
        })(f(e, 'PopupAnimatedContent/RewardAmount'));
        this.confirmButtonNode = f(e, 'PopupAnimatedContent/RewardConfirmButton');
        (function (e) {
            if (!e.getComponent(Button)) {
                throw new Error('[RewardReceivedPopup] ' + e.name + ' is missing Button');
            }
        })(this.confirmButtonNode);
        this.confirmButtonNode.on(Button.EventType.CLICK, this.onConfirmClicked);
    }
    show(e) {
        this.queue.push(e);
        this.currentRequest || this.showNext();
    }
    confirm() {
        this.onConfirmClicked();
    }
    resize(e, t) {
        var n;
        var r;
        null == (n = this.node.getComponent(UITransform)) || n.setContentSize(e, t);
        null == (r = this.dimmer.getComponent(UITransform)) || r.setContentSize(e, t);
        var a = Math.min(1, t / 1920);
        setPopupContentScale(this.node, a);
        this.confirmButtonNode.setPosition(
            this.confirmButtonNode.position.x,
            Math.max(-670, (0.5 * -t + 120) / a),
            this.confirmButtonNode.position.z
        );
    }
    dismissAll() {
        var e;
        var t;
        this.queue.length = 0;
        this.currentRequest = null;
        this.stopRewardGlow();
        this.node.active = !1;
        null == (e = (t = this.options).onVisibilityChanged) || e.call(t, !1);
    }
    destroy() {
        this.dismissAll();
        this.rewardGlowSpine.destroy();
        isValid(this.confirmButtonNode, !0) &&
            this.confirmButtonNode.off(Button.EventType.CLICK, this.onConfirmClicked);
        isValid(this.node, !0) && this.node.destroy();
    }
    showNext() {
        var e;
        var t;
        var n;
        var r;
        var a;
        var o;
        var s;
        var l;
        var c;
        var p = null != (e = this.queue.shift()) ? e : null;
        this.currentRequest = p;
        if (!p) {
            this.stopRewardGlow();
            this.node.active = !1;
            return void (null == (l = (c = this.options).onVisibilityChanged) || l.call(c, !1));
        }
        var f = void 0 !== p.labelText;
        this.amountLabel.string = null != (t = p.labelText) ? t : 'x' + p.amount;
        this.amountLabel.node.setPosition(f ? 0 : 225, f ? -250 : -150);
        null == (n = this.amountLabel.node.getComponent(UITransform)) || n.setContentSize(f ? 700 : 300, 150);
        this.loadItemIcon(p.iconSpritePath);
        this.node.setSiblingIndex(null != (r = null == (a = this.node.parent) ? void 0 : a.children.length) ? r : 0);
        this.node.active = !0;
        this.playRewardGlow();
        null == (o = (s = this.options).onVisibilityChanged) || o.call(s, !0);
        playPopupOpenAnimation(this.node);
        gameAudio.playSfx('itemReward');
        playPopupElementGroups([[this.itemIcon.node, this.amountLabel.node], [this.confirmButtonNode]]);
    }
    confirmCurrent() {
        var e = this.currentRequest;
        e &&
            ((this.currentRequest = null),
            (this.node.active = !1),
            null == e.onConfirm || e.onConfirm(),
            this.showNext());
    }
    playRewardGlow() {
        if (!this.rewardGlowHandle || this.rewardGlowHandle.stopped) {
            var e = this.itemIcon.node.parent;
            e &&
                (this.rewardGlowHandle = this.rewardGlowSpine.playLoop(e, {
                    position: this.itemIcon.node.position,
                    scale: 2.5,
                    width: 940,
                    height: 252,
                    siblingIndex: this.itemIcon.node.getSiblingIndex()
                }));
        }
    }
    stopRewardGlow() {
        var e;
        null == (e = this.rewardGlowHandle) || e.stop();
        this.rewardGlowHandle = null;
    }
    loadItemIcon(e) {
        var t = this;
        this.requestedIconPath = e;
        loadSpriteFrame(e, function (r, a) {
            var o;
            if (r) {
                console.warn('[RewardReceivedPopup] Failed to load ' + e, r);
            } else {
                if (isValid(t.itemIcon.node, !0) && t.requestedIconPath === e) {
                    t.itemIcon.spriteFrame = a;
                    var s = a.originalSize;
                    var l = Math.min(500 / Math.max(1, s.width), 500 / Math.max(1, s.height));
                    null == (o = t.itemIcon.node.getComponent(UITransform)) ||
                        o.setContentSize(s.width * l, s.height * l);
                }
            }
        });
    }
}
