/*uuid:6f5713a3-0b0d-479e-a0cc-86ba841b7203,compressedUuid:6f571OjCw1HnqDMhrqEG3ID*/
import { parseVec3 } from './VecTypes';
import { BlasterType, parseBlasterType } from './BlasterType';
import { parseColorType } from './ColorType';
var l = new Set(['LargeCube', 'IceWrapper', 'GiftWrapper', 'Playpen', 'ShrinkingCover', 'ColorBox']);
var u = new Set([
    BlasterType.Normal,
    BlasterType.Key,
    BlasterType.Lock,
    BlasterType.Scissors,
    BlasterType.Generator,
    BlasterType.Hammer,
    BlasterType.Propeller
]);
var c = [
    ['LargeVoxelData', 'LargeCube'],
    ['IceWrapperData', 'IceWrapper'],
    ['GiftWrapperData', 'GiftWrapper'],
    ['PlaypenData', 'Playpen'],
    ['ShrinkingCoverData', 'ShrinkingCover'],
    ['ColorBoxData', 'ColorBox']
];
function h(e) {
    return Array.isArray(e)
        ? e.map(function (e) {
              var t;
              var i;
              var n;
              var a;
              var o = e;
              var l = null != (t = o.voxels) ? t : o.VoxelPositions;
              return {
                  depth: Number(null != (i = null != (n = o.layerIndex) ? n : o.depth) ? i : 0),
                  colorType: parseColorType(null != (a = o.color) ? a : o.colorType),
                  voxelPositions: Array.isArray(l)
                      ? l.map(function (e) {
                            return parseVec3(e);
                        })
                      : []
              };
          })
        : [];
}
function d(e) {
    return c.flatMap(function (i) {
        var n = i[0];
        var r = i[1];
        var a = e[n];
        return Array.isArray(a)
            ? a.map(function (e) {
                  return Object.assign({}, S(e), {
                      type: r
                  });
              })
            : [];
    });
}
function p(e) {
    return Array.isArray(e)
        ? e.map(function (e) {
              var t;
              var i;
              var n;
              var a;
              var o;
              var u;
              var c = S(e);
              var h = S(null != (t = c.boundingBox) ? t : c.Bounds);
              var d = parseVec3(h.m_Extent);
              var p =
                  void 0 === h.size
                      ? {
                            x: 2 * d.x,
                            y: 2 * d.y,
                            z: 2 * d.z
                        }
                      : parseVec3(h.size);
              var m = null != (i = c.center) ? i : h.m_Center;
              var g = null != (n = c.voxels) ? n : c.InnerVoxelPositions;
              var v = (function (e) {
                  var t = String(null != e ? e : 'Unknown');
                  if (!l.has(t)) {
                      throw new Error('Unsupported special object type: ' + String(null != e ? e : 'Unknown'));
                  }
                  return t;
              })(c.type);
              return {
                  type: v,
                  colorType: parseColorType(null != (a = c.color) ? a : c.colorType),
                  hp: Number(null != (o = c.hp) ? o : 'GiftWrapper' === v ? 4 : 1),
                  center: parseVec3(m),
                  position: parseVec3(null != (u = c.position) ? u : m),
                  size: p,
                  voxelPositions: Array.isArray(g)
                      ? g.map(function (e) {
                            return parseVec3(e);
                        })
                      : [],
                  screwColors: Array.isArray(c.screwColors) ? c.screwColors.map(parseColorType) : [],
                  hpTexts: f(c.hpTexts),
                  raw: c
              };
          })
        : [];
}
function f(e) {
    return Array.isArray(e)
        ? e.map(function (e) {
              var t = e;
              return {
                  position: parseVec3(t.position),
                  direction: parseVec3(t.direction),
                  up: parseVec3(t.up)
              };
          })
        : [];
}
function m(e) {
    var t = e;
    return (Array.isArray(t) ? t : Array.isArray(null == t ? void 0 : t.columns) ? t.columns : []).map(function (e) {
        return Array.isArray(e) ? e.map(v) : [];
    });
}
function g(e, t) {
    var i = S(t);
    var n = Array.isArray(i.RefIds) ? i.RefIds : [];
    var r = new Map();
    n.forEach(function (e) {
        var t = S(e);
        var i = Number(t.rid);
        Number.isFinite(i) && r.set(i, S(t.data));
    });
    return (Array.isArray(e) ? e : []).map(function (e) {
        var t = S(e);
        return (Array.isArray(t.Placeables) ? t.Placeables : []).map(function (e) {
            return (function e(t, i, n) {
                var r;
                var a;
                var l;
                var c;
                var h = i.get(t);
                if (!h) {
                    throw new Error('Blaster reference rid ' + t + ' is missing');
                }
                if (n.has(t)) {
                    throw new Error('Inner blaster reference cycle at rid ' + t);
                }
                var d;
                var p;
                var f = parseBlasterType(null != (r = h.Type) ? r : h.type);
                if (!u.has(f)) {
                    throw new Error(
                        'Unsupported blaster type: ' + String(null != (d = null != (p = h.Type) ? p : h.type) ? d : f)
                    );
                }
                var m = new Set(n).add(t);
                var g = function (e) {
                    var t;
                    var n = i.get(e);
                    if (!n) {
                        throw new Error('Blaster reference rid ' + e + ' is missing');
                    }
                    return Number(null != (t = n.id) ? t : e);
                };
                var v = function (e) {
                    return Array.isArray(e)
                        ? e
                              .map(function (e) {
                                  return Number(S(e).rid);
                              })
                              .filter(Number.isFinite)
                        : [];
                };
                return {
                    id: Number(null != (a = h.id) ? a : t),
                    type: f,
                    color: parseColorType(h.color),
                    secondaryColor: parseColorType(h.secondaryColor),
                    bulletCount: Number(null != (l = h.bulletCount) ? l : 0),
                    isHidden: b(h.isHidden),
                    iceHp: Number(null != (c = h.iceHp) ? c : 0),
                    isPilot: b(h.isPilot),
                    isChained: b(h.isChained),
                    connectedBlasterIds: v(h.ConnectedBlasters).map(g),
                    chainedBlasterIds: v(h.ChainedBlasters).map(g),
                    innerBlasters: v(h.InnerBlasters).map(function (t) {
                        return e(t, i, m);
                    })
                };
            })(Number(S(e).rid), r, new Set());
        });
    });
}
function v(e) {
    var t;
    var i;
    var n;
    var r;
    var a = e;
    var l = parseBlasterType(a.type);
    if (!u.has(l)) {
        throw new Error('Unsupported blaster type: ' + String(null != (r = a.type) ? r : l));
    }
    return {
        id: Number(null != (t = a.id) ? t : 0),
        type: l,
        color: parseColorType(a.color),
        secondaryColor: parseColorType(a.secondaryColor),
        bulletCount: Number(null != (i = a.bulletCount) ? i : 0),
        isHidden: b(a.isHidden),
        iceHp: Number(null != (n = a.iceHp) ? n : 0),
        isPilot: b(a.isPilot),
        isChained: b(a.isChained),
        connectedBlasterIds: Array.isArray(a.connectedBlasterIds) ? a.connectedBlasterIds.map(Number) : [],
        chainedBlasterIds: Array.isArray(a.chainedBlasterIds) ? a.chainedBlasterIds.map(Number) : [],
        innerBlasters: Array.isArray(a.innerBlasters) ? a.innerBlasters.map(v) : []
    };
}
function y(e) {
    var t;
    return 'number' == typeof e
        ? null != (t = ['Normal', 'Hard', 'VeryHard'][e])
            ? t
            : String(e)
        : String(null != e ? e : 'Normal');
}
function b(e) {
    return !0 === e || 1 === e || '1' === e || 'true' === e || 'True' === e;
}
function S(e) {
    return 'object' == typeof e && null !== e ? e : {};
}
export function parseLevelData(e) {
    var t;
    var i;
    var n;
    var a;
    var o;
    var s;
    var l = JSON.parse(e);
    return {
        dockCount: Number(null != (t = l.dockCount) ? t : 6),
        difficulty: y(l.difficulty),
        shouldLoop: b(l.shouldLoop),
        rootPosition: parseVec3(l.rootPosition),
        rootLocalEulerAngles: parseVec3(l.rootLocalEulerAngles),
        idleRotationAxisUp: parseVec3(
            null != (i = l.idleRotationAxisUp)
                ? i
                : {
                      x: 0,
                      y: 1,
                      z: 0
                  }
        ),
        idleRotationSpeedDegrees: Number(null != (n = l.idleRotationSpeedDegrees) ? n : 30),
        voxelizedObjectCenterPosition: parseVec3(l.voxelizedObjectCenterPosition),
        voxelizedObjectShadowPosition: parseVec3(l.voxelizedObjectShadowPosition),
        voxelizedObjectScale: Number(null != (a = l.voxelizedObjectScale) ? a : 1),
        layerData: h(null != (o = l.groups) ? o : l.LayerData),
        specialObjects: p(null != (s = l.specialObjects) ? s : d(l)),
        blasterData: void 0 === l.turrets ? g(l.serializedPlaceableColumn, l.references) : m(l.turrets)
    };
}
