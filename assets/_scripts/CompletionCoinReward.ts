/*uuid:0736964f-513c-4bfe-a68f-36cd04721fee,compressedUuid:07369ZPUTxL/qaPNs0Ech/u*/
import { Node, UITransform, Sprite, Vec3, tween } from 'cc';
/*generateKey:*/
export class CompletionCoinReward {
    root = void 0;
    constructor(e) {
        this.root = new Node('CompletionCoinReward');
        this.root.layer = e.layer;
        e.addChild(this.root);
    }
    play(e, t, s, l, u) {
        for (
            var c = this,
                h = 0,
                d = function () {
                    var d = new Node('CompletionCoin' + p);
                    c.root.addChild(d);
                    d.layer = c.root.layer;
                    d.setPosition(e);
                    d.setScale(0.82, 0.82, 1);
                    d.addComponent(UITransform).setContentSize(128, 128);
                    var f = d.addComponent(Sprite);
                    f.sizeMode = Sprite.SizeMode.CUSTOM;
                    f.spriteFrame = s;
                    var m = (p / 10) * Math.PI * 2 + 0.35 * Math.random();
                    var g = 65 + 75 * Math.random();
                    var v = new Vec3(e.x + Math.cos(m) * g, e.y + Math.sin(m) * g, 0);
                    tween(d)
                        .delay(0.035 * p)
                        .to(
                            0.22,
                            {
                                position: v,
                                scale: new Vec3(1, 1, 1)
                            },
                            {
                                easing: 'backOut'
                            }
                        )
                        .delay(0.08)
                        .to(
                            0.62,
                            {
                                position: t,
                                scale: new Vec3(0.48, 0.48, 1)
                            },
                            {
                                easing: 'quadIn'
                            }
                        )
                        .call(function () {
                            d.destroy();
                            1 === (h += 1) && l();
                            10 === h && u();
                        })
                        .start();
                },
                p = 0;
            p < 10;
            p += 1
        ) {
            d();
        }
    }
    destroy() {
        this.root.destroy();
    }
}
