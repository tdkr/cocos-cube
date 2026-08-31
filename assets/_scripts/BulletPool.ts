/*uuid:1415c646-db6e-4787-85f7-2dbfee8764c3,compressedUuid:1415cZG225Hh4X3Lb/uh2TD*/
import { BulletController } from './BulletController';
/*generateKey:*/
export class BulletPool {
    available = [];
    get availableCount() {
        return this.available.length;
    }
    get() {
        var e;
        return null != (e = this.available.pop()) ? e : new BulletController();
    }
    recycle(e) {
        this.available.includes(e) || ((e.active = !1), this.available.push(e));
    }
}
