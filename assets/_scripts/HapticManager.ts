/*uuid:adf2e564-4978-45b1-951c-a08e1533c606,compressedUuid:adf2eVkSXhFsZUcoI4VM8YG*/
var n = 'sdk_haptic_enabled';
/*generateKey:*/
export class HapticManager {
    _enabled = void 0;
    storage;
    platform;
    constructor(e, t) {
        var i;
        this.storage = e;
        this.platform = t;
        this._enabled = null == (i = e.getBool(n)) || i;
    }
    get enabled() {
        return this._enabled;
    }
    setEnabled(e) {
        this._enabled !== e && ((this._enabled = e), this.storage.setBool(n, e));
    }
    vibrate(e) {
        return this._enabled
            ? this.platform.vibrate(e)
            : Promise.resolve({
                  ok: !0
              });
    }
}
