/*uuid:45d075bb-79a3-49fd-879d-014d995052d4,compressedUuid:45d07W7eaNJ/YedAU2ZUFLU*/
var n = 'cubeland.settings.v2';
var r = {
    musicEnabled: !0,
    soundEnabled: !0,
    vibrationEnabled: !0,
    nightModeEnabled: !0
};
/*generateKey:*/
export class SettingsState {
    state = void 0;
    storage;
    constructor(e) {
        this.storage = e;
        this.state = this.load();
    }
    getState() {
        return Object.assign({}, this.state);
    }
    toggleMusic() {
        return this.update('musicEnabled');
    }
    toggleSound() {
        return this.update('soundEnabled');
    }
    toggleVibration() {
        return this.update('vibrationEnabled');
    }
    toggleNightMode() {
        return this.update('nightModeEnabled');
    }
    reset() {
        this.storage.removeItem(n);
        this.storage.removeItem('cubeland.settings.v1');
        this.state = Object.assign({}, r);
    }
    update(e) {
        var i;
        this.state = Object.assign({}, this.state, (((i = {})[e] = !this.state[e]), i));
        this.storage.setItem(n, JSON.stringify(this.state));
        return this.state[e];
    }
    load() {
        var e = this.storage.getItem(n);
        if (!e) {
            return Object.assign({}, r);
        }
        try {
            var i = JSON.parse(e);
            return {
                musicEnabled: 'boolean' == typeof i.musicEnabled ? i.musicEnabled : r.musicEnabled,
                soundEnabled: 'boolean' == typeof i.soundEnabled ? i.soundEnabled : r.soundEnabled,
                vibrationEnabled: 'boolean' == typeof i.vibrationEnabled ? i.vibrationEnabled : r.vibrationEnabled,
                nightModeEnabled: 'boolean' == typeof i.nightModeEnabled ? i.nightModeEnabled : r.nightModeEnabled
            };
        } catch (e) {
            return Object.assign({}, r);
        }
    }
}
