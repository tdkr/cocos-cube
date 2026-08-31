/*uuid:ef8db119-3195-4634-a2c1-741000eb6fcd,compressedUuid:ef8dbEZMZVGNKLBdBAA62/N*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { BlasterType } from './BlasterType';
import { BlasterController } from './BlasterController';
export function resolveRemovedBlasterTargets(e, i) {
    var a = e.filter(function (e) {
        return e instanceof BlasterController && e.type === BlasterType.Normal;
    });
    var o = [];
    var s = !1;
    do {
        s = !1;
        for (
            var l,
                u = function () {
                    var e = l.value;
                    e.isExhausted && e.revealSecondaryColor();
                    var t = i.grid.findVisibleTargetable(function (t) {
                        return e.canTarget(t);
                    });
                    if (!t || !e.consumeBullet()) {
                        return 1;
                    }
                    i.damageTarget(t.id, 1);
                    i.damageTargetVisually(t.id, 1) && o.push(t);
                    e.isExhausted && e.revealSecondaryColor();
                    s = !0;
                },
                c = createForOfIteratorHelperLoose(a);
            !(l = c()).done;
        ) {
            u();
        }
    } while (s);
    return o;
}
