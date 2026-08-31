/*uuid:a243388a-1ba4-4fd0-a6bb-1393759937f0,compressedUuid:a2433iKG6RP0Ka7E5N1mTfw*/
import {
    UITransform,
    Label,
    UIOpacity,
    Vec3,
    Tween,
    tween,
    isValid,
    director,
    Canvas,
    Node,
    Graphics,
    Color,
    HorizontalTextAlignment,
    VerticalTextAlignment,
    LabelOutline
} from 'cc';
var v = 160;
var y = null;
export function showGlobalToast(e, t) {
    var b;
    var S;
    var w = (function (e) {
        var t;
        var i;
        var n;
        var r;
        if (e && isValid(e, !0)) {
            return e;
        }
        var a = null != (t = null == (i = director.getScene()) ? void 0 : i.getComponentsInChildren(Canvas)) ? t : [];
        return null != (n = null == (r = a[a.length - 1]) ? void 0 : r.node) ? n : null;
    })(t);
    if (w) {
        var P = (function (e) {
            if (!y || !isValid(y, !0)) {
                (y = new Node('GlobalToast')).addComponent(UITransform);
                y.addComponent(UIOpacity);
                y.addComponent(Graphics).fillColor = new Color(0, 0, 0, 150);
                var t = new Node('Text');
                t.addComponent(UITransform);
                y.addChild(t);
                var a = t.addComponent(Label);
                a.fontSize = 72;
                a.isBold = !0;
                a.lineHeight = v;
                a.horizontalAlign = HorizontalTextAlignment.CENTER;
                a.verticalAlign = VerticalTextAlignment.CENTER;
                a.overflow = Label.Overflow.SHRINK;
                a.enableWrapText = !1;
                a.color = Color.WHITE;
                var o = t.addComponent(LabelOutline);
                o.color = Color.BLACK;
                o.width = 6;
            }
            y.parent !== e && y.setParent(e);
            y.layer = e.layer;
            y.getChildByName('Text').layer = e.layer;
            return y;
        })(w);
        var C = null != (b = null == (S = w.getComponent(UITransform)) ? void 0 : S.contentSize.width) ? b : 1080;
        (function (e, t) {
            e.getComponent(UITransform).setContentSize(t, v);
            e.getChildByName('Text').getComponent(UITransform).setContentSize(t, v);
            var n = e.getComponent(Graphics);
            n.clear();
            n.rect(0.5 * -t, -80, t, v);
            n.fill();
        })(P, C > 0 ? C : 1080);
        var k = P.getChildByName('Text').getComponent(Label);
        var x = P.getComponent(UIOpacity);
        var M = new Vec3(1, 1, 1);
        k.string = e;
        P.active = !0;
        P.setSiblingIndex(w.children.length - 1);
        Tween.stopAllByTarget(P);
        Tween.stopAllByTarget(x);
        P.setPosition(0, -42, 0);
        P.setScale(0.72, 0.72, 1);
        x.opacity = 0;
        tween(P)
            .parallel(
                tween().to(
                    0.2,
                    {
                        position: new Vec3(0, 0, 0)
                    },
                    {
                        easing: 'cubicOut'
                    }
                ),
                tween()
                    .to(
                        0.16,
                        {
                            scale: new Vec3(1.08, 1.08, 1)
                        },
                        {
                            easing: 'backOut'
                        }
                    )
                    .to(
                        0.08,
                        {
                            scale: M
                        },
                        {
                            easing: 'sineOut'
                        }
                    )
            )
            .start();
        tween(x)
            .to(0.1, {
                opacity: 255
            })
            .delay(1.25)
            .to(
                0.25,
                {
                    opacity: 0
                },
                {
                    easing: 'sineIn'
                }
            )
            .call(function () {
                isValid(P, !0) && (P.active = !1);
            })
            .start();
    }
}
