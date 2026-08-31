/*uuid:343e0272-edaf-4a12-b7d3-1959afcb8a14,compressedUuid:343e0Jy7a9KErfTGVmvy4oU*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { CloudStore } from './CloudStore';
import { HapticManager } from './HapticManager';
import { HttpClient } from './HttpClient';
import { createPlatform } from './createPlatform';
import { Storage } from './Storage';
import { createStoragePrefix } from './StorageKeys';
import { Tracker } from './Tracker';
import { SeegSdk } from './SeegSdk';
/*generateKey:*/
class PS {
    config = void 0;
    _app = void 0;
    _platform = void 0;
    _haptic = void 0;
    _storage = void 0;
    _http = void 0;
    _cloud = void 0;
    _track = void 0;
    _seeg = void 0;
    constructor() {
        this.config = void 0;
        this._app = void 0;
        this._platform = void 0;
        this._haptic = void 0;
        this._storage = void 0;
        this._http = void 0;
        this._cloud = void 0;
        this._track = void 0;
        this._seeg = void 0;
    }
    get initialized() {
        return void 0 !== this.config;
    }
    get app() {
        return this.require(this._app);
    }
    get platform() {
        return this.require(this._platform);
    }
    get storage() {
        return this.require(this._storage);
    }
    get http() {
        return this.require(this._http);
    }
    get haptic() {
        return this.require(this._haptic);
    }
    get cloud() {
        return this.require(this._cloud);
    }
    get track() {
        return this.require(this._track);
    }
    get seeg() {
        return this.require(this._seeg);
    }
    init(e) {
        var i;
        var r;
        if (this.config) {
            if (this.config.variantId !== e.variantId) {
                throw new Error("PS is already initialized for variant '" + this.config.variantId + "'.");
            }
        } else {
            (function (e) {
                if (!e.variantId.trim()) {
                    throw new Error('Project variantId must not be empty.');
                }
                if (!e.gameName.trim()) {
                    throw new Error('Project gameName must not be empty.');
                }
                if (!e.clientVersion.trim()) {
                    throw new Error('Project clientVersion must not be empty.');
                }
                for (var t, i = createForOfIteratorHelperLoose(e.rewardedVideos.entries()); !(t = i()).done; ) {
                    var r = t.value;
                    var a = r[0];
                    if (!r[1].adUnitId.trim()) {
                        throw new Error('Rewarded video slot ' + a + ' has an empty adUnitId.');
                    }
                }
                for (
                    var o, s = createForOfIteratorHelperLoose((null != (l = e.interstitialAds) ? l : []).entries());
                    !(o = s()).done;
                ) {
                    var l;
                    var u = o.value;
                    var c = u[0];
                    if (!u[1].adUnitId.trim()) {
                        throw new Error('Interstitial ad slot ' + c + ' has an empty adUnitId.');
                    }
                }
                for (var h, d = createForOfIteratorHelperLoose(e.shares.entries()); !(h = d()).done; ) {
                    var p = h.value;
                    var f = p[0];
                    if (!p[1].title.trim()) {
                        throw new Error('Share slot ' + f + ' has an empty title.');
                    }
                }
            })(e);
            this.config = Object.freeze(
                Object.assign({}, e, {
                    rewardedVideos: e.rewardedVideos.map(function (e) {
                        return Object.assign({}, e);
                    }),
                    interstitialAds:
                        null !=
                        (i =
                            null == (r = e.interstitialAds)
                                ? void 0
                                : r.map(function (e) {
                                      return Object.assign({}, e);
                                  }))
                            ? i
                            : [],
                    shares: e.shares.map(function (e) {
                        return Object.assign({}, e);
                    })
                })
            );
            this._app = Object.freeze({
                variantId: e.variantId,
                targetPlatform: e.targetPlatform,
                gameName: e.gameName,
                sloganImage: e.sloganImage,
                iconImage: e.iconImage,
                clientVersion: e.clientVersion
            });
            this._storage = new Storage(createStoragePrefix(e.variantId));
            this._track = new Tracker(e.seegEnabled, this._storage);
            this._platform = createPlatform(this.config, this._track);
            this._http = new HttpClient({
                baseUrl: e.apiBaseUrl
            });
            this._haptic = new HapticManager(this._storage, this._platform);
            this._cloud = new CloudStore(this._platform, this._storage, this._http, this._platform.lifecycle);
            this._seeg = new SeegSdk(e.seegEnabled, this._platform.kind, this._track);
        }
    }
    require(e) {
        if (!e) {
            throw new Error('PS must be initialized before use.');
        }
        return e;
    }
}
const psSingleton = new PS();
export { psSingleton as PS };
