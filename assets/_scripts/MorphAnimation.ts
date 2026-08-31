/*uuid:c0afe0b3-89e9-485d-a204-9d849c59ffd9,compressedUuid:c0afeCzielIXaIEnYScWf/Z*/
var p = [
    [36.81547, -37.214, -10.099],
    [34.788574, -34.91378, -10.157787],
    [32.7262, -32.6753, -10.325103],
    [30.642918, -30.48835, -10.587379],
    [28.551476, -28.345295, -10.93105],
    [26.463465, -26.240261, -11.342542],
    [24.389896, -24.168612, -11.808294],
    [22.34158, -22.126617, -12.314731],
    [20.32953, -20.111225, -12.848293],
    [18.36538, -18.119888, -13.395403],
    [16.461754, -16.150452, -13.942501],
    [14.632884, -14.201033, -14.476013],
    [12.895264, -12.270047, -14.982374],
    [11.26856, -10.356006, -15.448016],
    [9.777009, -8.457581, -15.859367],
    [8.451506, -6.5733933, -16.202866],
    [7.308317, -4.8833685, -16.549057],
    [6.314909, -3.5195858, -16.96325],
    [5.4440227, -2.4231236, -17.427786],
    [4.6760087, -1.5489187, -17.92856],
    [3.9961414, -0.8613831, -18.453732],
    [3.3930821, -0.3316878, -18.992916],
    [2.8578672, 0.06410742, -19.536585],
    [2.383314, 0.34629977, -20.075552],
    [1.9635391, 0.5324554, -20.600613],
    [1.5936954, 0.6380825, -21.102057],
    [1.2697287, 0.67713654, -21.569248],
    [0.9882389, 0.66242456, -21.98999],
    [0.7463534, 0.6059376, -22.349684],
    [0.54164004, 0.5191308, -22.630077],
    [0.3720402, 0.41318333, -22.807259],
    [0.23582649, 0.29924142, -22.848125],
    [0.13155994, 0.18866923, -22.703701],
    [0.058069866, 0.09331471, -22.29483],
    [0.014438505, 0.025821354, -21.475534],
    [0, 0, -19.907],
    [0, 0, -16.32248],
    [0, 0, -9.194335],
    [0, 0, 0.6940365],
    [0, 0, 12.533184],
    [0, 0, 25.494831],
    [0, 0, 38.737865],
    [0, 0, 51.41651],
    [0, 0, 62.687172],
    [0, 0, 71.71593],
    [0, 0, 77.685974],
    [0, 0, 79.80385],
    [0, 0, 77.306]
];
var f = [
    0, 0.007912264, 0.0164214, 0.025539704, 0.035265315, 0.045576833, 0.05642745, 0.06774043, 0.07940723, 0.091290295,
    0.10323118, 0.11506367, 0.12662864, 0.13778754, 0.14843126, 0.1584836, 0.1678995, 0.17666039, 0.18476821, 0.1922395,
    0.19910038, 0.20538247, 0.2111201, 0.21634829, 0.2211014, 0.22541234, 0.22931212, 0.23282963, 0.23599163, 0.2388227,
    0.24134547, 0.24358061, 0.24554703, 0.24726206, 0.24874154, 0.25
];
function g(e) {
    return Number.isFinite(e) ? Math.max(0, e) : 0;
}
function v(e) {
    var t = Math.max(0, Math.min(1, e));
    return t * t * (3 - 2 * t);
}
function y(e, t, i) {
    return e + (t - e) * i;
}
export function sampleBlasterDestructionJump(e) {
    var t = Math.min(1, g(e) / BLASTER_DESTRUCTION_SHRINK_END_SECONDS);
    return 4 * t * (1 - t);
}
export function sampleBlasterDestructionRotation(e) {
    return v(Math.min(1, g(e) / BLASTER_DESTRUCTION_SHRINK_END_SECONDS));
}
export function sampleBlasterDestructionScale(e) {
    var t = g(e);
    return t <= BLASTER_DESTRUCTION_PEAK_SECONDS
        ? 1 + 0.2 * v(t / BLASTER_DESTRUCTION_PEAK_SECONDS)
        : t <= BLASTER_DESTRUCTION_HOLD_SECONDS
          ? 1.2
          : t <= BLASTER_DESTRUCTION_SHRINK_END_SECONDS
            ? 1.2 *
              (1 -
                  v(
                      (t - BLASTER_DESTRUCTION_HOLD_SECONDS) /
                          (BLASTER_DESTRUCTION_SHRINK_END_SECONDS - BLASTER_DESTRUCTION_HOLD_SECONDS)
                  ))
            : 0;
}
function m(e) {
    var t = g(e);
    if (t >= BLASTER_SHOOT_MORPH_DURATION_SECONDS) {
        return BLASTER_IDLE_MORPH_WEIGHTS;
    }
    if (t <= BLASTER_PREP_PEAK_SECONDS) {
        return [0, (BLASTER_PREP_MORPH_PEAK_WEIGHT * t) / BLASTER_PREP_PEAK_SECONDS, 0, 0];
    }
    if (t <= BLASTER_SHOOT_PEAK_SECONDS) {
        var s = (t - BLASTER_PREP_PEAK_SECONDS) / (BLASTER_SHOOT_PEAK_SECONDS - BLASTER_PREP_PEAK_SECONDS);
        return [BLASTER_SHOOT_MORPH_PEAK_WEIGHT * s, BLASTER_PREP_MORPH_PEAK_WEIGHT * (1 - s), 0, 0];
    }
    return [
        BLASTER_SHOOT_MORPH_PEAK_WEIGHT *
            (1 -
                (t - BLASTER_SHOOT_PEAK_SECONDS) / (BLASTER_SHOOT_MORPH_DURATION_SECONDS - BLASTER_SHOOT_PEAK_SECONDS)),
        0,
        0,
        0
    ];
}
export const sampleBlasterShootMorphWeights = m;
export function sampleGiftWrapperDestroyMorphWeight(e, t) {
    if (!Number.isFinite(t) || t <= 0) {
        return 0.01;
    }
    var i = Math.min(1, g(e) / t);
    return 0.01 * (1 - (1 - i) * (1 - i));
}
export function sampleHammerHitPose(e) {
    var t = Math.min(p.length - 1, 60 * g(e));
    var i = Math.floor(t);
    var n = Math.min(i + 1, p.length - 1);
    var r = t - i;
    var a = p[i];
    var o = p[n];
    var s = Math.min(i, f.length - 1);
    var l = Math.min(s + 1, f.length - 1);
    return {
        position: {
            x: 0,
            y: y(f[s], f[l], r),
            z: 0
        },
        euler: {
            x: y(a[0], o[0], r),
            y: y(a[1], o[1], r),
            z: y(a[2], o[2], r)
        }
    };
}
export function sampleMegaBlasterMuzzleOffset(e) {
    var t = m(e);
    var i = t[0];
    var r = t[1];
    return (i / BLASTER_SHOOT_MORPH_PEAK_WEIGHT) * 0.12 - (r / BLASTER_PREP_MORPH_PEAK_WEIGHT) * 0.02;
}
export function sampleScissorsCutPose(e) {
    var t = (g(e) % SCISSORS_CUT_ANIMATION_SECONDS) / SCISSORS_CUT_ANIMATION_SECONDS;
    var i = Math.sin(t * Math.PI);
    var n = Math.abs(i) <= 1e-12 ? 0 : i;
    return 0 === n
        ? {
              leftAngle: 0,
              rightAngle: 0,
              leftPosition: {
                  x: 0,
                  y: 0,
                  z: 0
              }
          }
        : {
              leftAngle: 16.66 * n,
              rightAngle: -16.08 * n,
              leftPosition: {
                  x: 0,
                  y: 0.00982 * n,
                  z: -0.03006 * n
              }
          };
}
export function sampleScissorsIdlePose(e) {
    var t = (g(e) / SCISSORS_IDLE_ANIMATION_SECONDS) * Math.PI * 2;
    var i = Math.sin(t);
    return {
        position: {
            x: 0,
            y: 0.25,
            z: 0
        },
        euler: {
            x: 9.267 - 1.66 * i,
            y: 8.1 * i - 32.098,
            z: 1.2 * i - 78.225
        }
    };
}
export const BLASTER_PREP_PEAK_SECONDS = 1 / 60;
export const BLASTER_PREP_MORPH_PEAK_WEIGHT = 1.2;
export const BLASTER_SHOOT_PEAK_SECONDS = 0.05;
export const BLASTER_SHOOT_MORPH_PEAK_WEIGHT = 2;
export const BLASTER_SHOOT_MORPH_DURATION_SECONDS = 0.1;
export const BLASTER_DESTRUCTION_PEAK_SECONDS = 1 / 12;
export const BLASTER_DESTRUCTION_HOLD_SECONDS = 0.14;
export const BLASTER_DESTRUCTION_SHRINK_END_SECONDS = 0.29;
export const BLASTER_DESTRUCTION_DURATION_SECONDS = 0.31;
export const BLASTER_DESTRUCTION_PARTICLE_SECONDS = 0.27;
export const SCISSORS_IDLE_ANIMATION_SECONDS = 13 / 6;
export const SCISSORS_CUT_ANIMATION_SECONDS = 5 / 12;
export const HAMMER_HIT_ANIMATION_SECONDS = 47 / 60;
export const BLASTER_IDLE_MORPH_WEIGHTS = [0, 0, 0, 0];
