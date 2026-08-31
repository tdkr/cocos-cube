/*uuid:5f0e1a5a-4171-4008-9327-cb2977b7f842,compressedUuid:5f0e1paQXFACJMnyyl3t/hC*/
/*generateKey:*/
export class LevelStateManager {
    initialTargetableCount = 0;
    remainingTargetables = 0;
    isFailed = !1;
    constructor() {
        this.initialTargetableCount = 0;
        this.remainingTargetables = 0;
        this.isFailed = !1;
    }
    get isWin() {
        return this.initialTargetableCount > 0 && 0 === this.remainingTargetables;
    }
    get progressPercentage() {
        if (this.initialTargetableCount <= 0) {
            return 0;
        }
        var e = this.initialTargetableCount - this.remainingTargetables;
        return Math.min(100, Math.floor((e / this.initialTargetableCount) * 100));
    }
    initialize(e) {
        this.initialTargetableCount = Math.max(0, Math.floor(e));
        this.remainingTargetables = this.initialTargetableCount;
        this.isFailed = !1;
    }
    onTargetDestroyed() {
        this.remainingTargetables = Math.max(0, this.remainingTargetables - 1);
    }
    complete() {
        return !(
            this.isWin ||
            this.isFailed ||
            this.initialTargetableCount <= 0 ||
            ((this.remainingTargetables = 0), 0)
        );
    }
    markFailed() {
        return !this.isWin && !this.isFailed && ((this.isFailed = !0), !0);
    }
    revive() {
        return !(this.isWin || !this.isFailed || ((this.isFailed = !1), 0));
    }
    reset() {
        this.initialTargetableCount = 0;
        this.remainingTargetables = 0;
        this.isFailed = !1;
    }
}
