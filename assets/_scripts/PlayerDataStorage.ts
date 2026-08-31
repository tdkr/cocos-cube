/*uuid:2fe41858-60eb-4df0-be53-b96da3374ec0,compressedUuid:2fe41hYYOtN8L5TuW2jN07A*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator } from './shared.utils';
export const PLAYER_SAVE_KEY = 'cubeland.save.v1';
export const DAILY_STORE_SAVE_KEY = 'cubeland.daily-store.v1';
export const HOME_REWARD_SAVE_KEY = 'cubeland.home-rewards.v1';
export const JOURNEY_SAVE_KEY = 'cubeland.journey.v1';
export const HOME_ROUTE_KEY = 'cubeland.home.route.v1';
export const HOME_ROUTE_TOAST_KEY = 'cubeland.home.route-toast.v1';
export const PLAYER_DATA_KEYS = [PLAYER_SAVE_KEY, DAILY_STORE_SAVE_KEY, HOME_REWARD_SAVE_KEY, JOURNEY_SAVE_KEY];
export const PLAYER_CLOUD_KEYS = [
    'cubeland_save_v1',
    'cubeland_daily_store_v1',
    'cubeland_home_rewards_v1',
    'cubeland_journey_v1'
];
var r: any = {};
r[PLAYER_SAVE_KEY] = PLAYER_CLOUD_KEYS[0];
r[DAILY_STORE_SAVE_KEY] = PLAYER_CLOUD_KEYS[1];
r[HOME_REWARD_SAVE_KEY] = PLAYER_CLOUD_KEYS[2];
r[JOURNEY_SAVE_KEY] = PLAYER_CLOUD_KEYS[3];
var c = r;
async function d(t) {
    await (null == t.flush ? void 0 : t.flush());
}
async function p(t) {
    if (!t.userId) {
        throw new Error('Cloud player identity is unavailable.');
    }
    await t.reset();
}
function f(e) {
    var t = c[e];
    if (!t) {
        throw new Error('Unknown player data key: ' + e + '.');
    }
    return t;
}
function m(e) {
    return g.apply(this, arguments);
}
async function g(t) {
    await t.save();
    await t.save();
}
export function flushPlayerStorage(e) {
    return d.apply(this, arguments);
}
export function prepareCloudPlayerStorage(e) {
    console.info(
        '[player-storage] ready source=cloud cloudIsNew=' + (!0 === e.isNew) + ' cloudEpoch=' + String(e.stateEpoch)
    );
    return new CloudPlayerStorage(e);
}
export function requestPlayerDataReset(e) {
    return p.apply(this, arguments);
}
/*generateKey:*/
export class CloudPlayerStorage {
    mutationRevision = 0;
    flushedRevision = 0;
    flushPromise = null;
    cloud;
    constructor(e) {
        this.cloud = e;
    }
    flushUntilStable = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                t = this.mutationRevision;
                                e.next = 3;
                                return m(this.cloud);
                            case 3:
                                this.flushedRevision = t;
                            case 4:
                                if (this.flushedRevision !== this.mutationRevision) {
                                    e.next = 0;
                                    break;
                                }
                            case 5:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this
            );
        })
    );
    getItem(e) {
        var t;
        return null != (t = this.cloud.get(f(e))) ? t : null;
    }
    setItem(e, t) {
        this.cloud.set(f(e), t);
        this.markDirtyAndFlush();
    }
    removeItem(e) {
        this.cloud.remove(f(e));
        this.markDirtyAndFlush();
    }
    flush() {
        var e = this;
        if (this.flushPromise) {
            return this.flushPromise;
        }
        var t = this.flushUntilStable();
        this.flushPromise = t;
        t.then(
            function () {
                return e.finishFlush(t);
            },
            function () {
                return e.finishFlush(t);
            }
        );
        return t;
    }
    markDirtyAndFlush() {
        this.mutationRevision += 1;
        this.flush().catch(function (e) {
            console.warn('[player-storage] Immediate cloud save failed; pending changes will retry.', e);
        });
    }
    finishFlush(e) {
        this.flushPromise === e &&
            ((this.flushPromise = null),
            this.flushedRevision !== this.mutationRevision &&
                this.flush().catch(function (e) {
                    console.warn('[player-storage] Follow-up cloud save failed; pending changes will retry.', e);
                }));
    }
}
