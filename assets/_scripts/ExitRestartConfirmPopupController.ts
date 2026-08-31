/*uuid:690a36df-8c79-41c1-91d0-fba90868917c,compressedUuid:690a3bfjHlBwZHQ+6kIaJF8*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { UITransform, isValid, Button } from 'cc';
import { gameAudio } from './GameAudio';
import { playPopupOpenAnimation, playPopupElementGroups } from './PopupOpenAnimation';
function u(e, t) {
    var i = e.getChildByPath(t);
    if (!i) {
        throw new Error('[ExitRestartConfirmPopup] Missing authored node: ' + t);
    }
    return i;
}
/*generateKey:*/
export class ExitRestartConfirmPopupController {
    returnHomeTitle = void 0;
    restartTitle = void 0;
    returnHomeButton = void 0;
    restartButton = void 0;
    closeButton = void 0;
    staminaVisual = void 0;
    staminaMessage = void 0;
    bindings = [];
    kind = 'return-home';
    root;
    callbacks;
    cancel;
    confirm;
    constructor(e, t) {
        var i = this;
        this.returnHomeTitle = void 0;
        this.restartTitle = void 0;
        this.returnHomeButton = void 0;
        this.restartButton = void 0;
        this.closeButton = void 0;
        this.staminaVisual = void 0;
        this.staminaMessage = void 0;
        this.bindings = [];
        this.kind = 'return-home';
        this.cancel = function () {
            i.root.active = !1;
            i.callbacks.onCancel();
        };
        this.confirm = function () {
            i.root.active = !1;
            'restart' !== i.kind ? i.callbacks.onReturnHome() : i.callbacks.onRestart();
        };
        this.root = e;
        this.callbacks = t;
        this.returnHomeTitle = u(e, 'PopupAnimatedContent/ReturnHomeTitle');
        this.restartTitle = u(e, 'PopupAnimatedContent/RestartTitle');
        this.returnHomeButton = u(e, 'PopupAnimatedContent/ReturnHomeConfirmButton');
        this.restartButton = u(e, 'PopupAnimatedContent/RestartConfirmButton');
        this.closeButton = u(e, 'PopupAnimatedContent/CloseButton');
        this.staminaVisual = u(e, 'PopupAnimatedContent/StaminaVisual');
        this.staminaMessage = u(e, 'PopupAnimatedContent/StaminaMessage');
        this.bind(this.closeButton, this.cancel);
        this.bind(this.returnHomeButton, this.confirm);
        this.bind(this.restartButton, this.confirm);
        this.root.active = !1;
    }
    show(e) {
        this.kind = e;
        var t = 'restart' === e;
        this.returnHomeTitle.active = !t;
        this.restartTitle.active = t;
        this.returnHomeButton.active = !t;
        this.restartButton.active = t;
        this.root.active = !0;
        playPopupOpenAnimation(this.root);
        playPopupElementGroups([
            [this.closeButton],
            [this.staminaVisual],
            [this.staminaMessage],
            [t ? this.restartButton : this.returnHomeButton]
        ]);
    }
    resize(e, t) {
        var i;
        var r;
        null == (i = this.root.getComponent(UITransform)) || i.setContentSize(e, t);
        null == (r = u(this.root, 'ConfirmDimmer').getComponent(UITransform)) || r.setContentSize(e, t);
    }
    destroy() {
        for (var e, i = createForOfIteratorHelperLoose(this.bindings); !(e = i()).done; ) {
            var n = e.value;
            isValid(n.node, !0) && n.node.off(Button.EventType.CLICK, n.callback, this);
        }
        this.bindings.length = 0;
    }
    bind(e, t) {
        var i = e.getComponent(Button);
        if (!i) {
            throw new Error('[ExitRestartConfirmPopup] ' + e.name + ' is missing Button');
        }
        i.clickEvents.length = 0;
        var n = function () {
            gameAudio.playUiSoundForName(e.name);
            t();
        };
        e.on(Button.EventType.CLICK, n, this);
        this.bindings.push({
            node: e,
            callback: n
        });
    }
}
