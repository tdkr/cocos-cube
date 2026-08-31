/*uuid:25996b56-3ed9-43e2-bf66-fd02dc0abc32,compressedUuid:25996tWPtlD4r9m/QLcCrwy*/
import { GridBlocker } from './GridBlocker';
/*generateKey:*/
export class WallBlocker extends GridBlocker {
    isBreaking = !1;
    position;
    constructor(t, i, n) {
        super(t, 'Wall', [i], n);
        this.isBreaking = !1;
        this.position = i;
    }
    markBreaking() {
        return !(!this.active || this.isBreaking || ((this.isBreaking = !0), 0));
    }
    break() {
        return !!this.active && ((this.isBreaking = !0), this.deactivate());
    }
}
