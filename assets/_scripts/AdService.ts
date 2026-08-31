/*uuid:1dd82567-94db-4b64-95be-40b4f02a2cf9,compressedUuid:1dd82VnlNtLZJW+QLTwKiz5*/
/*generateKey:*/
export class AdService {
    debugMode = void 0;
    playRewardedVideo;
    constructor(e, t) {
        this.playRewardedVideo = t;
        this.debugMode = e;
    }
    setTestMode(e) {
        this.debugMode = e;
    }
    showRewarded(e, t, i) {
        if (this.debugMode) {
            t();
        } else {
            var n;
            try {
                n = this.playRewardedVideo(e);
            } catch (e) {
                return void (null == i || i());
            }
            n.then(
                function (e) {
                    e.ok && !0 === e.completed ? t() : null == i || i();
                },
                function () {
                    return null == i ? void 0 : i();
                }
            );
        }
    }
}
