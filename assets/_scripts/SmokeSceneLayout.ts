/*uuid:9109311f-cfd1-49cb-a253-dca90d41697d,compressedUuid:91093Efz9FJy6JT3KkNQWl9*/
import { ColorType } from './ColorType';
export const UNITY_GAMEPLAY_CAMERA_EULER_X = 65;
export const UNITY_GAMEPLAY_CAMERA_EULER_Z = 0;
export const UNITY_GAMEPLAY_CAMERA_ORTHOGRAPHIC_SIZE = 5;
export const GAMEPLAY_CAMERA_VERTICAL_FRAME_SHIFT = -0.8;
var s = {
    x: -0.7071067811865475,
    y: 0,
    z: 0,
    w: 0.7071067811865476
};
var d = [
    {
        x: 0,
        y: 0,
        z: 0
    },
    {
        x: 0,
        y: 90,
        z: 180
    },
    {
        x: 0,
        y: 180,
        z: 0
    },
    {
        x: 0,
        y: 270,
        z: 180
    }
].map(h);
function l(e) {
    return {
        x: p(-e.x),
        y: p(-e.y),
        z: p(e.z),
        w: p(e.w)
    };
}
function u(e) {
    t = (function (e) {
        var t = (e.x * Math.PI) / 360;
        var i = (e.y * Math.PI) / 360;
        var n = (e.z * Math.PI) / 360;
        var r = Math.sin(t);
        var a = Math.cos(t);
        var o = Math.sin(i);
        var s = Math.cos(i);
        var l = Math.sin(n);
        var u = Math.cos(n);
        return {
            x: p(r * s * u + a * o * l),
            y: p(a * o * u - r * s * l),
            z: p(a * s * l + r * o * u),
            w: p(a * s * u - r * o * l)
        };
    })(e);
    i = s;
    return {
        x: p(t.w * i.x + t.x * i.w + t.y * i.z - t.z * i.y),
        y: p(t.w * i.y - t.x * i.z + t.y * i.w + t.z * i.x),
        z: p(t.w * i.z + t.x * i.y - t.y * i.x + t.z * i.w),
        w: p(t.w * i.w - t.x * i.x - t.y * i.y - t.z * i.z)
    };
    var t;
    var i;
}
function c(e) {
    var t = (e.x * Math.PI) / 360;
    var i = (e.y * Math.PI) / 360;
    var n = (e.z * Math.PI) / 360;
    var r = Math.sin(t);
    var a = Math.cos(t);
    var o = Math.sin(i);
    var s = Math.cos(i);
    var l = Math.sin(n);
    var u = Math.cos(n);
    var c = o * a * u - r * l * s;
    var h = l * a * s - r * o * u;
    var d = a * s * u + o * l * r;
    return {
        x: p(r * s * u + o * l * a),
        y: p(c),
        z: p(h),
        w: p(d)
    };
}
function h(e) {
    return l(c(e));
}
function p(e) {
    return f(e);
}
function f(e) {
    return Object.is(e, -0) ? 0 : e;
}
function m() {
    return {
        x: 0,
        y: -4 + GAMEPLAY_CAMERA_VERTICAL_FRAME_SHIFT,
        z: 2.25
    };
}
function g(e, t, i, n?) {
    void 0 === n && (n = 1);
    return {
        r: e,
        g: t,
        b: i,
        a: n
    };
}
export function blasterQueuePosition(e, t, i) {
    var n = -((-0.8 * (Math.max(1, i) - 1)) / 2 + 0.8 * e);
    return {
        x: Object.is(n, -0) ? 0 : n,
        y: 1.25 + 0.52 * t,
        z: t * (-0.82 - 0.3) - 4.5
    };
}
export function colorTypeToRgba(e) {
    switch (e) {
        case ColorType.Red:
            return g(0.95, 0.2, 0.18);
        case ColorType.Blue:
            return g(0.2, 0.55, 1);
        case ColorType.Yellow:
            return g(1, 0.82, 0.14);
        case ColorType.Green:
            return g(0.25, 0.72, 0.32);
        case ColorType.Orange:
            return g(1, 0.48, 0.12);
        case ColorType.Purple:
            return g(0.55, 0.28, 0.86);
        case ColorType.Pink:
            return g(1, 0.45, 0.7);
        case ColorType.Black:
            return g(0.08, 0.08, 0.09);
        case ColorType.White:
            return g(0.94, 0.94, 0.9);
        case ColorType.Gray:
        case ColorType.DarkGray:
            return g(0.42, 0.43, 0.45);
        default:
            return g(0.75, 0.78, 0.82);
    }
}
export function dockPosition(e, t) {
    var i = -((-0.7 * (Math.max(1, t) - 1)) / 2 + 0.7 * e);
    return {
        x: Object.is(i, -0) ? 0 : i,
        y: 0.1,
        z: -3.126
    };
}
export const gameplayCameraLookTarget = m;
export function gameplayCameraPose() {
    return {
        position: {
            x: 0,
            y: 8.61 + GAMEPLAY_CAMERA_VERTICAL_FRAME_SHIFT,
            z: -5.1
        },
        lookTarget: m(),
        lookUp: {
            x: 0,
            y: 1,
            z: 0
        },
        orthographicSize: UNITY_GAMEPLAY_CAMERA_ORTHOGRAPHIC_SIZE,
        fov: 30
    };
}
export function gameplayStatusText(e, t) {
    return 'Targets ' + e + ' | Cannons ' + t;
}
export const levelObjectRootRotation = u;
export function levelObjectRootTransform(e, t) {
    return {
        position: e,
        rotation: u(t)
    };
}
export function levelObjectRuntimeRootRotation(e) {
    return u({
        x: e.x,
        y: e.y + 180,
        z: e.z
    });
}
export function levelObjectScale() {
    return {
        x: VOXELIZED_OBJECT_SCALE_MULTIPLIER,
        y: VOXELIZED_OBJECT_SCALE_MULTIPLIER,
        z: VOXELIZED_OBJECT_SCALE_MULTIPLIER
    };
}
export function randomUnityVoxelRotation(e?) {
    void 0 === e && (e = Math.random);
    var i = Math.min(Math.floor(e() * d.length), d.length - 1);
    return Object.assign({}, d[i]);
}
export function targetScaleForKind(e) {
    return 'Voxel' === e
        ? {
              x: 1,
              y: 1,
              z: 1
          }
        : {
              x: 1.25,
              y: 1.25,
              z: 1.25
          };
}
export function unityDirectionToCocos(e) {
    return {
        x: f(e.x),
        y: f(e.y),
        z: f(-e.z)
    };
}
export const unityQuaternionFromEuler = c;
export const unityQuaternionToCocos = l;
export const unityVoxelRotationFromEuler = h;
export function voxelCentroid(e, i?) {
    void 0 === i &&
        (i = {
            x: 0,
            y: 0,
            z: 0
        });
    if (0 === e.length) {
        return Object.assign({}, i);
    }
    var n = e.reduce(
        function (e, t) {
            return {
                x: e.x + t.x,
                y: e.y + t.y,
                z: e.z + t.z
            };
        },
        {
            x: 0,
            y: 0,
            z: 0
        }
    );
    return {
        x: n.x / e.length,
        y: n.y / e.length,
        z: n.z / e.length
    };
}
export function voxelToWorld(e) {
    return {
        x: e.x,
        y: e.y,
        z: e.z
    };
}
export const VOXELIZED_OBJECT_SCALE_MULTIPLIER = 0.23;
export const IDLE_ROTATION_SPEED_DEGREES = 30;
/*generateKey:*/
export class IDLE_ROTATION_AXIS_UP {
    static x = 0;
    static y = 1;
    static z = 0;
}
export const VALID_VOXEL_ROTATION_PARAMETER_IDS = [1, 7, 9, 15];
