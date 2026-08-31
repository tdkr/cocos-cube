/*uuid:3827889d-3ad6-4e7e-8586-4f66fa7cb947,compressedUuid:38278idOtZOfoWGT2b6fLlH*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { Color, UITransform, isValid, Button, Sprite, Label } from 'cc';
import { gameAudio } from './GameAudio';
function c(e, t) {
    var i = e.getChildByPath(t);
    if (!i) {
        throw new Error('[StaminaPopup] Missing authored node: ' + t);
    }
    return i;
}
function h(e) {
    var t = e.getComponent(Sprite);
    if (!t) {
        throw new Error('[StaminaPopup] ' + e.name + ' is missing Sprite');
    }
    return t;
}
function d(e) {
    var t = e.getComponent(Button);
    if (!t) {
        throw new Error('[StaminaPopup] ' + e.name + ' is missing Button');
    }
    return t;
}
/*generateKey:*/
export class StaminaRecoveryPopupController {
    node = void 0;
    dimmer = void 0;
    hearts = [];
    countdownLabel = void 0;
    adButton = void 0;
    filledHeartFrame = void 0;
    emptyHeartFrame = void 0;
    buttonBindings = [];
    saveService;
    constructor(e, t, i) {
        this.saveService = t;
        this.node = e;
        this.node.active = !1;
        this.dimmer = c(e, 'StaminaDimmer');
        for (var n = 0; n < 5; n += 1) {
            this.hearts.push(h(c(e, 'PopupAnimatedContent/HeartRow/Heart' + (n + 1))));
        }
        this.filledHeartFrame = this.hearts[0].spriteFrame;
        this.emptyHeartFrame = h(c(e, 'PopupAnimatedContent/HeartRow/EmptyHeartTemplate')).spriteFrame;
        this.countdownLabel = (function (e) {
            var t = e.getComponent(Label);
            if (!t) {
                throw new Error('[StaminaPopup] ' + e.name + ' is missing Label');
            }
            return t;
        })(c(e, 'PopupAnimatedContent/RecoveryTimeCard/RecoveryCountdown'));
        this.adButton = d(c(e, 'PopupAnimatedContent/StaminaAdButton'));
        this.bindButton(c(e, 'PopupAnimatedContent/StaminaCoinButton'), i.onCoinPurchase);
        this.bindButton(this.adButton.node, i.onRewardedAd);
        this.bindButton(c(e, 'PopupAnimatedContent/StaminaCloseButton'), i.onClose);
        this.refresh();
    }
    refresh(e?) {
        var t = this;
        void 0 === e && (e = Date.now());
        var i;
        var r;
        var a;
        var o;
        var s = this.saveService.getStaminaSnapshot(e);
        var l = Math.min(5, s.current);
        this.hearts.forEach(function (e, i) {
            var r = i < l;
            e.spriteFrame = r ? t.filledHeartFrame : t.emptyHeartFrame;
            e.color = Color.WHITE;
        });
        this.countdownLabel.string =
            s.current >= s.max
                ? '00:00'
                : ((i = s.regenRemainingMs),
                  (r = Math.max(0, Math.ceil(i / 1e3))),
                  (a = Math.floor(r / 60)),
                  (o = r % 60),
                  String(a).padStart(2, '0') + ':' + String(o).padStart(2, '0'));
    }
    setAdPending(e) {
        this.adButton.interactable = !e;
    }
    resize(e, t) {
        var i;
        var n;
        null == (i = this.node.getComponent(UITransform)) || i.setContentSize(e, t);
        null == (n = this.dimmer.getComponent(UITransform)) || n.setContentSize(e, t);
    }
    destroy() {
        for (var e, i = createForOfIteratorHelperLoose(this.buttonBindings); !(e = i()).done; ) {
            var n = e.value;
            isValid(n.node, !0) && n.node.off(Button.EventType.CLICK, n.callback);
        }
        this.buttonBindings.length = 0;
        isValid(this.node, !0) && this.node.destroy();
    }
    bindButton(e, t) {
        d(e);
        var i = function () {
            gameAudio.playUiSoundForName(e.name);
            t();
        };
        e.on(Button.EventType.CLICK, i);
        this.buttonBindings.push({
            node: e,
            callback: i
        });
    }
}
