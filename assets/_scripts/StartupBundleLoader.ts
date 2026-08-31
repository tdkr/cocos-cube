/*uuid:62d52f16-93cc-4a31-93fa-c1cc77fd70b1,compressedUuid:62d528Wk8xKMZP6wcx3/XCx*/
import { assetManager, resources, SpriteFrame } from 'cc';
var n = new Map();
export function loadStartupBundle(e) {
    var t = assetManager.getBundle(e);
    if (t) {
        return Promise.resolve(t);
    }
    var r = n.get(e);
    if (r) {
        return r;
    }
    var a = new Promise(function (t, r) {
        assetManager.loadBundle(e, function (i, a) {
            n.delete(e);
            !i && a ? t(a) : r(null != i ? i : new Error('Bundle load failed: ' + e));
        });
    });
    n.set(e, a);
    return a;
}
/*generateKey:*/
export class STARTUP_BUNDLES {
    static firstGame = 'first-game';
    static audio = 'game-audio';
    static extra = 'game-extra';
    static result = 'game-result';
    static home = 'home';
    static journey = 'journey';
    static spineEffects = 'spine-effects';
}
export function loadSpriteFrame(e, t) {
    var i = 0 === e.indexOf('sprite/') ? e.slice(7) : e;
    var n = function (n) {
        n.load(i, SpriteFrame, function (r, a) {
            !r && a
                ? t(null, a)
                : i !== e
                  ? n.load(e, SpriteFrame, function (i, n) {
                        !i && n ? t(null, n) : resources.load(e, SpriteFrame, t);
                    })
                  : resources.load(e, SpriteFrame, t);
        });
    };
    var r = assetManager.getBundle(STARTUP_BUNDLES.firstGame);
    r
        ? n(r)
        : loadStartupBundle(STARTUP_BUNDLES.firstGame)
              .then(n)
              .catch(function () {
                  resources.load(e, SpriteFrame, t);
              });
}
