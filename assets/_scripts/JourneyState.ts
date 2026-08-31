/*uuid:d86c895e-1aa1-41cc-9862-6e4379e285b2,compressedUuid:d86c8leGqFBzJhibkN54oWy*/
import { JOURNEY_SAVE_KEY } from './PlayerDataStorage';
var o = function (e, t, i, n) {
    return {
        id: e,
        type: 'item',
        level: t,
        rewardKind: i,
        amount: n,
        iconSpritePath:
            'coins' === i
                ? 'sprite/money/spriteFrame'
                : 'magnet' === i
                  ? 'sprite/prop1/spriteFrame'
                  : 'infinite-stamina' === i
                    ? 'sprite/heart/spriteFrame'
                    : 'sprite/prop2/spriteFrame'
    };
};
var s = function (e, t, i, n) {
    return {
        id: e,
        type: 'city',
        level: t,
        city: i,
        cardSpritePath: 'city-assets/' + n + '/journey-' + n + '-card/spriteFrame',
        backgroundSpritePath:
            'shanghai' === n
                ? 'sprite/background_2/spriteFrame'
                : 'city-assets/' + n + '/journey-' + n + '-home/spriteFrame'
    };
};
function c(e, t) {
    return 'number' == typeof e && Number.isFinite(e) ? Math.max(0, Math.floor(e)) : t;
}
export const JOURNEY_ABTEST_REWARDS = [
    {
        id: 'city-shanghai',
        type: 'city',
        level: 1,
        city: '上海',
        cardSpritePath: 'city-assets/shanghai/journey-shanghai-card/spriteFrame',
        backgroundSpritePath: 'sprite/background_2/spriteFrame'
    },
    {
        id: 'coins-10',
        type: 'item',
        level: 10,
        rewardKind: 'coins',
        amount: 30,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'city-new-york',
        type: 'city',
        level: 20,
        city: '纽约',
        cardSpritePath: 'city-assets/new-york/journey-new-york-card/spriteFrame',
        backgroundSpritePath: 'city-assets/new-york/journey-new-york-home/spriteFrame'
    },
    {
        id: 'coins-35',
        type: 'item',
        level: 35,
        rewardKind: 'coins',
        amount: 50,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'city-egypt',
        type: 'city',
        level: 50,
        city: '埃及',
        cardSpritePath: 'city-assets/egypt/journey-egypt-card/spriteFrame',
        backgroundSpritePath: 'city-assets/egypt/journey-egypt-home/spriteFrame'
    },
    {
        id: 'magic-wand-75',
        type: 'item',
        level: 75,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'city-rome',
        type: 'city',
        level: 100,
        city: '罗马',
        cardSpritePath: 'city-assets/rome/journey-rome-card/spriteFrame',
        backgroundSpritePath: 'city-assets/rome/journey-rome-home/spriteFrame'
    },
    {
        id: 'magnet-150',
        type: 'item',
        level: 150,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-london',
        type: 'city',
        level: 200,
        city: '伦敦',
        cardSpritePath: 'city-assets/london/journey-london-card/spriteFrame',
        backgroundSpritePath: 'city-assets/london/journey-london-home/spriteFrame'
    },
    {
        id: 'coins-250',
        type: 'item',
        level: 250,
        rewardKind: 'coins',
        amount: 100,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'city-paris',
        type: 'city',
        level: 300,
        city: '巴黎',
        cardSpritePath: 'city-assets/paris/journey-paris-card/spriteFrame',
        backgroundSpritePath: 'city-assets/paris/journey-paris-home/spriteFrame'
    },
    {
        id: 'magic-wand-350',
        type: 'item',
        level: 350,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'city-rio-de-janeiro',
        type: 'city',
        level: 400,
        city: '里约热内卢',
        cardSpritePath: 'city-assets/rio-de-janeiro/journey-rio-card/spriteFrame',
        backgroundSpritePath: 'city-assets/rio-de-janeiro/journey-rio-home/spriteFrame'
    },
    {
        id: 'magnet-450',
        type: 'item',
        level: 450,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-barcelona',
        type: 'city',
        level: 500,
        city: '巴塞罗那',
        cardSpritePath: 'city-assets/barcelona/journey-barcelona-card/spriteFrame',
        backgroundSpritePath: 'city-assets/barcelona/journey-barcelona-home/spriteFrame'
    },
    {
        id: 'coins-550',
        type: 'item',
        level: 550,
        rewardKind: 'coins',
        amount: 150,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'city-dubai',
        type: 'city',
        level: 600,
        city: '迪拜',
        cardSpritePath: 'city-assets/dubai/journey-dubai-card/spriteFrame',
        backgroundSpritePath: 'city-assets/dubai/journey-dubai-home/spriteFrame'
    },
    {
        id: 'magic-wand-650',
        type: 'item',
        level: 650,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'city-singapore',
        type: 'city',
        level: 700,
        city: '新加坡',
        cardSpritePath: 'city-assets/singapore/journey-singapore-card/spriteFrame',
        backgroundSpritePath: 'city-assets/singapore/journey-singapore-home/spriteFrame'
    },
    {
        id: 'magnet-750',
        type: 'item',
        level: 750,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-sydney',
        type: 'city',
        level: 800,
        city: '悉尼',
        cardSpritePath: 'city-assets/sydney/journey-sydney-card/spriteFrame',
        backgroundSpritePath: 'city-assets/sydney/journey-sydney-home/spriteFrame'
    },
    {
        id: 'coins-850',
        type: 'item',
        level: 850,
        rewardKind: 'coins',
        amount: 200,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'city-istanbul',
        type: 'city',
        level: 900,
        city: '伊斯坦布尔',
        cardSpritePath: 'city-assets/istanbul/journey-istanbul-card/spriteFrame',
        backgroundSpritePath: 'city-assets/istanbul/journey-istanbul-home/spriteFrame'
    },
    {
        id: 'magic-wand-950',
        type: 'item',
        level: 950,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'city-berlin',
        type: 'city',
        level: 1e3,
        city: '柏林',
        cardSpritePath: 'city-assets/berlin/journey-berlin-card/spriteFrame',
        backgroundSpritePath: 'city-assets/berlin/journey-berlin-home/spriteFrame'
    },
    {
        id: 'coins-1050',
        type: 'item',
        level: 1050,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-1100',
        type: 'item',
        level: 1100,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-1150',
        type: 'item',
        level: 1150,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-athens',
        type: 'city',
        level: 1200,
        city: '雅典',
        cardSpritePath: 'city-assets/athens/journey-athens-card/spriteFrame',
        backgroundSpritePath: 'city-assets/athens/journey-athens-home/spriteFrame'
    },
    {
        id: 'coins-1250',
        type: 'item',
        level: 1250,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-1300',
        type: 'item',
        level: 1300,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-1350',
        type: 'item',
        level: 1350,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-amsterdam',
        type: 'city',
        level: 1400,
        city: '阿姆斯特丹',
        cardSpritePath: 'city-assets/amsterdam/journey-amsterdam-card/spriteFrame',
        backgroundSpritePath: 'city-assets/amsterdam/journey-amsterdam-home/spriteFrame'
    },
    {
        id: 'coins-1450',
        type: 'item',
        level: 1450,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-1500',
        type: 'item',
        level: 1500,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-1550',
        type: 'item',
        level: 1550,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-vienna',
        type: 'city',
        level: 1600,
        city: '维也纳',
        cardSpritePath: 'city-assets/vienna/journey-vienna-card/spriteFrame',
        backgroundSpritePath: 'city-assets/vienna/journey-vienna-home/spriteFrame'
    },
    {
        id: 'coins-1650',
        type: 'item',
        level: 1650,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-1700',
        type: 'item',
        level: 1700,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-1750',
        type: 'item',
        level: 1750,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-prague',
        type: 'city',
        level: 1800,
        city: '布拉格',
        cardSpritePath: 'city-assets/prague/journey-prague-card/spriteFrame',
        backgroundSpritePath: 'city-assets/prague/journey-prague-home/spriteFrame'
    },
    {
        id: 'coins-1850',
        type: 'item',
        level: 1850,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-1900',
        type: 'item',
        level: 1900,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-1950',
        type: 'item',
        level: 1950,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-toronto',
        type: 'city',
        level: 2e3,
        city: '多伦多',
        cardSpritePath: 'city-assets/toronto/journey-toronto-card/spriteFrame',
        backgroundSpritePath: 'city-assets/toronto/journey-toronto-home/spriteFrame'
    },
    {
        id: 'coins-2050',
        type: 'item',
        level: 2050,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-2100',
        type: 'item',
        level: 2100,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-2150',
        type: 'item',
        level: 2150,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-mexico-city',
        type: 'city',
        level: 2200,
        city: '墨西哥城',
        cardSpritePath: 'city-assets/mexico-city/journey-mexico-city-card/spriteFrame',
        backgroundSpritePath: 'city-assets/mexico-city/journey-mexico-city-home/spriteFrame'
    },
    {
        id: 'coins-2250',
        type: 'item',
        level: 2250,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-2300',
        type: 'item',
        level: 2300,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-2350',
        type: 'item',
        level: 2350,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-buenos-aires',
        type: 'city',
        level: 2400,
        city: '布宜诺斯艾利斯',
        cardSpritePath: 'city-assets/buenos-aires/journey-buenos-aires-card/spriteFrame',
        backgroundSpritePath: 'city-assets/buenos-aires/journey-buenos-aires-home/spriteFrame'
    },
    {
        id: 'coins-2450',
        type: 'item',
        level: 2450,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-2500',
        type: 'item',
        level: 2500,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-2550',
        type: 'item',
        level: 2550,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-cape-town',
        type: 'city',
        level: 2600,
        city: '开普敦',
        cardSpritePath: 'city-assets/cape-town/journey-cape-town-card/spriteFrame',
        backgroundSpritePath: 'city-assets/cape-town/journey-cape-town-home/spriteFrame'
    },
    {
        id: 'coins-2650',
        type: 'item',
        level: 2650,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-2700',
        type: 'item',
        level: 2700,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-2750',
        type: 'item',
        level: 2750,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-kuala-lumpur',
        type: 'city',
        level: 2800,
        city: '吉隆坡',
        cardSpritePath: 'city-assets/kuala-lumpur/journey-kuala-lumpur-card/spriteFrame',
        backgroundSpritePath: 'city-assets/kuala-lumpur/journey-kuala-lumpur-home/spriteFrame'
    },
    {
        id: 'coins-2850',
        type: 'item',
        level: 2850,
        rewardKind: 'coins',
        amount: 300,
        iconSpritePath: 'sprite/money/spriteFrame'
    },
    {
        id: 'magic-wand-2900',
        type: 'item',
        level: 2900,
        rewardKind: 'magicWand',
        amount: 1,
        iconSpritePath: 'sprite/prop2/spriteFrame'
    },
    {
        id: 'magnet-2950',
        type: 'item',
        level: 2950,
        rewardKind: 'magnet',
        amount: 1,
        iconSpritePath: 'sprite/prop1/spriteFrame'
    },
    {
        id: 'city-lisbon',
        type: 'city',
        level: 3e3,
        city: '里斯本',
        cardSpritePath: 'city-assets/lisbon/journey-lisbon-card/spriteFrame',
        backgroundSpritePath: 'city-assets/lisbon/journey-lisbon-home/spriteFrame'
    }
];
/*generateKey:*/
export const JOURNEY_DEFAULT_REWARDS = [
    s('city-shanghai', 1, '上海', 'shanghai'),
    o('coins-10', 10, 'coins', 50),
    s('city-new-york', 20, '纽约', 'new-york'),
    o('infinite-stamina-30', 30, 'infinite-stamina', 15),
    o('coins-40', 40, 'coins', 50),
    s('city-egypt', 50, '埃及', 'egypt'),
    o('magic-wand-60', 60, 'magicWand', 1),
    o('coins-75', 75, 'coins', 100),
    o('magnet-90', 90, 'magnet', 1),
    s('city-rome', 100, '罗马', 'rome'),
    o('coins-125', 125, 'coins', 100),
    o('magic-wand-150', 150, 'magicWand', 1),
    o('magnet-175', 175, 'magnet', 1),
    s('city-london', 200, '伦敦', 'london'),
    o('coins-225', 225, 'coins', 150),
    o('magic-wand-250', 250, 'magicWand', 1),
    o('magnet-275', 275, 'magnet', 1),
    s('city-paris', 300, '巴黎', 'paris'),
    o('coins-325', 325, 'coins', 200),
    o('magic-wand-350', 350, 'magicWand', 1),
    o('magnet-375', 375, 'magnet', 1),
    s('city-rio-de-janeiro', 400, '里约热内卢', 'rio-de-janeiro'),
    o('coins-425', 425, 'coins', 300),
    o('magic-wand-450', 450, 'magicWand', 1),
    o('magnet-475', 475, 'magnet', 1),
    s('city-barcelona', 500, '巴塞罗那', 'barcelona')
].concat(JOURNEY_ABTEST_REWARDS);
/*generateKey:*/
export const JOURNEY_REWARDS = JOURNEY_DEFAULT_REWARDS;
/*generateKey:*/
export class JourneyState {
    persisted = void 0;
    saveService;
    storage;
    rewardsData;
    constructor(e, t, i?) {
        void 0 === i && (i = JOURNEY_REWARDS);
        this.saveService = e;
        this.storage = t;
        this.rewardsData = i;
        this.persisted = this.load();
        this.selectNewestPendingCity();
    }
    get lastPresentedIndex() {
        return this.persisted.lastPresentedIndex;
    }
    get rewards() {
        return this.rewardsData;
    }
    get currentUnlockedIndex() {
        for (var e = this.saveService.getState().levelIndex, t = this.rewardsData.length - 1; t >= 0; t -= 1) {
            if (this.rewardsData[t].level <= e) {
                return t;
            }
        }
        return 0;
    }
    get nextUnlockIndex() {
        return Math.min(this.rewardsData.length - 1, this.currentUnlockedIndex + 1);
    }
    get selectedCityId() {
        return this.persisted.selectedCityId;
    }
    get claimedItemRewardIds() {
        return this.persisted.claimedItemRewardIds;
    }
    get pendingRewards() {
        return this.rewardsData.slice(this.lastPresentedIndex + 1, this.currentUnlockedIndex + 1);
    }
    isUnlocked(e) {
        var t = this.rewardsData.findIndex(function (t) {
            return t.id === e;
        });
        return t >= 0 && t <= this.currentUnlockedIndex;
    }
    isItemRewardClaimed(e) {
        return this.persisted.claimedItemRewardIds.includes(e);
    }
    present(e) {
        var t = this.rewardsData.findIndex(function (t) {
            return t.id === e;
        });
        if (t !== this.persisted.lastPresentedIndex + 1 || t > this.currentUnlockedIndex) {
            return !1;
        }
        var i = this.rewardsData[t];
        this.persisted.lastPresentedIndex = t;
        'city' === i.type
            ? (this.persisted.selectedCityId = i.id)
            : this.isItemRewardClaimed(i.id) ||
              (this.persisted.claimedItemRewardIds.push(i.id), this.grantItemReward(i));
        this.flush();
        return !0;
    }
    selectCity(e) {
        var t = this.rewardsData.find(function (t) {
            return t.id === e;
        });
        return !(
            !t ||
            'city' !== t.type ||
            !this.isUnlocked(t.id) ||
            ((this.persisted.selectedCityId = t.id), this.flush(), 0)
        );
    }
    load() {
        var e;
        var t = (function (e) {
            var t = e.find(function (e) {
                return 'city' === e.type;
            });
            if (!t) {
                throw new Error('Journey rewards require a default city');
            }
            return {
                lastPresentedIndex: 0,
                selectedCityId: t.id,
                claimedItemRewardIds: []
            };
        })(this.rewardsData);
        var n = this.storage.getItem(JOURNEY_SAVE_KEY);
        if (!n) {
            return t;
        }
        try {
            var a = JSON.parse(n);
            e = a;
            var o = Boolean(e) && 'object' == typeof e && !Array.isArray(e) ? a : {};
            var s = new Set(
                this.rewardsData
                    .filter(function (e) {
                        return 'item' === e.type;
                    })
                    .map(function (e) {
                        return e.id;
                    })
            );
            var l = new Set(
                this.rewardsData
                    .slice(0, this.currentUnlockedIndex + 1)
                    .filter(function (e) {
                        return 'city' === e.type;
                    })
                    .map(function (e) {
                        return e.id;
                    })
            );
            var u =
                'string' == typeof o.selectedCityId && l.has(o.selectedCityId) ? o.selectedCityId : t.selectedCityId;
            return {
                lastPresentedIndex: Math.min(this.currentUnlockedIndex, c(o.lastPresentedIndex, t.lastPresentedIndex)),
                selectedCityId: u,
                claimedItemRewardIds: Array.isArray(o.claimedItemRewardIds)
                    ? Array.from(
                          new Set(
                              o.claimedItemRewardIds.filter(function (e) {
                                  return 'string' == typeof e && s.has(e);
                              })
                          )
                      )
                    : []
            };
        } catch (e) {
            return t;
        }
    }
    flush() {
        this.storage.setItem(JOURNEY_SAVE_KEY, JSON.stringify(this.persisted));
    }
    selectNewestPendingCity() {
        for (var e = this.currentUnlockedIndex; e > this.lastPresentedIndex; e -= 1) {
            var t = this.rewardsData[e];
            if ('city' === t.type) {
                return void (
                    this.persisted.selectedCityId !== t.id && ((this.persisted.selectedCityId = t.id), this.flush())
                );
            }
        }
    }
    grantItemReward(e) {
        switch (e.rewardKind) {
            case 'coins':
                this.saveService.addCoins(e.amount);
                break;
            case 'infinite-stamina':
                this.saveService.addInfiniteStaminaMinutes(e.amount);
                break;
            case 'magicWand':
            case 'magnet':
                this.saveService.addInventory(e.rewardKind, e.amount);
        }
    }
}
