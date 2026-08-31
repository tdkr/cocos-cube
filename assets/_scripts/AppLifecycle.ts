/*uuid:f4d0cead-559f-4f3f-a53d-d79377aa9c12,compressedUuid:f4d0c6tVZ9PP6U915N3qpwS*/
/*generateKey:*/
export class AppLifecycleController {
    currentState = void 0;
    showListeners = new Set();
    hideListeners = new Set();
    constructor(e) {
        this.currentState = {
            isForeground: !0,
            context: e,
            showSequence: 0
        };
    }
    get state() {
        return this.currentState;
    }
    handleShow(e) {
        this.currentState = {
            isForeground: !0,
            context: e,
            showSequence: this.currentState.showSequence + 1
        };
        for (var t = 0, i = Array.from(this.showListeners); t < i.length; t++) {
            (i[t] as any)(e);
        }
    }
    handleHide() {
        if (this.currentState.isForeground) {
            this.currentState = Object.assign({}, this.currentState, {
                isForeground: !1
            });
            for (var e = 0, i = Array.from(this.hideListeners); e < i.length; e++) {
                (i[e] as any)();
            }
        }
    }
    onShow(e) {
        var t = this;
        this.showListeners.add(e);
        return function () {
            return t.showListeners.delete(e);
        };
    }
    onHide(e) {
        var t = this;
        this.hideListeners.add(e);
        return function () {
            return t.hideListeners.delete(e);
        };
    }
}
