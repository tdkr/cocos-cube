/*uuid:d21b5d58-999d-405a-b6ba-a44d676f74fc,compressedUuid:d21b51YmZ1AWra6pE1nb3T8*/
import { unityDirectionToCocos, unityQuaternionToCocos } from './SmokeSceneLayout';
var a = s(
    {
        x: 0,
        y: 0,
        z: 0
    },
    {
        x: 0,
        y: 0,
        z: 0,
        w: 1
    },
    {
        x: 1,
        y: 1,
        z: 1
    }
);
var o = l(
    {
        x: 0,
        y: 0,
        z: 0
    },
    {
        x: 0,
        y: 0,
        z: 0,
        w: 1
    },
    {
        x: -1,
        y: 1,
        z: 1
    }
);
function s(e, i, a) {
    return {
        position: unityDirectionToCocos(e),
        rotation: unityQuaternionToCocos(i),
        scale: Object.assign({}, a)
    };
}
function l(e, i?, n?) {
    void 0 === i &&
        (i = {
            x: 0,
            y: 0,
            z: 0,
            w: 1
        });
    void 0 === n &&
        (n = {
            x: 1,
            y: 1,
            z: 1
        });
    return {
        position: Object.assign({}, e),
        rotation: Object.assign({}, i),
        scale: Object.assign({}, n)
    };
}
function u(e, t, i?, n?) {
    void 0 === i && (i = a);
    void 0 === n && (n = !0);
    return {
        key: e,
        name: t,
        transform: i,
        active: n
    };
}
function c(e, t, i, n, r?, a?, o?) {
    void 0 === r && (r = 'opaque');
    void 0 === a && (a = 0.62);
    void 0 === o && (o = 0.24);
    return {
        color: {
            r: e,
            g: t,
            b: i,
            a: n
        },
        variant: r,
        roughness: a,
        specularIntensity: o
    };
}
/*generateKey:*/
export class COMPOSITE_PLACEABLE_VISUAL_PROFILES {
    static scissors = {
        model: s(
            {
                x: 0,
                y: 0,
                z: 0
            },
            {
                x: 0.23407201,
                y: -0.16483283,
                z: -0.5869475,
                w: 0.7573197
            },
            {
                x: 0.5124439,
                y: 0.5124438,
                z: 0.5124437
            }
        ),
        parts: [
            u(
                'scissorsLeft',
                'ScissorsLeft',
                s(
                    {
                        x: 0,
                        y: 0,
                        z: 0
                    },
                    {
                        x: 0,
                        y: 0,
                        z: 1,
                        w: -7.54979e-8
                    },
                    {
                        x: 1,
                        y: 1,
                        z: 1
                    }
                )
            ),
            u('scissorsMiddle', 'ScissorsMiddle'),
            u('scissorsRight', 'ScissorsRight')
        ]
    };
    static generator = {
        model: s(
            {
                x: 0,
                y: -0.4,
                z: 0
            },
            {
                x: 0,
                y: 0,
                z: 0,
                w: 1
            },
            {
                x: 1,
                y: 1,
                z: 1
            }
        ),
        parts: [
            u(
                'generator',
                'GeneratorBody',
                s(
                    {
                        x: 0,
                        y: 0,
                        z: 0.128
                    },
                    {
                        x: 0,
                        y: 0,
                        z: 0,
                        w: 1
                    },
                    {
                        x: 0.91,
                        y: 1.05,
                        z: 0.84
                    }
                )
            )
        ]
    };
    static hammer = {
        model: s(
            {
                x: 0.1,
                y: 0,
                z: -0.249
            },
            {
                x: 0.32838494,
                y: -0.27449813,
                z: 0.022560185,
                w: 0.9034961
            },
            {
                x: 1,
                y: 1,
                z: 1
            }
        ),
        parts: [u('hammer', 'HammerBody')]
    };
    static pilot = {
        model: a,
        parts: [
            u('blaster', 'PilotBlasterBody'),
            u(
                'pilot',
                'PilotShooter',
                s(
                    {
                        x: 0,
                        y: 0.64873,
                        z: 0
                    },
                    {
                        x: -3.774895e-8,
                        y: 0,
                        z: 0,
                        w: 1
                    },
                    {
                        x: 1,
                        y: 1,
                        z: 1
                    }
                )
            ),
            u(
                'pilotPropeller',
                'PilotPropeller',
                s(
                    {
                        x: 0,
                        y: 0.64873,
                        z: 0
                    },
                    {
                        x: -3.774895e-8,
                        y: 0,
                        z: 0,
                        w: 1
                    },
                    {
                        x: 1,
                        y: 1,
                        z: 1
                    }
                )
            )
        ]
    };
    static propeller = {
        model: s(
            {
                x: 0,
                y: 0,
                z: 0
            },
            {
                x: 0.10002743,
                y: 0.32721362,
                z: 0.1352246,
                w: 0.9298603
            },
            {
                x: 1,
                y: 1,
                z: 1
            }
        ),
        parts: [
            u('propeller', 'PropellerBody'),
            u(
                'propellerFan',
                'PropellerFan',
                s(
                    {
                        x: 4.94563e-7,
                        y: 0.52842146,
                        z: 5.563193e-8
                    },
                    {
                        x: 0,
                        y: 0,
                        z: 0,
                        w: 1
                    },
                    {
                        x: 1,
                        y: 1,
                        z: 1
                    }
                )
            ),
            u(
                'propellerCircle',
                'PropellerCircle',
                s(
                    {
                        x: 0.0001050877,
                        y: 0.52379334,
                        z: 5.2844488e-8
                    },
                    {
                        x: 0,
                        y: 0,
                        z: 0,
                        w: 1
                    },
                    {
                        x: 1.0138963,
                        y: 1.0138963,
                        z: 1.0138963
                    }
                )
            )
        ]
    };
}
/*generateKey:*/
export const GENERATOR_EXPOSED_BLASTER_TRANSFORM = l(
    {
        x: 0,
        y: 0,
        z: 0
    },
    {
        x: 0,
        y: 0,
        z: 0,
        w: 1
    },
    {
        x: 1,
        y: 1,
        z: 1
    }
);
/*generateKey:*/
export class GIFT_WRAPPER_VISUAL_PROFILE {
    static model = s(
        {
            x: 0,
            y: 0,
            z: 0
        },
        {
            x: 0.7071068,
            y: 0,
            z: 0,
            w: -0.7071068
        },
        {
            x: 1,
            y: 1,
            z: 1
        }
    );
    static parts = [
        u('giftWrapper', 'GiftWrapperVisual'),
        u('giftCut0', 'GiftCutVisual', o),
        u('giftCut1', 'GiftCutVisual', o, !1),
        u('giftCut2', 'GiftCutVisual', o, !1),
        u('giftCut3', 'GiftCutVisual', o, !1)
    ];
}
/*generateKey:*/
export class PLAYPEN_VISUAL_PROFILE {
    static model = s(
        {
            x: 0,
            y: 0,
            z: 1
        },
        {
            x: -0.7071068,
            y: 0,
            z: 0,
            w: 0.7071068
        },
        {
            x: 10,
            y: 10,
            z: 10
        }
    );
    static parts = [u('playpen', 'PlaypenVisual')];
}
export const PLAYPEN_SCREW_VISUAL_TRANSFORMS = [
    l({
        x: -0.0825835,
        y: 0.1012931,
        z: 0.0825834
    }),
    l({
        x: 0.0825834,
        y: 0.1012931,
        z: 0.0825834
    }),
    l({
        x: -0.0825835,
        y: 0.1012931,
        z: -0.0825835
    }),
    l({
        x: 0.0825835,
        y: 0.1012931,
        z: -0.0825835
    })
];
/*generateKey:*/
export const SHRINKING_COVER_VISUAL_TRANSFORM = l(
    {
        x: 0,
        y: 0,
        z: 0
    },
    {
        x: 0,
        y: 0,
        z: 0,
        w: 1
    },
    {
        x: 1,
        y: 1,
        z: 1
    }
);
/*generateKey:*/
export class CONNECTION_VISUAL_PROFILE {
    static mount = l({
        x: 0,
        y: 0.675,
        z: 0
    });
    static model = l(
        {
            x: 0,
            y: -0.675,
            z: 0
        },
        {
            x: 0,
            y: 0.7071068,
            z: 0,
            w: 0.7071068
        }
    );
    static lengthScale = 4.8251747960123;
}
/*generateKey:*/
export class CHAIN_VISUAL_PROFILE {
    static mount = l({
        x: 0,
        y: 0.675,
        z: 0
    });
    static link = l(
        {
            x: 0,
            y: 0,
            z: 0
        },
        {
            x: 0,
            y: -0.7071068,
            z: 0,
            w: 0.7071068
        },
        {
            x: 0.21,
            y: 0.21,
            z: 0.21
        }
    );
    static baseScale = 1.05;
    static spacing = 0.1;
    static startOffset = 0.09;
}
/*generateKey:*/
export class FIXED_VISUAL_MATERIAL_SLOTS {
    static slot = [c(0.1882, 0.2627, 0.3216, 1, 'opaque', 0.72, 0.12)];
    static key = [c(1, 0.8, 0.2275, 1, 'opaque', 0.36, 0.55)];
    static lock = [c(0.3216, 0.3765, 0.4627, 1, 'opaque', 0.58, 0.32)];
    static scissorsLeft = [
        c(0.56554824, 0.650262, 0.6698113, 1, 'opaque', 0.6, 0.2),
        c(0.16620687, 0.5037895, 0.7830189, 1)
    ];
    static scissorsMiddle = [c(0.16470589, 0.5019608, 0.78431374, 1)];
    static scissorsRight = [
        c(0.56554824, 0.650262, 0.6698113, 1, 'opaque', 0.6, 0.2),
        c(0.16620687, 0.5037895, 0.7830189, 1)
    ];
    static generator = [c(0.49043253, 0.6331807, 0.9716981, 1), c(0.41960788, 0.5647059, 1, 1)];
    static hammer = [
        c(0.7075472, 0.42873126, 0.16353686, 1, 'opaque', 0.72, 0.18),
        c(0.46070665, 0.6307294, 0.8207547, 1, 'opaque', 0.3, 0.65)
    ];
    static pilot = [c(1, 0.8785583, 0.7122642, 1, 'opaque', 0.52, 0.32)];
    static pilotPropeller = [c(0.7830189, 0.6212573, 0.40997687, 1, 'opaque', 0.48, 0.36)];
    static propeller = [
        c(0.18431371, 0.53777784, 1, 1),
        c(1, 0.7411765, 0.18431373, 1),
        c(0.8679245, 0.7173028, 0.4462442, 1)
    ];
    static propellerFan = [c(1, 0.7411765, 0.18431373, 1), c(0.8773585, 0.1448469, 0.16926393, 1)];
    static propellerCircle = [c(1, 0.7411765, 0.18431373, 1)];
    static propellerShadow = [c(0, 0, 0, 0.35, 'transparent')];
    static connection = [c(0.32, 0.38, 0.48, 1, 'opaque', 0.55, 0.28)];
    static connectionNode = [c(0.4, 0.48, 0.6, 1, 'opaque', 0.5, 0.32)];
    static chain = [c(0.5188679, 0.5188679, 0.5188679, 1, 'opaque', 0.36, 0.6)];
    static chainBase = [c(0.38, 0.4, 0.44, 1, 'opaque', 0.42, 0.48)];
    static giftWrapper = [
        c(0.271419, 0.6415094, 0.19668922, 1),
        c(0.9433962, 0.7579022, 0.50284797, 1),
        c(0.745283, 0.6473517, 0.059763268, 1)
    ];
    static giftCut0 = [
        c(0.8, 0.22153845, 0.27897438, 1, 'double-sided'),
        c(0.5943396, 0.030838378, 0.08794994, 1, 'double-sided')
    ];
    static giftCut1 = [
        c(0.8, 0.22153845, 0.27897438, 1, 'double-sided'),
        c(0.5943396, 0.030838378, 0.08794994, 1, 'double-sided')
    ];
    static giftCut2 = [
        c(0.8, 0.22153845, 0.27897438, 1, 'double-sided'),
        c(0.5943396, 0.030838378, 0.08794994, 1, 'double-sided')
    ];
    static giftCut3 = [
        c(0.8, 0.22153845, 0.27897438, 1, 'double-sided'),
        c(0.5943396, 0.030838378, 0.08794994, 1, 'double-sided')
    ];
    static playpen = [c(0.5896226, 0.698252, 1, 1), c(0.45545566, 0.5584282, 0.8396226, 1)];
    static shrinkingCover = [c(0.45, 0.58, 0.82, 1, 'opaque', 0.5, 0.28), c(0.68, 0.78, 0.96, 1, 'opaque', 0.38, 0.38)];
    static colorBoxScrew = [c(0.6037736, 0.6037736, 0.6037736, 1, 'opaque', 0.28, 0.7)];
    static iceShell = [c(0.24056602, 0.80925846, 1, 1, 'opaque', 0.22, 0.5)];
    static iceParticle = [c(0.5686, 0.8706, 1, 0.78, 'transparent', 0.22, 0.5)];
}
