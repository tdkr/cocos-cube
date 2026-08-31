/*uuid:9855910e-6c0c-47a0-84e6-81cfbd7f5ea2,compressedUuid:98559EObAxHoITmgc+9f16i*/
export function buildJourneyLayout(e) {
    var i = 170;
    var n = e.map(function (e) {
        var t = 'city' === e.type ? 549 : 146;
        var n = 'city' === e.type ? 190 : 150;
        var r = i + 0.5 * t;
        i += t + n;
        return {
            reward: e,
            height: t,
            gapAfter: n,
            centerFromBottom: r
        };
    });
    var r = n.length > 0 ? n[n.length - 1].gapAfter : 0;
    var a = Math.max(1, i - r + 120);
    var o = a + 4e3;
    return {
        contentHeight: a,
        lineHeight: o,
        lineCenterY: 0.5 * -a,
        barBottomY: 0.5 * -o,
        items: n.map(function (e) {
            return Object.assign({}, e, {
                localY: e.centerFromBottom - a,
                progressHeight: 2e3 + e.centerFromBottom
            });
        })
    };
}
export function computeAspectFitSize(e, t, i, n) {
    if (e <= 0 || t <= 0 || i <= 0 || n <= 0) {
        return {
            width: e,
            height: t
        };
    }
    var r = Math.min(e / i, t / n);
    return {
        width: i * r,
        height: n * r
    };
}
export function formatJourneyRewardLabel(e) {
    switch (e.rewardKind) {
        case 'infinite-stamina':
            return '无限体力' + e.amount + '分钟';
        case 'magicWand':
            return '随机重排X' + e.amount;
        case 'magnet':
            return '任意指X' + e.amount;
        case 'coins':
            return String(e.amount);
    }
}
export function getJourneyScrollOffset(e, t, i) {
    var n = e.items[Math.min(e.items.length - 1, Math.max(0, t))];
    if (!n) {
        return 0;
    }
    var r = Math.max(0, e.contentHeight - i);
    var a = e.contentHeight - n.centerFromBottom - 0.5 * i;
    return Math.min(r, Math.max(0, a));
}
export function getVisibleJourneyIndices(e, t, i, n) {
    for (var r = Math.max(0, t - n), a = t + i + n, o = [], s = 0; s < e.items.length; s += 1) {
        var l = e.items[s];
        var u = e.contentHeight - l.centerFromBottom - 0.5 * l.height;
        u + l.height >= r && u <= a && o.push(s);
    }
    return o;
}
