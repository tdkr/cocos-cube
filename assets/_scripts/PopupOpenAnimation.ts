/*uuid:6002a72f-20de-4bd6-920d-ac3e9d31a2a7,compressedUuid:6002acvIN5L1pINrD6dMaKn*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import { isValid, Vec3, UIOpacity, director, Director, Button, Tween, tween, Node } from 'cc';
import { gameAudio } from './GameAudio';
var p = 'PopupAnimatedContent';
var f = new WeakMap();
function m(e, i) {
    var n = e.getChildByName(p);
    if (n) {
        for (var r, a = createForOfIteratorHelperLoose(i); !(r = a()).done; ) {
            var o = r.value;
            o.parent === n && o.setParent(e);
            o.setSiblingIndex(e.children.length - 1);
        }
        return n;
    }
    var s = e.children.find(function (e) {
        return e.name.endsWith('Dimmer');
    });
    if (!s && 0 === i.length) {
        return e;
    }
    var l = new Set(i);
    var u = [].concat(e.children);
    var c = new Node(p);
    c.setScale(1, 1, 1);
    c.layer = e.layer;
    e.addChild(c);
    for (
        var d,
            f = createForOfIteratorHelperLoose(
                u.filter(function (e) {
                    return e !== s && !l.has(e);
                })
            );
        !(d = f()).done;
    ) {
        d.value.setParent(c);
    }
    for (var m, g = createForOfIteratorHelperLoose(i); !(m = g()).done; ) {
        m.value.setSiblingIndex(e.children.length - 1);
    }
    return c;
}
export function playPopupElementGroups(e) {
    e.forEach(function (e, i) {
        for (var n, a = [], o = createForOfIteratorHelperLoose(e); !(n = o()).done; ) {
            var s = n.value;
            if (s && s.active && 'function' == typeof s.setScale && 'function' == typeof s.getComponent) {
                try {
                    var h;
                    var d = s.scale;
                    var p = null != (h = f.get(s)) ? h : d ? d.clone() : new Vec3(1, 1, 1);
                    f.set(s, p);
                    var m = s.getComponent(Button);
                    var g = null == m ? void 0 : m.transition;
                    m && (m.transition = Button.Transition.NONE);
                    Tween.stopAllByTarget(s);
                    s.setScale(0, 0, p.z);
                    a.push({
                        node: s,
                        button: m,
                        originalTransition: g,
                        authoredScale: p
                    });
                } catch (e) {}
            }
        }
        setTimeout(
            function () {
                for (
                    var e = function () {
                            var e = i[t];
                            var n = e.node;
                            var r = e.button;
                            var a = e.originalTransition;
                            var o = e.authoredScale;
                            if (!n.active) {
                                r && void 0 !== a && (r.transition = a);
                                return 1;
                            }
                            try {
                                tween(n)
                                    .to(
                                        0.24,
                                        {
                                            scale: o.clone()
                                        },
                                        {
                                            easing: 'backOut'
                                        }
                                    )
                                    .call(function () {
                                        r && void 0 !== a && (r.transition = a);
                                    })
                                    .start();
                            } catch (e) {}
                        },
                        t = 0,
                        i = a;
                    t < i.length;
                    t++
                ) {
                    e();
                }
            },
            80 + 80 * i
        );
    });
}
export function playPopupOpenAnimation(e, t?) {
    var i;
    var a;
    void 0 === t && (t = {});
    isValid(e, !0) &&
        (gameAudio.playSfx(null != (i = t.sound) ? i : 'popup'),
        !1 !== t.animateContent &&
            (function (e, t, i, n) {
                var a;
                var o = e.scale;
                var s = null != (a = f.get(e)) ? a : o ? o.clone() : new Vec3(1, 1, 1);
                f.set(e, s);
                var h = e.getComponent(Button);
                var d = null == h ? void 0 : h.transition;
                h && (h.transition = Button.Transition.NONE);
                Tween.stopAllByTarget(e);
                e.setScale(0.82 * s.x, 0.82 * s.y, s.z);
                tween(e)
                    .delay(0)
                    .to(
                        0.32,
                        {
                            scale: s.clone()
                        },
                        {
                            easing: 'backOut'
                        }
                    )
                    .call(function () {
                        h && void 0 !== d && (h.transition = d);
                    })
                    .start();
            })(m(e, null != (a = t.staticNodes) ? a : [])));
}
export function prewarmPopupNode(e) {
    var t;
    if (e && isValid(e, !0) && !e.active) {
        var i = null != (t = e.getComponent(UIOpacity)) ? t : e.addComponent(UIOpacity);
        var r = i.opacity;
        i.opacity = 0;
        e.active = !0;
        director.once(Director.EVENT_AFTER_DRAW, function () {
            isValid(e, !0) && ((i.opacity = r), (e.active = !1));
        });
    }
}
export function setPopupContentScale(e, t) {
    if (e && isValid(e, !0)) {
        var i = m(e, []);
        var a = new Vec3(t, t, i.scale.z);
        f.set(i, a);
        i.setScale(a);
    }
}
