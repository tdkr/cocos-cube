/*uuid:2bab09eb-872f-4fc0-8a4b-2faeb73eb7d8,compressedUuid:2bab0nrhy9PwIpLL663PrfY*/
/*generateKey:*/
export class GridCell {
    targetables = [];
    blockers = [];
    position;
    constructor(e?) {
        this.position = e;
    }
    get blocked() {
        return this.blockers.some(function (e) {
            return e.active;
        });
    }
    add(e) {
        this.addTargetable(e);
    }
    addTargetable(e) {
        this.targetables.includes(e) || this.targetables.push(e);
    }
    remove(e) {
        this.removeTargetable(e);
    }
    removeTargetable(e) {
        var t = this.targetables.indexOf(e);
        t >= 0 && this.targetables.splice(t, 1);
    }
    addBlocker(e) {
        this.blockers.includes(e) || this.blockers.push(e);
    }
    removeBlocker(e) {
        var t = this.blockers.indexOf(e);
        t >= 0 && this.blockers.splice(t, 1);
    }
}
