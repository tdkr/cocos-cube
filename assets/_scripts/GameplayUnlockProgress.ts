/*uuid:f4f8d3fd-364f-40a8-941d-b432bb1b7408,compressedUuid:f4f8dP9Nk9AqJQdtDK7G3QI*/
export function getGameplayUnlockForLevel(e, t?) {
    var n;
    void 0 === t && (t = GAMEPLAY_UNLOCKS);
    var r = Math.max(0, Math.floor(e) - 1);
    return null !=
        (n = t.find(function (e) {
            return e.unlockLevel === r;
        }))
        ? n
        : null;
}
export function getGameplayUnlockProgress(e, t?) {
    void 0 === t && (t = GAMEPLAY_UNLOCKS);
    if (0 === t.length) {
        return null;
    }
    var n = Math.max(0, Math.floor(e));
    var r = t.findIndex(function (e) {
        return n <= e.unlockLevel;
    });
    if (r < 0) {
        return null;
    }
    var a = t[r];
    var o = r > 0 ? t[r - 1].unlockLevel : 0;
    var s = Math.max(1, a.unlockLevel - o);
    var l = Math.max(0, Math.min(1, (n - o) / s));
    return {
        feature: a,
        ratio: l,
        percent: Math.round(100 * l),
        remainingLevels: Math.max(0, a.unlockLevel - n)
    };
}
export const GAMEPLAY_UNLOCKS = [
    {
        name: '隐藏炮台',
        description: '释放前面的炮台后显示颜色',
        unlockLevel: 2,
        spritePath: 'sprite/feature_hide/spriteFrame'
    },
    {
        name: '连线',
        description: '消除连接在一起的同色方块',
        unlockLevel: 4,
        spritePath: 'sprite/feature_line/spriteFrame'
    },
    {
        name: '冰块',
        description: '击中冰块内的方块来打破冰块',
        unlockLevel: 6,
        spritePath: 'sprite/feature_ice/spriteFrame'
    },
    {
        name: '锁和钥匙',
        description: '先消除钥匙，解锁对应的锁',
        unlockLevel: 8,
        spritePath: 'sprite/feature_lock/spriteFrame'
    },
    {
        name: '挡板',
        description: '击中挡板，打开后面的空间',
        unlockLevel: 11,
        spritePath: 'sprite/feature_block/spriteFrame'
    },
    {
        name: '大冰块',
        description: '多次击中大冰块将其打碎',
        unlockLevel: 14,
        spritePath: 'sprite/feature_bigIce/spriteFrame'
    },
    {
        name: '双色炮',
        description: '可以发射两种颜色的炮弹',
        unlockLevel: 19,
        spritePath: 'sprite/feature_double/spriteFrame'
    },
    {
        name: '墙',
        description: '击中墙体后才能继续前进',
        unlockLevel: 29,
        spritePath: 'sprite/feature_wall/spriteFrame'
    },
    {
        name: '剪刀和礼盒',
        description: '使用剪刀剪开礼盒',
        unlockLevel: 39,
        spritePath: 'sprite/feature_gift/spriteFrame'
    },
    {
        name: '隧道',
        description: '炮弹会从同色隧道的另一端出现',
        unlockLevel: 59,
        spritePath: 'sprite/feature_tunnel/spriteFrame'
    },
    {
        name: '螺丝钉',
        description: '击中螺丝钉将其拧下',
        unlockLevel: 79,
        spritePath: 'sprite/feature_screw/spriteFrame'
    },
    {
        name: '金币炮',
        description: '发射炮弹可以获得金币',
        unlockLevel: 99,
        spritePath: 'sprite/feature_gold/spriteFrame'
    },
    {
        name: '卷帘门',
        description: '持续击中卷帘门将其打开',
        unlockLevel: 129,
        spritePath: 'sprite/feature_roller/spriteFrame'
    },
    {
        name: '锤子',
        description: '使用锤子敲碎前方障碍',
        unlockLevel: 159,
        spritePath: 'sprite/feature_hammer/spriteFrame'
    },
    {
        name: '螺旋桨',
        description: '击中螺旋桨使其转动',
        unlockLevel: 189,
        spritePath: 'sprite/feature_propeller/spriteFrame'
    },
    {
        name: '锁链',
        description: '击中锁链将其打断',
        unlockLevel: 219,
        spritePath: 'sprite/feature_chain/spriteFrame'
    },
    {
        name: '竹蜻蜓',
        description: '会飞起来攻击，不占用槽位',
        unlockLevel: 237,
        spritePath: 'sprite/feature_pilot/spriteFrame'
    },
    {
        name: '颜色箱',
        description: '需击碎同色方块来消除它',
        unlockLevel: 357,
        spritePath: 'sprite/feature_colorbox/spriteFrame'
    }
];
