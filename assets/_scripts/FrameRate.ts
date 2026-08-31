/*uuid:07aa5984-1957-4d9d-99d0-ea76f8fc2b91,compressedUuid:07aa5mEGVdNnZnQ6nb4/CuR*/
export function applyPreferredFrameRate(e, t, i) {
    if (void 0 !== t) {
        if (!Number.isInteger(t) || t <= 0) {
            console.warn('[platform] Invalid Cocos target frame rate: ' + String(t) + '.');
        } else {
            var n = null == e ? void 0 : e.setPreferredFramesPerSecond;
            if (n) {
                try {
                    n.call(e, t);
                } catch (e) {
                    console.warn('[platform] Failed to set ' + i + ' preferred frame rate.', e);
                }
            } else {
                console.warn('[platform] ' + i + ' preferred frame rate API is unavailable.');
            }
        }
    }
}
