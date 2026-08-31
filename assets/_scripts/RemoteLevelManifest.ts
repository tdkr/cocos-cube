/*uuid:abcb15a5-165f-4074-ba7a-04fa3189c6f1,compressedUuid:abcb1WlFl9AdLp6BPoxicbx*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
import { JsonAsset, resources } from 'cc';
import { initializeSdk } from './SDKInit';
import { PS } from './PS';
import {
    setRemoteLevelSourceForAbTest,
    levelManifestLocalPath,
    hasResolvedLevelCount,
    getRemoteLevelSource,
    applyLevelMd5Manifest
} from './LevelPath';
var d = null;
var p = null;
function f() {
    return asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            var i;
            return regeneratorRuntime().wrap(function (e) {
                for (;;) {
                    switch ((e.prev = e.next)) {
                        case 0:
                            e.next = 2;
                            return initializeSdk();
                        case 2:
                            e.t0 = setRemoteLevelSourceForAbTest;
                            e.next = 5;
                            return PS.seeg.getAbTest();
                        case 5:
                            e.t1 = e.sent;
                            (0, e.t0)(e.t1);
                            t = getRemoteLevelSource();
                            if (!d || p !== t) {
                                e.next = 10;
                                break;
                            }
                            return e.abrupt('return', d);
                        case 10:
                            p = t;
                            i = levelManifestLocalPath();
                            return e.abrupt(
                                'return',
                                (d = new Promise(function (e, n) {
                                    resources.load(i, JsonAsset, function (a, o) {
                                        if (a || !o) {
                                            console.warn('[CubeLand] Level MD5 manifest load failed: ' + i, a);
                                            d = null;
                                            p = null;
                                            return void (hasResolvedLevelCount()
                                                ? e(void 0)
                                                : n(
                                                      null != a
                                                          ? a
                                                          : new Error('Level MD5 manifest load failed: ' + i)
                                                  ));
                                        }
                                        if (getRemoteLevelSource() !== t) {
                                            return void e(void 0);
                                        }
                                        try {
                                            applyLevelMd5Manifest(o.json);
                                        } catch (e) {
                                            console.warn('[CubeLand] Level MD5 manifest is invalid: ' + i, e);
                                            d = null;
                                            p = null;
                                            if (!hasResolvedLevelCount()) {
                                                return void n(e);
                                            }
                                        }
                                        e(void 0);
                                    });
                                }))
                            );
                        case 13:
                        case 'end':
                            return e.stop();
                    }
                }
            }, e);
        })
    ).apply(this, arguments);
}
export function initializeRemoteLevelManifest() {
    return f.apply(this, arguments);
}
