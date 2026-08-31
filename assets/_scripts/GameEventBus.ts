/*uuid:d47dcee2-3bc7-4a94-af41-519f32fff9f9,compressedUuid:d47dc7iO8dKlK9BUZ8y//n5*/
/*generateKey:*/
export class GameEventBus {
    listeners = new Map();
    on(e, t) {
        var i = this.listeners.get(e);
        i || ((i = new Set()), this.listeners.set(e, i));
        i.add(t);
    }
    off(e, t) {
        var i;
        null == (i = this.listeners.get(e)) || i.delete(t);
    }
    emit(e, ...n) {
        var t = this.listeners.get(e);
        if (t) {
            for (var a = 0, o = Array.from(t); a < o.length; a++) {
                var s = o[a];
                (s as any).apply(void 0, n);
            }
        }
    }
    clear() {
        this.listeners.clear();
    }
}
