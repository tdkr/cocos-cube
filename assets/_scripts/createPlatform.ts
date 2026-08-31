/*uuid:39ce9011-06f3-48d8-9df6-ea5333fde0b4,compressedUuid:39ce9ARBvNI2J326lMz/eC0*/
import { BilibiliPlatform } from './BilibiliPlatform';
import { BrowserPlatform } from './BrowserPlatform';
import { DouyinPlatform } from './DouyinPlatform';
import { WechatPlatform } from './WechatPlatform';
export function createPlatform(e, t) {
    return void 0 !== globalThis.bl
        ? new BilibiliPlatform(e, t)
        : void 0 !== globalThis.tt
          ? new DouyinPlatform(e, t)
          : void 0 !== globalThis.wx
            ? new WechatPlatform(e, t)
            : new BrowserPlatform(e);
}
