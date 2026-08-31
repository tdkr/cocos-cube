/*uuid:fa552121-122b-4fc2-a5e0-8913e8ccb9b6,compressedUuid:fa552EhEitPwqXgiRPozLm2*/
import { asyncToGenerator, regeneratorRuntime } from './shared.utils';
import { sys } from 'cc';
import { DEBUG } from 'cc/env';
import { gameAudio } from './GameAudio';
import { AdService } from './AdService';
import { InterstitialAdService } from './InterstitialAdService';
import { ProjectConfig } from './ProjectConfig';
import { PS } from './PS';
declare const seeg: any;
var h;
var d;
var n = regeneratorRuntime;
/*generateKey:*/
export var adService = new AdService(
    DEBUG,
    asyncToGenerator(
        n().mark(function e(t) {
            return n().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                e.prev = 0;
                                e.next = 3;
                                return PS.platform.showRewardedVideo(0, t);
                            case 3:
                                return e.abrupt('return', e.sent);
                            case 4:
                                e.prev = 4;
                                gameAudio.resumeAfterAd();
                                return e.finish(4);
                            case 7:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                null,
                [[0, , 4, 7]]
            );
        })
    )
);
var p = null != (h = null == (d = ProjectConfig.interstitialAds) || null == (d = d[0]) ? void 0 : d.adUnitId) ? h : '';
var f = '';
/*generateKey:*/
export var interstitialAdService = new InterstitialAdService(
    Boolean(p),
    'cubeland.' + ProjectConfig.variantId,
    sys.localStorage,
    asyncToGenerator(
        n().mark(function e(t) {
            var i;
            return n().wrap(function (e) {
                for (;;) {
                    switch ((e.prev = e.next)) {
                        case 0:
                            e.next = 2;
                            return new Promise(function (e) {
                                if (p && PS.initialized && PS.seeg.enabled) {
                                    try {
                                        f !== p &&
                                            (seeg.initInterstitialAd({
                                                adUnitId: p
                                            }),
                                            (f = p));
                                        seeg.showInterstitialAd({
                                            adUnitId: p,
                                            positionTag: t,
                                            timeout: 1e4,
                                            success: function () {
                                                return e(!0);
                                            },
                                            fail: function () {
                                                return e(!1);
                                            }
                                        });
                                    } catch (t) {
                                        e(!1);
                                    }
                                } else {
                                    e(!1);
                                }
                            });
                        case 2:
                            i = e.sent;
                            return e.abrupt('return', (gameAudio.resumeAfterAd(), i));
                        case 4:
                        case 'end':
                            return e.stop();
                    }
                }
            }, e);
        })
    )
);
