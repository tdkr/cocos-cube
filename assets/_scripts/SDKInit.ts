/*uuid:b5745c53-cd9f-4320-bf39-b6b19e5af421,compressedUuid:b5745xTzZ9DIL85trGeWvQh*/
import { game } from 'cc';
import { PS } from './PS';
import { ProjectConfig } from './ProjectConfig';
var a = !1;
var o = null;
var s = !1;
export function initializeSdk() {
    if (!a) {
        game.frameRate = 30;
        var e = Date.now();
        try {
            PS.init(ProjectConfig);
            PS.platform.enableUpdate();
            a = !0;
            console.info('[sdk] initialized variant=' + PS.app.variantId + ' duration=' + (Date.now() - e) + 'ms');
        } catch (e) {
            console.error('[sdk] initialization failed.', e);
            return Promise.reject(e);
        }
    }
    if ('ready' === PS.cloud.status) {
        return Promise.resolve();
    }
    if (o) {
        return o;
    }
    var t = PS.cloud.load().then(function () {
        PS.seeg.enabled &&
            !s &&
            ((s = !0),
            PS.seeg
                .start()
                .then(function () {
                    PS.platform.refreshMenuShare();
                })
                .catch(function (e) {
                    s = !1;
                    console.warn('[sdk] Background SEEG start failed.', e);
                }));
    });
    o = t;
    t.then(
        function () {
            o === t && (o = null);
        },
        function (e) {
            o === t && (o = null);
            console.warn('[sdk] Login or cloud load failed.', e);
        }
    );
    return t;
}
