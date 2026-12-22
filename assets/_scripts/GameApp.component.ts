/*uuid:4f1802f8-5f3b-4f72-95e7-663d220c9ec1,compressedUuid:4f180L4XztPcpXnZj0iDJ7B*/
import { regeneratorRuntime } from './shared.utils';
import { asyncToGenerator, createForOfIteratorHelperLoose, createClass, assertThisInitialized } from './shared.utils';
import {
    _decorator,
    Vec3,
    Vec4,
    Quat,
    Prefab,
    geometry,
    Color,
    director,
    UITransform,
    Sprite,
    Director,
    game,
    sys,
    screen,
    input,
    Input,
    view,
    resources,
    JsonAsset,
    assetManager,
    Texture2D,
    EffectAsset,
    SpriteFrame,
    Node,
    Camera,
    Layers,
    DirectionalLight,
    Canvas,
    instantiate,
    Graphics,
    MeshRenderer,
    gfx,
    utils,
    isValid,
    Tween,
    tween,
    Material,
    Label,
    Mesh,
    SkeletalAnimation,
    sp,
    UIOpacity,
    Component,
    RenderTexture,
    CCString
} from 'cc';
import { BUILD } from 'cc/env';
import { UI_DESIGN_WIDTH, UI_DESIGN_HEIGHT } from './UiDesign';
import { BlasterType } from './BlasterType';
import { ColorType } from './ColorType';
import { GAME_ECONOMY_CONFIG } from './GameEconomyConfig';
import { vec3Key } from './VecTypes';
import { computeProjectedSizeTargetScale, cameraScreenToVisibleCoordinate } from './ViewportFit';
import { parseLevelData } from './LevelDataParser';
import { GridBlocker } from './GridBlocker';
import { ObjectManager } from './ObjectManager';
import { isVacuumTargetSelectable, findVacuumTargets } from './GameplayBoosterLogic';
import {
    BLASTER_IDLE_MORPH_WEIGHTS,
    sampleGiftWrapperDestroyMorphWeight,
    sampleHammerHitPose,
    BLASTER_SHOOT_MORPH_DURATION_SECONDS,
    sampleBlasterShootMorphWeights,
    sampleMegaBlasterMuzzleOffset,
    BLASTER_DESTRUCTION_DURATION_SECONDS,
    BLASTER_DESTRUCTION_PARTICLE_SECONDS,
    sampleScissorsIdlePose,
    sampleScissorsCutPose,
    sampleBlasterDestructionScale,
    sampleBlasterDestructionJump,
    sampleBlasterDestructionRotation
} from './MorphAnimation';
import {
    ShrinkingCoverTarget,
    LargeCubeTarget,
    ScrewTarget,
    IceWrapperBlocker,
    GiftWrapperBlocker,
    PlaypenBlocker,
    ColorBoxBlocker
} from './SpecialObjectMechanics';
import { WallBlocker } from './WallBlocker';
import { BlasterController } from './BlasterController';
import { KeyPlaceable, LockPlaceable } from './Placeable';
import {
    PlaceableManager,
    CHAIN_BREAK_DURATION_SECONDS,
    KEY_MOVE_DURATION_SECONDS,
    KEY_UNLOCK_DURATION_SECONDS,
    LOCK_REMOVE_DELAY_SECONDS
} from './PlaceableManager';
import { DockManager } from './DockManager';
import { prepareGridVisibility, computePreparedGridVisibility } from './GridVisibility';
import { writeStableVoxelIndexSegments } from './VoxelBatchIndices';
import { createRoundedBoxGeometry } from './RoundedBoxMesh';
import { isCompleteVoxelBox, createVoxelSurfaceGeometry } from './VoxelSurfaceMesh';
import { ScissorsMechanic, GeneratorMechanic, HammerMechanic, PropellerMechanic, PilotMechanic } from './index2';
import {
    levelDataIndexForProgress,
    levelResourcePathForIndex,
    shouldLoadLevelRemotely,
    levelRemoteUrlForIndex,
    shouldUseRemoteLevelData,
    nextLevelIndex,
    getAvailableLevelCount
} from './LevelPath';
import { LevelStateManager } from './LevelStateManager';
import { resolveRemovedBlasterTargets } from './ReviveTargetResolver';
import { adService, interstitialAdService } from './AdServiceRuntime';
import { initializeRemoteLevelManifest } from './RemoteLevelManifest';
import { gameAudio } from './GameAudio';
import { PlatformService } from './PlatformService';
import { MemoryStorage, SaveService, STAMINA_VIDEO_REWARD, PASS_ABTEST_UPGRADE_EXPERIENCE } from './SaveService';
import {
    HOME_ROUTE_KEY,
    HOME_ROUTE_TOAST_KEY,
    prepareCloudPlayerStorage,
    requestPlayerDataReset
} from './PlayerDataStorage';
import { SettingsState } from './SettingsState';
import { isAutoPlayEnabled } from './AutoPlayState';
import { initializeSdk } from './SDKInit';
import { ProjectConfig } from './ProjectConfig';
import { PS } from './PS';
import { loadStartupBundle, STARTUP_BUNDLES } from './StartupBundleLoader';
import {
    IDLE_ROTATION_SPEED_DEGREES,
    unityDirectionToCocos,
    levelObjectRootTransform,
    voxelCentroid,
    levelObjectRuntimeRootRotation,
    randomUnityVoxelRotation,
    targetScaleForKind,
    voxelToWorld,
    blasterQueuePosition,
    levelObjectScale,
    gameplayCameraPose,
    dockPosition
} from './SmokeSceneLayout';
import { getUnityVoxelColor } from './VoxelColorPalette';
import { getUnityBlasterPalette } from './BlasterColorPalette';
import {
    SHRINKING_COVER_VISUAL_TRANSFORM,
    PLAYPEN_SCREW_VISUAL_TRANSFORMS,
    GIFT_WRAPPER_VISUAL_PROFILE,
    PLAYPEN_VISUAL_PROFILE,
    COMPOSITE_PLACEABLE_VISUAL_PROFILES,
    GENERATOR_EXPOSED_BLASTER_TRANSFORM,
    FIXED_VISUAL_MATERIAL_SLOTS,
    CONNECTION_VISUAL_PROFILE,
    CHAIN_VISUAL_PROFILE
} from './GameplayVisualProfiles';
import {
    DIFFICULTY_SURGE_LEVEL,
    GameUiController,
    GAMEPLAY_GUIDE_LABEL_LAYER,
    FIRST_LEVEL_TUTORIAL_CONTENT_LAYER
} from './GameUiController';
import { showGlobalToast } from './GlobalToast';
import { playPopupOpenAnimation } from './PopupOpenAnimation';
import { RewardReceivedPopupController } from './RewardReceivedPopupController';
import { ManagedSpineEffect, ensureSpineWasmLoaded } from './ManagedSpineEffect';
import { applyLatinFont } from './LatinFont';
import { applyBlasterNumberFont } from './BlasterNumberFont';
import { StaminaRecoveryPopupController } from './StaminaRecoveryPopupController';
import { DEFAULT_GAMEPLAY_VISUAL_TUNING, computeGameUiLayout } from './GameUiLayout';
import { computeSafeInsets } from './SafeAreaLayout';
import { getGameplayUnlockForLevel } from './GameplayUnlockProgress';
var Ki = ['magnet', 'magicWand', 'vacuum'];
var Yi = {
    magnet: 'sprite/prop1/spriteFrame',
    magicWand: 'sprite/prop2/spriteFrame',
    vacuum: 'sprite/prop3/spriteFrame'
};
var Ji = 1 << 20;
var Qi = [
    'simulation',
    'motionVisibility',
    'shooting',
    'bulletMotion',
    'fragmentMotion',
    'graphicsEffects',
    'fragmentTrailGraphics',
    'bulletGraphics',
    'otherGraphics',
    'labels',
    'specialVisuals',
    'specialObjectVisuals',
    'voxelBatchFlush',
    'targetVisibility',
    'reviveCompensation',
    'relationships',
    'state',
    'bulletTrailGraphics',
    'bulletBodyGraphics',
    'cameraVisibility',
    'landingSmokeGraphics',
    'bulletImpactGraphics',
    'blasterDeathGraphics',
    'megaMergeGraphics',
    'blasterLabels',
    'blasterShadows',
    'worldLabels'
];
var Xi = [
    'voxel',
    'bombVoxel',
    'slot',
    'blaster',
    'blasterStatic',
    'blasterRear',
    'megaBlaster',
    'cannonBullet',
    'key',
    'lock',
    'lockHandle',
    'scissorsLeft',
    'scissorsMiddle',
    'scissorsRight',
    'generator',
    'hammer',
    'pilot',
    'pilotPropeller',
    'propeller',
    'propellerFan',
    'propellerCircle',
    'propellerShadow',
    'connection',
    'connectionNode',
    'chain',
    'chainBase',
    'giftWrapper',
    'ribbon',
    'giftCut0',
    'giftCut1',
    'giftCut2',
    'giftCut3',
    'playpen',
    'playpenScrew1',
    'playpenScrew2',
    'playpenScrew3',
    'playpenScrew4',
    'shrinkingCover',
    'colorBoxWood',
    'colorBoxScrew',
    'iceShell',
    'iceParticle'
];
var Zi = {
    voxel: '8a37b519-e6e3-43d4-a252-15a0278535dc@a83fe',
    bombVoxel: 'a831ff10-4ec5-4987-8f2b-232bd06924e9@091bd',
    slot: '61eecfda-29e1-4482-baef-a40cf4795876@4f0a6',
    blaster: '329394cf-af2c-4024-921a-879c77aff1ee@0bb45',
    blasterStatic: '6a5d3173-0d4a-484d-8327-ac7b61d134a4@92322',
    blasterRear: 'ccb63ae3-2ed1-47aa-a930-6b16e72dbf33@0ae5a',
    megaBlaster: '8508b2db-cf3a-46d1-bed3-92a80d31f4d6@1b492',
    cannonBullet: '74b7495e-0d42-4650-9e90-172c3c0b6637@94397',
    key: 'a9513549-6b62-4bb4-b1f0-3c652e64c26a@8ce57',
    lock: '9ade8497-44f8-455d-aac7-0e111fd2c217@051e3',
    lockHandle: '9709f93f-f00d-4fee-a8e8-7ff9d2fd9283@edac5',
    scissorsLeft: 'cfde24de-dfca-45d2-8bd4-544df047702e@eec94',
    scissorsMiddle: '61eb8e46-41da-4019-b0da-5e1dfd6fe49a@1fac7',
    scissorsRight: '06603063-f2fb-43e6-a1c5-b4bf70c75676@285ec',
    generator: '8192d759-52fe-435a-b57a-702c558c7e44@89dd3',
    hammer: '383a89ad-4ac1-48d6-9c40-13bd0f18cd37@ea25d',
    pilot: 'b216b2f1-3495-45ca-b347-80fba8b49e89@eb4fa',
    pilotPropeller: '28952a05-60bc-4879-bfa0-87e9d308753b@2d594',
    propeller: 'fe870a95-d989-42d2-9996-035d97a61ce3@db5b6',
    propellerFan: '7b9b89fe-b5da-4106-92df-36bda0064baf@64f61',
    propellerCircle: 'c1be4f6d-377b-4332-9a79-2d2028a82fcb@ed7e7',
    propellerShadow: '2121fb6c-2929-414b-95f6-0cac2dcd8d3f@6b047',
    connection: '4a6c0873-54a8-4e8b-8f1b-53c670cb5029@a4319',
    connectionNode: 'eabe4693-1f28-4b49-8592-269b5ddb046b@4af12',
    chain: '457756dc-b6be-4f07-aeba-cb1485c9dc00@3c887',
    chainBase: '282ba907-c43c-43e8-bc6c-3ccb71b234f9@8c6b2',
    giftWrapper: '843b3191-2083-4492-9428-5b8f737ed919@8796d',
    ribbon: '6b8ab530-f7fe-4c6b-a73a-0e3780915ecc@6a7d5',
    giftCut0: 'a7e8adf8-81b9-4941-9c60-e2409bf97036@217a7',
    giftCut1: '78389ca5-0e9d-41c1-a014-c86b2df007b8@ad873',
    giftCut2: '5e795afb-bdce-4653-8fd0-a199cd5618ad@528fc',
    giftCut3: 'a8570db8-6a3e-49bd-be37-a30fc95bce44@b641c',
    playpen: '8bdd142b-b704-4c43-9dce-cf99beb1e357@bdb76',
    playpenScrew1: '3cde8064-8f41-4528-96db-d777dc7ac0c9@779ba',
    playpenScrew2: '53682de4-0f92-4ae6-a72e-aadbac9b739b@ba4a2',
    playpenScrew3: '201b04d4-2487-4b11-ad4b-95177dab5fc1@c433c',
    playpenScrew4: 'e39cb8c3-fcb6-4f4b-bc5a-6127b80ca235@08ca1',
    shrinkingCover: '1468ced3-0862-480e-bad8-42804e3fb998@72384',
    colorBoxWood: '78435729-e10d-4e80-a3b7-8a5c0175b0ea@b9a38',
    colorBoxScrew: '86fa8039-8851-4b86-b2f6-adcabfa3a2b6@c42e3',
    iceShell: 'c45aeeb9-cdb9-4a5b-a2b8-a9f2b2fbae96@aa1b9',
    iceParticle: 'eaf4938d-8909-41f3-9f02-635d39770145@96503'
};
var $i = new Vec3(5.75, 3, 0);
var en = {
    x: 0.10656162,
    y: -0.97540687,
    z: -0.19294045
};
var tn = new Vec4(1, 1, 1, 1);
var nn = new Vec4(0, 0, 0, 1);
var rn = 0.38;
var an = 0.75;
var on = 1.05;
var sn = 0.0175;
var ln = 'spine/炮台数字0时小时动画和粒子/UINew7Quest_openbox';
var un = 'spine/冰块碎裂/broke_1';
var cn = Array.from(
    {
        length: 8
    },
    function (e, t) {
        var i = (t * Math.PI) / 4;
        return {
            x: Math.cos(i),
            y: Math.sin(i)
        };
    }
);
var hn = new Vec3(1.75, 0.1, -3);
var dn = new Vec3(0.476, 0.4515, 0.1976);
var pn = KEY_MOVE_DURATION_SECONDS;
var fn = KEY_UNLOCK_DURATION_SECONDS;
var mn = LOCK_REMOVE_DELAY_SECONDS;
var gn = Quat.fromEuler(new Quat(), -90, 0, 0);
var vn = new Vec3(0, 0.73, -0.077);
var yn = 4.222653853874026;
var bn = new Vec3(0, 0.10559845, 0.00011329353);
var Sn = new Vec3(0, -3, -8);
var wn = new Vec3(1.08, 1.08, 1.08);
var Pn = new Vec3(0, 0.52, 0);
var Cn: any[] = [
    {
        color: {
            r: 0.397,
            g: 0.784,
            b: 0.31,
            a: 1
        },
        roughness: 0.68
    },
    {
        color: {
            r: 0.44,
            g: 0.31,
            b: 0.296,
            a: 1
        },
        roughness: 0.8
    },
    {
        color: {
            r: 0.381,
            g: 0.09,
            b: 0.033,
            a: 1
        },
        roughness: 0.72
    },
    {
        color: {
            r: 0.855,
            g: 0.099,
            b: 0.024,
            a: 1
        },
        roughness: 0.62
    },
    {
        color: {
            r: 1,
            g: 0.402,
            b: 0.007,
            a: 1
        },
        roughness: 0.62
    },
    {
        color: {
            r: 0.807,
            g: 0.283,
            b: 0.135,
            a: 1
        },
        roughness: 0.65
    },
    {
        color: {
            r: 0.905,
            g: 0.604,
            b: 0.418,
            a: 1
        },
        roughness: 0.74
    },
    {
        color: {
            r: 0.799,
            g: 0.723,
            b: 0.701,
            a: 1
        },
        roughness: 0.78
    },
    {
        color: {
            r: 0.846,
            g: 0.135,
            b: 0.082,
            a: 1
        },
        roughness: 0.66
    },
    {
        color: {
            r: 0.109,
            g: 0.314,
            b: 0.658,
            a: 1
        },
        roughness: 0.6
    }
];
var kn = new Float32Array(0);
var xn = (function () {
    function e(e, t, i) {
        this.wall = e;
        this.wallWorldPosition = t;
        this.cameraNode = i;
    }
    var t = e.prototype;
    t.distanceToCameraSquared = function (this: any) {
        return Gn(this.worldPosition(), this.cameraNode.worldPosition);
    };
    t.distanceToWallSquared = function (this: any, t: any) {
        return t instanceof e ? Gn(this.worldPosition(), (t as any).worldPosition()) : Number.POSITIVE_INFINITY;
    };
    t.markBreaking = function (this: any) {
        this.wall.markBreaking();
    };
    t.worldPosition = function (this: any) {
        return this.wallWorldPosition;
    };
    createClass(e, [
        {
            key: 'id',
            get: function () {
                return this.wall.id;
            }
        },
        {
            key: 'isBreaking',
            get: function () {
                return this.wall.isBreaking;
            }
        }
    ]);
    return e;
})();
var Mn = (function () {
    function e(e, t, i) {
        this.targetable = e;
        this.voxelWorldPosition = t;
        this.cameraNode = i;
    }
    var t = e.prototype;
    t.distanceToCameraSquared = function (this: any) {
        return Gn(this.voxelWorldPosition, this.cameraNode.worldPosition);
    };
    t.distanceToVoxelSquared = function (this: any, t: any) {
        return t instanceof e ? Gn(this.voxelWorldPosition, (t as any).voxelWorldPosition) : Number.POSITIVE_INFINITY;
    };
    t.reserveForPropeller = function (this: any) {
        this.targetable.destroyed ||
            this.targetable.visuallyDestroyed ||
            !this.targetable.visible ||
            'Voxel' !== this.targetable.kind ||
            this.targetable.damage(this.targetable.health);
    };
    t.worldPosition = function (this: any) {
        return this.voxelWorldPosition;
    };
    createClass(e, [
        {
            key: 'id',
            get: function () {
                return this.targetable.id;
            }
        },
        {
            key: 'colorType',
            get: function () {
                return this.targetable.colorType;
            }
        }
    ]);
    return e;
})();
const { ccclass, property } = _decorator;
function Rn(e, t) {
    var i = Math.max(1, t);
    var n = Math.floor(e / 2);
    var r = i % 2 == 0 ? n + 0.5 : Math.ceil(e / 2);
    return new Vec3(((i % 2 == 0 ? e % 2 == 0 : e % 2 == 1) ? -1 : 1) * r * 0.78, 0.92, -3.32);
}
function Tn(e, t, i) {
    var n = t < i ? [t, i] : [i, t];
    return e + ':' + n[0] + ':' + n[1];
}
function Bn(e) {
    var t;
    var i = e.split(':');
    var n = Number(null != (t = i[i.length - 1]) ? t : 0);
    return Math.max(0, Math.min(3, Number.isFinite(n) ? n : 0));
}
function In(e) {
    var t;
    var i;
    return Math.max(
        1,
        e.sharedMaterials.length,
        null != (t = null == (i = e.mesh) ? void 0 : i.struct.primitives.length) ? t : 0
    );
}
function Ln(e, t, i?, n?) {
    var r;
    var a;
    var o;
    var s = 0 === t ? 1 : t % 2 == 1 ? 0.76 : 1.08;
    var l = e.a / 255;
    return {
        color: {
            r: Math.min(1, (e.r / 255) * s),
            g: Math.min(1, (e.g / 255) * s),
            b: Math.min(1, (e.b / 255) * s),
            a: l
        },
        variant: null != (r = null != n ? n : null == i ? void 0 : i.variant) ? r : l < 1 ? 'transparent' : 'opaque',
        roughness: null != (a = null == i ? void 0 : i.roughness) ? a : 0.62,
        specularIntensity: null != (o = null == i ? void 0 : i.specularIntensity) ? o : 0.24
    };
}
function En(e?) {
    void 0 === e && (e = 'opaque');
    return {
        color: {
            r: 0.75,
            g: 0.78,
            b: 0.82,
            a: 'transparent' === e ? 0.78 : 1
        },
        variant: e,
        roughness: 0.62,
        specularIntensity: 0.24
    };
}
function Nn(e) {
    switch (e) {
        case 'render-above':
            return 3;
        case 'double-sided':
            return 1;
        case 'transparent':
            return 2;
        default:
            return 0;
    }
}
function An(e) {
    return (
        ((Math.imul(Math.round(e.x), 73856093) ^
            Math.imul(Math.round(e.y), 19349663) ^
            Math.imul(Math.round(e.z), 83492791)) >>>
            0) %
        16
    );
}
function Fn(e, t, i) {
    return {
        minX: Math.max(0, Math.min(t, e.minX)),
        minY: Math.max(0, Math.min(i, e.minY)),
        maxX: Math.max(0, Math.min(t, e.maxX)),
        maxY: Math.max(0, Math.min(i, e.maxY))
    };
}
function Dn(e) {
    for (var t = e.length - 1; t > 0; t -= 1) {
        var i = Math.floor(Math.random() * (t + 1));
        var n = [e[i], e[t]];
        e[t] = n[0];
        e[i] = n[1];
    }
}
function Vn(e, t) {
    var i = Math.max(0.001, e);
    var n = Math.max(1, Math.ceil(i / t));
    var r = -i / 2;
    var a = Math.max(0, i - t);
    return Array.from(
        {
            length: n
        },
        function (e, n) {
            return r + Math.min(t * n, a) + Math.min(t, i) / 2;
        }
    );
}
function Gn(e, t) {
    var i = e.x - t.x;
    var n = e.y - t.y;
    var r = e.z - t.z;
    return i * i + n * n + r * r;
}
function _n(e) {
    for (var t = 0, i = 0; i < e.length; i += 1) {
        t = (33 * t + e.charCodeAt(i)) >>> 0;
    }
    return ((t % 360) * Math.PI) / 180;
}
function On(e, t, i, n, r) {
    for (var a = 0.46 * n, o = 0; o < 10; o += 1) {
        var s = o % 2 == 0 ? n : a;
        var l = r - Math.PI / 2 + (o * Math.PI) / 5;
        var u = t + Math.cos(l) * s;
        var c = i + Math.sin(l) * s;
        0 === o ? e.moveTo(u, c) : e.lineTo(u, c);
    }
    e.close();
    e.fill();
}
function Un(e, t, i, n) {
    var r = cn[0];
    e.moveTo(t + r.x * n, i + r.y * n);
    for (var a = 1; a < cn.length; a += 1) {
        var o = cn[a];
        e.lineTo(t + o.x * n, i + o.y * n);
    }
    e.close();
    e.fill();
}
function Hn(e, t, i, n, r, a) {
    var o = n - t;
    var s = r - i;
    var l = Math.hypot(o, s);
    if (!(l <= 0.001)) {
        var u = 1 / l;
        var c = o * u;
        var h = s * u;
        var d = Math.min(0.2 * l, a);
        var p = n - c * d;
        var f = r - h * d;
        var m = Math.min(a, 0.5 * l);
        var g = -h * m;
        var v = c * m;
        e.moveTo(t, i);
        e.lineTo(p + g, f + v);
        e.lineTo(p - g, f - v);
        e.close();
        e.fill();
    }
}
function zn(e) {
    return e ? (e instanceof Float32Array ? new Float32Array(e) : Float32Array.from(e)) : null;
}
function jn(e) {
    for (
        var t = {
                x: Number.POSITIVE_INFINITY,
                y: Number.POSITIVE_INFINITY,
                z: Number.POSITIVE_INFINITY
            },
            i = {
                x: Number.NEGATIVE_INFINITY,
                y: Number.NEGATIVE_INFINITY,
                z: Number.NEGATIVE_INFINITY
            },
            n = 0;
        n < e.length;
        n += 3
    ) {
        t.x = Math.min(t.x, e[n]);
        t.y = Math.min(t.y, e[n + 1]);
        t.z = Math.min(t.z, e[n + 2]);
        i.x = Math.max(i.x, e[n]);
        i.y = Math.max(i.y, e[n + 1]);
        i.z = Math.max(i.z, e[n + 2]);
    }
    return {
        min: t,
        max: i
    };
}
function Wn(e, t, i, n) {
    var r = Math.max(0, Math.min(1, n));
    var a = 1 - r;
    return new Vec3(
        a * a * e.x + 2 * a * r * t.x + r * r * i.x,
        a * a * e.y + 2 * a * r * t.y + r * r * i.y,
        a * a * e.z + 2 * a * r * t.z + r * r * i.z
    );
}
function qn(e, t) {
    return new Vec3(e.x * t.x, e.y * t.y, e.z * t.z);
}
function Kn(e) {
    var t = Math.max(0, Math.min(1, e));
    return t * t;
}
function Yn(e) {
    var t = Math.max(0, Math.min(1, e));
    return 1 - (1 - t) * (1 - t);
}
function Jn(e) {
    var t = Math.max(0, Math.min(1, e));
    return -(Math.cos(Math.PI * t) - 1) / 2;
}
function Qn(e) {
    var t = Math.max(0, Math.min(1, e));
    return 2.70158 * t * t * t - 1.70158 * t * t;
}
function Xn(e) {
    var t = Math.max(0, Math.min(1, e)) - 1;
    return 1 + 2.70158 * t * t * t + 1.70158 * t * t;
}
function Zn(e) {
    var t = Math.max(0, Math.min(1, e));
    var i = t * t;
    var n = i * t;
    var r = n - 2 * i + t;
    var a = -2 * n + 3 * i;
    var o = n - i;
    return Math.max(0, 2.2370565 * r + a + 2.4383144 * o);
}
function $n(e) {
    return {
        x: e.x,
        y: e.y,
        z: e.z
    };
}
function er(e) {
    return new Vec4(e.r, e.g, e.b, e.a);
}
function tr() {
    return 'undefined' != typeof performance ? performance.now() : Date.now();
}
function ir(e) {
    return e.length >= 4 ? 38 : 50;
}
function nr() {
    var e;
    var t = globalThis;
    var i =
        'undefined' != typeof (globalThis as any).GameGlobal
            ? (globalThis as any).GameGlobal
            : null != (e = t.GameGlobal)
              ? e
              : t;
    return {
        isIOSHighPerformanceMode: 'boolean' == typeof i.isIOSHighPerformanceMode ? i.isIOSHighPerformanceMode : null,
        isIOSHighPerformanceModePlus:
            'boolean' == typeof i.isIOSHighPerformanceModePlus ? i.isIOSHighPerformanceModePlus : null
    };
}
function rr() {
    var e = globalThis.wx;
    if (!e) {
        return null;
    }
    try {
        var t;
        var i;
        var n;
        var r;
        var a = null == e.getDeviceInfo ? void 0 : e.getDeviceInfo();
        var o =
            null != (t = null == e.getWindowInfo ? void 0 : e.getWindowInfo())
                ? t
                : null == e.getSystemInfoSync
                  ? void 0
                  : e.getSystemInfoSync();
        var s =
            null !=
            (i =
                null !=
                (n = null != (r = null == a ? void 0 : a.devicePixelRatio) ? r : null == a ? void 0 : a.pixelRatio)
                    ? n
                    : null == o
                      ? void 0
                      : o.devicePixelRatio)
                ? i
                : null == o
                  ? void 0
                  : o.pixelRatio;
        return 'number' == typeof s && Number.isFinite(s) ? s : null;
    } catch (e) {
        return null;
    }
}
function ar(e) {
    return e < 1e3 ? String(e) : e < 1e6 ? (e / 1e3).toFixed(1) + 'K' : (e / 1e6).toFixed(2) + 'M';
}
function or(e) {
    return Math.round(1e3 * e) / 1e3;
}
function sr(e) {
    var t = 0;
    e.forEach(function (e) {
        e.activeInHierarchy && (t += 1);
    });
    return t;
}
function lr() {
    var e;
    var t;
    var i;
    var n = 'undefined' != typeof performance ? (performance as any).memory : void 0;
    return n
        ? {
              usedJSHeapBytes: null != (e = n.usedJSHeapSize) ? e : 0,
              totalJSHeapBytes: null != (t = n.totalJSHeapSize) ? t : 0,
              jsHeapLimitBytes: null != (i = n.jsHeapSizeLimit) ? i : 0
          }
        : null;
}
function ur() {
    var e;
    var t;
    var i = [];
    var n = 0;
    var r = 0;
    var a = 0;
    assetManager.assets.forEach(function (e) {
        var t;
        if (e instanceof Texture2D) {
            var o = Math.max(0, e.width * e.height * 4);
            var s = e instanceof RenderTexture;
            n += o;
            s && ((r += 1), (a += o));
            i.push({
                name: e.name || '(unnamed)',
                uuid: null != (t = e._uuid) ? t : '',
                width: e.width,
                height: e.height,
                textureApproxRgbaBytes: o,
                renderTexture: s
            });
        }
    });
    var o = new Map();
    var s = director.getScene();
    var l = null != (e = null == s ? void 0 : s.getComponentsInChildren(MeshRenderer)) ? e : [];
    l.forEach(function (e) {
        e.sharedMaterials.forEach(function (e) {
            var t;
            e && o.set(e, (null != (t = o.get(e)) ? t : 0) + 1);
        });
    });
    var u = null != (t = null == s ? void 0 : s.getComponentsInChildren(Sprite)) ? t : [];
    u.forEach(function (e) {
        var t;
        var i = e.sharedMaterial;
        i && o.set(i, (null != (t = o.get(i)) ? t : 0) + 1);
    });
    var c = 0;
    var h = 0;
    var d = 0;
    var p = Array.from(o, function (e) {
        var t = e[0];
        var i = e[1];
        var n = t.passes;
        var r = n.length;
        var a = n.reduce(function (e, t) {
            var i;
            return (
                e +
                (null != (i = t.blendState) &&
                null != (i = i.targets) &&
                i.some(function (e) {
                    return e.blend;
                })
                    ? 1
                    : 0)
            );
        }, 0);
        c += r;
        d += a;
        r > 1 && (h += 1);
        return {
            name: t.name || '(unnamed)',
            rendererCount: i,
            passCount: r,
            blendedPasses: a
        };
    });
    return {
        texture: {
            count: i.length,
            textureApproxRgbaBytes: n,
            renderTextureCount: r,
            renderTextureApproxRgbaBytes: a,
            largest: i
                .sort(function (e, t) {
                    return t.textureApproxRgbaBytes - e.textureApproxRgbaBytes;
                })
                .slice(0, 12)
        },
        material: {
            meshRendererCount: l.length,
            spriteRendererCount: u.length,
            uniqueMaterialCount: p.length,
            totalPasses: c,
            multiPassMaterialCount: h,
            blendedPasses: d,
            candidates: p
                .sort(function (e, t) {
                    return t.passCount * t.rendererCount - e.passCount * e.rendererCount;
                })
                .slice(0, 12)
        },
        note: 'Texture bytes are RGBA8 base-level estimates; compressed formats and mipmaps require device profiling.'
    };
}
/*generateKey:*/
@ccclass('GameApp')
export class GameApp extends Component {
    @property(CCString)
    levelResourcePath = 'config/levels/level-001';
    @property(CCString)
    homeSceneName = 'Home';
    @property([Prefab])
    gameplayPrefabAssets = [];
    @property(Prefab)
    gameBackgroundPrefab = null;
    @property(Prefab)
    gameUiPrefab = null;
    @property(Prefab)
    settingsPopupPrefab = null;
    @property(Prefab)
    exitRestartConfirmPopupPrefab = null;
    @property(Prefab)
    rewardReceivedPopupPrefab = null;
    @property(Prefab)
    staminaRecoveryPopupPrefab = null;
    @property(Prefab)
    propPurchasePopupPrefab = null;
    @property(Prefab)
    propGuidePopupPrefab = null;
    @property(Prefab)
    gameplayUnlockPopupPrefab = null;
    @property(Prefab)
    megaMergeGuidePopupPrefab = null;
    @property(Prefab)
    vacuumBoosterPrefab = null;
    playerStorage = new MemoryStorage();
    saveService = new SaveService(this.playerStorage);
    disposeStaminaSubscription = null;
    levelEntrySequence = 0;
    consumedLevelEntries = new Set();
    levelEntryStaminaReceipts = new Map();
    staminaFreeLevelEntries = new Set();
    platformService = new PlatformService();
    objectManager = new ObjectManager();
    placeableManager = new PlaceableManager();
    dockManager = new DockManager();
    pilotDockManager = new DockManager();
    levelStateManager = new LevelStateManager();
    targetNodes = new Map();
    blasterNodes = new Map();
    blasterVisualKeys = new Map();
    blasterLabelNodes = new Map();
    blasterShadowNodes = new Map();
    gameplayVisualTuning = Object.assign({}, DEFAULT_GAMEPLAY_VISUAL_TUNING);
    dockSlotNodes = new Map();
    pilotDockSlotNodes = new Map();
    blockerNodes = new Map();
    worldLabelViews = new Map();
    blasterDataById = new Map();
    blasterHiddenStates = new Map();
    scissorsMechanics = new Map();
    generatorMechanics = new Map();
    generatorExposedVisualKeys = new Map();
    generatorExposedModelNodes = new Map();
    hammerMechanics = new Map();
    propellerMechanics = new Map();
    pilotMechanics = new Map();
    pendingScissorsCuts = new Map();
    scissorsAnimationElapsed = 0;
    pendingHammerHits = new Map();
    pendingPropellerHits = new Map();
    pendingGeneratorCollapses = new Map();
    pendingGeneratorExposes = new Map();
    generatorExposedIds = new Map();
    pendingKeyUnlocks = new Map();
    handledKeyUnlocks = new Set();
    pendingPilotFlights = new Map();
    pendingDockJumps = new Map();
    activeQueueShifts = new Map();
    pendingBlasterRevealEffects = new Set();
    activeUtilityKeyShifts = new Map();
    blockedBlasterShakes = new Map();
    swayingClickableBlasterIds = new Set();
    clickableBlasterActiveIds = new Set();
    pendingBlasterDestructions = new Map();
    destroyingBlasterIds = new Set();
    mergingBlasterIds = new Set();
    pendingMegaMerge = null;
    megaBlasterSequence = 0;
    pendingSpecialBreaks = new Map();
    specialVisualMetrics = new Map();
    pendingSpecialHitPulses = new Map();
    colorBoxPlankLayouts = new Map();
    colorBoxStartedPlankCounts = new Map();
    pendingColorBoxPlankBreaks = new Map();
    largeCubeMaterialStates = new Map();
    largeCubeMaterialsNeedSync = !1;
    inFlightBulletCounts = new Map();
    reviveCompensationBlasters = [];
    reviveCompensationGridRevision = -1;
    blasterMorphAnimationElapsed = new Map();
    screenVisibleTargetables = [];
    screenVisibleCellKeys = new Set();
    cameraVisibleTargetIds = new Set();
    reusableCameraVisibilityResult = {
        visibleCellKeys: this.screenVisibleCellKeys,
        visibleTargetIds: this.cameraVisibleTargetIds
    };
    relationshipVisuals = new Map();
    relationshipActiveKeys = new Set();
    relationshipBlasters = new Map();
    bullets = [];
    ray = new geometry.Ray();
    blasterHitCenter = new Vec3();
    blasterHitScreenPosition = new Vec3();
    gameplayPrefabs = new Map();
    voxelMaterials = new Map();
    mechanicMaterials = new Map();
    shrinkingCoverMaterials = new Map();
    wallMaterials = new Map();
    blasterMaterials = new Map();
    mergedOutlineMeshes = new Map();
    iceWrapperMeshes = new Map();
    largeCubeMeshes = new Map();
    bulletImpacts = [];
    voxelFogBursts = [];
    goldenCoinIconNodes = new Set();
    megaMergeFlashes = [];
    megaMergeSpineData = null;
    megaMergeSpineLoadPromise = null;
    megaMergeSpineWanted = !1;
    megaMergeSpineReleaseSequence = 0;
    megaMergeSpinePool = [];
    activeMegaMergeSpines = new Set();
    blasterDisappearSpine = new ManagedSpineEffect({
        resourcePath: ln,
        nodeName: 'BlasterDisappearSpine',
        maxPoolSize: 2
    });
    iceBreakSpine = new ManagedSpineEffect({
        resourcePath: un,
        nodeName: 'IceBreakSpine',
        maxPoolSize: 2
    });
    landingSmokeParticles = [];
    voxelFragments = [];
    voxelFragmentSpawnOrder = 0;
    bulletNodePool = [];
    voxelFragmentNodePool = [];
    voxelNodePool = [];
    voxelBreakVisualPool = [];
    voxelBatchGroups = new Map();
    voxelBatchGroupKeyByTargetId = new Map();
    voxelRotationsByTargetId = new Map();
    dirtyVoxelBatchGroupKeys = new Set();
    wallBatchGroups = new Map();
    wallBatchGroupKeyByWallId = new Map();
    wallRotationsByWallId = new Map();
    bulletTrailColor = new Color(255, 255, 255, 120);
    voxelFragmentTrailColor = new Color(255, 255, 255, 56);
    bulletBodyColor = new Color(255, 255, 255, 255);
    landingSmokeColor = new Color(190, 198, 202, 0);
    bulletImpactColor = new Color(255, 255, 255, 0);
    voxelFogBurstColor = new Color(255, 255, 255, 0);
    megaMergeStrokeColor = new Color(255, 239, 152, 0);
    megaMergeCoreColor = new Color(255, 255, 232, 0);
    megaMergeStarColor = new Color(255, 210, 66, 0);
    blasterShadowWorldPosition = new Vec3();
    targetSelectionWorldPosition = new Vec3();
    specialHitPulseScale = new Vec3();
    specialBreakPeakScale = new Vec3();
    specialBreakFinalScale = new Vec3();
    specialBreakCurrentScale = new Vec3();
    bulletEffectScreenPoint = new Vec3();
    bulletEffectUiWorldPoint = new Vec3();
    bulletEffectCanvasPoint = new Vec3();
    blasterLabelPosition = new Vec3();
    blasterLabelScreenPosition = new Vec3();
    blasterLabelUiWorldPosition = new Vec3();
    blasterLabelUiPosition = new Vec3();
    worldLabelWorldPosition = new Vec3();
    worldLabelNormal = new Vec3();
    worldLabelToCamera = new Vec3();
    worldLabelOcclusionWorldRay = new geometry.Ray();
    worldLabelOcclusionRay = new geometry.Ray();
    worldLabelOcclusionScreenPosition = new Vec3();
    worldLabelOcclusionCameraLocal = new Vec3();
    worldLabelOcclusionAnchorLocal = new Vec3();
    worldLabelOcclusionAabb = new geometry.AABB();
    worldLabelScreenPosition = new Vec3();
    worldLabelUiWorldPosition = new Vec3();
    worldLabelUiPosition = new Vec3();
    currentLevelIndex = 1;
    pendingGameplayUnlock = null;
    pendingDifficultySurge = !1;
    firstLevelTutorialStep = 'inactive';
    firstLevelSelectTutorialTracked = !1;
    firstLevelRotateTutorialTracked = !1;
    firstLevelTutorialTargetBlasterId = null;
    isGameplayReady = !1;
    stuckWarningElapsed = null;
    rotateHintElapsed = 0;
    rotateHintCooldown = 0;
    rotateHintVisible = !1;
    clickableBlasterJellyElapsed = 0;
    stuckWarningBlasterBases = new Map();
    stuckNoMoveElapsed = 0;
    isLevelTransitioning = !1;
    autoFinishActive = !1;
    isQueueEntrancePlaying = !1;
    isVoxelEntrancePlaying = !1;
    completionRewardClaimed = !1;
    completionRewardPending = !1;
    isRewardedAdShowing = !1;
    isInterstitialActionPending = !1;
    isRewardPopupShowing = !1;
    isCompletionShareInProgress = !1;
    activeGameplayBooster = null;
    activeBoosterConsumesInventory = !1;
    isMagnetCameraAnimating = !1;
    magnetCameraTween = null;
    magnetCameraNormalPosition = null;
    magnetBlasterBreathingTweens = new Map();
    magnetBlasterBreathingBaseScales = new Map();
    isVacuumAnimating = !1;
    vacuumBoosterNode = null;
    vacuumMouthNode = null;
    vacuumSkeletalAnimation = null;
    vacuumBoosterTween = null;
    vacuumAnimationTween = null;
    vacuumVoxelTweens = new Map();
    vacuumPendingVoxelCount = 0;
    vacuumCompletionOrigin = null;
    vacuumVisualSyncPending = !1;
    vacuumVisualSyncScheduled = !1;
    vacuumVisibilityBatchElapsed = 0;
    visibleQueueRowCount = 3;
    vacuumQueueRowCount = null;
    vacuumDockedBlasterRenderStates = new Map();
    guideHighlightCameraNode = null;
    guideHighlightOriginalLayers = new Map();
    guideLabelCameraNode = null;
    guideTutorialCameraNode = null;
    guideLabelOriginalLayers = new Map();
    pendingGameplayBoosterPurchase = null;
    isBoosterRewardPending = !1;
    levelStartedAtMs = 0;
    levelReviveCount = 0;
    pendingFailureStamina = null;
    failureStaminaAnimationToken = 0;
    lastTrackedLevelProgressBucket = 0;
    levelLoseTracked = !1;
    levelExitTracked = !1;
    performanceOverlayEnabled = !1;
    autoPlayActionDelay = 2.2;
    autoPlayResultHandled = !1;
    autoPlayRecoveryStep = 0;
    autoPlayShotIdleElapsed = 0;
    autoPlayRotationPatternStep = 0;
    autoPlayGameplayUnlockWaiting = !1;
    performanceWindowStartedAt = 0;
    performanceFrameCount = 0;
    performanceTotalMilliseconds = 0;
    performanceLogicMilliseconds = 0;
    performanceCombatMilliseconds = 0;
    performanceVisualMilliseconds = 0;
    performanceStateMilliseconds = 0;
    performanceProbeSessionStartedAt = 0;
    performanceProbeWindowStartedAt = 0;
    performanceProbeFrameSequence = 0;
    performanceProbeFrameCount = 0;
    performanceProbeTotalMilliseconds = 0;
    performanceProbeLogicMilliseconds = 0;
    performanceProbeCombatMilliseconds = 0;
    performanceProbeVisualMilliseconds = 0;
    performanceProbeStateMilliseconds = 0;
    performanceProbeLastFrameStartedAt = 0;
    performanceProbeMaxFrameInterval = 0;
    performanceProbeFramesOver40Ms = 0;
    performanceProbeFramesOver50Ms = 0;
    performanceProbeLastUpdateEndedAt = 0;
    performanceProbeBeforeDrawAt = 0;
    performanceProbeAfterDrawMilliseconds = 0;
    performanceProbeAfterDrawSamples = 0;
    performanceProbeUpdateToBeforeDrawMilliseconds = 0;
    performanceProbeBeforeToAfterDrawMilliseconds = 0;
    performanceProbeDrawPhaseSamples = 0;
    performanceProbeHotspotSampleCount = 0;
    performanceProbeHotspotMilliseconds = Qi.map(function () {
        return 0;
    });
    performanceProbeMemoryWarningCount = 0;
    disposePerformanceMemoryWarning = null;
    camera = null;
    uiCamera = null;
    canvasNode = null;
    gameUi = null;
    staminaRecoveryPopup = null;
    pendingStaminaRestartReason = null;
    rewardReceivedPopup = null;
    autoRotationEnabled = !0;
    statusMessage = null;
    currentObjectRoot = null;
    lastExposureDeltaCount = 0;
    levelCreateDurationMs = 0;
    temporaryGoldenCoins = 0;
    objectRoot = null;
    voxelEffect = null;
    voxelBaseTexture = null;
    voxelNormalTexture = null;
    blasterEffect = null;
    blasterOutlineEffect = null;
    blasterBaseTexture = null;
    blasterHiddenTexture = null;
    goldenEffect = null;
    goldenVoxelTexture = null;
    goldenBlasterTexture = null;
    goldGrainTexture = null;
    goldenCoinSpriteFrame = null;
    blasterShadowSpriteFrame = null;
    mechanicEffect = null;
    largeCubeEffect = null;
    largeCubeBaseTexture = null;
    largeCubeNoiseTexture = null;
    largeCubeMaskTexture = null;
    iceShellEffect = null;
    iceShellTexture = null;
    shrinkingCoverEffect = null;
    wallEffect = null;
    wallTexture = null;
    vacuumHoseTexture = null;
    bulletEffectGraphics = null;
    bulletEffectTransform = null;
    bulletEffectsDrawn = !1;
    queueColumnCount = 0;
    dockedBlasterShotTimers = new Map();
    browserDebugProbe = null;
    isObjectDragging = !1;
    objectDragDistancePixels = 0;
    pendingObjectDragDeltaX = 0;
    pendingObjectDragDeltaY = 0;
    objectDragCameraUp = new Vec3();
    objectDragCameraRight = new Vec3();
    objectDragYawRotation = new Quat();
    objectDragPitchRotation = new Quat();
    objectDragRotation = new Quat();
    utilityRetryElapsed = 0;
    cameraVisibilityElapsed = 0;
    cameraVisibilityGridRevision = -1;
    preparedCameraVisibility = null;
    cameraVisibilityCameraWorld = new Vec3();
    cameraVisibilityWorldForward = new Vec3();
    cameraVisibilityLocalCamera = new Vec3();
    cameraVisibilityForwardPoint = new Vec3();
    cameraVisibilityLocalForward = new Vec3();
    targetVisibilityElapsed = 0;
    worldLabelOcclusionElapsed = 0.1;
    largeCubeOwnerVisibilityCache = new Map();
    worldLabelOcclusionCache = new Map();
    levelObjectBasePosition = new Vec3();
    objectRotationPivot = new Vec3();
    authoredRootEuler = new Vec3();
    authoredRootRotation = new Quat();
    manualObjectRotation = new Quat();
    appliedObjectRootRotation = new Quat();
    idleRootEulerYOffset = 0;
    idleRotationStartDelayRemaining = 0;
    idleRotationSpeedDegrees = IDLE_ROTATION_SPEED_DEGREES;
    lastStaminaRefreshSecond = -1;
    onGameUiShare = () => {
        var t = this;
        return asyncToGenerator(
            regeneratorRuntime().mark(function e() {
                var i;
                var r;
                var a;
                var o;
                var s;
                var l;
                return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                if (t.isCompletionShareInProgress || !t.levelStateManager.isWin || !t.isLevelTransitioning) {
                                    e.next = 19;
                                    break;
                                }
                                t.isCompletionShareInProgress = !0;
                                null == (i = t.gameUi) || i.setCompletionShareEnabled(!1);
                                e.prev = 2;
                                e.next = 5;
                                return PS.platform.share();
                            case 5:
                                if (e.sent.ok) {
                                    e.next = 7;
                                    break;
                                }
                                return e.abrupt('return');
                            case 7:
                                s = t.saveService.claimDailyCompletionShareReward();
                                null == (r = t.gameUi) || r.setCompletionShareRewardAvailable(!1);
                                if (s) {
                                    e.next = 10;
                                    break;
                                }
                                return e.abrupt('return');
                            case 10:
                                null == (a = t.gameUi) || a.updatePropCounts(t.getGameplayPropCounts());
                                null == (o = t.rewardReceivedPopup) ||
                                    o.show({
                                        iconSpritePath: Yi.magnet,
                                        amount: 1
                                    });
                                e.next = 16;
                                break;
                            case 13:
                                e.prev = 13;
                                e.t0 = e.catch(2);
                                console.warn('[GameUI] Completion share failed', e.t0);
                            case 16:
                                e.prev = 16;
                                t.isCompletionShareInProgress = !1;
                                null == (l = t.gameUi) || l.setCompletionShareEnabled(!0);
                                return e.finish(16);
                            case 19:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                null,
                [[2, 13, 16, 19]]
            );
            })
        )();
    };
    clearPlayerDataForDebug = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                e.prev = 0;
                                new SettingsState(sys.localStorage).reset();
                                e.next = 4;
                                return requestPlayerDataReset(PS.cloud);
                            case 4:
                                e.next = 6;
                                return PS.platform.exitGame();
                            case 6:
                                !1 === (t = e.sent).ok &&
                                    (console.warn('[CubeLand] Mini-game exit failed.', t.message),
                                    director.loadScene('Loading'));
                                e.next = 13;
                                break;
                            case 10:
                                e.prev = 10;
                                e.t0 = e.catch(0);
                                console.warn(
                                    '[CubeLand] Remote player data clear failed; pending changes will retry.',
                                    e.t0
                                );
                            case 13:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                null,
                [[0, 10]]
            );
        })
    );
    get levelCount() {
        return getAvailableLevelCount();
    }
    onPerformanceBeforeDraw() {
        !this.performanceOverlayEnabled ||
            this.performanceProbeLastUpdateEndedAt <= 0 ||
            (this.performanceProbeBeforeDrawAt = tr());
    }
    onPerformanceAfterDraw() {
        if (this.performanceOverlayEnabled && !(this.performanceProbeLastUpdateEndedAt <= 0)) {
            var e = tr();
            this.performanceProbeAfterDrawMilliseconds += Math.max(0, e - this.performanceProbeLastUpdateEndedAt);
            this.performanceProbeAfterDrawSamples += 1;
            this.performanceProbeBeforeDrawAt >= this.performanceProbeLastUpdateEndedAt &&
                ((this.performanceProbeUpdateToBeforeDrawMilliseconds += Math.max(
                    0,
                    this.performanceProbeBeforeDrawAt - this.performanceProbeLastUpdateEndedAt
                )),
                (this.performanceProbeBeforeToAfterDrawMilliseconds += Math.max(
                    0,
                    e - this.performanceProbeBeforeDrawAt
                )),
                (this.performanceProbeDrawPhaseSamples += 1));
            this.performanceProbeBeforeDrawAt = 0;
            this.performanceProbeLastUpdateEndedAt = 0;
        }
    }
    onPerformanceMemoryWarning(e) {
        this.performanceProbeMemoryWarningCount += 1;
        this.logPerformanceProbe({
            type: 'memory-warning',
            elapsedSeconds: or((tr() - this.performanceProbeSessionStartedAt) / 1e3),
            level: e,
            count: this.performanceProbeMemoryWarningCount
        });
    }
    onFirstGameplayFrameDrawn() {
        var e;
        var i;
        this.initializeObjectViewportScale();
        null == (e = this.gameUi) || e.hideLevelTransition();
        this.tryShowDifficultySurgeAfterVoxelEntrance();
        var n = this.pendingGameplayUnlock;
        this.pendingGameplayUnlock = null;
        n &&
            this.gameUi &&
            (this.saveService.markGameplayUnlockShown(n.unlockLevel), this.gameUi.showGameplayUnlock(n));
        this.isQueueEntrancePlaying || this.isVoxelEntrancePlaying || this.showFirstLevelSelectTutorial();
        null == (i = this.gameUi) || i.preloadSettingsAssets();
        gameAudio.preloadSfx('solve');
        gameAudio.preloadSfx('booster');
        gameAudio.preloadSfx('voxelBreak');
        var r = gameAudio
            .preloadGameplayAudio()
            .then(function () {
                return gameAudio.playGameplayMusic();
            })
            .catch(function (e) {
                return console.warn('[Startup] Audio preload failed', e);
            });
        var a = loadStartupBundle(STARTUP_BUNDLES.extra).catch(function (e) {
            console.warn('[Startup] Extra bundle preload failed', e);
            return null;
        });
        Promise.all([r, a])
            .then(function () {
                return loadStartupBundle(STARTUP_BUNDLES.result);
            })
            .then(function () {
                return loadStartupBundle(STARTUP_BUNDLES.home);
            })
            .catch(function (e) {
                return console.warn('[Startup] Deferred bundle preload failed', e);
            });
    }
    onGameUiSettings() {
        var e;
        'inactive' === this.firstLevelTutorialStep &&
            null === this.activeGameplayBooster &&
            (null == (e = this.gameUi) || e.showSettings());
    }
    onGameUiAutoRotateToggle() {
        var e;
        var i;
        'inactive' !== this.firstLevelTutorialStep ||
            (null != (e = this.gameUi) && e.isModalOpen) ||
            null !== this.activeGameplayBooster ||
            ((this.autoRotationEnabled = !this.autoRotationEnabled),
            null == (i = this.gameUi) || i.setAutoRotateEnabled(this.autoRotationEnabled));
    }
    onGameUiTestJumpToLevel(e) {
        var i;
        this.saveService.setLevelIndex(e);
        this.isLevelTransitioning = !0;
        null == (i = this.gameUi) || i.hideModal();
        this.isGameplayReady = !1;
        this.loadLevel(e, !0);
    }
    onGameUiTestRemoteLevelSourceChanged() {
        var e;
        var t = this;
        t.isLevelTransitioning = !0;
        null == (e = t.gameUi) || e.hideModal();
        t.isGameplayReady = !1;
        initializeRemoteLevelManifest()
            .then(function () {
                t.loadLevel(t.currentLevelIndex, !0);
            })
            .catch(function (e) {
                t.isLevelTransitioning = !1;
                console.error('[CubeLand] Remote level manifest reload failed', e);
                t.setStatus('Level manifest load failed');
            });
    }
    onGameUiTestAbTestGroupChanged(e) {
        PS.seeg.setDebugAbTestGroup(e);
        director.loadScene('Loading');
    }
    onGameUiTestAutoPlayChanged(e) {
        var i;
        null == (i = this.gameUi) || i.hideModal();
        this.autoPlayActionDelay = e ? 2.2 : 0;
        this.autoPlayResultHandled = !1;
        this.autoPlayRecoveryStep = 0;
        this.autoPlayShotIdleElapsed = 0;
        this.autoPlayRotationPatternStep = 0;
        this.autoPlayGameplayUnlockWaiting = !1;
    }
    onGameUiTestAddCoins(e) {
        var i;
        this.saveService.addCoins(e);
        null == (i = this.gameUi) || i.updateCoins(this.saveService.getState().coins);
    }
    onGameUiTestGameplayVisualTuningChanged(e) {
        var i;
        var t = this;
        t.gameplayVisualTuning = {
            bottomScale: Math.max(0.5, Math.min(1.2, e.bottomScale)),
            shadowOffsetX: Math.max(-100, Math.min(100, e.shadowOffsetX)),
            shadowOffsetY: Math.max(-100, Math.min(100, e.shadowOffsetY)),
            shadowOpacity: Math.max(0, Math.min(1, e.shadowOpacity))
        };
        null == (i = t.gameUi) || i.setGameplayBottomScale(t.gameplayVisualTuning.bottomScale);
        t.blasterNodes.forEach(function (e, i) {
            var n = t.placeableManager.getPlaceable(i);
            n && (t.ensurePlaceableVisual(n, e), t.updatePlaceableLabel(n), t.ensureBlasterShadow(n));
        });
        t.blasterLabelNodes.forEach(function (e) {
            return e.setScale(t.gameplayVisualTuning.bottomScale, t.gameplayVisualTuning.bottomScale, 1);
        });
        t.blasterShadowNodes.forEach(function (e) {
            var i;
            null == (i = e.getComponent(UITransform)) ||
                i.setContentSize(
                    140 * t.gameplayVisualTuning.bottomScale,
                    140 * t.gameplayVisualTuning.bottomScale
                );
            var n = e.getComponent(Sprite);
            n && (n.color = new Color(255, 255, 255, Math.round(255 * t.gameplayVisualTuning.shadowOpacity)));
        });
        t.syncBlasterLabels();
        t.syncBlasterShadows();
    }
    onGameUiTestClearData() {
        this.clearPlayerDataForDebug();
    }
    onGameUiTestPerformanceOverlayChanged(e) {
        var i;
        var n;
        var r;
        var o;
        var s;
        this.performanceOverlayEnabled = e;
        this.resetPerformanceSample();
        director.off(Director.EVENT_BEFORE_DRAW, this.onPerformanceBeforeDraw, assertThisInitialized(this));
        director.off(Director.EVENT_AFTER_DRAW, this.onPerformanceAfterDraw, assertThisInitialized(this));
        null == this.disposePerformanceMemoryWarning || this.disposePerformanceMemoryWarning();
        this.disposePerformanceMemoryWarning = null;
        var l = tr();
        if (e) {
            this.performanceProbeSessionStartedAt = l;
            this.performanceProbeFrameSequence = 0;
            this.performanceProbeLastFrameStartedAt = 0;
            this.performanceProbeLastUpdateEndedAt = 0;
            this.performanceProbeBeforeDrawAt = 0;
            this.performanceProbeMemoryWarningCount = 0;
            this.resetPerformanceProbeWindow(l);
            director.on(Director.EVENT_BEFORE_DRAW, this.onPerformanceBeforeDraw, assertThisInitialized(this));
            director.on(Director.EVENT_AFTER_DRAW, this.onPerformanceAfterDraw, assertThisInitialized(this));
            this.disposePerformanceMemoryWarning = PS.platform.onMemoryWarning(this.onPerformanceMemoryWarning);
            var u = PS.platform.getDeviceInfo();
            var c = game.canvas;
            this.logPerformanceProbe({
                type: 'start',
                variantId: ProjectConfig.variantId,
                platform: u.platform,
                preferredFrameRate: null != (i = ProjectConfig.preferredFrameRate) ? i : 30,
                clientVersion: ProjectConfig.clientVersion,
                device: u,
                runtime: {
                    platform: sys.platform,
                    os: sys.os,
                    osVersion: sys.osVersion,
                    browserType: sys.browserType,
                    enginePixelRatio: screen.devicePixelRatio,
                    physicalPixelRatio: rr(),
                    shadingScale:
                        null != (n = null == (r = director.root) || null == (r = r.pipeline) ? void 0 : r.shadingScale)
                            ? n
                            : 1,
                    wechatPerformanceMode: nr()
                },
                canvas: {
                    width: null != (o = null == c ? void 0 : c.width) ? o : 0,
                    height: null != (s = null == c ? void 0 : c.height) ? s : 0
                },
                level: this.currentLevelIndex
            });
            this.logPerformanceProbe({
                type: 'render-resource-audit',
                level: this.currentLevelIndex,
                resources: ur()
            });
        } else {
            this.logPerformanceProbe({
                type: 'stop',
                elapsedSeconds: or((l - this.performanceProbeSessionStartedAt) / 1e3),
                memoryWarnings: this.performanceProbeMemoryWarningCount
            });
        }
    }
    onGameUiProp(e) {
        var i;
        var n = Ki[e];
        if (
            !(
                !n ||
                !this.isGameplayReady ||
                this.isLevelTransitioning ||
                this.levelStateManager.isWin ||
                this.levelStateManager.isFailed ||
                'inactive' !== this.firstLevelTutorialStep ||
                (null != (i = this.gameUi) && i.isModalOpen) ||
                this.isMagnetCameraAnimating ||
                this.isVacuumAnimating
            )
        ) {
            if (this.activeGameplayBooster === n) {
                this.cancelActiveGameplayBooster();
                return void this.setStatus('Booster cancelled');
            }
            this.cancelStuckWarning();
            this.requestGameplayBooster(n);
        }
    }
    onGameUiPropPurchaseFree() {
        var t = this;
        var e = t.pendingGameplayBoosterPurchase;
        e &&
            !t.isBoosterRewardPending &&
            ((t.isBoosterRewardPending = !0),
            (t.isRewardedAdShowing = !0),
            adService.showRewarded(
                'game-prop-' + e,
                function () {
                    t.isRewardedAdShowing = !1;
                    t.isBoosterRewardPending = !1;
                    t.completeGameplayBoosterPurchase(e);
                },
                function () {
                    t.isRewardedAdShowing = !1;
                    t.isBoosterRewardPending = !1;
                }
            ));
    }
    onGameUiPropPurchaseCoins() {
        var e;
        var i = this.pendingGameplayBoosterPurchase;
        if (i) {
            var n;
            if (!this.saveService.trySpendCoins(GAME_ECONOMY_CONFIG.gameplayPropCoinCost)) {
                gameAudio.playSfx('warning');
                return void showGlobalToast('金币不足', null != (n = this.canvasNode) ? n : this.node);
            }
            null == (e = this.gameUi) || e.updateCoins(this.saveService.getState().coins);
            this.completeGameplayBoosterPurchase(i);
        }
    }
    onGameUiPropPurchaseClose() {
        var e;
        this.pendingGameplayBoosterPurchase = null;
        null == (e = this.gameUi) || e.hidePropPurchase();
        this.restoreBlasterLabelsAfterPropPurchase();
    }
    onGameUiPropGuideClose() {
        this.cancelActiveGameplayBooster();
        this.setStatus('Booster cancelled');
    }
    onGameUiUnlockDockSlot() {
        var e;
        var t = this;
        if (
            t.isGameplayReady &&
            'inactive' === t.firstLevelTutorialStep &&
            (null == (e = t.gameUi) || !e.isModalOpen) &&
            null === t.activeGameplayBooster
        ) {
            var i = t.dockManager.slotCount;
            t.gameUi &&
                null !== t.gameUi.getDockSlotScreenPosition(i) &&
                (t.gameUi.setDockUnlockEnabled(!1),
                (t.isRewardedAdShowing = !0),
                adService.showRewarded(
                    'dock-slot-unlock',
                    function () {
                        var e;
                        var n;
                        t.isRewardedAdShowing = !1;
                        t.dockSlotNodes.has(i) ||
                            (t.dockManager.addSlot(),
                            t.createDockSlot(i, t.dockManager.slotCount),
                            null == (e = t.gameUi) || e.setDockSlotCount(t.dockManager.slotCount),
                            null == (n = t.gameUi) || n.playDockSlotUnlockEffect(i),
                            t.setStatus('Dock slot unlocked'));
                    },
                    function () {
                        var e;
                        t.isRewardedAdShowing = !1;
                        null == (e = t.gameUi) || e.setDockUnlockEnabled(!0);
                    }
                ));
        }
    }
    onGameUiHome() {
        var t = this;
        t.levelStateManager.isWin || t.refundTemporaryGoldenCoins();
        !t.isGameplayReady ||
            t.levelStateManager.isWin ||
            t.levelLoseTracked ||
            t.levelExitTracked ||
            ((t.levelExitTracked = !0),
            PS.track.levelQuit(t.currentLevelIndex, {
                progress: t.levelStateManager.progressPercentage,
                durationSeconds: t.getLevelDurationSeconds(),
                reviveCount: t.levelReviveCount,
                reason: t.levelStateManager.isFailed ? 'revive_close' : 'return_home'
            }));
        loadStartupBundle(STARTUP_BUNDLES.home)
            .then(function (home) {
                // Creator can put Home in the launch bundle when previewing that scene directly.
                const bundle = home.getSceneInfo(t.homeSceneName)
                    ? home
                    : assetManager.bundles.find(candidate => !!candidate.getSceneInfo(t.homeSceneName)) ?? home;
                return bundle.loadScene(t.homeSceneName, function (e, i) {
                    var n;
                    !e && i
                        ? (null == (n = t.gameUi) || n.hideModal(), director.runScene(i))
                        : console.error('[GameUI] Failed to load scene ' + t.homeSceneName, e);
                });
            })
            .catch(function (e) {
                return console.error('[GameUI] Failed to load home bundle', e);
            });
    }
    onGameUiReward() {
        var e;
        var t = this;
        !t.completionRewardClaimed &&
            !t.completionRewardPending &&
            t.levelStateManager.isWin &&
            t.isLevelTransitioning &&
            ((t.completionRewardPending = !0),
            null == (e = t.gameUi) || e.setCompletionActionsEnabled(!1),
            (t.isRewardedAdShowing = !0),
            adService.showRewarded(
                'level-complete-double-reward',
                function () {
                    t.isRewardedAdShowing = !1;
                    t.completionRewardPending &&
                        ((t.completionRewardPending = !1),
                        t.claimCompletionReward(GAME_ECONOMY_CONFIG.completionRewardedMultiplier));
                },
                function () {
                    var e;
                    t.isRewardedAdShowing = !1;
                    t.completionRewardPending &&
                        ((t.completionRewardPending = !1),
                        null == (e = t.gameUi) || e.setCompletionActionsEnabled(!0));
                }
            ));
    }
    onGameUiSkipLevel() {
        var t = this;
        t.isRewardedAdShowing ||
            t.isLevelTransitioning ||
            t.levelStateManager.isFailed ||
            ((t.isRewardedAdShowing = !0),
            adService.showRewarded(
                'level-skip',
                function () {
                    var e;
                    t.isRewardedAdShowing = !1;
                    t.levelStateManager.complete() &&
                        (null == (e = t.gameUi) || e.hideModal(), t.completeCurrentLevel(void 0, 0));
                },
                function () {
                    var e;
                    t.isRewardedAdShowing = !1;
                    showGlobalToast('请完整观看广告', null != (e = t.canvasNode) ? e : t.node);
                }
            ));
    }
    onGameUiNext() {
        var t = this;
        t.isInterstitialActionPending ||
            ((t.isInterstitialActionPending = !0),
            interstitialAdService.runAfterClick(
                {
                    placement: 'level-complete-next',
                    minLevel: 3,
                    clicks: 1
                },
                t.currentLevelIndex,
                function () {
                    t.isInterstitialActionPending = !1;
                    t.claimCompletionReward(1);
                }
            ));
    }
    onGameUiRewardedRevive() {
        var t = this;
        t.levelStateManager.isFailed &&
            !t.isRewardedAdShowing &&
            ((t.isRewardedAdShowing = !0),
            adService.showRewarded(
                'level-revive',
                function () {
                    t.isRewardedAdShowing = !1;
                    t.onGameUiRevive();
                },
                function () {
                    t.isRewardedAdShowing = !1;
                }
            ));
    }
    onGameUiRevive() {
        var e;
        var i;
        var t = this;
        if (t.levelStateManager.revive()) {
            t.failureStaminaAnimationToken += 1;
            var n = t.pendingFailureStamina;
            t.pendingFailureStamina = null;
            var r;
            var a = t.dockManager.removeFirstOccupied(3);
            (e = t.reviveCompensationBlasters).push.apply(
                e,
                a.filter(function (e) {
                    return e instanceof BlasterController && e.type === BlasterType.Normal;
                })
            );
            t.reviveCompensationGridRevision = -1;
            t.beginReviveBlasterDestruction(a);
            a.forEach(function (e) {
                var i;
                null == (i = t.pilotMechanics.get(e.id)) || i.destroy();
                t.pilotMechanics.delete(e.id);
                t.scissorsMechanics.delete(e.id);
                t.generatorMechanics.delete(e.id);
                t.hammerMechanics.delete(e.id);
                t.propellerMechanics.delete(e.id);
                t.dockedBlasterShotTimers.delete(e.id);
                t.blasterMorphAnimationElapsed.delete(e.id);
                t.inFlightBulletCounts.delete(e.id);
                t.blasterHiddenStates.delete(e.id);
                t.destroyingBlasterIds.has(e.id) || t.removePlaceableVisual(e.id);
            });
            t.saveService.setLastResult(null);
            null == (i = t.gameUi) || i.acceptRevive();
            n && (null == (r = t.gameUi) || r.updateStamina(n.after, n.before));
            t.levelReviveCount += 1;
            PS.track.levelRevive(t.currentLevelIndex, {
                progress: t.levelStateManager.progressPercentage,
                durationSeconds: t.getLevelDurationSeconds(),
                reviveCount: t.levelReviveCount
            });
            t.resolveReviveCompensation();
            t.levelStateManager.isWin || t.setStatus('LEVEL ' + t.currentLevelIndex + ' REVIVED');
        }
    }
    onGameUiAbandonRevive() {
        var e;
        var i;
        var t = this;
        var n = t.pendingFailureStamina;
        n && (null == (i = t.gameUi) || i.updateStamina(n.before));
        if (null != (e = t.gameUi) && e.abandonRevive()) {
            t.refundTemporaryGoldenCoins();
            if (n) {
                var r = ++t.failureStaminaAnimationToken;
                t.scheduleOnce(function () {
                    var e;
                    r === t.failureStaminaAnimationToken &&
                        t.levelStateManager.isFailed &&
                        (null == (e = t.gameUi) || e.updateStamina(n.after, n.before),
                        (t.pendingFailureStamina = null));
                }, 0.5);
            }
            t.levelLoseTracked ||
                ((t.levelLoseTracked = !0),
                PS.track.levelLose(t.currentLevelIndex, {
                    progress: t.levelStateManager.progressPercentage,
                    durationSeconds: t.getLevelDurationSeconds(),
                    reviveCount: t.levelReviveCount,
                    isReviveShow: !1
                }));
        }
    }
    onGameUiRestart() {
        this.restartCurrentLevel('settings_restart');
    }
    onGameUiRetry() {
        var t = this;
        t.isInterstitialActionPending ||
            ((t.isInterstitialActionPending = !0),
            interstitialAdService.runAfterClick(
                {
                    placement: 'level-failed-retry',
                    minLevel: 2,
                    clicks: 1
                },
                t.currentLevelIndex,
                function () {
                    t.isInterstitialActionPending = !1;
                    t.restartCurrentLevel('failed_retry');
                }
            ));
    }
    closeStaminaRecoveryForRestart() {
        this.isRewardedAdShowing ||
            (this.staminaRecoveryPopup && (this.staminaRecoveryPopup.node.active = !1),
            (this.pendingStaminaRestartReason = null));
    }
    purchaseStaminaForRestart() {
        var e;
        var i;
        var n = this.pendingStaminaRestartReason;
        n &&
            (this.saveService.trySpendCoins(1500)
                ? (this.saveService.addStamina(STAMINA_VIDEO_REWARD),
                  null == (e = this.gameUi) || e.updateCoins(this.saveService.getState().coins),
                  (this.staminaRecoveryPopup.node.active = !1),
                  (this.pendingStaminaRestartReason = null),
                  this.restartCurrentLevel(n))
                : showGlobalToast('金币不足', null != (i = this.canvasNode) ? i : this.node));
    }
    recoverStaminaForRestartByAd() {
        var e;
        this.pendingStaminaRestartReason &&
            !this.isRewardedAdShowing &&
            (null == (e = this.staminaRecoveryPopup) || e.setAdPending(!0),
            (this.isRewardedAdShowing = !0),
            adService.showRewarded(
                'stamina-recovery',
                function () {
                    var e;
                    this.isRewardedAdShowing = !1;
                    null == (e = this.staminaRecoveryPopup) || e.setAdPending(!1);
                    var i = this.pendingStaminaRestartReason;
                    i &&
                        (this.saveService.addStamina(STAMINA_VIDEO_REWARD),
                        (this.staminaRecoveryPopup.node.active = !1),
                        (this.pendingStaminaRestartReason = null),
                        this.restartCurrentLevel(i));
                },
                function () {
                    var e;
                    var i;
                    this.isRewardedAdShowing = !1;
                    null == (e = this.staminaRecoveryPopup) || e.setAdPending(!1);
                    showGlobalToast('请完整观看广告', null != (i = this.canvasNode) ? i : this.node);
                }
            ));
    }
    start() {
        this.applyWechatRenderScale();
        gameAudio.attach(this.node);
        gameAudio.preloadUiAudio();
        this.bootstrapScene();
        this.registerBrowserDebugProbe();
        this.setStatus('正在登录…');
        this.initializePlayerData();
    }
    applyWechatRenderScale() {
        var e;
        if (sys.platform === sys.Platform.WECHAT_GAME) {
            console.info('[CubeLand][WechatRuntime] ' + JSON.stringify(nr()));
            var t = null == (e = director.root) ? void 0 : e.pipeline;
            t && (t.shadingScale = 0.5);
        }
    }
    async initializePlayerData() {
        var t;
        var i;
        var r;
        r = this;
        await initializeSdk();
        await PS.seeg.getAbTest();
        this.playerStorage = prepareCloudPlayerStorage(PS.cloud) as any;
        isValid(this.node, !0) &&
            ((this.saveService = new SaveService(
                this.playerStorage,
                PS.seeg.usesTestGroupFeatures ? PASS_ABTEST_UPGRADE_EXPERIENCE : void 0
            )),
            null == (t = this.disposeStaminaSubscription) || t.call(this),
            (this.disposeStaminaSubscription = this.saveService.subscribe(function (e, t) {
                var i;
                var n;
                var a;
                null == (i = r.gameUi) || i.setInfiniteStamina('infinite' === t.mode);
                null == (n = r.gameUi) || n.updateStaminaStatus(t);
                r.pendingFailureStamina || null == (a = r.gameUi) || a.updateStamina(t.current);
            })),
            null == (i = this.gameUi) || i.updateCoins(this.saveService.getState().coins),
            this.setStatus('Loading voxel material textures'),
            this.loadVoxelMaterialTextures(function () {
                r.setStatus('Loading gameplay assets');
                r.loadGameplayPrefabs(function () {
                    r.setStatus('Loading level');
                    r.loadLevel();
                });
            }));
    }
    onEnable() {
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this);
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
        input.on(Input.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }
    onDisable() {
        input.off(Input.EventType.TOUCH_START, this.onTouchStart, this);
        input.off(Input.EventType.TOUCH_MOVE, this.onTouchMove, this);
        input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this);
        input.off(Input.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
        this.isObjectDragging = !1;
        this.pendingObjectDragDeltaX = 0;
        this.pendingObjectDragDeltaY = 0;
        this.stopMagnetBlasterBreathing();
        this.cancelMagnetCameraAnimation();
    }
    onDestroy() {
        var e;
        var t;
        var i;
        var n;
        var r;
        var a;
        director.off(Director.EVENT_AFTER_DRAW, this.onFirstGameplayFrameDrawn, this);
        director.off(Director.EVENT_BEFORE_DRAW, this.onPerformanceBeforeDraw, this);
        director.off(Director.EVENT_AFTER_DRAW, this.onPerformanceAfterDraw, this);
        null == (e = this.disposePerformanceMemoryWarning) || e.call(this);
        this.disposePerformanceMemoryWarning = null;
        this.completionRewardPending = !1;
        this.refundTemporaryGoldenCoins();
        this.stopVacuumBoosterEffect(!0);
        this.stopMagnetBlasterBreathing();
        this.hideGameplayGuideHighlight();
        this.unregisterBrowserDebugProbe();
        null == (t = this.disposeStaminaSubscription) || t.call(this);
        this.disposeStaminaSubscription = null;
        null == (i = this.gameUi) || i.destroy();
        this.gameUi = null;
        null == (n = this.staminaRecoveryPopup) || n.destroy();
        this.staminaRecoveryPopup = null;
        this.pendingStaminaRestartReason = null;
        null == (r = this.rewardReceivedPopup) || r.destroy();
        this.rewardReceivedPopup = null;
        this.blasterDisappearSpine.destroy();
        this.iceBreakSpine.destroy();
        this.clearGameplayNodes();
        this.destroyVoxelNodePool();
        this.megaMergeSpinePool.forEach(function (e) {
            return e.node.destroy();
        });
        this.megaMergeSpinePool.length = 0;
        null == (a = this.bulletEffectGraphics) || a.node.destroy();
        this.bulletEffectGraphics = null;
        this.bulletEffectTransform = null;
        this.voxelMaterials.forEach(function (e) {
            return e.destroy();
        });
        this.voxelMaterials.clear();
        this.mechanicMaterials.forEach(function (e) {
            return e.destroy();
        });
        this.mechanicMaterials.clear();
        this.shrinkingCoverMaterials.forEach(function (e) {
            return e.destroy();
        });
        this.shrinkingCoverMaterials.clear();
        this.wallMaterials.forEach(function (e) {
            return e.destroy();
        });
        this.wallMaterials.clear();
        this.blasterMaterials.forEach(function (e) {
            return e.destroy();
        });
        this.blasterMaterials.clear();
        this.mergedOutlineMeshes.forEach(function (e) {
            return e.destroy();
        });
        this.mergedOutlineMeshes.clear();
        this.iceWrapperMeshes.forEach(function (e) {
            return e.destroy();
        });
        this.iceWrapperMeshes.clear();
        this.largeCubeMeshes.forEach(function (e) {
            return e.destroy();
        });
        this.largeCubeMeshes.clear();
        this.destroyPooledEffectNodes();
    }
    update(e) {
        if (!this.isRewardedAdShowing && !this.isRewardPopupShowing) {
            var t = this.performanceOverlayEnabled;
            var i = t ? tr() : 0;
            var n = t && ++this.performanceProbeFrameSequence % 10 == 0;
            this.beginPerformanceProbeFrame(i);
            var r = Math.floor(Date.now() / 1e3);
            if (r !== this.lastStaminaRefreshSecond) {
                var a;
                var o;
                this.lastStaminaRefreshSecond = r;
                var s;
                var l = this.saveService.refresh();
                null == (a = this.gameUi) || a.setInfiniteStamina('infinite' === l.mode);
                null == (o = this.gameUi) || o.updateStaminaStatus(l);
                this.pendingFailureStamina || null == (s = this.gameUi) || s.updateStamina(l.current);
            }
            if (this.isMagnetCameraAnimating) {
                this.syncBlasterLabels();
                this.syncBlasterShadows();
                this.syncWorldLabels(e);
                this.syncRelationshipVisuals();
                return void this.finishPerformanceFrame(i, i, i, i);
            }
            if (this.isVacuumAnimating) {
                this.flushVacuumVisualSync(e);
                this.syncWorldLabels(e);
                return void this.finishPerformanceFrame(i, i, i, i);
            }
            var u = n ? tr() : 0;
            this.tryAutoFinishQueue();
            this.placeableManager.tick(e);
            this.placeableManager.consumeChainBreakCount() > 0 && gameAudio.playSfx('chainBreak');
            var c = this.placeableManager.consumeIceBreakCount();
            var h = this.placeableManager.consumeIceBreakBlasterIds();
            var d = this.placeableManager.consumeRevealedBlasterIds();
            this.placeableManager.consumeQueueChanged() &&
                (this.refreshQueuedBlasters(this.queueColumnCount),
                this.processFrontSpecialPlaceables(),
                this.tryAutoFinishQueue());
            this.playRevealedBlasterEffects(d);
            this.syncResolvedKeyUnlocks();
            this.updateSpecialPlaceableMechanics(e);
            this.updateMegaMergeAnimation(e);
            this.tryBeginMegaMerge();
            var p = this.flushNewlyRevealedVoxelNodes();
            this.finishPerformanceHotspotSample(0, u, n);
            u = n ? tr() : 0;
            this.applyPendingObjectDragRotation();
            this.updateClickableBlasterSway(e);
            this.updateStuckWarning(e);
            this.rotateLevelObject(e);
            var f = n ? tr() : 0;
            this.refreshCameraVisibility(e);
            this.finishPerformanceHotspotSample(19, f, n);
            p > 0 && this.syncTargetVisibility(0, !0);
            this.finishPerformanceHotspotSample(1, u, n);
            var m = t ? tr() : 0;
            u = n ? tr() : 0;
            this.tryFireDockedBlasters(e);
            this.updateBlasterMorphAnimations(e);
            this.updateBlasterDestructionAnimations(e);
            this.finishPerformanceHotspotSample(2, u, n);
            u = n ? tr() : 0;
            this.updateBullets(e);
            this.finishPerformanceHotspotSample(3, u, n);
            u = n ? tr() : 0;
            this.updateVoxelFragments(e);
            this.finishPerformanceHotspotSample(4, u, n);
            u = n ? tr() : 0;
            this.drawBulletEffects(e, n);
            this.finishPerformanceHotspotSample(5, u, n);
            var g = t ? tr() : 0;
            var v = (u = n ? tr() : 0);
            this.syncBlasterLabels();
            this.finishPerformanceHotspotSample(24, v, n);
            v = n ? tr() : 0;
            this.syncBlasterShadows();
            this.finishPerformanceHotspotSample(25, v, n);
            v = n ? tr() : 0;
            this.syncWorldLabels(e);
            this.finishPerformanceHotspotSample(26, v, n);
            this.finishPerformanceHotspotSample(9, u, n);
            var y = n ? tr() : 0;
            u = y;
            this.syncSpecialObjectVisuals();
            this.playQueueIceBreakSpines(h);
            c > 0 && gameAudio.playSfx('iceBreak');
            this.updateSpecialHitPulses(e);
            this.updateLargeCubeMaterials();
            this.updateColorBoxPlankBreaks(e);
            this.updateSpecialBreakVisuals(e, e);
            this.finishPerformanceHotspotSample(11, u, n);
            u = n ? tr() : 0;
            this.resolveReviveCompensation();
            this.finishPerformanceHotspotSample(14, u, n);
            u = n ? tr() : 0;
            this.flushDirtyVoxelBatchGroups();
            this.finishPerformanceHotspotSample(12, u, n);
            u = n ? tr() : 0;
            this.syncTargetVisibility(e);
            this.finishPerformanceHotspotSample(13, u, n);
            this.finishPerformanceHotspotSample(10, y, n);
            u = n ? tr() : 0;
            this.syncRelationshipVisuals();
            this.syncSpecialPlaceableMotion(e);
            this.syncUtilityKeyVisuals();
            this.finishPerformanceHotspotSample(15, u, n);
            var b = t ? tr() : 0;
            u = n ? tr() : 0;
            this.cleanupRemovedPlaceableVisuals();
            this.evaluateStuckState(e);
            this.updateAutoPlay(e);
            this.finishPerformanceHotspotSample(16, u, n);
            n && (this.performanceProbeHotspotSampleCount += 1);
            this.finishPerformanceFrame(i, m, g, b);
        }
    }
    finishPerformanceFrame(e, t, i, n) {
        var r;
        var a;
        var o;
        var s;
        if (this.performanceOverlayEnabled && !(e <= 0)) {
            var l = tr();
            var u = Math.max(0, l - e);
            this.performanceFrameCount += 1;
            this.performanceTotalMilliseconds += u;
            this.performanceLogicMilliseconds += Math.max(0, t - e);
            this.performanceCombatMilliseconds += Math.max(0, i - t);
            this.performanceVisualMilliseconds += Math.max(0, n - i);
            this.performanceStateMilliseconds += Math.max(0, l - n);
            this.recordPerformanceProbeFrame(e, t, i, n, l);
            var c = l - this.performanceWindowStartedAt;
            if (!(c < 1e3)) {
                var h = Math.max(1, this.performanceFrameCount);
                var d = null == (r = director.root) ? void 0 : r.device;
                var p =
                    this.landingSmokeParticles.length +
                    this.bulletImpacts.length +
                    this.voxelFogBursts.length +
                    this.megaMergeFlashes.length;
                var f = [
                    'FPS ' +
                        ((1e3 * h) / c).toFixed(1) +
                        '  DC ' +
                        (null != (a = null == d ? void 0 : d.numDrawCalls) ? a : 0) +
                        '  TRI ' +
                        ar(null != (o = null == d ? void 0 : d.numTris) ? o : 0),
                    'CPU ' +
                        (this.performanceTotalMilliseconds / h).toFixed(2) +
                        'ms  logic ' +
                        (this.performanceLogicMilliseconds / h).toFixed(2) +
                        '  combat ' +
                        (this.performanceCombatMilliseconds / h).toFixed(2),
                    'visual ' +
                        (this.performanceVisualMilliseconds / h).toFixed(2) +
                        '  state ' +
                        (this.performanceStateMilliseconds / h).toFixed(2),
                    'bullet ' +
                        this.bullets.length +
                        '  frag ' +
                        this.voxelFragments.length +
                        '  fx ' +
                        p +
                        '  label ' +
                        (this.worldLabelViews.size + this.blasterLabelNodes.size)
                ].join('\n');
                null == (s = this.gameUi) || s.setPerformanceOverlayText(f);
                this.resetPerformanceSample(l);
            }
        }
    }
    resetPerformanceSample(e?) {
        void 0 === e && (e = tr());
        this.performanceWindowStartedAt = e;
        this.performanceFrameCount = 0;
        this.performanceTotalMilliseconds = 0;
        this.performanceLogicMilliseconds = 0;
        this.performanceCombatMilliseconds = 0;
        this.performanceVisualMilliseconds = 0;
        this.performanceStateMilliseconds = 0;
    }
    beginPerformanceProbeFrame(e) {
        if (this.performanceOverlayEnabled && !(e <= 0)) {
            if (this.performanceProbeLastFrameStartedAt > 0) {
                var t = e - this.performanceProbeLastFrameStartedAt;
                this.performanceProbeMaxFrameInterval = Math.max(this.performanceProbeMaxFrameInterval, t);
                t > 40 && (this.performanceProbeFramesOver40Ms += 1);
                t > 50 && (this.performanceProbeFramesOver50Ms += 1);
            }
            this.performanceProbeLastFrameStartedAt = e;
        }
    }
    finishPerformanceHotspotSample(e, t, i) {
        !i || t <= 0 || (this.performanceProbeHotspotMilliseconds[e] += Math.max(0, tr() - t));
    }
    recordPerformanceProbeFrame(e, t, i, n, r) {
        this.performanceProbeFrameCount += 1;
        this.performanceProbeTotalMilliseconds += Math.max(0, r - e);
        this.performanceProbeLogicMilliseconds += Math.max(0, t - e);
        this.performanceProbeCombatMilliseconds += Math.max(0, i - t);
        this.performanceProbeVisualMilliseconds += Math.max(0, n - i);
        this.performanceProbeStateMilliseconds += Math.max(0, r - n);
        this.performanceProbeLastUpdateEndedAt = r;
        r - this.performanceProbeWindowStartedAt >= 5e3 && this.emitPerformanceProbeSample(r);
    }
    emitPerformanceProbeSample(e) {
        var t;
        var i;
        var n;
        var r;
        var a;
        var o;
        var s;
        var l;
        var u;
        var c;
        var h = this;
        var d = Math.max(1, e - this.performanceProbeWindowStartedAt);
        var p = Math.max(1, this.performanceProbeFrameCount);
        var f = Math.max(1, this.performanceProbeHotspotSampleCount);
        var m = null == (t = director.root) ? void 0 : t.device;
        var g = game.canvas;
        var v = view.getVisibleSize();
        var b = sr(this.targetNodes);
        var S = sr(this.blasterNodes);
        var w = {};
        Qi.forEach(function (e, t) {
            w[e] = or(h.performanceProbeHotspotMilliseconds[t] / f);
        });
        var C =
            this.landingSmokeParticles.length +
            this.bulletImpacts.length +
            this.voxelFogBursts.length +
            this.megaMergeFlashes.length;
        this.logPerformanceProbe({
            type: 'sample',
            elapsedSeconds: or((e - this.performanceProbeSessionStartedAt) / 1e3),
            level: this.currentLevelIndex,
            frame: {
                fps: or((1e3 * p) / d),
                averageIntervalMs: or(d / p),
                maxIntervalMs: or(this.performanceProbeMaxFrameInterval),
                over40Ms: this.performanceProbeFramesOver40Ms,
                over50Ms: this.performanceProbeFramesOver50Ms
            },
            cpu: {
                updateMs: or(this.performanceProbeTotalMilliseconds / p),
                logicMs: or(this.performanceProbeLogicMilliseconds / p),
                combatMs: or(this.performanceProbeCombatMilliseconds / p),
                visualMs: or(this.performanceProbeVisualMilliseconds / p),
                stateMs: or(this.performanceProbeStateMilliseconds / p),
                afterUpdateToDrawMs: or(
                    this.performanceProbeAfterDrawMilliseconds / Math.max(1, this.performanceProbeAfterDrawSamples)
                ),
                updateToBeforeDrawMs: or(
                    this.performanceProbeUpdateToBeforeDrawMilliseconds /
                        Math.max(1, this.performanceProbeDrawPhaseSamples)
                ),
                beforeToAfterDrawMs: or(
                    this.performanceProbeBeforeToAfterDrawMilliseconds /
                        Math.max(1, this.performanceProbeDrawPhaseSamples)
                ),
                hotspotSamples: this.performanceProbeHotspotSampleCount,
                hotspotsMs: w
            },
            render: {
                drawCalls: null != (i = null == m ? void 0 : m.numDrawCalls) ? i : 0,
                triangles: null != (n = null == m ? void 0 : m.numTris) ? n : 0,
                instances: null != (r = null == m ? void 0 : m.numInstances) ? r : 0,
                enginePixelRatio: screen.devicePixelRatio,
                physicalPixelRatio: rr(),
                shadingScale:
                    null != (a = null == (o = director.root) || null == (o = o.pipeline) ? void 0 : o.shadingScale)
                        ? a
                        : 1,
                canvasWidth: null != (s = null == g ? void 0 : g.width) ? s : 0,
                canvasHeight: null != (l = null == g ? void 0 : g.height) ? l : 0,
                visibleWidth: or(v.width),
                visibleHeight: or(v.height)
            },
            objects: {
                targetNodes: this.targetNodes.size,
                activeTargets: b,
                blasterNodes: this.blasterNodes.size,
                activeBlasters: S,
                bullets: this.bullets.length,
                fragments: this.voxelFragments.length,
                otherEffects: C,
                worldLabels: this.worldLabelViews.size,
                blasterLabels: this.blasterLabelNodes.size,
                relationships: this.relationshipVisuals.size,
                voxelBatches: this.voxelBatchGroups.size,
                pooledVoxels: this.voxelNodePool.length,
                pooledBullets: this.bulletNodePool.length,
                pooledFragments: this.voxelFragmentNodePool.length
            },
            state: {
                autoRotation: this.autoRotationEnabled,
                dragging: this.isObjectDragging,
                modalOpen: null != (u = null == (c = this.gameUi) ? void 0 : c.isModalOpen) && u,
                booster: this.activeGameplayBooster,
                memoryWarnings: this.performanceProbeMemoryWarningCount
            },
            memory: lr()
        });
        this.resetPerformanceProbeWindow(e);
    }
    resetPerformanceProbeWindow(e) {
        this.performanceProbeWindowStartedAt = e;
        this.performanceProbeFrameCount = 0;
        this.performanceProbeTotalMilliseconds = 0;
        this.performanceProbeLogicMilliseconds = 0;
        this.performanceProbeCombatMilliseconds = 0;
        this.performanceProbeVisualMilliseconds = 0;
        this.performanceProbeStateMilliseconds = 0;
        this.performanceProbeMaxFrameInterval = 0;
        this.performanceProbeFramesOver40Ms = 0;
        this.performanceProbeFramesOver50Ms = 0;
        this.performanceProbeAfterDrawMilliseconds = 0;
        this.performanceProbeAfterDrawSamples = 0;
        this.performanceProbeUpdateToBeforeDrawMilliseconds = 0;
        this.performanceProbeBeforeToAfterDrawMilliseconds = 0;
        this.performanceProbeDrawPhaseSamples = 0;
        this.performanceProbeBeforeDrawAt = 0;
        this.performanceProbeHotspotSampleCount = 0;
        this.performanceProbeHotspotMilliseconds.fill(0);
    }
    logPerformanceProbe(e) {
        console.info('[PerfProbe] ' + JSON.stringify(e));
    }
    tryAutoFinishQueue() {
        var e = this;
        if (
            this.isGameplayReady &&
            !this.isLevelTransitioning &&
            !this.levelStateManager.isWin &&
            !this.levelStateManager.isFailed &&
            null === this.activeGameplayBooster
        ) {
            var t = this.placeableManager.getFrontPlaceables().filter(function (e) {
                return e instanceof BlasterController && e.isPlaceable();
            });
            if (
                t.some(function (e) {
                    return (
                        e.type === BlasterType.Scissors ||
                        e.type === BlasterType.Hammer ||
                        e.type === BlasterType.Propeller
                    );
                })
            ) {
                this.processFrontSpecialPlaceables();
            } else {
                var i = this.placeableManager.getQueuedPlaceables().filter(function (e) {
                    return e instanceof BlasterController && e.isPlaceable(!0);
                });
                if (!(0 === i.length || i.length > this.dockManager.emptyCount)) {
                    this.autoFinishActive || (this.cancelStuckWarning(), (this.autoFinishActive = !0));
                    var n = t[0];
                    if (n) {
                        if (n.type !== BlasterType.Generator) {
                            var r = this.placeableManager.tryMoveFrontGroupToDock(n.column, this.dockManager);
                            0 !== r.length &&
                                (this.realignOccupiedDockNodes(r),
                                r.forEach(function (t) {
                                    e.moveBlasterNodeToDock(t);
                                    e.applyNormalBlasterDeparture(t, !0);
                                }),
                                this.refreshQueuedBlasters(this.queueColumnCount),
                                this.processFrontSpecialPlaceables());
                        } else {
                            this.tryEjectGeneratorBlaster(n);
                        }
                    }
                }
            }
        }
    }
    loadLevel(e?, t?) {
        var i;
        var n = this;
        void 0 === e && (e = this.saveService.getState().levelIndex);
        void 0 === t && (t = !1);
        this.pendingGameplayUnlock = null;
        null == (i = this.gameUi) || i.showLevelTransition();
        this.isGameplayReady && !this.levelStateManager.isWin && this.refundTemporaryGoldenCoins();
        var r = Number.isFinite(e) ? Math.max(1, Math.floor(e)) : 1;
        var a = levelDataIndexForProgress(r, this.levelCount);
        var o = levelResourcePathForIndex(a);
        this.currentLevelIndex = r;
        var s = ++this.levelEntrySequence;
        this.staminaFreeLevelEntries.clear();
        t && this.staminaFreeLevelEntries.add(s);
        if (shouldLoadLevelRemotely(BUILD, this.platformService.isMiniGame(), a)) {
            this.levelResourcePath = levelRemoteUrlForIndex(a);
            return void this.loadRemoteLevel(a, 1, s);
        }
        this.levelResourcePath = o;
        resources.load(o, JsonAsset, function (e, t) {
            if (e || !t) {
                n.isLevelTransitioning = !1;
                return void n.setStatus('Level load failed: ' + o);
            }
            n.createLevel(parseLevelData(JSON.stringify(t.json)), s);
        });
    }
    loadRemoteLevel(e, t?, i?) {
        var n = this;
        void 0 === t && (t = 1);
        void 0 === i && (i = this.levelEntrySequence);
        var r = levelRemoteUrlForIndex(e);
        assetManager.loadRemote(
            r,
            {
                ext: '.json',
                reload: !1,
                cacheEnabled: !0
            },
            function (a, o) {
                if (i === n.levelEntrySequence) {
                    if (a || !o) {
                        return t < 3
                            ? void n.loadRemoteLevel(e, t + 1)
                            : (console.error('[CubeLand] Remote level load failed: ' + r, a),
                              (n.isLevelTransitioning = !1),
                              void n.setStatus('Level load failed: ' + r));
                    }
                    var s = JSON.stringify((o as any).json);
                    assetManager.releaseAsset(o);
                    n.createLevel(parseLevelData(s), i);
                }
            }
        );
    }
    loadVoxelMaterialTextures(e) {
        var t = this;
        var i = assetManager.getBundle(STARTUP_BUNDLES.firstGame);
        if (!i) {
            console.error('[CubeLand] Bundle is not loaded: ' + STARTUP_BUNDLES.firstGame);
            this.setStatus('Gameplay asset bundle load failed');
            return void e();
        }
        var n = 24;
        var r = function () {
            0 == (n -= 1) && e();
        };
        i.load('textures/voxel/0_VoxelTexture/texture', Texture2D, function (e, i) {
            e || !i
                ? (console.error('[CubeLand] Voxel texture load failed: base', e),
                  t.setStatus('Voxel texture load failed: base'))
                : (t.voxelBaseTexture = i);
            r();
        });
        i.load('textures/voxel/0_VoxelNormal/texture', Texture2D, function (e, i) {
            e || !i
                ? (console.error('[CubeLand] Voxel texture load failed: normal', e),
                  t.setStatus('Voxel texture load failed: normal'))
                : (t.voxelNormalTexture = i);
            r();
        });
        i.load('effects/voxel', EffectAsset, function (e, i) {
            e || !i
                ? (console.error('[CubeLand] Voxel material load failed: effect', e),
                  t.setStatus('Voxel material load failed: effect'))
                : (t.voxelEffect = i);
            r();
        });
        i.load('effects/blaster', EffectAsset, function (e, i) {
            e || !i ? console.error('[CubeLand] Blaster material load failed: body', e) : (t.blasterEffect = i);
            r();
        });
        i.load('effects/blaster-outline', EffectAsset, function (e, i) {
            e || !i
                ? console.error('[CubeLand] Blaster material load failed: outline', e)
                : (t.blasterOutlineEffect = i);
            r();
        });
        i.load('textures/blaster/0_Palette/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] Blaster texture load failed: palette', e) : (t.blasterBaseTexture = i);
            r();
        });
        i.load('textures/blaster/0_QuestionMark/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] Blaster texture load failed: hidden', e) : (t.blasterHiddenTexture = i);
            r();
        });
        i.load('effects/golden', EffectAsset, function (e, i) {
            e || !i ? console.error('[CubeLand] Golden material load failed: effect', e) : (t.goldenEffect = i);
            r();
        });
        i.load('textures/golden/GoldenVoxel_16/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] Golden voxel texture load failed', e) : (t.goldenVoxelTexture = i);
            r();
        });
        i.load('textures/golden/GoldenCube_3/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] Golden blaster texture load failed', e) : (t.goldenBlasterTexture = i);
            r();
        });
        i.load('textures/golden/GoldGrain_1/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] Golden grain texture load failed', e) : (t.goldGrainTexture = i);
            r();
        });
        i.load('golden_coin/spriteFrame', SpriteFrame, function (e, n) {
            e || !n ? console.error('[CubeLand] Golden coin sprite load failed', e) : (t.goldenCoinSpriteFrame = n);
            r();
        });
        resources.load('sprite/shadow/spriteFrame', SpriteFrame, function (e, i) {
            e || !i
                ? console.error('[CubeLand] Blaster shadow sprite load failed', e)
                : (t.blasterShadowSpriteFrame = i);
            r();
        });
        i.load('effects/mechanic', EffectAsset, function (e, i) {
            e || !i ? console.error('[CubeLand] Mechanic material load failed', e) : (t.mechanicEffect = i);
            r();
        });
        i.load('effects/large-cube', EffectAsset, function (e, i) {
            e || !i ? console.error('[CubeLand] LargeCube material load failed: effect', e) : (t.largeCubeEffect = i);
            r();
        });
        i.load('textures/large-cube/0_VoxelTexture_3/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] LargeCube texture load failed: base', e) : (t.largeCubeBaseTexture = i);
            r();
        });
        i.load('textures/large-cube/Fbm_Texture_7/texture', Texture2D, function (e, i) {
            e || !i
                ? console.error('[CubeLand] LargeCube texture load failed: noise', e)
                : (t.largeCubeNoiseTexture = i);
            r();
        });
        i.load('textures/large-cube/Fbm_Texture_11/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] LargeCube texture load failed: mask', e) : (t.largeCubeMaskTexture = i);
            r();
        });
        i.load('effects/ice-shell', EffectAsset, function (e, i) {
            e || !i ? console.error('[CubeLand] Ice shell material load failed: effect', e) : (t.iceShellEffect = i);
            r();
        });
        i.load('textures/ice/IceTextures/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] Ice shell texture load failed', e) : (t.iceShellTexture = i);
            r();
        });
        i.load('effects/shrinking-cover', EffectAsset, function (e, i) {
            e || !i ? console.error('[CubeLand] ShrinkingCover material load failed', e) : (t.shrinkingCoverEffect = i);
            r();
        });
        i.load('effects/wall', EffectAsset, function (e, i) {
            e || !i ? console.error('[CubeLand] Wall material load failed', e) : (t.wallEffect = i);
            r();
        });
        i.load('textures/wall/WallObstacle_1/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] Wall texture load failed', e) : (t.wallTexture = i);
            r();
        });
        i.load('textures/vacuum/VacuumBooster2/texture', Texture2D, function (e, i) {
            e || !i ? console.error('[CubeLand] Vacuum hose texture load failed', e) : (t.vacuumHoseTexture = i);
            r();
        });
    }
    createLevel(e, t) {
        var i;
        var n;
        var r;
        var a;
        void 0 === t && (t = this.levelEntrySequence);
        if (!this.consumedLevelEntries.has(t)) {
            var o = this.staminaFreeLevelEntries.delete(t)
                ? {
                      charged: !1,
                      staminaBefore: 0,
                      regenStartMsBefore: 0
                  }
                : this.saveService.enterLevel(this.currentLevelIndex);
            if (!o) {
                this.isLevelTransitioning = !1;
                this.setStatus('体力不足，请先恢复体力');
                return void this.returnHomeForStaminaRecovery();
            }
            this.levelEntryStaminaReceipts.set(t, o);
            this.consumedLevelEntries.add(t);
            var s = Date.now();
            this.clearGameplayNodes();
            this.pendingDifficultySurge = this.currentLevelIndex === DIFFICULTY_SURGE_LEVEL;
            this.firstLevelTutorialStep = 1 === this.currentLevelIndex ? 'select-blaster' : 'inactive';
            this.firstLevelSelectTutorialTracked = !1;
            this.firstLevelRotateTutorialTracked = !1;
            this.isLevelTransitioning = !1;
            this.autoFinishActive = !1;
            this.autoPlayActionDelay = 2.2;
            this.autoPlayResultHandled = !1;
            this.autoPlayRecoveryStep = 0;
            this.autoPlayShotIdleElapsed = 0;
            this.autoPlayRotationPatternStep = 0;
            this.autoPlayGameplayUnlockWaiting = !1;
            this.completionRewardClaimed = !1;
            this.completionRewardPending = !1;
            this.cancelActiveGameplayBooster();
            this.pendingGameplayBoosterPurchase = null;
            this.isBoosterRewardPending = !1;
            this.indexBlasterData(e.blasterData);
            this.objectManager.initialize(e);
            this.placeableManager.initialize(e.blasterData);
            this.dockManager.initialize(e.dockCount);
            var u = e.blasterData.flat().filter(function (e) {
                return e.isPilot;
            }).length;
            this.pilotDockManager.initialize(u);
            this.levelStateManager.initialize(this.objectManager.remainingTargetableCount);
            this.levelReviveCount = 0;
            this.pendingFailureStamina = null;
            this.failureStaminaAnimationToken += 1;
            this.lastTrackedLevelProgressBucket = 0;
            this.levelLoseTracked = !1;
            this.levelExitTracked = !1;
            this.saveService.setLastResult(null);
            this.queueColumnCount = e.blasterData.length;
            this.createDockSlots(e.dockCount);
            this.createPilotDockSlots(u);
            var c = this.createCurrentObjectRoot(e);
            this.initializeVoxelBatchGroups(c);
            for (
                var h,
                    d = this.initializeWallBatchGroups(c),
                    p = createForOfIteratorHelperLoose(this.objectManager.targetables);
                !(h = p()).done;
            ) {
                var f = h.value;
                'Voxel' !== f.kind && this.createTargetNode(f, c);
            }
            for (var m, g = createForOfIteratorHelperLoose(this.objectManager.blockers); !(m = g()).done; ) {
                var v = m.value;
                (d && v instanceof WallBlocker) || this.createBlockerNode(v, c);
            }
            this.flushNewlyRevealedVoxelNodes();
            this.createQueuedBlasters(this.queueColumnCount);
            this.syncResolvedKeyUnlocks();
            this.syncUtilityKeyVisuals();
            this.initializeSpecialPlaceableMechanics(e.blasterData);
            this.refreshCameraVisibility(0, !0);
            this.syncTargetVisibility(0, !0);
            this.processFrontSpecialPlaceables();
            this.playQueuedBlasterEntrance(t);
            this.isGameplayReady = !0;
            director.once(Director.EVENT_AFTER_DRAW, this.onFirstGameplayFrameDrawn, this);
            var b = this.saveService.getState();
            var S = this.saveService.getStaminaSnapshot();
            null == (i = this.gameUi) || i.setInfiniteStamina('infinite' === S.mode);
            null == (n = this.gameUi) || n.updateStaminaStatus(S);
            null == (r = this.gameUi) ||
                r.startLevel(this.currentLevelIndex, b.coins, this.getGameplayPropCounts(), S.current);
            var P = getGameplayUnlockForLevel(this.currentLevelIndex);
            this.pendingGameplayUnlock = P && !this.saveService.hasShownGameplayUnlock(P.unlockLevel) ? P : null;
            null == (a = this.gameUi) || a.setDockSlotCount(e.dockCount);
            this.setStatus('LEVEL ' + this.currentLevelIndex);
            this.levelCreateDurationMs = Date.now() - s;
            this.levelStartedAtMs = Date.now();
            PS.track.levelStart(this.currentLevelIndex);
        }
    }
    bootstrapScene() {
        this.ensureCamera();
        this.ensureAmbientLight();
        this.ensureLight();
        this.ensureUiCamera();
        this.ensureCanvas();
        this.ensureGameUi();
    }
    ensureCamera() {
        var e;
        var t;
        var i;
        var n;
        var r = null != (e = null == (t = this.node.scene) ? void 0 : t.getChildByName('Main Camera')) ? e : null;
        r || ((r = new Node('Main Camera')), null == (n = this.node.scene) || n.addChild(r));
        var a = gameplayCameraPose();
        r.setPosition(a.position.x, a.position.y, a.position.z);
        r.lookAt(
            new Vec3(a.lookTarget.x, a.lookTarget.y, a.lookTarget.z),
            new Vec3(a.lookUp.x, a.lookUp.y, a.lookUp.z)
        );
        this.camera = null != (i = r.getComponent(Camera)) ? i : r.addComponent(Camera);
        this.camera.projection = Camera.ProjectionType.ORTHO;
        this.camera.orthoHeight = a.orthographicSize;
        this.camera.fov = a.fov;
        this.camera.near = 0.1;
        this.camera.far = 2000;
        this.camera.clearColor = new Color(37, 54, 96, 255);
        this.camera.visibility = Layers.Enum.DEFAULT;
    }
    ensureLight() {
        var e;
        var t;
        var i;
        var n;
        var r = null != (e = null == (t = this.node.scene) ? void 0 : t.getChildByName('Directional Light')) ? e : null;
        r || ((r = new Node('Directional Light')), null == (n = this.node.scene) || n.addChild(r));
        r.setPosition($i);
        var a = unityDirectionToCocos(en);
        var o = Vec3.add(new Vec3(), $i, new Vec3(a.x, a.y, a.z));
        r.lookAt(o);
        (null != (i = r.getComponent(DirectionalLight)) ? i : r.addComponent(DirectionalLight)).illuminance = 65e3;
    }
    ensureAmbientLight() {
        var e;
        var t = null == (e = this.node.scene) ? void 0 : e.globals.ambient;
        t && ((t.skyColor = tn), (t.groundAlbedo = nn), (t.skyIllum = 2e4));
    }
    ensureUiCamera() {
        var e;
        var t;
        var i;
        var n;
        var r = null != (e = null == (t = this.node.scene) ? void 0 : t.getChildByName('UI Camera')) ? e : null;
        r || ((r = new Node('UI Camera')), null == (n = this.node.scene) || n.addChild(r));
        r.layer = Layers.Enum.UI_2D;
        this.uiCamera = null != (i = r.getComponent(Camera)) ? i : r.addComponent(Camera);
        this.uiCamera.projection = Camera.ProjectionType.ORTHO;
        this.uiCamera.priority = 1;
        this.uiCamera.clearFlags = Camera.ClearFlag.DEPTH_ONLY;
        this.uiCamera.visibility = Layers.Enum.UI_2D;
    }
    ensureCanvas() {
        var e;
        var t;
        var i;
        var n;
        var r;
        var a = null != (e = null == (t = this.node.scene) ? void 0 : t.getChildByName('Canvas')) ? e : null;
        a || ((a = new Node('Canvas')), null == (r = this.node.scene) || r.addChild(a));
        a.layer = Layers.Enum.UI_2D;
        this.canvasNode = a;
        var o = null != (i = a.getComponent(Canvas)) ? i : a.addComponent(Canvas);
        this.uiCamera && (o.cameraComponent = this.uiCamera);
        (null != (n = a.getComponent(UITransform)) ? n : a.addComponent(UITransform)).setContentSize(
            UI_DESIGN_WIDTH,
            UI_DESIGN_HEIGHT
        );
        this.ensureBulletTrailGraphics();
    }
    ensureGameUi() {
        var e;
        var t = this;
        if (!this.gameUi && this.canvasNode && this.camera) {
            if (
                !(
                    this.gameBackgroundPrefab &&
                    this.gameUiPrefab &&
                    this.settingsPopupPrefab &&
                    this.exitRestartConfirmPopupPrefab &&
                    this.rewardReceivedPopupPrefab &&
                    this.staminaRecoveryPopupPrefab &&
                    this.propPurchasePopupPrefab &&
                    this.propGuidePopupPrefab &&
                    this.gameplayUnlockPopupPrefab &&
                    this.megaMergeGuidePopupPrefab
                )
            ) {
                console.error('[CubeLand] Game UI prefabs are not bound in Main.scene');
                return void this.setStatus('Game UI prefabs are not bound');
            }
            var i = view.getVisibleSize();
            var n = computeSafeInsets(i.height, sys.getSafeAreaRect(!1));
            var r = computeGameUiLayout(i.width, i.height, n);
            this.gameUi = new GameUiController({
                sceneRoot: null != (e = this.node.scene) ? e : this.node,
                canvas: this.canvasNode,
                gameplayCamera: this.camera,
                backgroundPrefab: this.gameBackgroundPrefab,
                uiPrefab: this.gameUiPrefab,
                settingsPopupPrefab: this.settingsPopupPrefab,
                exitRestartConfirmPopupPrefab: this.exitRestartConfirmPopupPrefab,
                propPurchasePopupPrefab: this.propPurchasePopupPrefab,
                propGuidePopupPrefab: this.propGuidePopupPrefab,
                gameplayUnlockPopupPrefab: this.gameplayUnlockPopupPrefab,
                megaMergeGuidePopupPrefab: this.megaMergeGuidePopupPrefab,
                layout: r,
                loadLevelThumbnailsRemotely: shouldUseRemoteLevelData(BUILD, this.platformService.isMiniGame()),
                getLevelCount: function () {
                    return t.levelCount;
                },
                callbacks: {
                    onSettings: t.onGameUiSettings.bind(t),
                    onAutoRotateToggle: t.onGameUiAutoRotateToggle.bind(t),
                    onProp: t.onGameUiProp.bind(t),
                    onPropPurchaseFree: t.onGameUiPropPurchaseFree.bind(t),
                    onPropPurchaseCoins: t.onGameUiPropPurchaseCoins.bind(t),
                    onPropPurchaseClose: t.onGameUiPropPurchaseClose.bind(t),
                    onPropGuideClose: t.onGameUiPropGuideClose.bind(t),
                    onUnlockDockSlot: t.onGameUiUnlockDockSlot.bind(t),
                    onHome: t.onGameUiHome.bind(t),
                    onShare: t.onGameUiShare,
                    onRestart: t.onGameUiRestart.bind(t),
                    onSkipLevel: t.onGameUiSkipLevel.bind(t),
                    onReward: t.onGameUiReward.bind(t),
                    onNext: t.onGameUiNext.bind(t),
                    onRevive: t.onGameUiRewardedRevive.bind(t),
                    onAbandonRevive: t.onGameUiAbandonRevive.bind(t),
                    onRetry: t.onGameUiRetry.bind(t),
                    getCurrentLevel: function () {
                        return t.currentLevelIndex;
                    },
                    onTestJumpToLevel: t.onGameUiTestJumpToLevel.bind(t),
                    onTestAddCoins: t.onGameUiTestAddCoins.bind(t),
                    onTestClearData: t.onGameUiTestClearData.bind(t),
                    onTestMode: function () {
                        return adService.setTestMode(!0);
                    },
                    onTestPerformanceOverlayChanged: t.onGameUiTestPerformanceOverlayChanged.bind(t),
                    getGameplayVisualTuning: function () {
                        return t.gameplayVisualTuning;
                    },
                    onTestGameplayVisualTuningChanged: t.onGameUiTestGameplayVisualTuningChanged.bind(t),
                    onTestRemoteLevelSourceChanged: t.onGameUiTestRemoteLevelSourceChanged.bind(t),
                    getTestAbTestGroupEnabled: function () {
                        return PS.seeg.isLevelAbTestGroup;
                    },
                    onTestAbTestGroupChanged: t.onGameUiTestAbTestGroupChanged.bind(t),
                    onTestAutoPlayChanged: t.onGameUiTestAutoPlayChanged.bind(t)
                }
            });
            var a = instantiate(this.rewardReceivedPopupPrefab);
            this.canvasNode.addChild(a);
            this.rewardReceivedPopup = new RewardReceivedPopupController(a, {
                onVisibilityChanged: function (e) {
                    t.isRewardPopupShowing = e;
                    e &&
                        isAutoPlayEnabled() &&
                        t.scheduleOnce(function () {
                            var e;
                            isAutoPlayEnabled() &&
                                t.isRewardPopupShowing &&
                                (null == (e = t.rewardReceivedPopup) || e.confirm());
                        }, 0.8);
                }
            });
            this.rewardReceivedPopup.resize(r.visibleWidth, r.visibleHeight);
            this.gameUi.setAutoRotateEnabled(this.autoRotationEnabled);
            this.gameUi.setGameplayBottomScale(this.gameplayVisualTuning.bottomScale);
            var o = GAME_ECONOMY_CONFIG.completionBaseCoins;
            this.gameUi.setCompletionRewardAmounts(o, o * GAME_ECONOMY_CONFIG.completionRewardedMultiplier);
        }
    }
    ensureBulletTrailGraphics() {
        var e;
        var t;
        if (this.canvasNode && !this.bulletEffectGraphics) {
            var i = new Node('BulletEffects');
            this.canvasNode.addChild(i);
            i.layer = Layers.Enum.UI_2D;
            i.setSiblingIndex(0);
            var n = null == (e = this.canvasNode.getComponent(UITransform)) ? void 0 : e.contentSize;
            var r = null != (t = i.getComponent(UITransform)) ? t : i.addComponent(UITransform);
            n && r.setContentSize(n);
            this.bulletEffectTransform = r;
            this.bulletEffectGraphics = i.addComponent(Graphics);
        }
    }
    createDockSlots(e) {
        for (var t = 0; t < e; t += 1) {
            this.createDockSlot(t, e + 1);
        }
    }
    createDockSlot(e, t) {
        var i;
        var n;
        var r = dockPosition(e, t);
        var a = r.z + (e >= 6 ? 0.9 : 0);
        var o = null == (i = this.gameUi) ? void 0 : i.getDockSlotScreenPosition(e);
        var s = o && null != (n = this.screenPointToDockPlane(o.x, o.y, a)) ? n : new Vec3(r.x, r.y, a);
        var l = new Node('DockSlot ' + e);
        this.node.addChild(l);
        l.layer = Layers.Enum.DEFAULT;
        l.setPosition(s.x, s.y, s.z);
        this.dockSlotNodes.set(e, l);
    }
    screenPointToDockPlane(e, t, i) {
        if (!this.camera) {
            return null;
        }
        var n = new geometry.Ray();
        this.camera.screenPointToRay(e, t, n);
        if (Math.abs(n.d.z) < 1e-6) {
            return null;
        }
        var r = (i - n.o.z) / n.d.z;
        return r < 0 ? null : new Vec3(n.o.x + n.d.x * r, n.o.y + n.d.y * r, i);
    }
    createPilotDockSlots(e) {
        for (
            var t = this.dockSlotNodes.size,
                i = this.dockSlotNodes.get(0),
                n = dockPosition(0, t),
                r = i ? i.position.y - n.y : 0,
                a = 0;
            a < e;
            a += 1
        ) {
            var o = Rn(a, e);
            var s = new Node('PilotDockSlot ' + a);
            this.node.addChild(s);
            s.layer = Layers.Enum.DEFAULT;
            s.setPosition(o.x, o.y + r, o.z);
            this.pilotDockSlotNodes.set(a, s);
        }
    }
    createCurrentObjectRoot(e) {
        var t = new Node('ObjectRoot');
        this.node.addChild(t);
        t.layer = Layers.Enum.DEFAULT;
        this.authoredRootEuler.set(e.rootLocalEulerAngles.x, e.rootLocalEulerAngles.y, e.rootLocalEulerAngles.z);
        this.idleRootEulerYOffset = 0;
        this.idleRotationStartDelayRemaining = 0.5;
        this.manualObjectRotation.set(0, 0, 0, 1);
        var i = levelObjectRootTransform(e.rootPosition, this.authoredRootEuler);
        this.levelObjectBasePosition.set(i.position.x, i.position.y + 3, i.position.z);
        var n = e.voxelizedObjectCenterPosition;
        var r = levelObjectScale();
        var a = voxelCentroid(
            e.layerData.flatMap(function (e) {
                return e.voxelPositions;
            }),
            n
        );
        this.objectRotationPivot.set(n.x + (a.x - n.x) * r.x, n.y + (a.y - n.y) * r.y, n.z + (a.z - n.z) * r.z);
        var o = levelObjectRuntimeRootRotation(this.authoredRootEuler);
        t.setRotation(new Quat(o.x, o.y, o.z, o.w));
        this.authoredRootRotation.set(o.x, o.y, o.z, o.w);
        this.objectRoot = t;
        this.syncObjectRootPosition();
        this.configureIdleRotation(e);
        var s = new Node('CurrentObject');
        t.addChild(s);
        s.layer = Layers.Enum.DEFAULT;
        s.setPosition(
            n.x - this.objectRotationPivot.x,
            n.y - this.objectRotationPivot.y,
            n.z - this.objectRotationPivot.z
        );
        s.setScale(r.x, r.y, r.z);
        this.currentObjectRoot = s;
        return s;
    }
    syncObjectRootPosition() {
        if (this.objectRoot) {
            var e = this.objectRoot.scale;
            this.objectRoot.setPosition(
                this.levelObjectBasePosition.x + this.objectRotationPivot.x * e.x,
                this.levelObjectBasePosition.y + this.objectRotationPivot.y * e.y,
                this.levelObjectBasePosition.z + this.objectRotationPivot.z * e.z
            );
        }
    }
    applyAuthoredRootRotation() {
        if (this.objectRoot) {
            var e = levelObjectRuntimeRootRotation({
                x: this.authoredRootEuler.x,
                y: this.authoredRootEuler.y + this.idleRootEulerYOffset,
                z: this.authoredRootEuler.z
            });
            this.authoredRootRotation.set(e.x, e.y, e.z, e.w);
            Quat.multiply(this.appliedObjectRootRotation, this.manualObjectRotation, this.authoredRootRotation);
            this.objectRoot.setRotation(this.appliedObjectRootRotation);
        }
    }
    flushNewlyRevealedVoxelNodes() {
        var e = this.objectManager.consumeNewlyRevealedTargetables();
        e.length > 0 && (this.lastExposureDeltaCount = e.length);
        for (var t, i = createForOfIteratorHelperLoose(e); !(t = i()).done; ) {
            var n = t.value;
            'Voxel' === n.kind && n.visible && !n.destroyed && this.revealVoxelTargetInBatch(n);
        }
        return e.length;
    }
    revealVoxelTargetInBatch(e) {
        var t = this.voxelBatchGroupKeyByTargetId.get(e.id);
        if (t) {
            var i = this.voxelBatchGroups.get(t);
            i && !i.targetIds.has(e.id) && (i.targetIds.add(e.id), this.dirtyVoxelBatchGroupKeys.add(t));
        }
    }
    initializeObjectViewportScale() {
        var e = this;
        if (this.objectRoot && this.currentObjectRoot && this.camera) {
            for (
                var t,
                    i = view.getVisibleSize(),
                    n = function (t) {
                        var n = e.camera.worldToScreen(t, new Vec3());
                        n.x = cameraScreenToVisibleCoordinate(n.x, e.camera.camera.width, i.width, view.getScaleX());
                        n.y = cameraScreenToVisibleCoordinate(n.y, e.camera.camera.height, i.height, view.getScaleY());
                        return n;
                    },
                    r = new Vec3(),
                    a = new Vec3(),
                    o = Number.POSITIVE_INFINITY,
                    s = Number.NEGATIVE_INFINITY,
                    u = Number.POSITIVE_INFINITY,
                    c = Number.NEGATIVE_INFINITY,
                    h = createForOfIteratorHelperLoose(this.currentObjectRoot.getComponentsInChildren(MeshRenderer));
                !(t = h()).done;
            ) {
                var p;
                var f = t.value;
                if (f.enabled && f.node.activeInHierarchy) {
                    var m = null == (p = f.model) ? void 0 : p.modelBounds;
                    if (m) {
                        for (var g = 0; g < 8; g += 1) {
                            r.set(
                                m.center.x + m.halfExtents.x * (0 == (1 & g) ? -1 : 1),
                                m.center.y + m.halfExtents.y * (0 == (2 & g) ? -1 : 1),
                                m.center.z + m.halfExtents.z * (0 == (4 & g) ? -1 : 1)
                            );
                            Vec3.transformMat4(a, r, f.node.worldMatrix);
                            var v = n(a);
                            o = Math.min(o, v.x);
                            s = Math.max(s, v.x);
                            u = Math.min(u, v.y);
                            c = Math.max(c, v.y);
                        }
                    }
                }
            }
            if (Number.isFinite(o) && Number.isFinite(s) && Number.isFinite(u) && Number.isFinite(c)) {
                var y = computeSafeInsets(i.height, sys.getSafeAreaRect(!1));
                var b = computeGameUiLayout(i.width, i.height, y);
                var S = (0.5 * b.visibleHeight + b.dockSlotsY + 200 + 77.5 + 16) * b.contentScale;
                var w = i.height - 180 * b.contentScale;
                var P = computeProjectedSizeTargetScale(
                    {
                        width: s - o,
                        height: c - u
                    },
                    i.width - 32,
                    w - S
                );
                !Number.isFinite(P) || P <= 0 || (this.objectRoot.setScale(P, P, P), this.syncObjectRootPosition());
            }
        }
    }
    materializeVoxelMotionNode(e, t) {
        if ('Voxel' !== e.kind) {
            return null;
        }
        var i = this.targetNodes.get(e.id);
        if (i) {
            return i;
        }
        var n = this.acquireVoxelMotionNode(e, t);
        this.targetNodes.set(e.id, n);
        return n;
    }
    acquireVoxelMotionNode(e, t) {
        var i;
        var n = null != (i = this.voxelNodePool.pop()) ? i : new Node('Target ' + e.id);
        n.children.slice().forEach(function (e) {
            return e.destroy();
        });
        t.addChild(n);
        this.configureVoxelTargetNode(n, e);
        return n;
    }
    initializeVoxelBatchGroups(e) {
        var t;
        var i;
        var n = this;
        var r = this.instantiateGameplayPrefab('voxel', 'VoxelBatchTemplate');
        var a = r.getComponentsInChildren(MeshRenderer)[0];
        var o = null != (t = null == a ? void 0 : a.mesh) ? t : null;
        var s = o ? zn(o.readAttribute(0, gfx.AttributeName.ATTR_POSITION)) : null;
        var l = o ? zn(o.readAttribute(0, gfx.AttributeName.ATTR_NORMAL)) : null;
        var u = o ? zn(o.readAttribute(0, gfx.AttributeName.ATTR_TEX_COORD)) : null;
        var c = o ? zn(o.readAttribute(0, gfx.AttributeName.ATTR_TANGENT)) : null;
        var h = null != (i = null == o ? void 0 : o.readIndices(0)) ? i : null;
        if (!(s && l && u && c && h)) {
            r.destroy();
            return void console.error('[CubeLand] Voxel batch template mesh is unreadable');
        }
        var d = new Map();
        var p = new Map();
        this.objectManager.targetables.forEach(function (e) {
            var t;
            var i;
            if ('Voxel' === e.kind) {
                var r = null != (t = p.get(e.colorType)) ? t : 0;
                var a = Math.floor(r / 1024);
                var o = e.colorType + ':' + a;
                var s = null != (i = d.get(o)) ? i : [];
                s.push(e);
                d.set(o, s);
                p.set(e.colorType, r + 1);
                n.voxelBatchGroupKeyByTargetId.set(e.id, o);
            }
        });
        d.forEach(function (t, i) {
            n.createDynamicVoxelBatchGroup(e, i, t, s, l, u, c, h);
        });
        r.destroy();
    }
    initializeWallBatchGroups(e) {
        var t;
        var i;
        var n = this;
        if (0 === this.objectManager.walls.length) {
            return !0;
        }
        var r = this.instantiateGameplayPrefab('voxel', 'WallBatchTemplate');
        var a = r.getComponentsInChildren(MeshRenderer)[0];
        var o = null != (t = null == a ? void 0 : a.mesh) ? t : null;
        var s = o ? zn(o.readAttribute(0, gfx.AttributeName.ATTR_POSITION)) : null;
        var l = o ? zn(o.readAttribute(0, gfx.AttributeName.ATTR_NORMAL)) : null;
        var u = o ? zn(o.readAttribute(0, gfx.AttributeName.ATTR_TEX_COORD)) : null;
        var c = o ? zn(o.readAttribute(0, gfx.AttributeName.ATTR_TANGENT)) : null;
        var h = null != (i = null == o ? void 0 : o.readIndices(0)) ? i : null;
        if (!(s && l && u && c && h)) {
            r.destroy();
            console.error('[CubeLand] Wall batch template mesh is unreadable');
            return !1;
        }
        var d = new Map();
        var p = new Map();
        this.objectManager.walls.forEach(function (e) {
            var t;
            var i;
            var r = An(e.position);
            var a = null != (t = p.get(r)) ? t : 0;
            var o = r + ':' + Math.floor(a / 1024);
            var s = null != (i = d.get(o)) ? i : [];
            s.push(e);
            d.set(o, s);
            p.set(r, a + 1);
            n.wallBatchGroupKeyByWallId.set(e.id, o);
        });
        d.forEach(function (t, i) {
            n.createWallBatchGroup(e, i, t, s, l, u, c, h);
        });
        r.destroy();
        return !0;
    }
    createWallBatchGroup(e, t, i, n, r, a, o, s) {
        var l = this;
        var u = n.length / 3;
        var c = new Float32Array(n.length * i.length);
        var h = new Float32Array(r.length * i.length);
        var p = new Float32Array(a.length * i.length);
        var m = new Float32Array(o.length * i.length);
        var g = u * i.length >= 65536 ? new Uint32Array(s.length * i.length) : new Uint16Array(s.length * i.length);
        var v = new Vec3();
        var y = new Vec3();
        i.forEach(function (e, t) {
            var i = randomUnityVoxelRotation();
            var b = new Quat(i.x, i.y, i.z, i.w);
            l.wallRotationsByWallId.set(e.id, b.clone());
            for (var S = 0; S < u; S += 1) {
                var w = 3 * S;
                v.set(n[w], n[w + 1], n[w + 2]);
                Vec3.transformQuat(y, v, b);
                var P = t * n.length + w;
                c[P] = y.x + e.position.x;
                c[P + 1] = y.y + e.position.y;
                c[P + 2] = y.z + e.position.z;
                v.set(r[w], r[w + 1], r[w + 2]);
                Vec3.transformQuat(y, v, b);
                var C = t * r.length + w;
                h[C] = y.x;
                h[C + 1] = y.y;
                h[C + 2] = y.z;
                var k = 4 * S;
                v.set(o[k], o[k + 1], o[k + 2]);
                Vec3.transformQuat(y, v, b);
                var x = t * o.length + k;
                m[x] = y.x;
                m[x + 1] = y.y;
                m[x + 2] = y.z;
                m[x + 3] = o[k + 3];
            }
            p.set(a, t * a.length);
            for (var M = t * u, R = t * s.length, T = 0; T < s.length; T += 1) {
                g[R + T] = s[T] + M;
            }
        });
        var b = new Node('WallBatch ' + t);
        var S = new Node('BatchedMesh');
        e.addChild(b);
        b.addChild(S);
        this.applyLayer(b, Layers.Enum.DEFAULT);
        var w = i.map(function (e) {
            return e.id;
        });
        var P = new Set(w);
        var C = g instanceof Uint32Array ? new Uint32Array(g.length) : new Uint16Array(g.length);
        var k = g instanceof Uint32Array ? new Uint32Array(g.length) : new Uint16Array(g.length);
        var x = writeStableVoxelIndexSegments(g, w, P, s.length, C);
        var M = jn(c);
        var R = utils.MeshUtils.createDynamicMesh(
            0,
            {
                positions: c,
                normals: h,
                uvs: p,
                tangents: m,
                indices16: C instanceof Uint16Array ? C : void 0,
                indices32: C instanceof Uint32Array ? C : void 0,
                minPos: M.min,
                maxPos: M.max
            },
            void 0,
            {
                maxSubMeshes: 1,
                maxSubMeshVertices: c.length / 3,
                maxSubMeshIndices: g.length
            }
        );
        var T = S.addComponent(MeshRenderer);
        T.mesh = R;
        T.setMaterial(this.getWallMaterial(Number.parseInt(t, 10)), 0);
        S.active = x > 0;
        this.wallBatchGroups.set(t, {
            root: b,
            batchedRoot: S,
            targetIds: P,
            dynamicMesh: R,
            sourceIndices: g,
            activeIndices: C,
            alternateActiveIndices: k,
            useAlternateActiveIndices: !0,
            orderedTargetIds: w,
            indicesPerTarget: s.length
        });
    }
    createDynamicVoxelBatchGroup(e, t, i, n, r, a, o, s) {
        var l = this;
        var u = n.length / 3;
        var c = new Float32Array(n.length * i.length);
        var h = new Float32Array(r.length * i.length);
        var p = new Float32Array(a.length * i.length);
        var m = new Float32Array(o.length * i.length);
        var g = u * i.length >= 65536 ? new Uint32Array(s.length * i.length) : new Uint16Array(s.length * i.length);
        var v = targetScaleForKind('Voxel');
        var y = new Vec3();
        var b = new Vec3();
        i.forEach(function (e, t) {
            var i = l.targetCenter(e);
            var S = randomUnityVoxelRotation();
            var w = new Quat(S.x, S.y, S.z, S.w);
            l.voxelRotationsByTargetId.set(e.id, w.clone());
            for (var P = 0; P < u; P += 1) {
                var C = 3 * P;
                y.set(n[C] * v.x, n[C + 1] * v.y, n[C + 2] * v.z);
                Vec3.transformQuat(b, y, w);
                var k = t * n.length + C;
                c[k] = b.x + i.x;
                c[k + 1] = b.y + i.y;
                c[k + 2] = b.z + i.z;
                y.set(r[C], r[C + 1], r[C + 2]);
                Vec3.transformQuat(b, y, w);
                var x = t * r.length + C;
                h[x] = b.x;
                h[x + 1] = b.y;
                h[x + 2] = b.z;
                var M = 4 * P;
                y.set(o[M], o[M + 1], o[M + 2]);
                Vec3.transformQuat(b, y, w);
                var R = t * o.length + M;
                m[R] = b.x;
                m[R + 1] = b.y;
                m[R + 2] = b.z;
                m[R + 3] = o[M + 3];
            }
            p.set(a, t * a.length);
            for (var T = t * u, B = t * s.length, I = 0; I < s.length; I += 1) {
                g[B + I] = s[I] + T;
            }
        });
        var S = new Node('VoxelBatch ' + t);
        var w = new Node('BatchedMesh');
        e.addChild(S);
        S.addChild(w);
        var P = i.map(function (e) {
            return e.id;
        });
        var C = new Set(
            i
                .filter(function (e) {
                    return e.visible;
                })
                .map(function (e) {
                    return e.id;
                })
        );
        var k = g instanceof Uint32Array ? new Uint32Array(g.length) : new Uint16Array(g.length);
        var x = g instanceof Uint32Array ? new Uint32Array(g.length) : new Uint16Array(g.length);
        var M = writeStableVoxelIndexSegments(g, P, C, s.length, k);
        var R = jn(c);
        var T = utils.MeshUtils.createDynamicMesh(
            0,
            {
                positions: c,
                normals: h,
                uvs: p,
                tangents: m,
                indices16: k instanceof Uint16Array ? k : void 0,
                indices32: k instanceof Uint32Array ? k : void 0,
                minPos: R.min,
                maxPos: R.max
            },
            void 0,
            {
                maxSubMeshes: 1,
                maxSubMeshVertices: c.length / 3,
                maxSubMeshIndices: g.length
            }
        );
        var B = w.addComponent(MeshRenderer);
        B.mesh = T;
        B.setMaterial(this.getVoxelMaterial(getUnityVoxelColor(i[0].colorType), i[0].colorType), 0);
        w.active = M > 0;
        this.voxelBatchGroups.set(t, {
            root: S,
            batchedRoot: w,
            targetIds: C,
            dynamicMesh: T,
            sourceIndices: g,
            activeIndices: k,
            alternateActiveIndices: x,
            useAlternateActiveIndices: !0,
            orderedTargetIds: P,
            indicesPerTarget: s.length
        });
    }
    flushDirtyVoxelBatchGroups() {
        for (var e, t = createForOfIteratorHelperLoose(this.dirtyVoxelBatchGroupKeys); !(e = t()).done; ) {
            var i = e.value;
            var n = this.voxelBatchGroups.get(i);
            n && this.updateDynamicVoxelBatchIndices(n);
        }
        this.dirtyVoxelBatchGroupKeys.clear();
    }
    updateDynamicVoxelBatchIndices(e) {
        if (e.dynamicMesh && e.sourceIndices && e.activeIndices && e.alternateActiveIndices) {
            var t = e.useAlternateActiveIndices ? e.alternateActiveIndices : e.activeIndices;
            var i = writeStableVoxelIndexSegments(
                e.sourceIndices,
                e.orderedTargetIds,
                e.targetIds,
                e.indicesPerTarget,
                t
            );
            e.dynamicMesh.updateSubMesh(0, {
                positions: kn,
                indices16: t instanceof Uint16Array ? t : void 0,
                indices32: t instanceof Uint32Array ? t : void 0
            });
            e.useAlternateActiveIndices = !e.useAlternateActiveIndices;
            e.batchedRoot.active = i > 0;
        }
    }
    destroyVoxelBatchGroup(e, t) {
        var i = t.dynamicMesh;
        var n = isValid(t.batchedRoot, !0) ? t.batchedRoot.getComponent(MeshRenderer) : null;
        (null == n ? void 0 : n.mesh) === i && (n.mesh = null);
        i && isValid(i, !0) && i.destroy();
        t.dynamicMesh = null;
        t.sourceIndices = null;
        t.activeIndices = null;
        t.alternateActiveIndices = null;
        isValid(t.root, !0) && t.root.destroy();
        this.voxelBatchGroups.delete(e);
    }
    removeWallFromBatch(e) {
        var t = this.wallBatchGroupKeyByWallId.get(e);
        if (t) {
            var i = this.wallBatchGroups.get(t);
            null != i && i.targetIds.delete(e) && this.updateDynamicVoxelBatchIndices(i);
            this.wallBatchGroupKeyByWallId.delete(e);
        }
    }
    destroyWallBatchGroup(e, t) {
        var i = t.dynamicMesh;
        var n = isValid(t.batchedRoot, !0) ? t.batchedRoot.getComponent(MeshRenderer) : null;
        (null == n ? void 0 : n.mesh) === i && (n.mesh = null);
        i && isValid(i, !0) && i.destroy();
        t.dynamicMesh = null;
        t.sourceIndices = null;
        t.activeIndices = null;
        t.alternateActiveIndices = null;
        isValid(t.root, !0) && t.root.destroy();
        this.wallBatchGroups.delete(e);
    }
    configureVoxelTargetNode(e, t) {
        var i = this.targetCenter(t);
        e.name = 'Target ' + t.id;
        e.layer = Layers.Enum.DEFAULT;
        e.setPosition(i.x, i.y, i.z);
        e.setRotation(new Quat());
        e.setScale(1, 1, 1);
        e.active = !0;
    }
    recycleVoxelTargetNode(e, t) {
        var i = this;
        this.targetNodes.delete(e);
        this.removeVoxelTargetFromBatch(e);
        this.voxelRotationsByTargetId.delete(e);
        isValid(t, !0) &&
            (Tween.stopAllByTarget(t),
            t.children.forEach(function (e) {
                return Tween.stopAllByTarget(e);
            }),
            t.children.slice().forEach(function (e) {
                e.removeFromParent();
                'VoxelBreakVisual' === e.name && i.voxelBreakVisualPool.length < 128
                    ? ((e.active = !1), i.voxelBreakVisualPool.push(e))
                    : e.destroy();
            }),
            (t.active = !1),
            t.removeFromParent(),
            this.voxelNodePool.length < 128 ? this.voxelNodePool.push(t) : t.destroy());
    }
    removeVoxelTargetFromBatch(e) {
        var t = this.voxelBatchGroupKeyByTargetId.get(e);
        if (t) {
            var i = this.voxelBatchGroups.get(t);
            null != i && i.targetIds.delete(e) && this.dirtyVoxelBatchGroupKeys.add(t);
            this.voxelBatchGroupKeyByTargetId.delete(e);
        }
    }
    hideVoxelTargetInBatch(e) {
        var t = this.voxelBatchGroupKeyByTargetId.get(e);
        var i = t ? this.voxelBatchGroups.get(t) : null;
        null != i && i.targetIds.delete(e) && this.dirtyVoxelBatchGroupKeys.add(t);
    }
    restoreVoxelTargetInBatch(e) {
        var t = this.voxelBatchGroupKeyByTargetId.get(e.id);
        var i = t ? this.voxelBatchGroups.get(t) : null;
        !i ||
            !e.visible ||
            e.destroyed ||
            e.visuallyDestroyed ||
            i.targetIds.has(e.id) ||
            (i.targetIds.add(e.id), this.dirtyVoxelBatchGroupKeys.add(t));
    }
    createTargetNode(e, t) {
        var i = this.objectManager.specialDataByTargetId.get(e.id);
        var n =
            e instanceof ShrinkingCoverTarget && i
                ? new Vec3(i.position.x, i.position.y, i.position.z)
                : this.targetCenter(e);
        var r = new Node('Target ' + e.id);
        t.addChild(r);
        r.layer = Layers.Enum.DEFAULT;
        r.setPosition(n.x, n.y, n.z);
        if (e instanceof LargeCubeTarget && i) {
            var a = new Node('LargeCubeVisual');
            r.addChild(a);
            this.applyLayer(a, Layers.Enum.DEFAULT);
            var o = a.addComponent(MeshRenderer);
            o.mesh = this.getLargeCubeMesh(e, i);
            this.applyLargeCubeMaterial(o, getUnityVoxelColor(e.colorType), e.id);
            this.registerSpecialHpLabels(
                e.id,
                r,
                t,
                i,
                function () {
                    return String(e.visualHealth);
                },
                0.85,
                r,
                e.id,
                2
            );
        } else {
            if (e instanceof ShrinkingCoverTarget && i) {
                var s = this.instantiateGameplayPrefab('shrinkingCover', 'ShrinkingCoverVisual');
                r.addChild(s);
                this.applyImportedVisualTransform(s, SHRINKING_COVER_VISUAL_TRANSFORM);
                this.applyLayer(s, Layers.Enum.DEFAULT);
                var u = this.toCocosColor(e.colorType);
                this.applyMechanicMaterialSlots(s, 'shrinkingCover', u);
                this.applyShrinkingCoverMaterial(s, e.colorType);
                this.orientToHpText(r, i);
            } else {
                if (e instanceof ScrewTarget && i) {
                    var c = Bn(e.id);
                    var h = 'playpenScrew' + (Bn(e.id) + 1);
                    var p = this.instantiateGameplayPrefab(h, 'PlaypenScrewVisual');
                    r.addChild(p);
                    this.applyImportedVisualTransform(p, PLAYPEN_SCREW_VISUAL_TRANSFORMS[c]);
                    this.applyLayer(p, Layers.Enum.DEFAULT);
                    this.applyMechanicMaterialSlots(p, h, this.toCocosColor(e.colorType));
                } else {
                    for (
                        var m,
                            g = targetScaleForKind(e.kind),
                            v = getUnityVoxelColor(e.colorType),
                            y = createForOfIteratorHelperLoose(e.positions);
                        !(m = y()).done;
                    ) {
                        var b = m.value;
                        var S = voxelToWorld(b);
                        var w = this.instantiateGameplayPrefab('Bomb' === e.kind ? 'bombVoxel' : 'voxel', 'Voxel');
                        var P = randomUnityVoxelRotation();
                        r.addChild(w);
                        w.setPosition(S.x - n.x, S.y - n.y, S.z - n.z);
                        w.setRotation(new Quat(P.x, P.y, P.z, P.w));
                        w.setScale(g.x, g.y, g.z);
                        this.applyLayer(w, Layers.Enum.DEFAULT);
                        this.applyVoxelMaterialColor(w, v, e.colorType);
                    }
                }
            }
        }
        r.active = e.visible && !e.visuallyDestroyed;
        this.targetNodes.set(e.id, r);
    }
    createBlockerNode(e, t) {
        var i = this;
        if (e instanceof WallBlocker) {
            this.materializeWallNode(e, t);
        } else {
            var n = this.objectManager.specialDataByObjectId.get(e.id);
            if (n) {
                var r = new Node('Blocker ' + e.id);
                t.addChild(r);
                r.layer = Layers.Enum.DEFAULT;
                r.setPosition(n.center.x, n.center.y, n.center.z);
                if (e instanceof IceWrapperBlocker) {
                    this.createIceShell(r, n);
                    this.registerSpecialHpLabels(
                        e.id,
                        r,
                        t,
                        n,
                        function () {
                            return String(e.visualHealth);
                        },
                        1.1,
                        r,
                        null,
                        2,
                        e.id
                    );
                } else {
                    if (e instanceof GiftWrapperBlocker) {
                        var a = new Node('GiftModelRoot');
                        r.addChild(a);
                        var o = new Vec3(
                            Math.max(1, n.size.x + 0.4),
                            Math.max(1, n.size.y + 0.4),
                            Math.max(1, n.size.z + 0.4)
                        );
                        this.applyImportedVisualTransform(a, GIFT_WRAPPER_VISUAL_PROFILE.model, o);
                        GIFT_WRAPPER_VISUAL_PROFILE.parts
                            .filter(function (e) {
                                return !1 !== e.active;
                            })
                            .forEach(function (e) {
                                return i.addProfileVisualPart(a, e);
                            });
                        this.applyLayer(a, Layers.Enum.DEFAULT);
                        this.orientToHpText(r, n);
                        this.registerGiftHpLabels(e.id, t, n, function () {
                            return String(e.visualHealth);
                        });
                    } else {
                        if (e instanceof PlaypenBlocker) {
                            var s = new Node('PlaypenModelRoot');
                            r.addChild(s);
                            this.applyImportedVisualTransform(s, PLAYPEN_VISUAL_PROFILE.model);
                            PLAYPEN_VISUAL_PROFILE.parts.forEach(function (e) {
                                return i.addProfileVisualPart(s, e);
                            });
                            PLAYPEN_SCREW_VISUAL_TRANSFORMS.forEach(function (t, n) {
                                var r = i.targetNodes.get(e.id + ':screw:' + n);
                                if (r) {
                                    s.addChild(r);
                                    i.applyImportedVisualTransform(r, t);
                                    var a = r.getChildByName('PlaypenScrewVisual');
                                    a && (a.setPosition(Vec3.ZERO), a.setRotation(Quat.IDENTITY), a.setScale(Vec3.ONE));
                                }
                            });
                            this.applyLayer(s, Layers.Enum.DEFAULT);
                            this.orientToHpText(r, n);
                        } else {
                            e instanceof ColorBoxBlocker &&
                                (r.setScale(1.02, 1.02, 1.02),
                                this.createColorBoxShell(r, e, n),
                                this.registerSpecialHpLabels(
                                    e.id,
                                    r,
                                    t,
                                    n,
                                    function () {
                                        return String(e.visualHealth);
                                    },
                                    1.1
                                ));
                        }
                    }
                }
                this.blockerNodes.set(e.id, r);
            }
        }
    }
    createIceShell(e, t) {
        var i = this.getIceWrapperMesh(t.size);
        var n = new Node('IceShell');
        e.addChild(n);
        n.setScale(on, on, on);
        this.applyLayer(n, Layers.Enum.DEFAULT);
        var r = n.addComponent(MeshRenderer);
        r.mesh = i;
        r.setMaterial(this.getIceShellMaterial(), 0);
        var a = new Node('IceShellOutline');
        e.addChild(a);
        a.setScale(on, on, on);
        this.applyLayer(a, Layers.Enum.DEFAULT);
        var o = a.addComponent(MeshRenderer);
        o.mesh = i;
        o.setMaterial(this.getIceShellOutlineMaterial(), 0);
    }
    getIceWrapperMesh(e) {
        var t = e.x + ':' + e.y + ':' + e.z;
        var i = this.iceWrapperMeshes.get(t);
        if (i) {
            return i;
        }
        var n = createRoundedBoxGeometry(e, 0.25, 8);
        var r = utils.MeshUtils.createMesh({
            positions: n.positions,
            normals: n.normals,
            uvs: n.uvs,
            indices: n.indices,
            minPos: new Vec3(n.min.x, n.min.y, n.min.z),
            maxPos: new Vec3(n.max.x, n.max.y, n.max.z)
        });
        this.iceWrapperMeshes.set(t, r);
        return r;
    }
    getLargeCubeMesh(e, t) {
        var i = 0 === t.voxelPositions.length || isCompleteVoxelBox(t.voxelPositions, t.size);
        var n = i ? 'solid:' + t.size.x + ':' + t.size.y + ':' + t.size.z : 'surface:' + e.id;
        var r = this.largeCubeMeshes.get(n);
        if (r) {
            return r;
        }
        var a = i ? createRoundedBoxGeometry(t.size, 0.5, 8) : createVoxelSurfaceGeometry(t.voxelPositions, t.center);
        var o = utils.MeshUtils.createMesh({
            positions: a.positions,
            normals: a.normals,
            uvs: a.uvs,
            indices: a.indices,
            minPos: new Vec3(a.min.x, a.min.y, a.min.z),
            maxPos: new Vec3(a.max.x, a.max.y, a.max.z)
        });
        this.largeCubeMeshes.set(n, o);
        return o;
    }
    syncIceWrapperVisual(e, t) {
        this.syncSpecialHitPulse(t.id, e, t.visualHealth, 0.2, 0.05);
    }
    createColorBoxShell(e, t, i) {
        var n = this;
        var r = this.toCocosColor(t.colorType);
        var a = (function (e, t) {
            var i = [];
            var n = function (e, n, r) {
                var a;
                var s = [];
                var l = Vn(e, 4);
                var u = Vn(n, 2);
                var c = new Vec3(yn, yn, yn);
                l.forEach(function (e) {
                    u.forEach(function (t) {
                        s.push(
                            Object.assign({}, r(e, t, c), {
                                reserved: !1,
                                breakAt: Number.MAX_SAFE_INTEGER
                            })
                        );
                    });
                });
                var h = null == (a = s[0]) ? void 0 : a.normal;
                var p =
                    h &&
                    t.some(function (e) {
                        return e.x * h.x + e.y * h.y + e.z * h.z > 0.9;
                    });
                s.length >= 3 &&
                    p &&
                    s
                        .map(function (e, t) {
                            return {
                                index: t,
                                distance: e.position.lengthSqr()
                            };
                        })
                        .sort(function (e, t) {
                            return e.distance - t.distance || e.index - t.index;
                        })
                        .slice(0, 2)
                        .forEach(function (e) {
                            var t = e.index;
                            s[t].reserved = !0;
                        });
                i.push(s);
            };
            var r = new Vec3(e.x / 2, e.y / 2, e.z / 2);
            n(e.x, e.z, function (e, t, i) {
                return {
                    position: new Vec3(e, r.y, t),
                    rotation: new Vec3(0, 0, 0),
                    scale: i.clone(),
                    normal: new Vec3(0, 1, 0)
                };
            });
            n(e.x, e.z, function (e, t, i) {
                return {
                    position: new Vec3(e, -r.y, t),
                    rotation: new Vec3(180, 0, 0),
                    scale: i.clone(),
                    normal: new Vec3(0, -1, 0)
                };
            });
            n(e.y, e.z, function (e, t, i) {
                return {
                    position: new Vec3(r.x, e, t),
                    rotation: new Vec3(0, 0, -90),
                    scale: i.clone(),
                    normal: new Vec3(1, 0, 0)
                };
            });
            n(e.y, e.z, function (e, t, i) {
                return {
                    position: new Vec3(-r.x, e, t),
                    rotation: new Vec3(0, 0, 90),
                    scale: i.clone(),
                    normal: new Vec3(-1, 0, 0)
                };
            });
            n(e.x, e.y, function (e, t, i) {
                return {
                    position: new Vec3(e, t, r.z),
                    rotation: new Vec3(90, 0, 0),
                    scale: i.clone(),
                    normal: new Vec3(0, 0, 1)
                };
            });
            n(e.x, e.y, function (e, t, i) {
                return {
                    position: new Vec3(e, t, -r.z),
                    rotation: new Vec3(-90, 0, 0),
                    scale: i.clone(),
                    normal: new Vec3(0, 0, -1)
                };
            });
            var a = i.map(function (e) {
                return e.filter(function (e) {
                    return !e.reserved;
                });
            });
            a.forEach(function (e) {
                return Dn(e);
            });
            var s = a.reduce(function (e, t) {
                return e + t.length;
            }, 0);
            a.forEach(function (e) {
                e.forEach(function (t, i) {
                    t.breakAt = Math.ceil(((i + 1) * s) / e.length);
                });
            });
            var l = a.flat().sort(function (e, t) {
                return e.breakAt - t.breakAt;
            });
            var u = i.flat().filter(function (e) {
                return e.reserved;
            });
            Dn(u);
            u.forEach(function (e, t) {
                e.breakAt = t + 1;
            });
            return [].concat(l, u);
        })(
            i.size,
            i.hpTexts.map(function (e) {
                return e.direction;
            })
        );
        this.colorBoxPlankLayouts.set(t.id, a);
        this.colorBoxStartedPlankCounts.set(t.id, 0);
        a.forEach(function (t, i) {
            var a = t.position;
            var o = t.rotation;
            var s = t.scale;
            var l = n.instantiateGameplayPrefab('colorBoxWood', 'ColorBoxPanel ' + i);
            e.addChild(l);
            l.setPosition(a);
            l.setRotationFromEuler(o.x, o.y, o.z);
            l.setScale(s);
            n.applyLayer(l, Layers.Enum.DEFAULT);
            n.applyMechanicMaterialSlots(l, 'colorBoxWood', r);
            var u = n.instantiateGameplayPrefab('colorBoxScrew', 'ColorBoxScrew ' + i);
            l.addChild(u);
            u.setPosition(bn);
            u.setRotation(Quat.IDENTITY);
            u.setScale(Vec3.ONE);
            n.applyLayer(u, Layers.Enum.DEFAULT);
            n.applyMechanicMaterialSlots(u, 'colorBoxScrew');
        });
    }
    syncColorBoxPlanks(e, t) {
        var i;
        var n;
        var r = null != (i = this.colorBoxPlankLayouts.get(t.id)) ? i : [];
        if (!(0 === r.length || t.maxHealth < 1)) {
            var a;
            var o;
            var s = r.filter(function (e) {
                return e.reserved;
            }).length;
            var l = r.length - s;
            var u = Math.max(0, Math.min(t.maxHealth, t.visualHealth));
            if (s >= t.maxHealth) {
                var c = Math.floor((r.length * (t.maxHealth - u)) / t.maxHealth);
                a = Math.min(l, c);
                o = Math.min(s, Math.max(0, c - a));
            } else {
                s <= u
                    ? ((a = Math.min(l, Math.floor((l * (t.maxHealth - u)) / (t.maxHealth - s)))), (o = 0))
                    : ((a = l), (o = Math.min(s, s - u)));
            }
            for (
                var h =
                        r.filter(function (e) {
                            return !e.reserved && e.breakAt <= a;
                        }).length + o,
                    d = null != (n = this.colorBoxStartedPlankCounts.get(t.id)) ? n : 0,
                    p = Math.min(r.length, Math.max(d, h)),
                    f = !1,
                    m = d;
                m < p;
                m += 1
            ) {
                var g = e.getChildByName('ColorBoxPanel ' + m);
                g &&
                    g.active &&
                    (this.pendingColorBoxPlankBreaks.set(t.id + ':' + m, {
                        panel: g,
                        elapsed: 0,
                        panelScale: g.scale.clone()
                    }),
                    (f = !0));
            }
            f && gameAudio.playSfx('colorBoxBreak');
            this.colorBoxStartedPlankCounts.set(t.id, p);
        }
    }
    updateColorBoxPlankBreaks(e) {
        var t = this;
        var i = Math.max(0, e);
        this.pendingColorBoxPlankBreaks.forEach(function (e, n) {
            var r;
            e.elapsed = Math.min(0.42, e.elapsed + i);
            r = e.elapsed < 0.12 ? 1 + 0.22 * Kn(e.elapsed / 0.12) : 1.22 * (1 - Yn((e.elapsed - 0.12) / 0.3));
            e.panel.setScale(e.panelScale.clone().multiplyScalar(r));
            e.elapsed < 0.42 || ((e.panel.active = !1), t.pendingColorBoxPlankBreaks.delete(n));
        });
    }
    syncLargeCubeWearProgress(e, t) {
        var i;
        var n = this.largeCubeMaterialStates.get(e);
        var r = Math.max(0, Math.min(1, t));
        !n ||
            Math.abs(n.progress - r) <= 1e-4 ||
            ((n.progress = r),
            n.material.setProperty('wearProgress', r),
            n.wearProgressHandle && (null == (i = n.material.passes[0]) || i.setUniform(n.wearProgressHandle, r)));
    }
    materializeWallNode(e, t?) {
        void 0 === t && (t = this.currentObjectRoot);
        var i = this.blockerNodes.get(e.id);
        if (i && isValid(i, !0)) {
            return i;
        }
        if (!t) {
            return null;
        }
        this.removeWallFromBatch(e.id);
        var n = this.instantiateGameplayPrefab('voxel', 'Wall ' + e.id);
        t.addChild(n);
        n.setPosition(e.position.x, e.position.y, e.position.z);
        n.setScale(1, 1, 1);
        var r = this.wallRotationsByWallId.get(e.id);
        if (!r) {
            var a = randomUnityVoxelRotation();
            r = new Quat(a.x, a.y, a.z, a.w);
            this.wallRotationsByWallId.set(e.id, r.clone());
        }
        n.setRotation(r);
        this.applyLayer(n, Layers.Enum.DEFAULT);
        this.applyWallMaterial(n, An(e.position));
        this.blockerNodes.set(e.id, n);
        return n;
    }
    updateLargeCubeMaterials() {
        this.largeCubeMaterialsNeedSync &&
            (this.largeCubeMaterialStates.forEach(function (e) {
                e.rendererSlots.forEach(function (t) {
                    var i = t.renderer;
                    var n = t.materialIndex;
                    i.getSharedMaterial(n) !== e.material && i.setSharedMaterial(e.material, n, !0);
                });
            }),
            (this.largeCubeMaterialsNeedSync = !1));
    }
    playVoxelEntrance(e) {
        var t = this;
        var i = this.currentObjectRoot;
        if (i) {
            var n = this.objectManager.targetables.filter(function (e) {
                return 'Voxel' === e.kind && e.visible && !e.destroyed;
            });
            if (0 !== n.length) {
                var r = Math.min.apply(
                    Math,
                    n.map(function (e) {
                        return t.targetCenter(e).y;
                    })
                );
                var a = Math.max.apply(
                    Math,
                    n.map(function (e) {
                        return t.targetCenter(e).y;
                    })
                );
                var o = Math.min.apply(
                    Math,
                    n.map(function (e) {
                        return t.targetCenter(e).x;
                    })
                );
                var s = Math.max.apply(
                    Math,
                    n.map(function (e) {
                        return t.targetCenter(e).x;
                    })
                );
                var l = Math.min.apply(
                    Math,
                    n.map(function (e) {
                        return t.targetCenter(e).z;
                    })
                );
                var u = Math.max.apply(
                    Math,
                    n.map(function (e) {
                        return t.targetCenter(e).z;
                    })
                );
                var c = Math.max(0.001, a - r);
                var h = 0.5 * (o + s);
                var d = 0.5 * (l + u);
                var p = n.length;
                this.isVoxelEntrancePlaying = !0;
                n.forEach(function (n) {
                    var a;
                    var o;
                    var s = t.targetCenter(n);
                    var l = (s.y - r) / c;
                    var u = 0.08 * l;
                    var m = (630 * l * Math.PI) / 180;
                    var g = s.x - h;
                    var v = s.z - d;
                    var y = new Node('VoxelEntrance ' + n.id);
                    i.addChild(y);
                    y.layer = Layers.Enum.DEFAULT;
                    y.setPosition(
                        h + g * Math.cos(m) - v * Math.sin(m),
                        s.y + 8 * l,
                        d + g * Math.sin(m) + v * Math.cos(m)
                    );
                    var b = t.instantiateGameplayPrefab('voxel', 'VoxelEntranceVoxel');
                    y.addChild(b);
                    var S =
                        null != (a = null == (o = t.voxelRotationsByTargetId.get(n.id)) ? void 0 : o.clone())
                            ? a
                            : new Quat();
                    b.setRotation(S);
                    var w = targetScaleForKind('Voxel');
                    b.setScale(w.x, w.y, w.z);
                    t.applyLayer(b, Layers.Enum.DEFAULT);
                    t.applyVoxelMaterialColor(b, getUnityVoxelColor(n.colorType), n.colorType);
                    t.hideVoxelTargetInBatch(n.id);
                    tween(y)
                        .delay(u)
                        .to(
                            0.75,
                            {
                                position: s
                            },
                            {
                                easing: 'cubicOut',
                                onUpdate: function (e, t) {
                                    var i = m * (1 - t);
                                    y.setPosition(
                                        h + g * Math.cos(i) - v * Math.sin(i),
                                        s.y + 8 * l * (1 - t),
                                        d + g * Math.sin(i) + v * Math.cos(i)
                                    );
                                }
                            }
                        )
                        .call(function () {
                            y.destroy();
                            e === t.levelEntrySequence &&
                                (t.restoreVoxelTargetInBatch(n),
                                0 == (p -= 1) &&
                                    ((t.isVoxelEntrancePlaying = !1),
                                    t.flushDirtyVoxelBatchGroups(),
                                    t.tryShowDifficultySurgeAfterVoxelEntrance(),
                                    t.isQueueEntrancePlaying || t.showFirstLevelSelectTutorial()));
                        })
                        .start();
                });
            }
        }
    }
    tryShowDifficultySurgeAfterVoxelEntrance() {
        var e = this;
        this.pendingDifficultySurge &&
            !this.isVoxelEntrancePlaying &&
            this.gameUi &&
            ((this.pendingDifficultySurge = !1),
            this.gameUi.showDifficultySurgeForLevel(this.currentLevelIndex, function () {
                return e.tryShowMegaMergeGuideAfterDifficultySurge();
            }));
    }
    tryShowMegaMergeGuideAfterDifficultySurge() {
        this.currentLevelIndex === DIFFICULTY_SURGE_LEVEL &&
            !this.saveService.hasShownMegaMergeGuide() &&
            this.gameUi &&
            (this.saveService.markMegaMergeGuideShown(), this.gameUi.showMegaMergeGuide());
    }
    playQueuedBlasterEntrance(e) {
        var t = this;
        if (this.camera) {
            var i = this.placeableManager
                .getQueuedPlaceables()
                .map(function (e) {
                    var i;
                    var n;
                    var r = t.blasterNodes.get(e.id);
                    if (null == r || !r.active) {
                        return null;
                    }
                    var a = t.camera.worldToScreen(r.worldPosition, new Vec3());
                    return {
                        node: r,
                        label: null != (i = t.blasterLabelNodes.get(e.id)) ? i : null,
                        shadow: null != (n = t.blasterShadowNodes.get(e.id)) ? n : null,
                        screenX: a.x,
                        screenY: a.y
                    };
                })
                .filter(function (e) {
                    return null !== e;
                })
                .sort(function (e, t) {
                    return t.screenY - e.screenY || e.screenX - t.screenX;
                });
            0 !== i.length &&
                (i.forEach(function (e) {
                    var t = e.node;
                    var i = e.label;
                    var n = e.shadow;
                    t.setScale(0, 0, 0);
                    null == i || i.setScale(0, 0, 0);
                    null == n || n.setScale(0, 0, 0);
                }),
                (this.isQueueEntrancePlaying = !0),
                gameAudio.preloadSfx('popSequence').then(function () {
                    if (e === t.levelEntrySequence && t.isGameplayReady) {
                        gameAudio.playSfx('popSequence');
                        var n = 1 === i.length ? 1.313 : 0.24;
                        var r = i.length > 1 ? (1.313 - n) / (i.length - 1) : 0;
                        i.forEach(function (e, t) {
                            var i = e.node;
                            var a = e.label;
                            var o = e.shadow;
                            if (isValid(i, !0)) {
                                var s = t * r;
                                tween(i)
                                    .delay(s)
                                    .to(
                                        n,
                                        {
                                            scale: Vec3.ONE
                                        },
                                        {
                                            easing: 'backOut'
                                        }
                                    )
                                    .start();
                                a &&
                                    isValid(a, !0) &&
                                    tween(a)
                                        .delay(s)
                                        .to(
                                            n,
                                            {
                                                scale: Vec3.ONE
                                            },
                                            {
                                                easing: 'backOut'
                                            }
                                        )
                                        .start();
                                o &&
                                    isValid(o, !0) &&
                                    tween(o)
                                        .delay(s)
                                        .to(
                                            n,
                                            {
                                                scale: Vec3.ONE
                                            },
                                            {
                                                easing: 'backOut'
                                            }
                                        )
                                        .start();
                            }
                        });
                        t.scheduleOnce(function () {
                            e === t.levelEntrySequence &&
                                ((t.isQueueEntrancePlaying = !1),
                                t.syncRelationshipVisuals(),
                                t.isVoxelEntrancePlaying || t.showFirstLevelSelectTutorial());
                        }, 1.313);
                    }
                }));
        }
    }
    createQueuedBlasters(e) {
        for (var t = 0; t < e; t += 1) {
            for (var i, n = createForOfIteratorHelperLoose(this.placeableManager.getColumn(t)); !(i = n()).done; ) {
                var r = i.value;
                this.createOrUpdateBlasterNode(r, e);
            }
        }
    }
    refreshQueuedBlasters(e) {
        for (var t = 0; t < e; t += 1) {
            for (var i, n = createForOfIteratorHelperLoose(this.placeableManager.getColumn(t)); !(i = n()).done; ) {
                var r = i.value;
                this.createOrUpdateBlasterNode(r, e);
            }
        }
    }
    playRevealedBlasterEffects(e) {
        var t = this;
        e.forEach(function (e) {
            return t.playBlasterRevealEffect(e);
        });
    }
    playBlasterRevealEffect(e) {
        var t = this.blasterNodes.get(e);
        null != t &&
            t.active &&
            this.camera &&
            this.gameUi &&
            (this.activeQueueShifts.has(e)
                ? this.pendingBlasterRevealEffects.add(e)
                : (this.pendingBlasterRevealEffects.delete(e),
                  this.gameUi.playBlasterRevealEffect(this.camera.worldToScreen(t.worldPosition, new Vec3()))));
    }
    playBlasterColorRevealFeedback(e) {
        gameAudio.playSfx('mysteryReveal');
        this.playBlasterRevealEffect(e);
    }
    createOrUpdateBlasterNode(e, t) {
        var i = this.blasterNodes.get(e.id);
        if (i) {
            var n = blasterQueuePosition(e.column, e.row, t);
            var r = new Vec3(n.x, n.y, n.z);
            'queued' === e.state
                ? this.shiftQueuedPlaceableNode(e.id, i, r)
                : (this.stopQueuedPlaceableShift(e.id), i.setPosition(r));
            i.setRotationFromEuler(0, 180, 0);
            i.setScale(1, 1, 1);
            this.ensurePlaceableVisual(e, i);
            this.updatePlaceableLabel(e);
            return void this.syncQueuedPlaceableRenderState(e, i);
        }
        var a = blasterQueuePosition(e.column, e.row, t);
        var o = new Node('Blaster ' + e.id);
        this.node.addChild(o);
        o.layer = Layers.Enum.DEFAULT;
        o.setPosition(a.x, a.y, a.z);
        o.setRotationFromEuler(0, 180, 0);
        o.setScale(1, 1, 1);
        this.ensurePlaceableVisual(e, o);
        this.blasterNodes.set(e.id, o);
        this.updatePlaceableLabel(e);
        this.syncQueuedPlaceableRenderState(e, o);
    }
    syncQueuedPlaceableRenderState(e, t) {
        var i = this.shouldRenderQueuedPlaceable(e);
        t.active = i;
        var n = this.blasterLabelNodes.get(e.id);
        n && (n.active = i);
    }
    shouldRenderQueuedPlaceable(e) {
        if ('queued' !== e.state || e.row < this.visibleQueueRowCount) {
            return !0;
        }
        if (!(e instanceof BlasterController)) {
            return !1;
        }
        for (var t = [e], i = new Set(); t.length > 0; ) {
            var n = t.pop();
            if (!i.has(n.id)) {
                i.add(n.id);
                if ('queued' === n.state && n.row < this.visibleQueueRowCount) {
                    return !0;
                }
                n.connectedGroup.forEach(function (e) {
                    return t.push(e);
                });
                'broken' !== n.chainState &&
                    n.chainGroup.forEach(function (e) {
                        return t.push(e);
                    });
            }
        }
        return !1;
    }
    setVisibleQueueRowCount(e) {
        var t = this;
        this.visibleQueueRowCount = e;
        this.placeableManager.getQueuedPlaceables().forEach(function (e) {
            var i = t.blasterNodes.get(e.id);
            i && t.syncQueuedPlaceableRenderState(e, i);
        });
    }
    shiftQueuedPlaceableNode(e, t, i) {
        var n = this;
        var r = this.activeQueueShifts.get(e);
        if (!t.active) {
            null == r || r.tween.stop();
            t.setPosition(i);
            return void this.activeQueueShifts.delete(e);
        }
        if (!(r && Gn(r.to, i) <= 1e-12)) {
            null == r || r.tween.stop();
            if (Gn(t.position, i) <= 1e-12) {
                t.setPosition(i);
                this.activeQueueShifts.delete(e);
                return void (this.pendingBlasterRevealEffects.has(e) && this.playBlasterRevealEffect(e));
            }
            var a;
            a = tween(t)
                .to(
                    0.3,
                    {
                        position: i
                    },
                    {
                        easing: 'sineInOut'
                    }
                )
                .call(function () {
                    var t;
                    (null == (t = n.activeQueueShifts.get(e)) ? void 0 : t.tween) === a &&
                        (n.activeQueueShifts.delete(e),
                        n.pendingBlasterRevealEffects.has(e) && n.playBlasterRevealEffect(e),
                        (n.scissorsMechanics.has(e) || n.hammerMechanics.has(e)) && n.processFrontSpecialPlaceables());
                });
            this.activeQueueShifts.set(e, {
                tween: a,
                to: i
            });
            a.start();
        }
    }
    stopQueuedPlaceableShift(e) {
        var t;
        null == (t = this.activeQueueShifts.get(e)) || t.tween.stop();
        this.activeQueueShifts.delete(e);
        this.pendingBlasterRevealEffects.delete(e);
    }
    ensurePlaceableVisual(e, t) {
        var i;
        e instanceof BlasterController && e.type === BlasterType.Normal && !e.pilot
            ? this.ensureBlasterShadow(e)
            : (null == (i = this.blasterShadowNodes.get(e.id)) || i.destroy(), this.blasterShadowNodes.delete(e.id));
        var n = this.blasterHiddenStates.get(e.id);
        this.blasterHiddenStates.set(e.id, e.hidden);
        !0 !== n ||
            e.hidden ||
            (gameAudio.playSfx('mysteryReveal'),
            t.setScale(1, 1, 1),
            tween(t)
                .to(0.12, {
                    scale: new Vec3(1.2, 1.2, 1.2)
                })
                .to(0.12, {
                    scale: Vec3.ONE
                })
                .start());
        return e instanceof KeyPlaceable
            ? this.ensureSinglePlaceableVisual(e, t, 'key', 'key')
            : e instanceof LockPlaceable
              ? this.ensureSinglePlaceableVisual(e, t, 'lock', 'lock')
              : this.ensureBlasterVisual(e, t);
    }
    ensureBlasterShadow(e) {
        var t;
        var i = e.id;
        var n = this.blasterShadowNodes.get(i);
        n ||
            (((n = new Node('BlasterShadow ' + i)).layer = Layers.Enum.UI_3D),
            null == (t = this.gameUi) || t.getBackgroundCanvasNode().addChild(n),
            n
                .addComponent(UITransform)
                .setContentSize(
                    140 * this.gameplayVisualTuning.bottomScale,
                    140 * this.gameplayVisualTuning.bottomScale
                ),
            (n.addComponent(Sprite).sizeMode = Sprite.SizeMode.CUSTOM),
            this.blasterShadowNodes.set(i, n));
        var r = n.getComponent(Sprite);
        r &&
            ((r.color = new Color(255, 255, 255, Math.round(255 * this.gameplayVisualTuning.shadowOpacity))),
            this.blasterShadowSpriteFrame && (r.spriteFrame = this.blasterShadowSpriteFrame));
        n.active = Boolean(this.blasterShadowSpriteFrame);
    }
    syncBlasterShadows() {
        var e = this;
        this.gameUi &&
            this.blasterShadowNodes.forEach(function (t, i) {
                var n;
                if (t && isValid(t, !0)) {
                    var r = e.blasterNodes.get(i);
                    if (r && isValid(r, !0)) {
                        var a = (null != (n = r.getChildByName('BlasterVisual')) ? n : r).worldPosition;
                        e.blasterShadowWorldPosition.set(a.x, a.y - 0.5, a.z);
                        e.gameUi.positionBackgroundNode(t, e.blasterShadowWorldPosition);
                        t.setPosition(
                            t.position.x + e.gameplayVisualTuning.shadowOffsetX,
                            t.position.y + e.gameplayVisualTuning.shadowOffsetY,
                            0
                        );
                        t.active = r.active && Boolean(e.blasterShadowSpriteFrame);
                    } else {
                        t.active = !1;
                    }
                } else {
                    e.blasterShadowNodes.delete(i);
                }
            });
    }
    getDockBlasterPosition(e, t) {
        return new Vec3(e.x, e.y + (t.isMega ? 0.05 : 0.15), e.z);
    }
    selectBlasterPrefabKey(e) {
        return e.isMega
            ? 'megaBlaster'
            : ('queued' === e.state && e.iceHp > 0) || ('queued' === e.state && e.row > 0)
              ? 'blasterRear'
              : 'docked' === e.state || e.isFrontRow
                ? 'blaster'
                : 'blasterStatic';
    }
    ensureBlasterVisual(e, t) {
        if (e.pilot) {
            return this.ensureCompositePlaceableVisual(e, t, 'pilot', COMPOSITE_PLACEABLE_VISUAL_PROFILES.pilot);
        }
        if (e.type === BlasterType.Scissors) {
            return this.ensureCompositePlaceableVisual(e, t, 'scissors', COMPOSITE_PLACEABLE_VISUAL_PROFILES.scissors);
        }
        if (e.type === BlasterType.Generator) {
            return this.ensureCompositePlaceableVisual(
                e,
                t,
                'generator',
                COMPOSITE_PLACEABLE_VISUAL_PROFILES.generator
            );
        }
        if (e.type === BlasterType.Hammer) {
            return this.ensureCompositePlaceableVisual(e, t, 'hammer', COMPOSITE_PLACEABLE_VISUAL_PROFILES.hammer);
        }
        if (e.type === BlasterType.Propeller) {
            return this.ensureCompositePlaceableVisual(
                e,
                t,
                'propeller',
                COMPOSITE_PLACEABLE_VISUAL_PROFILES.propeller
            );
        }
        var i = this.selectBlasterPrefabKey(e);
        var n = this.blasterVisualKeys.get(e.id);
        var r = t.getChildByName('BlasterVisual');
        if (!r || n !== i) {
            var a;
            var o;
            null == (a = r) || a.removeFromParent();
            null == (o = r) || o.destroy();
            var s = t.getChildByName('IceOverlay');
            null == s || s.removeFromParent();
            null == s || s.destroy();
            r = this.instantiateGameplayPrefab(i, 'BlasterVisual');
            t.addChild(r);
            r.setPosition(0, 0, 0);
            this.blasterVisualKeys.set(e.id, i);
        }
        var l = 'queued' === e.state && e.row > 0 ? 1 : this.gameplayVisualTuning.bottomScale;
        r.setScale(l, l, l);
        r.setRotationFromEuler(15, 0, 0);
        this.applyLayer(r, Layers.Enum.DEFAULT);
        this.applyBlasterMaterials(r, e, 'blasterStatic' === i || 'blasterRear' === i);
        this.syncDynamicBlasterOutline(r, e, i);
        this.swayingClickableBlasterIds.has(e.id) && this.applyClickableBlasterSwayMaterial(e, r);
        this.blasterMorphAnimationElapsed.has(e.id) || this.applyMorphWeights(r, BLASTER_IDLE_MORPH_WEIGHTS);
        this.syncBlasterStateOverlay(e, t);
        return r;
    }
    updateClickableBlasterSway(e) {
        var t = this;
        if ('magnet' !== this.activeGameplayBooster) {
            this.clickableBlasterJellyElapsed += Math.max(0, e);
            var i = Math.sin(3 * this.clickableBlasterJellyElapsed);
            var n = Math.abs(i);
            var r = this.clickableBlasterActiveIds;
            r.clear();
            this.placeableManager.getFrontPlaceables().forEach(function (e) {
                var a;
                if (e instanceof BlasterController && e.type === BlasterType.Normal && 'queued' === e.state) {
                    var o = null == (a = t.blasterNodes.get(e.id)) ? void 0 : a.getChildByName('BlasterVisual');
                    o &&
                        (r.add(e.id),
                        t.blockedBlasterShakes.has(e.id)
                            ? t.syncIceOverlayPosition(o)
                            : t.updateClickableBlasterJellyVisual(o, i, n),
                        t.swayingClickableBlasterIds.has(e.id) || t.applyClickableBlasterSwayMaterial(e, o));
                }
            });
            this.dockManager.occupied.forEach(function (e) {
                t.updateDockedBlasterSway(e, i, n, r);
            });
            this.pilotDockManager.occupied.forEach(function (e) {
                t.updateDockedBlasterSway(e, i, n, r);
            });
            this.swayingClickableBlasterIds.forEach(function (e) {
                r.has(e) || t.restoreClickableBlasterSway(e);
            });
            this.swayingClickableBlasterIds.clear();
            r.forEach(function (e) {
                return t.swayingClickableBlasterIds.add(e);
            });
        } else {
            this.stopClickableBlasterSway();
        }
    }
    stopClickableBlasterSway() {
        var e = this;
        this.swayingClickableBlasterIds.forEach(function (t) {
            return e.restoreClickableBlasterSway(t);
        });
        this.clickableBlasterActiveIds.forEach(function (t) {
            e.swayingClickableBlasterIds.has(t) || e.restoreClickableBlasterSway(t);
        });
        this.swayingClickableBlasterIds.clear();
        this.clickableBlasterActiveIds.clear();
    }
    restoreClickableBlasterSway(e) {
        var t;
        var i = this.placeableManager.getPlaceable(e);
        var n = null == (t = this.blasterNodes.get(e)) ? void 0 : t.getChildByName('BlasterVisual');
        if (i instanceof BlasterController && n) {
            n.setPosition(0, 0, 0);
            var r = this.gameplayVisualTuning.bottomScale;
            n.setScale(r, r, r);
            n.setRotationFromEuler(15, 0, 0);
            this.syncIceOverlayPosition(n);
            this.applyClickableBlasterSwayMaterial(i, n, !1);
        }
    }
    updateDockedBlasterSway(e, t, i, n) {
        var r;
        if (
            e instanceof BlasterController &&
            e.type === BlasterType.Normal &&
            'docked' === e.state &&
            !this.screenVisibleTargetables.some(function (t) {
                return e.canTarget(t);
            })
        ) {
            var a = null == (r = this.blasterNodes.get(e.id)) ? void 0 : r.getChildByName('BlasterVisual');
            a &&
                (n.add(e.id),
                this.blockedBlasterShakes.has(e.id)
                    ? this.syncIceOverlayPosition(a)
                    : this.updateClickableBlasterJellyVisual(a, t, i),
                this.swayingClickableBlasterIds.has(e.id) || this.applyClickableBlasterSwayMaterial(e, a));
        }
    }
    updateClickableBlasterJellyVisual(e, t, i) {
        e.setPosition(0.035 * t, 0.018 * -i, 0);
        e.setScale(
            this.gameplayVisualTuning.bottomScale * (1 + 0.045 * i),
            this.gameplayVisualTuning.bottomScale * (1 - 0.055 * i),
            this.gameplayVisualTuning.bottomScale
        );
        e.setRotationFromEuler(15, 0, 0);
        this.syncIceOverlayPosition(e);
    }
    syncIceOverlayPosition(e) {
        var t;
        var i = null == (t = e.parent) ? void 0 : t.getChildByName('IceOverlay');
        i &&
            (i.setPosition(e.position.x, e.position.y, 0),
            i.children.forEach(function (t) {
                t.setRotation(e.rotation);
                t.setScale(e.scale);
            }));
    }
    applyClickableBlasterSwayMaterial(e, t, i?) {
        if ('blaster' === this.blasterVisualKeys.get(e.id)) {
            this.applyBlasterMaterials(t, e, !1, !1);
            this.syncDynamicBlasterOutline(t, e, 'blaster');
            var n = t.getChildByName('BlasterOutlineVisual');
            n && this.applyBlasterOutlineMaterial(n, e.color, e.hidden, !1);
        }
    }
    ensureSinglePlaceableVisual(e, t, i, n) {
        var r;
        var a = this.blasterVisualKeys.get(e.id);
        var o = t.getChildByName('BlasterVisual');
        (o && a === i) ||
            (null == (r = o) || r.destroy(),
            (o = this.instantiateGameplayPrefab(n, 'BlasterVisual')),
            t.addChild(o),
            this.blasterVisualKeys.set(e.id, i));
        o.setPosition(0, 'lock' === n ? -0.1 : -0.15, 0);
        var s = ('key' === n ? 0.6 : 0.5) * this.gameplayVisualTuning.bottomScale;
        o.setScale(s, s, s);
        o.setRotation(Quat.IDENTITY);
        this.applyLayer(o, Layers.Enum.DEFAULT);
        'lock' === n && this.ensureLockHandle(o);
        this.applyKeyLockMaterial(o);
        this.syncKeyLockOutline(o, n);
        return o;
    }
    syncKeyLockOutline(e, t) {
        var i;
        var n = e.getChildByName('KeyLockOutlineVisual');
        this.blasterOutlineEffect
            ? (n ||
                  ((n = this.instantiateGameplayPrefab(t, 'KeyLockOutlineVisual')),
                  e.addChild(n),
                  n.setPosition(0, 0, 0),
                  n.setRotation(Quat.IDENTITY),
                  n.setScale(1, 1, 1)),
              'lock' === t && this.ensureLockHandle(n),
              this.applyLayer(n, Layers.Enum.DEFAULT),
              this.applyBlasterOutlineMaterial(n, ColorType.None))
            : null == (i = n) || i.destroy();
    }
    ensureLockHandle(e) {
        var t = e.getChildByName('LockHandleVisual');
        t || ((t = this.instantiateGameplayPrefab('lockHandle', 'LockHandleVisual')), e.addChild(t));
        t.setPosition(-0.25956917, 0.11191299, -0.29877955);
        t.setRotation(Quat.IDENTITY);
        t.setScale(1, 1, 1);
        return t;
    }
    ensureCompositePlaceableVisual(e, t, i, n) {
        var r = this;
        var a = this.blasterVisualKeys.get(e.id);
        var o = t.getChildByName('BlasterVisual');
        if (!o || a !== i) {
            var s;
            null == (s = o) || s.destroy();
            o = new Node('BlasterVisual');
            t.addChild(o);
            var l = new Node('ModelRoot');
            o.addChild(l);
            this.applyImportedVisualTransform(l, n.model);
            n.parts
                .filter(function (e) {
                    return !1 !== e.active;
                })
                .forEach(function (e) {
                    return r.addProfileVisualPart(l, e);
                });
            this.blasterVisualKeys.set(e.id, i);
        }
        var u = 'queued' === e.state && e.row > 0 ? 1 : this.gameplayVisualTuning.bottomScale;
        o.setScale(u, u, u);
        o.setRotationFromEuler(15, 0, 0);
        this.applyLayer(o, Layers.Enum.DEFAULT);
        'scissors' === i && this.syncScissorsOutline(o);
        if ('pilot' === i) {
            var c;
            var h = null == (c = o.getChildByName('ModelRoot')) ? void 0 : c.getChildByName('PilotBlasterBody');
            h &&
                (this.applyBlasterMaterials(h, e),
                this.blasterMorphAnimationElapsed.has(e.id) || this.applyMorphWeights(h, BLASTER_IDLE_MORPH_WEIGHTS));
        }
        this.syncBlasterStateOverlay(e, t);
        e.type === BlasterType.Generator && this.syncGeneratorExposedVisual(e, o);
        return o;
    }
    syncScissorsOutline(e) {
        var t = this;
        var i = e.getChildByName('ModelRoot');
        i &&
            this.blasterOutlineEffect &&
            [
                ['ScissorsLeft', 'scissorsLeft'],
                ['ScissorsRight', 'scissorsRight']
            ].forEach(function (e) {
                var n = e[0];
                var r = e[1];
                var a = i.getChildByName(n);
                if (a) {
                    var o = a.getChildByName('ScissorsOutlineVisual');
                    o ||
                        ((o = t.instantiateGameplayPrefab(r, 'ScissorsOutlineVisual')),
                        a.addChild(o),
                        o.setPosition(Vec3.ZERO),
                        o.setRotation(Quat.IDENTITY),
                        o.setScale(Vec3.ONE));
                    t.applyLayer(o, Layers.Enum.DEFAULT);
                    t.applyScissorsOutlineMaterial(o);
                }
            });
    }
    applyScissorsOutlineMaterial(e) {
        var t = this;
        var i = e.getComponent(MeshRenderer);
        if (i) {
            i.mesh = this.getMergedOutlineMesh(i.mesh);
            for (var n = this.getScissorsOutlineMaterial(), r = In(i), a = 0; a < r; a += 1) {
                i.setMaterial(n, a);
            }
        }
        e.children.forEach(function (e) {
            return t.applyScissorsOutlineMaterial(e);
        });
    }
    getScissorsOutlineMaterial() {
        var e = 'scissors:outline';
        var t = this.blasterMaterials.get(e);
        if (t) {
            return t;
        }
        var i = new Material();
        i.initialize({
            effectAsset: this.blasterOutlineEffect
        });
        i.setProperty('outlineColor', new Vec4(0.0123, 0.0578, 0.1144, 1));
        i.setProperty('outlineWidth', 0.4);
        this.blasterMaterials.set(e, i);
        return i;
    }
    syncGeneratorExposedVisual(e, t) {
        var i;
        var n;
        var r;
        var a;
        var o;
        var s;
        var l = this.generatorMechanics.get(e.id);
        var u = null != (i = t.getChildByName('ModelRoot')) ? i : t;
        var c = u.getChildByName('GeneratorExposedBlaster');
        var h = null != (n = null == l ? void 0 : l.exposed) ? n : null;
        var p = e.id + ':generator-exposed';
        if (!h) {
            null == (o = c) || o.destroy();
            null == (s = this.blasterLabelNodes.get(p)) || s.destroy();
            this.blasterLabelNodes.delete(p);
            this.generatorExposedIds.delete(e.id);
            this.generatorExposedVisualKeys.delete(e.id);
            this.generatorExposedModelNodes.delete(e.id);
            return void this.pendingGeneratorExposes.delete(e.id);
        }
        var f;
        var m = this.generatorExposedIds.get(e.id) !== h.id;
        (c && !m) || (null == (f = c) || f.destroy(), (c = new Node('GeneratorExposedBlaster')), u.addChild(c));
        var g;
        var v = e.isFrontRow ? 'blaster' : 'blasterRear';
        var y = c.getChildByName('InnerBlasterModel');
        (y && this.generatorExposedVisualKeys.get(e.id) === v) ||
            (null == (g = y) || g.destroy(),
            (y = this.instantiateGameplayPrefab(v, 'InnerBlasterModel')),
            c.addChild(y),
            this.applyImportedVisualTransform(y, GENERATOR_EXPOSED_BLASTER_TRANSFORM),
            this.generatorExposedVisualKeys.set(e.id, v));
        this.generatorExposedModelNodes.set(e.id, y);
        this.applyLayer(y, Layers.Enum.DEFAULT);
        this.applyBlasterMaterials(y, h, 'blasterRear' === v);
        'blaster' === v && this.applyMorphWeights(y, BLASTER_IDLE_MORPH_WEIGHTS);
        var b = this.ensureBlasterLabel(p);
        var S = b.getComponent(Label);
        S && ((S.string = String(h.bulletCount)), (S.fontSize = ir(S.string)), applyBlasterNumberFont(S, !1));
        b.active = null != (r = null == (a = this.blasterNodes.get(e.id)) ? void 0 : a.active) && r;
        this.positionBlasterLabel(b, y, 0.4);
        m &&
            (this.generatorExposedIds.set(e.id, h.id),
            c.setScale(0, 0, 0),
            this.pendingGeneratorExposes.set(e.id, {
                node: c,
                elapsed: 0,
                duration: 0.15,
                endScale: Vec3.ONE.clone()
            }));
    }
    moveBlasterNodeToDock(e, t?) {
        void 0 === t && (t = 0);
        var i = this.blasterNodes.get(e.id);
        var n = this.dockSlotNodes.get(e.dockIndex);
        if (i && n) {
            i.active = !0;
            var r = this.blasterLabelNodes.get(e.id);
            r && (r.active = !0);
            this.stopQueuedPlaceableShift(e.id);
            var a = i.position.clone();
            var o = n.position;
            var s = this.getDockBlasterPosition(o, e);
            var l = Vec3.lerp(new Vec3(), a, s, 0.5).add3f(0, 0.8, 0);
            var u = Vec3.ONE.clone();
            i.setScale(u);
            var c = this.ensureBlasterVisual(e, i);
            null == c ||
                c.setScale(
                    this.gameplayVisualTuning.bottomScale,
                    this.gameplayVisualTuning.bottomScale,
                    this.gameplayVisualTuning.bottomScale
                );
            this.pendingDockJumps.set(e.id, {
                elapsed: 0,
                delay: Math.max(0, t),
                duration: 0.1875,
                landingDuration: 0.12,
                landingEffect: !0,
                smokeSpawned: !1,
                from: a,
                control: l,
                to: s,
                endScale: u
            });
            gameAudio.playSfx('up');
            this.updateBlasterLabel(e);
        }
    }
    realignOccupiedDockNodes(e) {
        var t = this;
        var i = new Set(
            e.map(function (e) {
                return e.id;
            })
        );
        var n = !1;
        this.dockManager.occupied.forEach(function (e) {
            if (e instanceof BlasterController && !i.has(e.id)) {
                var r = t.blasterNodes.get(e.id);
                var a = t.dockSlotNodes.get(e.dockIndex);
                if (r && a) {
                    var o = r.position.clone();
                    var s = a.position;
                    var l = t.getDockBlasterPosition(s, e);
                    (Math.abs(o.x - l.x) < 1e-6 && Math.abs(o.y - l.y) < 1e-6 && Math.abs(o.z - l.z) < 1e-6) ||
                        (t.pendingDockJumps.set(e.id, {
                            elapsed: 0,
                            delay: 0,
                            duration: 0.1875,
                            landingDuration: 0,
                            landingEffect: !1,
                            smokeSpawned: !1,
                            from: o,
                            control: Vec3.lerp(new Vec3(), o, l, 0.5),
                            to: l,
                            endScale: r.scale.clone()
                        }),
                        (n = !0));
                }
            }
        });
        return n;
    }
    initializeSpecialPlaceableMechanics(e) {
        var t = this;
        this.scissorsMechanics.clear();
        this.generatorMechanics.clear();
        this.hammerMechanics.clear();
        this.propellerMechanics.clear();
        this.pilotMechanics.clear();
        e.flat().forEach(function (e) {
            var i = 'blaster:' + e.id;
            t.placeableManager.getPlaceable(i) instanceof BlasterController &&
                (e.type === BlasterType.Scissors
                    ? t.scissorsMechanics.set(i, new ScissorsMechanic(i))
                    : e.type === BlasterType.Generator
                      ? t.generatorMechanics.set(
                            i,
                            new GeneratorMechanic(
                                i,
                                e.innerBlasters.map(function (e) {
                                    return t.createRuntimeBlaster(e);
                                })
                            )
                        )
                      : e.type === BlasterType.Hammer
                        ? t.hammerMechanics.set(i, new HammerMechanic(i, e.bulletCount))
                        : e.type === BlasterType.Propeller &&
                          t.propellerMechanics.set(i, new PropellerMechanic(i, e.bulletCount)),
                e.isPilot && t.pilotMechanics.set(i, new PilotMechanic(i)));
        });
        this.refreshQueuedBlasters(this.queueColumnCount);
    }
    createRuntimeBlaster(e) {
        return new BlasterController(
            'blaster:' + e.id,
            e.type,
            -1,
            0,
            e.isHidden,
            e.iceHp,
            e.isPilot,
            e.isChained,
            e.color,
            e.secondaryColor,
            e.bulletCount,
            e.connectedBlasterIds.map(function (e) {
                return 'blaster:' + e;
            }),
            e.chainedBlasterIds.map(function (e) {
                return 'blaster:' + e;
            })
        );
    }
    processFrontSpecialPlaceables() {
        this.refreshCameraVisibility(0, !0);
        for (var e = !0; e; ) {
            e = !1;
            this.refreshGiftWrapperVisibility();
            for (
                var t, i = createForOfIteratorHelperLoose(this.placeableManager.getFrontPlaceables());
                !(t = i()).done;
            ) {
                var n = t.value;
                if (n instanceof BlasterController && n.isPlaceable() && !this.activeQueueShifts.has(n.id)) {
                    var r = this.propellerMechanics.get(n.id);
                    if ('queued' === (null == r ? void 0 : r.state)) {
                        var a = r.tryActivate(this.createPropellerVoxelPorts());
                        if ('activated' !== a.kind) {
                            continue;
                        }
                        if (!this.placeableManager.takeFromQueue(n.id)) {
                            continue;
                        }
                        this.stopQueuedPlaceableShift(n.id);
                        n.markResolving();
                        this.beginPropellerHit(n, r, a.target, a.voxels);
                        e = !0;
                        break;
                    }
                    var o = this.scissorsMechanics.get(n.id);
                    if ('queued' === (null == o ? void 0 : o.state)) {
                        var s = o.onBecameFront(this.getGiftWrapperTargets());
                        if (!this.placeableManager.takeFromQueue(n.id)) {
                            continue;
                        }
                        this.stopQueuedPlaceableShift(n.id);
                        'docked-utility' === s.kind
                            ? (n.markUtilityHeld(), this.movePlaceableNodeToUtility(n))
                            : 'cut-started' === s.kind && (n.markResolving(), this.beginScissorsCut(n, o, s.targetId));
                        e = !0;
                        break;
                    }
                    var u = this.hammerMechanics.get(n.id);
                    if ('queued' === (null == u ? void 0 : u.state)) {
                        var c = u.tryActivate(this.createHammerWallPorts());
                        if ('activated' !== c.kind) {
                            continue;
                        }
                        if (!this.placeableManager.takeFromQueue(n.id)) {
                            continue;
                        }
                        this.stopQueuedPlaceableShift(n.id);
                        n.markResolving();
                        this.beginHammerHit(n, u, c.target, c.walls);
                        e = !0;
                        break;
                    }
                }
            }
            e && this.refreshQueuedBlasters(this.queueColumnCount);
        }
    }
    updateSpecialPlaceableMechanics(e) {
        var t = this;
        var i = Math.max(0, e);
        this.utilityRetryElapsed += i;
        this.utilityRetryElapsed >= 0.25 &&
            ((this.utilityRetryElapsed %= 0.25),
            this.refreshGiftWrapperVisibility(),
            this.scissorsMechanics.forEach(function (e, i) {
                if ('utility-docked' === e.state) {
                    var n = e.retryUtility(t.getGiftWrapperTargets());
                    if ('cut-started' === n.kind) {
                        var r = t.placeableManager.getPlaceable(i);
                        r instanceof BlasterController && (r.markResolving(), t.beginScissorsCut(r, e, n.targetId));
                    }
                }
            }));
        this.pendingScissorsCuts.forEach(function (e, n) {
            e.elapsed += i;
            'moving' === e.phase &&
                !e.cutSoundPlayed &&
                e.elapsed >= 0.6 &&
                ((e.cutSoundPlayed = !0), gameAudio.playSfx('scissorsCut'));
            if (!('moving' === e.phase && e.elapsed < 1)) {
                if ('moving' === e.phase) {
                    var r = e.elapsed - 1;
                    var a = e.mechanic.completeCut();
                    if (a && (t.applyGiftCutVisual(a.targetId, a.cutMeshIndex), a.destroyed)) {
                        var o = t.objectManager.getSpecialObject(a.targetId);
                        var s = t.blockerNodes.get(a.targetId);
                        o instanceof GiftWrapperBlocker && s && t.beginBlockerBreakVisual(o, s);
                    }
                    e.phase = 'finishing';
                    e.elapsed = Math.max(0, r);
                }
                if (!(e.elapsed < 0.5)) {
                    var l = t.placeableManager.getPlaceable(n);
                    null == l || l.markRemoved();
                    t.removePlaceableVisual(n);
                    t.pendingScissorsCuts.delete(n);
                }
            }
        });
        this.pendingHammerHits.forEach(function (e, n) {
            e.elapsed += i;
            if (!e.wallsBroken && e.elapsed >= e.moveDuration) {
                e.wallsBroken = !0;
                e.wallIds.length > 0 && gameAudio.playSfx('wallBreak');
                var r = Math.max(1, Math.ceil(e.wallIds.length / 24));
                e.wallIds.forEach(function (e, i) {
                    var n = t.objectManager.getWall(e);
                    var a = t.blockerNodes.get(e);
                    (n && a && t.pendingSpecialBreaks.has(e)) ||
                        (n && a && t.beginWallBreakVisual(n, a, i % r == 0)) ||
                        (t.objectManager.breakWall(e), null == a || a.destroy(), t.blockerNodes.delete(e));
                });
                e.mechanic.completeHit();
            }
            var a = e.moveDuration + e.holdDuration + e.shrinkDuration;
            if (!(e.elapsed < a)) {
                var o = t.placeableManager.getPlaceable(n);
                null == o || o.markRemoved();
                t.removePlaceableVisual(n);
                t.pendingHammerHits.delete(n);
            }
        });
        this.pendingPropellerHits.forEach(function (e, n) {
            e.elapsed += i;
            !e.impacted &&
                e.elapsed >= 1 &&
                ((e.impacted = !0),
                gameAudio.playSfx('iceBreak'),
                e.targets.forEach(function (e) {
                    return t.destroyTargetForPropeller(e);
                }),
                t.flushNewlyRevealedVoxelNodes(),
                t.refreshCameraVisibility(0, !0),
                t.syncTargetVisibility(0, !0),
                t.flushDirtyVoxelBatchGroups(),
                e.mechanic.completeHit(),
                t.levelStateManager.isWin && t.completeCurrentLevel(e.to));
            if (!(e.elapsed < 1.25)) {
                var r = t.placeableManager.getPlaceable(n);
                null == r || r.markRemoved();
                t.removePlaceableVisual(n);
                t.pendingPropellerHits.delete(n);
                t.refreshQueuedBlasters(t.queueColumnCount);
                t.processFrontSpecialPlaceables();
            }
        });
        this.pendingGeneratorCollapses.forEach(function (e, n) {
            e.remaining -= i;
            e.remaining > 0 ||
                (e.mechanic.completeCollapse(),
                gameAudio.playSfx('generatorBreak'),
                t.placeableManager.takeFromQueue(e.generator.id),
                e.generator.markRemoved(),
                t.removePlaceableVisual(n),
                t.pendingGeneratorCollapses.delete(n),
                t.refreshQueuedBlasters(t.queueColumnCount),
                t.processFrontSpecialPlaceables());
        });
        this.pendingKeyUnlocks.forEach(function (e, n) {
            e.elapsed += i;
            var r = t.blasterNodes.get(e.key.id);
            var a = t.blasterNodes.get(e.lock.id);
            var o = Math.min(1, e.elapsed / pn);
            r &&
                (r.setPosition(Vec3.lerp(new Vec3(), e.keyStart, e.lockPosition, o)),
                r.setRotation(Quat.slerp(new Quat(), e.keyStartRotation, gn, o)));
            if (e.elapsed >= pn) {
                var s = Math.min(1, (e.elapsed - pn) / fn);
                var l = 1 + 0.18 * Math.sin(s * Math.PI);
                null == r || r.setScale(e.keyStartScale.clone().multiplyScalar(l));
                null == a || a.setScale(e.lockStartScale.clone().multiplyScalar(l));
                if (s > 0 && r) {
                    var u = Quat.fromAngleZ(new Quat(), 90 * s);
                    r.setRotation(Quat.multiply(new Quat(), gn, u));
                }
            }
            var c = pn + fn;
            !e.keyRemoved && e.elapsed >= c && ((e.keyRemoved = !0), t.removePlaceableVisual(e.key.id));
            if (e.elapsed < c + mn) {
                if (e.keyRemoved && a) {
                    var h = Math.min(1, (e.elapsed - c) / mn);
                    a.setScale(e.lockStartScale.clone().multiplyScalar(1 - h));
                }
            } else {
                t.removePlaceableVisual(e.lock.id);
                t.pendingKeyUnlocks.delete(n);
            }
        });
        this.pendingPilotFlights.forEach(function (e, n) {
            e.elapsed = Math.min(e.duration, e.elapsed + i);
            if (!(e.elapsed < e.duration)) {
                var r = t.blasterNodes.get(n);
                null == r || r.setPosition(e.to);
                null == r || r.setScale(e.endScale);
                e.mechanic.land();
                t.pendingPilotFlights.delete(n);
            }
        });
        this.pendingDockJumps.forEach(function (e, n) {
            var r = e.delay + e.duration + e.landingDuration;
            e.elapsed = Math.min(r, e.elapsed + i);
            e.landingEffect &&
                !e.smokeSpawned &&
                e.elapsed >= e.delay + e.duration &&
                ((e.smokeSpawned = !0),
                t.landingSmokeParticles.push({
                    worldPosition: e.to.clone().add3f(0, -0.3, 0),
                    elapsed: 0,
                    phase: _n(n)
                }));
            if (!(e.elapsed < r)) {
                var a = t.blasterNodes.get(n);
                null == a || a.setPosition(e.to);
                null == a || a.setScale(e.endScale);
                t.pendingDockJumps.delete(n);
            }
        });
    }
    getGiftWrapperTargets() {
        return this.objectManager.specialObjects.filter(function (e) {
            return e instanceof GiftWrapperBlocker && e.active && !e.isBreaking && e.health > 0;
        });
    }
    applyGiftCutVisual(e, t) {
        var i = this.blockerNodes.get(e);
        var n = null == i ? void 0 : i.getChildByName('GiftModelRoot');
        if (n) {
            var r = n.getChildByName('GiftWrapperVisual');
            r && (r.active = !0);
            var a = n.getChildByName('GiftCutVisual');
            null == a || a.removeFromParent();
            null == a || a.destroy();
            var o = t < 3 ? t + 1 : -1;
            if (!(o < 0)) {
                var s = GIFT_WRAPPER_VISUAL_PROFILE.parts.find(function (e) {
                    return e.key === 'giftCut' + o;
                });
                s && this.addProfileVisualPart(n, s);
            }
        }
    }
    beginBlockerBreakVisual(e, t) {
        if (e instanceof GiftWrapperBlocker) {
            var i = this.beginSpecialBreakVisual(
                e.id,
                t,
                {
                    peakDuration: 0,
                    shrinkDuration: 0.5,
                    peakScale: new Vec3(1, 1, 1),
                    finalScale: new Vec3(1, 1, 1),
                    fragmentAt: 0.5,
                    fragmentColor: ColorType.Red,
                    morphAnimation: 'gift-wrapper-destroy'
                },
                function () {
                    return e.completeBreakAnimation();
                }
            );
            i && gameAudio.playSfx('giftBreak');
            return i;
        }
        if (e instanceof IceWrapperBlocker) {
            var n = this.beginSpecialBreakVisual(e.id, t, {
                peakDuration: 0,
                shrinkDuration: 0.25,
                peakScale: new Vec3(1, 1, 1),
                finalScale: new Vec3(0, 1, 0),
                fragmentAt: 0,
                fragmentColor: ColorType.Turquoise
            });
            n && gameAudio.playSfx('iceBreak');
            return n;
        }
        if (e instanceof PlaypenBlocker) {
            var r = this.beginSpecialBreakVisual(
                e.id,
                t,
                {
                    peakDuration: 0.2,
                    shrinkDuration: 0.15,
                    peakScale: new Vec3(1.2, 1.2, 1.2),
                    finalScale: new Vec3(0, 0, 0),
                    fragmentAt: 0.35,
                    fragmentColor: ColorType.DarkGray
                },
                function () {
                    return e.completeBreakAnimation();
                }
            );
            r && gameAudio.playSfx('playpenBreak');
            return r;
        }
        if (e instanceof ColorBoxBlocker) {
            var a = this.beginSpecialBreakVisual(e.id, t, {
                peakDuration: 0.3,
                shrinkDuration: 0.75,
                peakScale: new Vec3(1.22, 1.22, 1.22),
                finalScale: new Vec3(0, 0, 0),
                fragmentAt: 0.3,
                fragmentColor: e.colorType
            });
            a && gameAudio.playSfx('colorBoxBreak');
            return a;
        }
        return !1;
    }
    beginTargetBreakVisual(e, t) {
        if ('Voxel' === e.kind) {
            this.prepareVoxelBreakVisual(e, t);
            var i = this.beginSpecialBreakVisual(e.id, t, {
                peakDuration: 0.12,
                shrinkDuration: 0.22,
                peakScale: new Vec3(1.4, 1.4, 1.4),
                finalScale: new Vec3(0, 0, 0),
                fragmentAt: 0.12,
                fragmentColor: e.colorType,
                recycleVoxelTarget: !0
            });
            i && gameAudio.playSfx('voxelBreak');
            return i;
        }
        if (e instanceof ScrewTarget) {
            var n = this.beginSpecialBreakVisual(
                e.id,
                t,
                {
                    peakDuration: 0.2,
                    shrinkDuration: 0.15,
                    peakScale: new Vec3(1.35, 1.35, 1.35),
                    finalScale: new Vec3(0, 0, 0),
                    fragmentAt: 0.35,
                    fragmentColor: e.colorType
                },
                function () {
                    return e.completeBreakAnimation();
                }
            );
            n && gameAudio.playSfx('voxelBreak');
            return n;
        }
        if (e instanceof LargeCubeTarget || e instanceof ShrinkingCoverTarget) {
            var r = this.beginSpecialBreakVisual(e.id, t, {
                peakDuration: 0.06,
                shrinkDuration: 0.15,
                peakScale: new Vec3(1.22, 1.22, 1.22),
                finalScale: new Vec3(0, 0, 0),
                fragmentAt: 0.06,
                fragmentColor: e.colorType
            });
            r && e instanceof LargeCubeTarget && gameAudio.playSfx('largeCubeBreak');
            return r;
        }
        return !1;
    }
    prepareVoxelBreakVisual(e, t) {
        var i;
        var n =
            null != (i = this.voxelBreakVisualPool.pop())
                ? i
                : this.instantiateGameplayPrefab('voxel', 'VoxelBreakVisual');
        var r = this.voxelRotationsByTargetId.get(e.id);
        if (!r) {
            var a = randomUnityVoxelRotation();
            r = new Quat(a.x, a.y, a.z, a.w);
        }
        t.addChild(n);
        n.active = !0;
        n.setPosition(Vec3.ZERO);
        n.setRotation(r);
        n.setScale(Vec3.ONE);
        this.applyLayer(n, Layers.Enum.DEFAULT);
        this.applyVoxelMaterialColor(n, getUnityVoxelColor(e.colorType), e.colorType);
        'rotate-object' === this.firstLevelTutorialStep && this.setGuideHighlightLayer(t);
        this.removeVoxelTargetFromBatch(e.id);
    }
    beginWallBreakVisual(e, t, i) {
        var n = this;
        return this.beginSpecialBreakVisual(
            e.id,
            t,
            {
                peakDuration: 0.2,
                shrinkDuration: 0.4,
                peakScale: new Vec3(2, 2, 2),
                finalScale: new Vec3(0, 0, 0),
                fragmentAt: i ? 0.2 : Number.POSITIVE_INFINITY,
                fragmentColor: ColorType.Gray,
                fragmentCount: i ? 2 : 0
            },
            function () {
                return n.objectManager.breakWall(e.id);
            }
        );
    }
    breakAllWallsForCompletion() {
        var e = this;
        var t = this.objectManager.walls.filter(function (e) {
            return e.active;
        });
        var i = Math.max(1, Math.ceil(t.length / 24));
        var n = !1;
        t.forEach(function (t, r) {
            t.markBreaking();
            var a = e.materializeWallNode(t);
            (a && e.pendingSpecialBreaks.has(t.id)) ||
                (a && e.beginWallBreakVisual(t, a, r % i == 0)
                    ? (n = !0)
                    : (e.objectManager.breakWall(t.id), null == a || a.destroy(), e.blockerNodes.delete(t.id)));
        });
        n && gameAudio.playSfx('wallBreak');
    }
    beginSpecialBreakVisual(e, t, i, n?) {
        var r;
        void 0 === n && (n = function () {});
        if (this.pendingSpecialBreaks.has(e)) {
            return !1;
        }
        var a = this.pendingSpecialHitPulses.get(e);
        this.pendingSpecialHitPulses.delete(e);
        t.active = !0;
        this.removeWorldLabelsForObject(e);
        this.pendingSpecialBreaks.set(
            e,
            Object.assign({}, i, {
                node: t,
                elapsed: 0,
                startScale: null != (r = null == a ? void 0 : a.baseScale) ? r : t.scale.clone(),
                fragmentsSpawned: !1,
                onComplete: n
            })
        );
        return !0;
    }
    syncSpecialHitPulse(e, t, i, n, r) {
        var a;
        var o = this.specialVisualMetrics.get(e);
        this.specialVisualMetrics.set(e, i);
        if (!(void 0 === o || i >= o || this.pendingSpecialBreaks.has(e))) {
            var s = this.pendingSpecialHitPulses.get(e);
            this.pendingSpecialHitPulses.set(e, {
                node: t,
                elapsed: 0,
                duration: n,
                amplitude: r,
                baseScale: null != (a = null == s ? void 0 : s.baseScale) ? a : t.scale.clone()
            });
        }
    }
    updateSpecialHitPulses(e) {
        var t = this;
        var i = Math.max(0, e);
        this.pendingSpecialHitPulses.forEach(function (e, n) {
            e.elapsed = Math.min(e.duration, e.elapsed + i);
            var r = e.duration <= 0 ? 1 : e.elapsed / e.duration;
            var a = 1 + Math.sin(r * Math.PI) * e.amplitude;
            Vec3.multiplyScalar(t.specialHitPulseScale, e.baseScale, a);
            e.node.setScale(t.specialHitPulseScale);
            e.elapsed < e.duration || (e.node.setScale(e.baseScale), t.pendingSpecialHitPulses.delete(n));
        });
    }
    updateSpecialBreakVisuals(e, t) {
        var i = this;
        void 0 === t && (t = e);
        var n = Math.max(0, e);
        var r = Math.max(0, t);
        this.pendingSpecialBreaks.forEach(function (e, t) {
            var a;
            var o;
            var s = e.peakDuration + e.shrinkDuration;
            var l = e.recycleVoxelTarget ? r : n;
            e.elapsed = Math.min(s, e.elapsed + l);
            !e.fragmentsSpawned &&
                (null != (a = e.fragmentCount) ? a : 4) > 0 &&
                e.elapsed >= e.fragmentAt &&
                ((e.fragmentsSpawned = !0),
                i.spawnVoxelFragments(
                    e.node.worldPosition.clone(),
                    e.fragmentColor,
                    null != (o = e.fragmentCount) ? o : 4,
                    e.recycleVoxelTarget
                ));
            if ('gift-wrapper-destroy' === e.morphAnimation) {
                var u = sampleGiftWrapperDestroyMorphWeight(e.elapsed, s);
                i.applyMorphWeights(e.node, [u]);
                e.node.setScale(e.startScale);
            } else {
                i.specialBreakPeakScale.set(
                    e.startScale.x * e.peakScale.x,
                    e.startScale.y * e.peakScale.y,
                    e.startScale.z * e.peakScale.z
                );
                i.specialBreakFinalScale.set(
                    e.startScale.x * e.finalScale.x,
                    e.startScale.y * e.finalScale.y,
                    e.startScale.z * e.finalScale.z
                );
                if (e.peakDuration > 0 && e.elapsed < e.peakDuration) {
                    var c = e.elapsed / e.peakDuration;
                    var h = e.recycleVoxelTarget ? Xn(c) : Kn(c);
                    Vec3.lerp(i.specialBreakCurrentScale, e.startScale, i.specialBreakPeakScale, h);
                } else {
                    var p = e.shrinkDuration <= 0 ? 1 : Math.min(1, (e.elapsed - e.peakDuration) / e.shrinkDuration);
                    var f = e.recycleVoxelTarget ? Kn(p) : Yn(p);
                    Vec3.lerp(i.specialBreakCurrentScale, i.specialBreakPeakScale, i.specialBreakFinalScale, f);
                }
                e.node.setScale(i.specialBreakCurrentScale);
            }
            if (!(e.elapsed < s)) {
                e.onComplete();
                e.recycleVoxelTarget ? i.recycleVoxelTargetNode(t, e.node) : e.node.destroy();
                i.targetNodes.delete(t);
                i.blockerNodes.delete(t);
                i.specialVisualMetrics.delete(t);
                i.colorBoxPlankLayouts.delete(t);
                i.colorBoxStartedPlankCounts.delete(t);
                var m = i.largeCubeMaterialStates.get(t);
                null == m || m.material.destroy();
                i.largeCubeMaterialStates.delete(t);
                i.pendingSpecialBreaks.delete(t);
            }
        });
    }
    refreshGiftWrapperVisibility() {
        var e = this;
        this.getGiftWrapperTargets().forEach(function (t) {
            var i = t.positions.filter(function (t) {
                return e.screenVisibleCellKeys.has(vec3Key(t));
            }).length;
            t.setVisibleCellCount(i);
        });
    }
    applyFallbackCameraVisibility() {
        var e = this.objectManager.grid.findVisibleTargetables();
        var t = new Set(
            e.map(function (e: any) {
                return e.id;
            })
        );
        this.screenVisibleCellKeys.clear();
        for (var i, n = createForOfIteratorHelperLoose(this.objectManager.grid.getOccupiedCells()); !(i = n()).done; ) {
            var r = i.value;
            r.blockers.some(function (e) {
                return e.active;
            }) ||
                (r.targetables.some(function (e) {
                    return t.has(e.id);
                }) &&
                    this.screenVisibleCellKeys.add(vec3Key(r.position)));
        }
        this.screenVisibleTargetables = e;
    }
    refreshCameraVisibility(e, t?) {
        var i = this;
        void 0 === t && (t = !1);
        this.cameraVisibilityElapsed += Math.max(0, e);
        var n = this.isObjectDragging ? 0.05 : 0.15;
        if (t || !(this.cameraVisibilityElapsed < n)) {
            this.cameraVisibilityElapsed = 0;
            if (this.camera && this.objectRoot) {
                var r = this.camera.node.worldPosition;
                var a = this.cameraVisibilityCameraWorld;
                a.set(r.x, r.y, r.z);
                var o = this.camera.node.forward;
                var s = this.cameraVisibilityWorldForward;
                s.set(o.x, o.y, o.z);
                if (s.lengthSqr() <= 1e-6) {
                    this.applyFallbackCameraVisibility();
                } else {
                    s.normalize();
                    var l = this.objectRoot.inverseTransformPoint(this.cameraVisibilityLocalCamera, a);
                    this.cameraVisibilityForwardPoint.set(a.x, a.y, a.z);
                    this.cameraVisibilityForwardPoint.add(s);
                    var u = this.objectRoot.inverseTransformPoint(
                        this.cameraVisibilityLocalForward,
                        this.cameraVisibilityForwardPoint
                    );
                    var c = Vec3.subtract(this.cameraVisibilityLocalForward, u, l).normalize();
                    var h = this.objectManager.grid.occupancyRevision;
                    (this.preparedCameraVisibility && this.cameraVisibilityGridRevision === h) ||
                        ((this.preparedCameraVisibility = prepareGridVisibility(
                            this.objectManager.grid.getOccupiedCells().map(function (e) {
                                return {
                                    position: e.position,
                                    blocked: e.blockers.some(function (e) {
                                        return e.active;
                                    }),
                                    targetIds: e.targetables
                                        .filter(function (e) {
                                            return !e.visuallyDestroyed;
                                        })
                                        .map(function (e) {
                                            return e.id;
                                        })
                                };
                            })
                        )),
                        (this.cameraVisibilityGridRevision = h));
                    var p = computePreparedGridVisibility(
                        this.preparedCameraVisibility,
                        c,
                        this.reusableCameraVisibilityResult
                    );
                    this.screenVisibleTargetables.length = 0;
                    p.visibleTargetIds.forEach(function (e) {
                        var t = i.objectManager.getTargetable(e);
                        null != t && t.visible && !t.destroyed && i.screenVisibleTargetables.push(t);
                    });
                }
            } else {
                this.applyFallbackCameraVisibility();
            }
        }
    }
    beginScissorsCut(e, t, i) {
        var n;
        var r = this.blasterNodes.get(e.id);
        var a = this.blockerNodes.get(i);
        if (r && a) {
            var o = null != (n = this.getGiftScissorsCutWorldPosition(i)) ? n : a.worldPosition;
            this.applyScissorsCutRenderMode(r);
            this.applyScissorsCutAnimation(e.id, 0);
            this.pendingScissorsCuts.set(e.id, {
                mechanic: t,
                targetId: i,
                phase: 'moving',
                elapsed: 0,
                from: r.worldPosition.clone(),
                to: o.clone(),
                startScale: r.scale.clone(),
                cutSoundPlayed: !1
            });
        }
    }
    getGiftScissorsCutWorldPosition(e) {
        var t = this;
        var i = this.objectManager.getSpecialObject(e);
        var n = this.objectManager.specialDataByObjectId.get(e);
        if (!(i instanceof GiftWrapperBlocker && n && this.currentObjectRoot && this.camera)) {
            return null;
        }
        var r = i.positions.filter(function (e) {
            return t.screenVisibleCellKeys.has(vec3Key(e));
        });
        var a = r.length > 0 ? r : i.positions;
        if (0 === a.length) {
            return null;
        }
        var o = new Vec3();
        a.forEach(function (e) {
            return o.add3f(e.x, e.y, e.z);
        });
        o.multiplyScalar(1 / a.length);
        var s = new Vec3(n.center.x, n.center.y, n.center.z);
        var l = new Vec3(0.5 * (n.size.x + 0.4), 0.5 * (n.size.y + 0.4), 0.5 * (n.size.z + 0.4));
        var u = this.currentObjectRoot
            .inverseTransformPoint(new Vec3(), this.camera.node.worldPosition)
            .subtract(s)
            .normalize();
        var c =
            Math.abs(u.x) >= Math.abs(u.y) && Math.abs(u.x) >= Math.abs(u.z)
                ? 'x'
                : Math.abs(u.y) >= Math.abs(u.z)
                  ? 'y'
                  : 'z';
        ['x', 'y', 'z'].forEach(function (e) {
            if (e !== c) {
                var t = o[e] + (Math.random() - 0.5) * l[e] * 2;
                o[e] = Math.max(s[e] - l[e], Math.min(s[e] + l[e], t));
            }
        });
        var h = u[c] >= 0 ? 1 : -1;
        o[c] = s[c] + h * (l[c] + 0.35);
        return Vec3.transformMat4(new Vec3(), o, this.currentObjectRoot.worldMatrix);
    }
    applyScissorsCutRenderMode(e) {
        var t;
        var i = this;
        var n = null == (t = e.getChildByName('BlasterVisual')) ? void 0 : t.getChildByName('ModelRoot');
        n &&
            [
                ['ScissorsLeft', 'scissorsLeft'],
                ['ScissorsMiddle', 'scissorsMiddle'],
                ['ScissorsRight', 'scissorsRight']
            ].forEach(function (e) {
                var t;
                var r;
                var a = e[0];
                var s = e[1];
                var l = n.getChildByName(a);
                var u = null == l ? void 0 : l.getComponent(MeshRenderer);
                if (l && u) {
                    for (
                        var c = null != (t = FIXED_VISUAL_MATERIAL_SLOTS[s]) ? t : [], h = In(u), d = 0;
                        d < h;
                        d += 1
                    ) {
                        var p;
                        var f = null != (p = c[Math.min(d, c.length - 1)]) ? p : En();
                        u.setMaterial(
                            i.getMechanicMaterial(
                                Object.assign({}, f, {
                                    variant: 'render-above'
                                })
                            ),
                            d
                        );
                    }
                    null == (r = l.getChildByName('ScissorsOutlineVisual')) || r.destroy();
                }
            });
    }
    movePlaceableNodeToUtility(e) {
        var t = this.blasterNodes.get(e.id);
        if (t) {
            t.active = !0;
            var i = this.blasterLabelNodes.get(e.id);
            i && (i.active = !0);
            var n = Math.max(
                0,
                Array.from(this.scissorsMechanics.values())
                    .filter(function (e) {
                        return 'utility-docked' === e.state;
                    })
                    .findIndex(function (t) {
                        return t.id === e.id;
                    })
            );
            t.setPosition(hn.x - 0.25 * n, hn.y, hn.z);
            t.setScale(0.82, 0.82, 0.82);
        }
    }
    beginHammerHit(e, t, i, n) {
        var r;
        var a;
        var o;
        var s = this;
        var l = this.blasterNodes.get(e.id);
        n.forEach(function (e) {
            var t = s.objectManager.getWall(e.id);
            t && s.materializeWallNode(t);
        });
        var u = this.blockerNodes.get(i.id);
        var c = null != (r = null == l ? void 0 : l.worldPosition.clone()) ? r : new Vec3();
        var h = null != (a = null == u ? void 0 : u.worldPosition.clone().add(dn)) ? a : c.clone();
        n.forEach(function (e) {
            return s.objectManager.revealAdjacentToWall(e.id);
        });
        this.pendingHammerHits.set(e.id, {
            mechanic: t,
            wallIds: n.map(function (e) {
                return e.id;
            }),
            elapsed: 0,
            moveDuration: 0.78,
            holdDuration: 0.25,
            shrinkDuration: 0.25,
            wallsBroken: !1,
            from: c,
            to: h,
            startScale: null != (o = null == l ? void 0 : l.scale.clone()) ? o : Vec3.ONE.clone()
        });
    }
    beginPropellerHit(e, t, i, n) {
        var r;
        var a;
        var o;
        var s = this.blasterNodes.get(e.id);
        var l = i instanceof Mn ? i : null;
        var u = n
            .filter(function (e) {
                return e instanceof Mn;
            })
            .map(function (e) {
                return e.targetable;
            });
        var c = null != (r = null == s ? void 0 : s.worldPosition.clone()) ? r : new Vec3();
        var h = null != (a = null == l ? void 0 : (l as any).worldPosition().clone()) ? a : c.clone();
        this.consumePropellerBullets(u);
        this.pendingPropellerHits.set(e.id, {
            mechanic: t,
            targets: u,
            elapsed: 0,
            impacted: !1,
            from: c,
            to: h,
            startScale: null != (o = null == s ? void 0 : s.scale.clone()) ? o : Vec3.ONE.clone()
        });
    }
    createPropellerVoxelPorts() {
        var e = this;
        return this.camera
            ? this.objectManager.targetables
                  .filter(function (e) {
                      return 'Voxel' === e.kind && e.visible && !e.destroyed && !e.visuallyDestroyed;
                  })
                  .map(function (t) {
                      var i = e.getTargetCenterWorldPosition(t, new Vec3());
                      return i ? new Mn(t, i.clone(), e.camera.node) : null;
                  })
                  .filter(function (e) {
                      return null !== e;
                  })
            : [];
    }
    createHammerWallPorts() {
        var e = this;
        return this.camera
            ? this.objectManager.walls
                  .filter(function (e) {
                      return e.active;
                  })
                  .map(function (t) {
                      var i = new Vec3(t.position.x, t.position.y, t.position.z);
                      e.currentObjectRoot && Vec3.transformMat4(i, i, e.currentObjectRoot.worldMatrix);
                      return new xn(t, i, e.camera.node);
                  })
            : [];
    }
    removePlaceableVisual(e) {
        var t;
        var i;
        var n;
        var r;
        var a;
        this.stopQueuedPlaceableShift(e);
        this.stopUtilityKeyShift(e);
        null == (t = this.blockedBlasterShakes.get(e)) || t.stop();
        this.blockedBlasterShakes.delete(e);
        null == (i = this.blasterNodes.get(e)) || i.destroy();
        this.blasterNodes.delete(e);
        this.blasterVisualKeys.delete(e);
        null == (n = this.blasterLabelNodes.get(e)) || n.destroy();
        this.blasterLabelNodes.delete(e);
        var o = e + ':generator-exposed';
        null == (r = this.blasterLabelNodes.get(o)) || r.destroy();
        this.blasterLabelNodes.delete(o);
        this.generatorExposedIds.delete(e);
        this.generatorExposedVisualKeys.delete(e);
        this.generatorExposedModelNodes.delete(e);
        null == (a = this.blasterShadowNodes.get(e)) || a.destroy();
        this.blasterShadowNodes.delete(e);
    }
    syncUtilityKeyVisuals() {
        var e;
        var t;
        var i = this;
        var n = this.placeableManager.utilityHolding;
        var r = null == (e = this.gameUi) ? void 0 : e.getDockSlotScreenPosition(6);
        var a = null == (t = this.gameUi) ? void 0 : t.getDockSlotScreenPosition(7);
        var o = view.getScaleX();
        var s = view.getScaleY();
        var l = r && a ? 0.5 * (r.x + a.x) : null;
        var u = r && a ? Math.max(r.y, a.y) + 162 * s : null;
        n.forEach(function (e, t) {
            var r;
            var a = i.blasterNodes.get(e.id);
            a ||
                ((a = new Node('Blaster ' + e.id)),
                i.node.addChild(a),
                (a.layer = Layers.Enum.DEFAULT),
                i.blasterNodes.set(e.id, a),
                i.ensurePlaceableVisual(e, a));
            null == (r = a.getChildByName('BlasterVisual')) || r.setPosition(0, 0, 0);
            var s = 72 * (t - 0.5 * (n.length - 1));
            var c = null !== l && null !== u ? i.screenPointToDockPlane(l + s * o, u, hn.z) : null;
            var h = null != c ? c : new Vec3(0.01 * s, 0.72, -3);
            i.shiftUtilityKeyNode(e.id, a, h);
            a.setScale(0.82, 0.82, 0.82);
        });
    }
    shiftUtilityKeyNode(e, t, i) {
        var n = this;
        var r = this.activeUtilityKeyShifts.get(e);
        if (!(r && Gn(r.to, i) <= 1e-12)) {
            null == r || r.tween.stop();
            if (Gn(t.position, i) <= 1e-12) {
                t.setPosition(i);
                return void this.activeUtilityKeyShifts.delete(e);
            }
            var a;
            a = tween(t)
                .to(
                    0.375,
                    {
                        position: i
                    },
                    {
                        easing: 'sineInOut'
                    }
                )
                .call(function () {
                    var t;
                    (null == (t = n.activeUtilityKeyShifts.get(e)) ? void 0 : t.tween) === a &&
                        n.activeUtilityKeyShifts.delete(e);
                });
            this.activeUtilityKeyShifts.set(e, {
                tween: a,
                to: i
            });
            a.start();
        }
    }
    stopUtilityKeyShift(e) {
        var t;
        null == (t = this.activeUtilityKeyShifts.get(e)) || t.tween.stop();
        this.activeUtilityKeyShifts.delete(e);
    }
    syncResolvedKeyUnlocks() {
        var e = this;
        this.blasterDataById.forEach(function (t, i) {
            if (t.type === BlasterType.Key && !e.handledKeyUnlocks.has(i)) {
                var n = e.placeableManager.getPlaceable(i);
                if (
                    n instanceof KeyPlaceable &&
                    ['moving', 'unlocking', 'consumed'].includes(n.keyState) &&
                    n.targetLockId
                ) {
                    var r = e.placeableManager.getPlaceable(n.targetLockId);
                    if (r instanceof LockPlaceable) {
                        e.createOrUpdateBlasterNode(r, e.queueColumnCount);
                        var a = e.blasterNodes.get(n.id);
                        var o = e.blasterNodes.get(r.id);
                        if (a && o) {
                            e.stopUtilityKeyShift(n.id);
                            var s = o.position.clone().add(vn);
                            sys.platform === sys.Platform.WECHAT_GAME && (s.x += -0.2);
                            e.handledKeyUnlocks.add(i);
                            gameAudio.playSfx('keyUnlock');
                            e.pendingKeyUnlocks.set(i, {
                                key: n,
                                lock: r,
                                elapsed: 0,
                                keyStart: a.position.clone(),
                                lockPosition: s,
                                keyStartScale: a.scale.clone(),
                                lockStartScale: o.scale.clone(),
                                keyStartRotation: a.rotation.clone(),
                                keyRemoved: !1
                            });
                        }
                    }
                }
            }
        });
    }
    cleanupRemovedPlaceableVisuals() {
        var e = this;
        this.blasterNodes.forEach(function (t, i) {
            var n = e.placeableManager.getPlaceable(i);
            'removed' !== (null == n ? void 0 : n.state) ||
                e.destroyingBlasterIds.has(i) ||
                e.isKeyUnlockVisualPending(i) ||
                e.removePlaceableVisual(i);
        });
    }
    isKeyUnlockVisualPending(e) {
        return Array.from(this.pendingKeyUnlocks.values()).some(function (t) {
            return t.key.id === e || t.lock.id === e;
        });
    }
    tryEjectGeneratorBlaster(e) {
        var t;
        var i = this;
        var n = this.generatorMechanics.get(e.id);
        if (!n || !e.isPlaceable()) {
            this.shakeBlockedBlasterGroup(e);
            gameAudio.playSfx('warning');
            return void this.setStatus('Generator is not ready');
        }
        var r;
        var a = this.blasterNodes.get(e.id);
        var o = null != (t = null == a ? void 0 : a.worldPosition.clone()) ? t : new Vec3();
        var s = n.tryEject(function (e) {
            return i.dockManager.tryPlace(e);
        });
        if ('dock-rejected' === s.kind) {
            this.shakeBlockedBlasterGroup(e);
            gameAudio.playSfx('warning');
            return void this.setStatus('No empty dock slot');
        }
        'ejected' === s.kind || 'ejected-last' === s.kind
            ? (this.createDetachedBlasterNode(s.shooter, o),
              this.moveBlasterNodeToDock(s.shooter),
              this.applyNormalBlasterDeparture(s.shooter),
              this.refreshQueuedBlasters(this.queueColumnCount),
              this.updatePlaceableLabel(e),
              a && this.ensureBlasterVisual(e, a),
              'ejected-last' === s.kind &&
                  (e.markResolving(),
                  this.pendingGeneratorCollapses.set(e.id, {
                      mechanic: n,
                      generator: e,
                      remaining: 0.25,
                      duration: 0.25,
                      startScale: null != (r = null == a ? void 0 : a.scale.clone()) ? r : Vec3.ONE.clone()
                  })),
              this.tryFireDockedBlasters(sn))
            : this.shakeBlockedBlasterGroup(e);
    }
    createDetachedBlasterNode(e, t) {
        var i = new Node('Blaster ' + e.id);
        this.node.addChild(i);
        i.layer = Layers.Enum.DEFAULT;
        i.setWorldPosition(t);
        this.blasterNodes.set(e.id, i);
        e.type !== BlasterType.Normal || e.pilot || this.ensureBlasterShadow(e);
        this.ensureBlasterVisual(e, i);
        this.updateBlasterLabel(e);
    }
    movePilotBlasterToDock(e, t?) {
        var i = this;
        void 0 === t && (t = !1);
        if (!e.isPlaceable(t)) {
            this.shakeBlockedBlasterGroup(e);
            gameAudio.playSfx('warning');
            this.setStatus('Pilot is not ready');
            return !1;
        }
        var n = this.pilotMechanics.get(e.id);
        if (
            !n ||
            !n.tryBeginFlight(function () {
                return i.pilotDockManager.tryPlace(e);
            })
        ) {
            this.shakeBlockedBlasterGroup(e);
            gameAudio.playSfx('warning');
            this.setStatus('No empty pilot dock slot');
            return !1;
        }
        this.placeableManager.takeFromQueue(e.id);
        this.stopQueuedPlaceableShift(e.id);
        var r = this.blasterNodes.get(e.id);
        var a = this.pilotDockSlotNodes.get(e.dockIndex);
        if (r && a) {
            var o = r.position.clone();
            var s = new Vec3(a.position.x, a.position.y + 0.55, a.position.z);
            var l = Vec3.lerp(new Vec3(), o, s, 0.5).add3f(0, 1.5, 0);
            var u = r.scale.clone();
            var c = new Vec3(0.75, 0.75, 0.75);
            this.ensureBlasterVisual(e, r);
            this.pendingPilotFlights.set(e.id, {
                mechanic: n,
                blaster: e,
                elapsed: 0,
                duration: 0.6,
                from: o,
                control: l,
                to: s,
                startScale: u,
                endScale: c
            });
            gameAudio.playSfx('up');
        }
        this.applyNormalBlasterDeparture(e);
        this.refreshQueuedBlasters(this.queueColumnCount);
        this.processFrontSpecialPlaceables();
        this.setStatus(e.id + ' flying to pilot dock');
        return !0;
    }
    loadGameplayPrefabs(e) {
        if (this.gameplayPrefabAssets.length === Xi.length) {
            this.gameplayPrefabs.clear();
            for (var t = 0; t < Xi.length; t += 1) {
                var i = Xi[t];
                var n = this.gameplayPrefabAssets[t];
                if (!this.validateGameplayPrefabBinding(i, n)) {
                    this.gameplayPrefabs.clear();
                    return void this.setStatus('Gameplay prefab binding mismatch: ' + i);
                }
                this.gameplayPrefabs.set(i, n);
            }
            e();
        } else {
            this.setStatus('Gameplay asset registry is incomplete');
        }
    }
    validateGameplayPrefabBinding(e, t) {
        var i = Zi[e];
        return (
            t._uuid === i ||
            (console.error('[CubeLand] Gameplay prefab ' + e + ' expected ' + i + ', received ' + t._uuid), !1)
        );
    }
    instantiateGameplayPrefab(e, t) {
        var i = this.gameplayPrefabs.get(e);
        if (!i) {
            throw new Error('Gameplay prefab is not loaded: ' + e);
        }
        var n = instantiate(i);
        n.name = t;
        return n;
    }
    targetCenter(e, t?) {
        void 0 === t && (t = new Vec3());
        t.set(0, 0, 0);
        for (var i, n = createForOfIteratorHelperLoose(e.positions); !(i = n()).done; ) {
            var r = i.value;
            var a = voxelToWorld(r);
            t.x += a.x;
            t.y += a.y;
            t.z += a.z;
        }
        var o = Math.max(1, e.positions.length);
        t.x /= o;
        t.y /= o;
        t.z /= o;
        return t;
    }
    getTargetCenterWorldPosition(e, t) {
        var i = this.targetNodes.get(e.id);
        return i
            ? (t.set(i.worldPosition), t)
            : 'Voxel' === e.kind && this.currentObjectRoot
              ? (this.targetCenter(e, t), Vec3.transformMat4(t, t, this.currentObjectRoot.worldMatrix))
              : null;
    }
    applyLayer(e, t) {
        var i = this;
        isValid(e, !0) &&
            ((e.layer = t),
            e.children.forEach(function (e) {
                return i.applyLayer(e, t);
            }));
    }
    applyImportedVisualTransform(e, t, i?) {
        void 0 === i && (i = Vec3.ONE);
        if (!t || !t.position || !t.rotation || !t.scale) {
            e.setPosition(0, 0, 0);
            e.setRotation(Quat.IDENTITY);
            e.setScale(i);
            return;
        }
        e.setPosition(t.position.x, t.position.y, t.position.z);
        e.setRotation(new Quat(t.rotation.x, t.rotation.y, t.rotation.z, t.rotation.w));
        e.setScale(t.scale.x * i.x, t.scale.y * i.y, t.scale.z * i.z);
    }
    addProfileVisualPart(e, t) {
        var i = this.instantiateGameplayPrefab(t.key, t.name);
        e.addChild(i);
        this.applyImportedVisualTransform(i, t.transform);
        i.active = !0;
        this.applyLayer(i, Layers.Enum.DEFAULT);
        'blaster' !== t.key &&
            'blasterStatic' !== t.key &&
            'blasterRear' !== t.key &&
            this.applyMechanicMaterialSlots(i, t.key);
        return i;
    }
    applyMechanicMaterialSlots(e, t, i?, n?) {
        var r = this;
        var a = e.getComponent(MeshRenderer);
        if (a) {
            var o;
            for (var s = null != (o = FIXED_VISUAL_MATERIAL_SLOTS[t]) ? o : [], l = In(a), u = 0; u < l; u += 1) {
                var c = s[Math.min(u, s.length - 1)];
                var h = i ? Ln(i, u, c, n) : null != c ? c : En(n);
                a.setMaterial(this.getMechanicMaterial(h), u);
            }
        }
        e.children.forEach(function (e) {
            return r.applyMechanicMaterialSlots(e, t, i, n);
        });
    }
    applyKeyLockMaterial(e, t?) {
        var i = this;
        void 0 === t && (t = 'body');
        var n = e.getComponent(MeshRenderer);
        if (n) {
            n.shadowCastingMode = MeshRenderer.ShadowCastingMode.OFF;
            n.receiveShadow = MeshRenderer.ShadowReceivingMode.OFF;
            for (var r = this.getKeyLockMaterial(t), a = In(n), o = 0; o < a; o += 1) {
                n.setMaterial(r, o);
            }
        }
        e.children.forEach(function (e) {
            return i.applyKeyLockMaterial(e, 'LockHandleVisual' === e.name ? 'handle' : t);
        });
    }
    getKeyLockMaterial(e) {
        var t = 'key-lock:source-palette:' + e;
        var i = this.blasterMaterials.get(t);
        if (i) {
            return i;
        }
        var n = new Material();
        var r = 'handle' === e ? new Vec4(0.55, 0.65, 1, 1) : new Vec4(1, 0.32, 0.23, 1);
        var a = new Vec4(0.42, 0.42, 0.42, 1);
        var o = new Vec4(1, 1, 1, 1);
        this.blasterEffect
            ? (n.initialize({
                  effectAsset: this.blasterEffect,
                  technique: 0,
                  defines: {
                      BLASTER_SWAY: !1
                  }
              }),
              this.blasterBaseTexture && n.setProperty('baseTexture', this.blasterBaseTexture),
              n.setProperty('tilingOffset', new Vec4(1, -1, 0, 1)),
              n.setProperty('baseColor', r),
              n.setProperty('highlightColor', new Vec4(1, 1, 1, 1)),
              n.setProperty('shadowColor', a),
              n.setProperty('specularColor', o),
              n.setProperty('rimColor', new Vec4(0.103773594, 0.027600907, 0.02104842, 1)),
              n.setProperty('ambientEquatorColor', new Vec4(0.9490196, 0.6021469, 0.42705882, 1)),
              n.setProperty('rampThreshold', 0.896),
              n.setProperty('rampSmoothing', 0.45),
              n.setProperty('specularPower', 20),
              n.setProperty('specularIntensity', 0.15),
              n.setProperty('ambientStrength', 1.15),
              n.setProperty('textureColorWeight', 0),
              n.setProperty('colorBrightness', 1.08),
              n.setProperty('rimMin', 0.321),
              n.setProperty('rimMax', 1),
              n.setProperty('rimIntensity', 0))
            : (n.initialize({
                  effectName: 'builtin-unlit'
              }),
              n.setProperty('mainColor', r));
        this.blasterMaterials.set(t, n);
        return n;
    }
    getMechanicMaterial(e) {
        var t;
        var i;
        var n;
        var r = null != (t = e.variant) ? t : 'opaque';
        var a = null != (i = e.roughness) ? i : 0.62;
        var o = null != (n = e.specularIntensity) ? n : 0.24;
        var s = e.color;
        var l = [r, s.r, s.g, s.b, s.a, a, o].join(':');
        var u = this.mechanicMaterials.get(l);
        if (u) {
            return u;
        }
        var c = new Material();
        this.mechanicEffect
            ? (c.initialize({
                  effectAsset: this.mechanicEffect,
                  technique: Nn(r),
                  defines: {
                      USE_INSTANCING: !0
                  }
              }),
              c.setProperty('baseColor', er(s)),
              c.setProperty('shadowColor', new Vec4(0.48 * s.r, 0.48 * s.g, 0.48 * s.b, s.a)),
              c.setProperty('specularColor', new Vec4(0.62, 0.66, 0.72, 1)),
              c.setProperty('roughness', a),
              c.setProperty('specularIntensity', o),
              c.setProperty('ambientStrength', 'transparent' === r ? 0.3 : 0.22),
              c.setProperty('rampSmoothing', 0.18))
            : (c.initialize({
                  effectName: 'builtin-standard',
                  technique: 'transparent' === r ? 1 : 0
              }),
              c.setProperty('mainColor', er(s)),
              c.setProperty('roughness', a),
              c.setProperty('specularIntensity', o));
        this.mechanicMaterials.set(l, c);
        return c;
    }
    applyLargeCubeMaterial(e, t, i) {
        var n;
        var r;
        var a = this.createLargeCubeMaterial(t);
        e.setMaterial(a, 0);
        var o;
        var s = null != (n = null == (r = a.passes[0]) ? void 0 : r.getHandle('wearProgress')) ? n : 0;
        s && (null == (o = a.passes[0]) || o.setUniform(s, 0));
        this.largeCubeMaterialStates.set(i, {
            material: a,
            rendererSlots: [
                {
                    renderer: e,
                    materialIndex: 0
                }
            ],
            wearProgressHandle: s,
            progress: 0
        });
        this.largeCubeMaterialsNeedSync = !0;
    }
    createLargeCubeMaterial(e) {
        var t = new Material();
        if (this.largeCubeEffect) {
            t.initialize({
                effectAsset: this.largeCubeEffect
            });
            this.largeCubeBaseTexture && t.setProperty('baseTexture', this.largeCubeBaseTexture);
            this.largeCubeNoiseTexture && t.setProperty('shiftNoiseTexture', this.largeCubeNoiseTexture);
            this.largeCubeMaskTexture && t.setProperty('shiftMaskTexture', this.largeCubeMaskTexture);
            var i = new Vec4(e.r, e.g, e.b, e.a);
            t.setProperty('baseColor', i);
            t.setProperty('highlightColor', new Vec4(0.95, 0.95, 0.95, 1));
            t.setProperty('shadowColor', new Vec4(0.2, 0.2, 0.2, 1));
            t.setProperty('specularColor', new Vec4(0.3, 0.3, 0.3, 1));
            t.setProperty('rampThreshold', 0.727);
            t.setProperty('rampSmoothing', 0.35);
            t.setProperty('specularRoughness', 0.4);
            t.setProperty('specularIntensity', 0.26);
            t.setProperty('baseLight', 0.18);
            t.setProperty('wearProgress', 0);
            t.setProperty('wearSoftness', 0.091);
            t.setProperty('noiseScale', 0.05);
            t.setProperty('maskScale', 0.1);
        } else {
            t.initialize({
                effectName: 'builtin-standard'
            });
            t.setProperty('mainColor', new Vec4(e.r, e.g, e.b, e.a));
            t.setProperty('roughness', 0.4);
            t.setProperty('specularIntensity', 0.26);
        }
        return t;
    }
    applyMaterialRecursively(e, t, i) {
        var n = this;
        void 0 === i && (i = []);
        var r = e.getComponent(MeshRenderer);
        if (r) {
            for (var a = In(r), o = 0; o < a; o += 1) {
                r.setSharedMaterial(t, o);
                i.push({
                    renderer: r,
                    materialIndex: o
                });
            }
        }
        e.children.forEach(function (e) {
            return n.applyMaterialRecursively(e, t, i);
        });
        return i;
    }
    applyShrinkingCoverMaterial(e, t) {
        var i = this;
        var n = e.getComponent(MeshRenderer);
        n && n.setMaterial(this.getShrinkingCoverMaterial(t), 0);
        e.children.forEach(function (e) {
            return i.applyShrinkingCoverMaterial(e, t);
        });
    }
    applyShrinkingCoverMorphWeights(e, t, i, n, r) {
        this.applyMorphWeights(e, [t, i, n, r]);
    }
    applyMorphWeights(e, t) {
        var i;
        var n = this;
        var r = e.getComponent(MeshRenderer);
        var a = null == r || null == (i = r.mesh) ? void 0 : i.struct.morph;
        r &&
            a &&
            ((r.enableMorph = !0),
            a.subMeshMorphs.forEach(function (e, i) {
                (null == e ? void 0 : e.targets.length) === t.length && r.setWeights(Array.from(t), i);
            }));
        e.children.forEach(function (e) {
            return n.applyMorphWeights(e, t);
        });
    }
    getShrinkingCoverMaterial(e) {
        var t = String(e);
        var i = this.shrinkingCoverMaterials.get(t);
        if (i) {
            return i;
        }
        if (!this.shrinkingCoverEffect) {
            var n;
            var r = this.toCocosColor(e);
            return this.getMechanicMaterial(
                Ln(r, 0, null == (n = FIXED_VISUAL_MATERIAL_SLOTS.shrinkingCover) ? void 0 : n[0])
            );
        }
        var a = getUnityBlasterPalette(e);
        var o = er(a.base);
        var s = er(a.shadow);
        s.x = Math.min(1, 0.62 * s.x + 0.38 * o.x + 0.035);
        s.y = Math.min(1, 0.62 * s.y + 0.38 * o.y + 0.035);
        s.z = Math.min(1, 0.62 * s.z + 0.38 * o.z + 0.035);
        var l = er(a.specular);
        var u = new Material();
        u.initialize({
            effectAsset: this.shrinkingCoverEffect
        });
        u.setProperty('stripeColorA', o);
        u.setProperty('stripeColorB', new Vec4(0.88, 0.88, 0.88, 1));
        u.setProperty('bodyTextureSample', 0.6);
        u.setProperty('highlightColor', new Vec4(0.95, 0.95, 0.95, 1));
        u.setProperty('shadowColor', s);
        u.setProperty('specularColor', l);
        u.setProperty('ambientEquatorColor', new Vec4(0.9490196, 0.6021469, 0.42705882, 1));
        u.setProperty('stripeScale', 5.5);
        u.setProperty('stripeOffset', -0.15);
        u.setProperty('stripeAxis', 1);
        u.setProperty('rampThreshold', 0.663);
        u.setProperty('rampSmoothing', 0.603);
        u.setProperty('specularPower', 20);
        u.setProperty('specularIntensity', 1.35);
        u.setProperty('ambientStrength', 1.4);
        this.shrinkingCoverMaterials.set(t, u);
        return u;
    }
    applyWallMaterial(e, t) {
        var i = this;
        var n = e.getComponent(MeshRenderer);
        if (n) {
            for (var r = this.getWallMaterial(t), a = In(n), o = 0; o < a; o += 1) {
                n.setMaterial(r, o);
            }
        }
        e.children.forEach(function (e) {
            return i.applyWallMaterial(e, t);
        });
    }
    getWallMaterial(e) {
        var t = Math.max(0, Math.min(15, Math.floor(e)));
        var i = this.wallMaterials.get(t);
        if (i) {
            return i;
        }
        if (!this.wallEffect || !this.wallTexture) {
            return this.getMechanicMaterial({
                color: {
                    r: 0.8590691,
                    g: 0.89651567,
                    b: 0.9339623,
                    a: 1
                },
                roughness: 0.74,
                specularIntensity: 0.16
            });
        }
        var n = new Material();
        n.initialize({
            effectAsset: this.wallEffect,
            defines: {
                USE_INSTANCING: !0
            }
        });
        n.setProperty('baseTexture', this.wallTexture);
        n.setProperty('tilingOffset', new Vec4(0.25, 0.25, 0.25 * Math.floor(t / 4), (t % 4) * 0.25));
        n.setProperty('baseColor', new Vec4(0.8590691, 0.89651567, 0.9339623, 1));
        n.setProperty('shadowColor', new Vec4(0.32, 0.34, 0.38, 1));
        n.setProperty('specularColor', new Vec4(0.45, 0.48, 0.52, 1));
        n.setProperty('roughness', 0.74);
        n.setProperty('specularIntensity', 0.16);
        n.setProperty('ambientStrength', 0.24);
        n.setProperty('rampSmoothing', 0.2);
        this.wallMaterials.set(t, n);
        return n;
    }
    applyBlasterMaterials(e, t, i?, n?) {
        var r = this;
        void 0 === i && (i = !1);
        void 0 === n && (n = !1);
        var a = e.getComponent(MeshRenderer);
        if (a) {
            var o = In(a);
            if (t.hidden) {
                for (var s = this.getBlasterBodyMaterial(ColorType.DarkGray, !0, !1, i, n), l = 0; l < o; l += 1) {
                    a.setMaterial(i && l > 1 ? this.getBlasterOutlineMaterial(ColorType.DarkGray, !0, i) : s, l);
                }
            } else {
                var u = t.secondaryColor !== ColorType.None ? t.secondaryColor : t.color;
                var c = t.secondaryColor !== ColorType.None ? u : ColorType.None;
                a.setMaterial(this.getBlasterBodyMaterial(t.color, !1, !1, i, n, c), 0);
                o > 1 && a.setMaterial(this.getBlasterBodyMaterial(t.color, !1, !1, i, n, c), 1);
                for (var h = 2; h < o; h += 1) {
                    a.setMaterial(
                        i
                            ? this.getBlasterOutlineMaterial(t.color, !1, !0, n)
                            : this.getBlasterBodyMaterial(u, !1, !1, !1, n),
                        h
                    );
                }
            }
        }
        e.children.forEach(function (e) {
            return r.applyBlasterMaterials(e, t, i);
        });
    }
    syncDynamicBlasterOutline(e, t, i) {
        var n = e.getChildByName('BlasterOutlineVisual');
        if ('blasterStatic' !== i && 'blasterRear' !== i && this.blasterOutlineEffect) {
            var r = 'megaBlaster' === i ? 'megaBlaster' : 'blaster';
            n ||
                ((n = this.instantiateGameplayPrefab(r, 'BlasterOutlineVisual')),
                e.addChild(n),
                n.setPosition(0, 0, 0),
                n.setRotation(Quat.IDENTITY),
                n.setScale(1, 1, 1));
            this.applyLayer(n, Layers.Enum.DEFAULT);
            this.applyBlasterOutlineMaterial(n, t.color, t.hidden);
        } else {
            var a;
            null == (a = n) || a.destroy();
        }
    }
    applyBlasterOutlineMaterial(e, t, i?, n?) {
        var r = this;
        void 0 === i && (i = !1);
        void 0 === n && (n = !1);
        var a = e.getComponent(MeshRenderer);
        if (a) {
            a.mesh = this.getMergedOutlineMesh(a.mesh);
            for (var o = this.getBlasterOutlineMaterial(t, i, !0, n), s = In(a), l = 0; l < s; l += 1) {
                a.setMaterial(o, l);
            }
        }
        e.children.forEach(function (e) {
            return r.applyBlasterOutlineMaterial(e, t, i, n);
        });
    }
    getMergedOutlineMesh(e) {
        if (!e || e.struct.primitives.length <= 1) {
            return e;
        }
        var t = this.mergedOutlineMeshes.get(e);
        if (t) {
            return t;
        }
        var i = e.struct.morph;
        if (i) {
            var n = i.subMeshMorphs[0];
            if (
                !(
                    n &&
                    n.targets.length > 0 &&
                    i.subMeshMorphs.length === e.struct.primitives.length &&
                    i.subMeshMorphs.every(function (t) {
                        return (
                            t &&
                            t.targets.length === n.targets.length &&
                            t.attributes.length === n.attributes.length &&
                            t.attributes.every(function (e, t) {
                                return e === n.attributes[t];
                            }) &&
                            t.targets.every(function (e) {
                                return e.displacements.length === t.attributes.length;
                            }) &&
                            t.targets.every(function (t) {
                                return t.displacements.every(function (t, i) {
                                    var r;
                                    return (
                                        t.stride ===
                                            (null == (r = n.targets[0]) || null == (r = r.displacements[i])
                                                ? void 0
                                                : r.stride) && t.offset + t.length <= e.data.length
                                    );
                                });
                            })
                        );
                    })
                )
            ) {
                return e;
            }
        }
        for (
            var r = [], a = [], s = [], l = [], u = [], c = !0, h = !0, d = !0, p = 0, f = 0;
            f < e.struct.primitives.length;
            f += 1
        ) {
            var m = e.readAttribute(f, gfx.AttributeName.ATTR_POSITION);
            var g = e.readIndices(f);
            if (!m || !g) {
                return e;
            }
            var v = zn(m);
            if (!v) {
                return e;
            }
            r.push.apply(r, v);
            var y = zn(e.readAttribute(f, gfx.AttributeName.ATTR_NORMAL));
            var b = zn(e.readAttribute(f, gfx.AttributeName.ATTR_TEX_COORD));
            var S = zn(e.readAttribute(f, gfx.AttributeName.ATTR_TANGENT));
            y ? a.push.apply(a, y) : (c = !1);
            b ? s.push.apply(s, b) : (h = !1);
            S ? l.push.apply(l, S) : (d = !1);
            g.forEach(function (e) {
                return u.push(e + p);
            });
            p += v.length / 3;
        }
        var w = jn(Float32Array.from(r));
        var P = utils.MeshUtils.createMesh({
            positions: r,
            normals: c ? a : void 0,
            uvs: h ? s : void 0,
            tangents: d ? l : void 0,
            indices: u,
            minPos: w.min,
            maxPos: w.max
        });
        var C = P;
        if (i) {
            var k;
            var x;
            var M = i.subMeshMorphs;
            var R = M[0];
            var T = null != (k = null == R ? void 0 : R.targets.length) ? k : 0;
            var B = [];
            var I =
                R && T > 0
                    ? {
                          attributes: R.attributes,
                          weights: null == (x = R.weights) ? void 0 : x.slice(),
                          targets: Array.from(
                              {
                                  length: T
                              },
                              function (t, i) {
                                  return {
                                      displacements: R.attributes.map(function (t, n) {
                                          for (var r, a, o = [], s = 0; s < M.length; s += 1) {
                                              var l;
                                              var u = M[s];
                                              var c =
                                                  null == u || null == (l = u.targets[i]) ? void 0 : l.displacements[n];
                                              c && o.push(e.data.subarray(c.offset, c.offset + c.length));
                                          }
                                          var h = o.reduce(function (e, t) {
                                              return e + t.byteLength;
                                          }, 0);
                                          var d = M.map(function (e) {
                                              var t;
                                              return null == e || null == (t = e.targets[i])
                                                  ? void 0
                                                  : t.displacements[n];
                                          }).filter(function (e) {
                                              return !!e;
                                          });
                                          var p = B.length;
                                          var f = new Uint8Array(h);
                                          var m = 0;
                                          o.forEach(function (e) {
                                              f.set(e, m);
                                              m += e.byteLength;
                                          });
                                          B.push.apply(B, f);
                                          return {
                                              offset: p,
                                              length: h,
                                              count: d.reduce(function (e, t) {
                                                  return e + t.count;
                                              }, 0),
                                              stride: null != (r = null == (a = d[0]) ? void 0 : a.stride) ? r : 0
                                          };
                                      })
                                  };
                              }
                          )
                      }
                    : null;
            if (I) {
                var L;
                var E;
                var N = new Uint8Array(P.data.length + B.length);
                N.set(P.data);
                N.set(Uint8Array.from(B), P.data.length);
                var A = P.data.length;
                I.targets.forEach(function (e) {
                    e.displacements.forEach(function (e) {
                        e.offset += A;
                    });
                });
                var F = new Mesh();
                F.reset({
                    struct: Object.assign({}, P.struct, {
                        morph: {
                            subMeshMorphs: [I],
                            weights: null == (L = i.weights) ? void 0 : L.slice(),
                            targetNames: null == (E = i.targetNames) ? void 0 : E.slice()
                        }
                    }),
                    data: N
                });
                F.initialize();
                P.destroy();
                C = F;
            }
        }
        this.mergedOutlineMeshes.set(e, C);
        return C;
    }
    applyConnectionMaterial(e, t) {
        var i = this;
        var n = e.getComponent(MeshRenderer);
        if (n) {
            for (
                var r = this.getBlasterBodyMaterial(t.hidden ? ColorType.DarkGray : t.color, t.hidden, !1, !0),
                    a = In(n),
                    o = 0;
                o < a;
                o += 1
            ) {
                n.setMaterial(r, o);
            }
        }
        e.children.forEach(function (e) {
            return i.applyConnectionMaterial(e, t);
        });
    }
    syncBlasterStateOverlay(e, t) {
        var i = t.getChildByName('IceOverlay');
        if (e.iceHp <= 0) {
            var n;
            null == (n = i) || n.destroy();
        } else {
            if (!i) {
                i = new Node('IceOverlay');
                t.addChild(i);
                var r = t.getChildByName('BlasterVisual');
                if (!r) {
                    return;
                }
                var a = instantiate(r);
                a.name = 'IceShell';
                var o = a.getChildByName('BlasterOutlineVisual');
                null == o || o.removeFromParent();
                null == o || o.destroy();
                i.addChild(a);
                a.setPosition(Vec3.ZERO);
                this.applyLayer(a, Layers.Enum.DEFAULT);
                this.applyIceShellMaterial(a);
                var s = instantiate(a);
                s.name = 'IceShellOutline';
                i.addChild(s);
                s.setPosition(Vec3.ZERO);
                this.applyLayer(s, Layers.Enum.DEFAULT);
                this.applyIceShellOutlineMaterial(s);
            }
            i.setPosition(0, 0, 0);
            i.setScale(1.04, 1.04, 1.04);
            i.setRotation(Quat.IDENTITY);
        }
    }
    applyIceShellMaterial(e) {
        var t = this;
        var i = e.getComponent(MeshRenderer);
        if (i) {
            for (var n = this.getIceShellMaterial(), r = In(i), a = 0; a < r; a += 1) {
                i.setMaterial(n, a);
            }
        }
        e.children.forEach(function (e) {
            return t.applyIceShellMaterial(e);
        });
    }
    getIceShellMaterial() {
        var e = 'iceShell:textured';
        var t = this.mechanicMaterials.get(e);
        if (t) {
            return t;
        }
        if (!this.iceShellEffect || !this.iceShellTexture) {
            return this.getMechanicMaterial(FIXED_VISUAL_MATERIAL_SLOTS.iceShell[0]);
        }
        var i = new Material();
        i.initialize({
            effectAsset: this.iceShellEffect,
            defines: {
                USE_INSTANCING: !0
            }
        });
        i.setProperty('baseTexture', this.iceShellTexture);
        this.mechanicMaterials.set(e, i);
        return i;
    }
    applyIceShellOutlineMaterial(e) {
        var t = this;
        var i = e.getComponent(MeshRenderer);
        if (i) {
            for (var n = this.getIceShellOutlineMaterial(), r = In(i), a = 0; a < r; a += 1) {
                i.setMaterial(n, a);
            }
        }
        e.children.forEach(function (e) {
            return t.applyIceShellOutlineMaterial(e);
        });
    }
    getIceShellOutlineMaterial() {
        var e = 'iceShell:outline';
        var t = this.blasterMaterials.get(e);
        if (t) {
            return t;
        }
        var i = new Material();
        this.blasterOutlineEffect
            ? (i.initialize({
                  effectAsset: this.blasterOutlineEffect,
                  defines: {
                      USE_INSTANCING: !0
                  }
              }),
              i.setProperty('outlineColor', new Vec4(0.15641688, 0.6268783, 0.8962264, 1)),
              i.setProperty('outlineWidth', 0.4))
            : (i.initialize({
                  effectName: 'builtin-unlit'
              }),
              i.setProperty('mainColor', new Vec4(0.15641688, 0.6268783, 0.8962264, 1)));
        this.blasterMaterials.set(e, i);
        return i;
    }
    getBlasterBodyMaterial(e, t?, i?, n?, r?, a?) {
        void 0 === t && (t = !1);
        void 0 === i && (i = t);
        void 0 === n && (n = !1);
        void 0 === r && (r = !1);
        void 0 === a && (a = ColorType.None);
        var s =
            'body:' +
            (t ? 'hidden' : 'palette') +
            ':' +
            e +
            ':' +
            a +
            ':' +
            (i ? 'uv1' : 'uv0') +
            ':' +
            (n ? 'instanced' : 'single') +
            ':' +
            (r ? 'sway' : 'static');
        var l = this.blasterMaterials.get(s);
        if (l) {
            return l;
        }
        var u = getUnityBlasterPalette(e);
        var c = getUnityBlasterPalette(a === ColorType.None ? e : a);
        var h = t ? new Vec4(0.7216981, 0.74993163, 1, 1) : er(u.base);
        var d = t ? h.clone() : er(c.base);
        var f = t ? new Vec4(0.630785, 0.669333, 0.990566, 1) : er(u.shadow);
        var m = t ? f.clone() : er(c.shadow);
        // 阴影色向基色靠拢，避免暗部死黑
        if (!t) {
            f.x = Math.min(1, 0.62 * f.x + 0.38 * h.x + 0.035);
            f.y = Math.min(1, 0.62 * f.y + 0.38 * h.y + 0.035);
            f.z = Math.min(1, 0.62 * f.z + 0.38 * h.z + 0.035);
            m.x = Math.min(1, 0.62 * m.x + 0.38 * d.x + 0.035);
            m.y = Math.min(1, 0.62 * m.y + 0.38 * d.y + 0.035);
            m.z = Math.min(1, 0.62 * m.z + 0.38 * d.z + 0.035);
        }
        var g = t ? new Vec4(0.10453009, 0.11753431, 0.2735849, 1) : er(u.specular);
        var v = t ? g.clone() : er(c.specular);
        if (!t) {
            g.x += (an - g.x) * rn;
            g.y += (an - g.y) * rn;
            g.z += (an - g.z) * rn;
            v.x += (an - v.x) * rn;
            v.y += (an - v.y) * rn;
            v.z += (an - v.z) * rn;
        }
        var y = new Material();
        if (!t && e === ColorType.Golden && this.goldenEffect && this.goldenBlasterTexture && this.goldGrainTexture) {
            y.initialize({
                effectAsset: this.goldenEffect,
                technique: 1,
                defines: Object.assign(
                    {},
                    n
                        ? {
                              USE_INSTANCING: !0
                          }
                        : {},
                    {
                        BLASTER_SWAY: r
                    }
                )
            });
            y.setProperty('baseTexture', this.goldenBlasterTexture);
            y.setProperty('grainTexture', this.goldGrainTexture);
            y.setProperty('tilingOffset', new Vec4(1, 1, 0, 0));
            y.setProperty('baseColor', new Vec4(0.8490566, 0.8119139, 0.03604484, 1));
            y.setProperty('highlightColor', new Vec4(0.95, 0.95, 0.95, 1));
            y.setProperty('shadowColor', new Vec4(0.23584908, 0.2091492, 0, 1));
            y.setProperty('specularColor', new Vec4(0.5188679, 0.33383763, 0.056292284, 1));
            y.setProperty('rimColor', new Vec4(0.254717, 0.22428602, 0.11894803, 1));
            y.setProperty('emissionColor', new Vec4(0.2830189, 0.2041565, 0.020024918, 1));
            y.setProperty('bodyShadowColor', new Vec4(0.55, 0.35, 0.04, 1));
            y.setProperty('bodyHighlightColor', new Vec4(0.4056604, 0.33399358, 0.02104842, 1));
            y.setProperty('rampThreshold', 0.768);
            y.setProperty('rampSmoothing', 1);
            y.setProperty('specularToonSize', 0.3);
            y.setProperty('specularToonSmoothness', 1);
            y.setProperty('grainScale', 1.6);
            y.setProperty('grainIntensity', 0.75);
            y.setProperty('rampBandsSmoothing', 0.79);
            y.setProperty('rampBands', 20);
            y.setProperty('bodyDepthCenter', 0);
            y.setProperty('bodyDepthWidth', 1);
            y.setProperty('bodySideShade', 0.457);
            y.setProperty('bodyHighlight', 0.737);
            y.setProperty('rimMin', 0.086);
            y.setProperty('rimMax', 0);
            y.setProperty('ambientStrength', 0.8);
        } else {
            if (this.blasterEffect) {
                y.initialize({
                    effectAsset: this.blasterEffect,
                    technique: t ? 1 : 0,
                    defines: Object.assign(
                        {},
                        n
                            ? {
                                  USE_INSTANCING: !0
                              }
                            : {},
                        {
                            BLASTER_SWAY: r
                        }
                    )
                });
                var b = t ? this.blasterHiddenTexture : this.blasterBaseTexture;
                b && y.setProperty('baseTexture', b);
                y.setProperty('tilingOffset', new Vec4(1, 1, 0, 0));
                y.setProperty('baseColor', h);
                y.setProperty('secondaryBaseColor', d);
                y.setProperty('secondaryShadowColor', m);
                y.setProperty('secondarySpecularColor', v);
                y.setProperty('highlightColor', new Vec4(0.95, 0.95, 0.95, 1));
                y.setProperty('shadowColor', f);
                y.setProperty('specularColor', g);
                y.setProperty('rimColor', t ? new Vec4(1, 1, 1, 1) : new Vec4(0.8, 0.8, 0.8, 1));
                y.setProperty('ambientEquatorColor', new Vec4(0.9490196, 0.6021469, 0.42705882, 1));
                y.setProperty('rampThreshold', 0.663);
                y.setProperty('rampSmoothing', 0.603);
                y.setProperty('specularPower', 20);
                y.setProperty('specularIntensity', 1.35);
                y.setProperty('ambientStrength', 1.4);
                y.setProperty('textureColorWeight', t ? 1 : 0);
                y.setProperty('colorBrightness', t ? 1 : 1.22);
                y.setProperty('secondaryColorWeight', t || a === ColorType.None ? 0 : 1);
                y.setProperty('triplanarTextureWeight', t ? 1 : 0);
                y.setProperty('rimMin', 0.689);
                y.setProperty('rimMax', 1.113);
                y.setProperty('rimIntensity', 0);
            } else {
                y.initialize({
                    effectName: 'builtin-unlit'
                });
                y.setProperty('mainColor', h);
            }
        }
        this.blasterMaterials.set(s, y);
        return y;
    }
    getBlasterOutlineMaterial(e, t?, i?, n?) {
        void 0 === t && (t = !1);
        void 0 === i && (i = !1);
        void 0 === n && (n = !1);
        var r = 'outline:' + (t ? 'hidden' : e) + ':' + (i ? 'instanced' : 'single') + ':' + (n ? 'sway' : 'static');
        var a = this.blasterMaterials.get(r);
        if (a) {
            return a;
        }
        var o = getUnityBlasterPalette(e);
        var s = 0.5;
        var l = t
            ? new Vec4(0.36084905, 0.374965815, s, 1)
            : e === ColorType.Golden
              ? new Vec4(0.7924528, 0.70887816, 0.39248842, 1)
              : er({
                    r: o.base.r * s,
                    g: o.base.g * s,
                    b: o.base.b * s,
                    a: o.base.a
                });
        var u = new Material();
        this.blasterOutlineEffect
            ? (u.initialize({
                  effectAsset: this.blasterOutlineEffect,
                  defines: i
                      ? {
                            USE_INSTANCING: !0
                        }
                      : void 0
              }),
              u.setProperty('outlineColor', l),
              u.setProperty('outlineWidth', e === ColorType.Golden ? 0.4 : 1))
            : (u.initialize({
                  effectName: 'builtin-unlit'
              }),
              u.setProperty('mainColor', l));
        this.blasterMaterials.set(r, u);
        return u;
    }
    applyVoxelMaterialColor(e, t, i) {
        var n = this;
        void 0 === i && (i = ColorType.None);
        var r = e.getComponent(MeshRenderer);
        if (r) {
            for (var a = this.getVoxelMaterial(t, i), o = In(r), s = 0; s < o; s += 1) {
                r.setMaterial(a, s);
            }
        }
        e.children.forEach(function (e) {
            return n.applyVoxelMaterialColor(e, t, i);
        });
    }
    getVoxelMaterial(e, t?) {
        void 0 === t && (t = ColorType.None);
        var i = t + ':' + e.r + ':' + e.g + ':' + e.b + ':' + e.a;
        var n = this.voxelMaterials.get(i);
        if (n) {
            return n;
        }
        var r = new Material();
        t === ColorType.Golden && this.goldenEffect && this.goldenVoxelTexture && this.voxelNormalTexture
            ? (r.initialize({
                  effectAsset: this.goldenEffect,
                  technique: 0,
                  defines: {
                      USE_INSTANCING: !0
                  }
              }),
              r.setProperty('baseTexture', this.goldenVoxelTexture),
              r.setProperty('normalMap', this.voxelNormalTexture),
              r.setProperty('baseColor', new Vec4(0.9056604, 0.9056604, 0.63652545, 1)),
              r.setProperty('highlightColor', new Vec4(0.87, 0.87, 0.87, 1)),
              r.setProperty('shadowColor', new Vec4(0.3490566, 0.26218575, 0.051041294, 1)),
              r.setProperty('specularColor', new Vec4(0.3773585, 0.3064369, 0.105019584, 1)),
              r.setProperty('rimColor', new Vec4(0.09433961, 0.09433961, 0.09433961, 1)),
              r.setProperty('rampThreshold', 0.878),
              r.setProperty('rampSmoothing', 0.177),
              r.setProperty('specularToonSize', 0.219),
              r.setProperty('specularToonSmoothness', 1),
              r.setProperty('normalStrength', 0.908),
              r.setProperty('ambientStrength', 1),
              r.setProperty('rimMin', 0.203),
              r.setProperty('rimMax', 0))
            : this.voxelEffect && this.voxelBaseTexture && this.voxelNormalTexture
              ? (r.initialize({
                    effectAsset: this.voxelEffect,
                    defines: {
                        USE_INSTANCING: !0
                    }
                }),
                r.setProperty('normalMap', this.voxelNormalTexture),
                r.setProperty('mainTexture', this.voxelBaseTexture),
                r.setProperty('mainColor', new Vec4(e.r, e.g, e.b, e.a)),
                r.setProperty('highlightColor', new Vec4(0.87, 0.87, 0.87, 1)),
                r.setProperty('shadowColor', new Vec4(0.46 * e.r + 0.04, 0.4 * e.g + 0.02, 0.49 * e.b + 0.07, e.a)),
                r.setProperty('specularColor', new Vec4(0.5019608, 0.5019608, 0.5019608, 1)),
                r.setProperty('rampThreshold', 0.75),
                r.setProperty('rampSmoothing', 0.35),
                r.setProperty('specularSize', 0.56),
                r.setProperty('specularIntensity', 0.78),
                r.setProperty('normalStrength', 1.15),
                r.setProperty('baseLight', 0.18),
                r.setProperty('colorBrightness', 1.12),
                r.setProperty('normalMinZ', 0.55))
              : (console.error(
                    '[CubeLand] Voxel effect or textures unavailable (effect=' +
                        Boolean(this.voxelEffect) +
                        ', base=' +
                        Boolean(this.voxelBaseTexture) +
                        ', normal=' +
                        Boolean(this.voxelNormalTexture) +
                        '); using safe fallback material.'
                ),
                r.initialize({
                    effectName: 'builtin-unlit'
                }),
                r.setProperty('mainColor', new Vec4(e.r, e.g, e.b, e.a)));
        this.voxelMaterials.set(i, r);
        return r;
    }
    updateBlasterLabel(e) {
        this.updatePlaceableLabel(e);
    }
    updatePlaceableLabel(e) {
        var t;
        if (
            !(e instanceof BlasterController) ||
            e.type === BlasterType.Key ||
            e.type === BlasterType.Lock ||
            e.type === BlasterType.Scissors ||
            e.type === BlasterType.Hammer ||
            e.type === BlasterType.Propeller
        ) {
            null == (t = this.blasterLabelNodes.get(e.id)) || t.destroy();
            return void this.blasterLabelNodes.delete(e.id);
        }
        var i = e;
        var n = this.ensureBlasterLabel(i.id).getComponent(Label);
        if (n) {
            var r = !i.hidden && i.iceHp > 0;
            n.color = r ? new Color(0, 210, 255, 255) : new Color(255, 255, 255, 255);
            n.outlineColor = r ? new Color(7, 35, 45, 255) : new Color(24, 24, 24, 255);
            n.outlineWidth = 5;
            if (i.hidden) {
                n.string = '?';
            } else {
                if (i.iceHp > 0) {
                    n.string = String(i.iceHp);
                } else {
                    if (i.type === BlasterType.Generator) {
                        var a;
                        var o;
                        var s;
                        var l;
                        n.string = String(
                            null !=
                                (a =
                                    null !=
                                    (o = null == (s = this.generatorMechanics.get(i.id)) ? void 0 : s.remainingCount)
                                        ? o
                                        : null == (l = this.blasterDataById.get(i.id))
                                          ? void 0
                                          : l.innerBlasters.length)
                                ? a
                                : 0
                        );
                    } else {
                        n.string = String(i.bulletCount);
                    }
                }
            }
            n.fontSize = ir(n.string);
            applyBlasterNumberFont(n, r);
        }
        this.syncBlasterLabel(i.id);
    }
    ensureBlasterLabel(e) {
        var t;
        var i;
        var n = this.blasterLabelNodes.get(e);
        if (n) {
            return n;
        }
        var r = new Node('BlasterLabel ' + e);
        r.layer = Layers.Enum.UI_2D;
        r.setScale(this.gameplayVisualTuning.bottomScale, this.gameplayVisualTuning.bottomScale, 1);
        null == (t = this.canvasNode) || t.addChild(r);
        null == (i = this.gameUi) || i.placeBehindUi(r);
        r.addComponent(UITransform).setContentSize(160, 84);
        var a = r.addComponent(Label);
        a.fontSize = 50;
        a.lineHeight = 64;
        a.cacheMode = Label.CacheMode.CHAR;
        a.overflow = Label.Overflow.CLAMP;
        a.enableWrapText = !1;
        a.isBold = !0;
        a.color = new Color(255, 255, 255, 255);
        a.enableOutline = !0;
        a.outlineColor = new Color(24, 24, 24, 255);
        a.outlineWidth = 5;
        this.blasterLabelNodes.set(e, r);
        return r;
    }
    syncBlasterLabels() {
        var e = this;
        this.blasterLabelNodes.forEach(function (t, i) {
            return e.syncBlasterLabel(i);
        });
        this.generatorExposedModelNodes.forEach(function (t, i) {
            var n;
            var r;
            var a = e.blasterLabelNodes.get(i + ':generator-exposed');
            a &&
                ((a.active = null != (n = null == (r = e.blasterNodes.get(i)) ? void 0 : r.active) && n),
                e.positionBlasterLabel(a, t, 0.4));
        });
    }
    syncBlasterLabel(e) {
        var t;
        var i;
        var n;
        if (this.camera && this.uiCamera && this.canvasNode) {
            var r = this.blasterNodes.get(e);
            var a = this.blasterLabelNodes.get(e);
            if (r && a) {
                this.destroyingBlasterIds.has(e) ||
                    a.setScale(this.gameplayVisualTuning.bottomScale, this.gameplayVisualTuning.bottomScale, 1);
                var o = null != (t = r.getChildByName('BlasterVisual')) ? t : r;
                var s =
                    (null == (i = this.placeableManager.getPlaceable(e)) ? void 0 : i.type) === BlasterType.Generator &&
                    null != (n = o.getChildByName('ModelRoot'))
                        ? n
                        : o;
                this.positionBlasterLabel(a, s, 0.32);
            }
        }
    }
    positionBlasterLabel(e, t, i) {
        if (this.camera && this.uiCamera && this.canvasNode && isValid(t, !0)) {
            var n = this.blasterLabelPosition;
            n.set(t.worldPosition.x, t.worldPosition.y, t.worldPosition.z);
            n.y += i * t.worldScale.y;
            var r = this.camera.worldToScreen(n, this.blasterLabelScreenPosition);
            var a = this.uiCamera.screenToWorld(r, this.blasterLabelUiWorldPosition);
            var o = this.canvasNode.getComponent(UITransform);
            if (o) {
                var s = o.convertToNodeSpaceAR(a, this.blasterLabelUiPosition);
                e.setPosition(s.x, s.y, 0);
            }
        }
    }
    registerGiftHpLabels(e, t, i, n) {
        var r = this;
        var a = 0.5 * i.size.x + 0.1;
        var o = 0.5 * i.size.y + 0.1;
        [
            {
                position: new Vec3(i.center.x + a, i.center.y, i.center.z),
                normal: new Vec3(1, 0, 0)
            },
            {
                position: new Vec3(i.center.x - a, i.center.y, i.center.z),
                normal: new Vec3(-1, 0, 0)
            },
            {
                position: new Vec3(i.center.x, i.center.y + o, i.center.z),
                normal: new Vec3(0, 1, 0)
            },
            {
                position: new Vec3(i.center.x, i.center.y - o, i.center.z),
                normal: new Vec3(0, -1, 0)
            }
        ].forEach(function (i, a) {
            var o = new Node('HpAnchor ' + e + ' ' + a);
            t.addChild(o);
            o.layer = Layers.Enum.DEFAULT;
            o.setPosition(i.position);
            r.registerWorldLabel(e + ':hp:' + a, o, n, 0, i.normal, null, null, 2);
        });
    }
    registerSpecialHpLabels(e, t, i, n, r, a?, o?, s?, l?, u?) {
        var c = this;
        void 0 === o && (o = null);
        void 0 === s && (s = null);
        void 0 === l && (l = 1);
        void 0 === u && (u = null);
        0 !== n.hpTexts.length
            ? n.hpTexts.forEach(function (t, n) {
                  var a = new Node('HpAnchor ' + e + ' ' + n);
                  i.addChild(a);
                  a.layer = Layers.Enum.DEFAULT;
                  a.setPosition(t.position.x, t.position.y, t.position.z);
                  c.registerWorldLabel(
                      e + ':hp:' + n,
                      a,
                      r,
                      0,
                      new Vec3(t.direction.x, t.direction.y, t.direction.z),
                      o,
                      s,
                      l,
                      u
                  );
              })
            : this.registerWorldLabel(e, t, r, a, null, null, null, l, u);
    }
    registerWorldLabel(e, t, i, n, r?, a?, o?, s?, l?) {
        var u;
        var c;
        void 0 === r && (r = null);
        void 0 === a && (a = null);
        void 0 === o && (o = null);
        void 0 === s && (s = 1);
        void 0 === l && (l = null);
        this.worldLabelOcclusionCache.delete(e);
        o && this.largeCubeOwnerVisibilityCache.delete(o);
        var h = this.worldLabelViews.get(e);
        h && h.node.destroy();
        var d = new Node('MechanicLabel ' + e);
        d.layer = Layers.Enum.UI_2D;
        d.setScale(s, s, 1);
        null == (u = this.canvasNode) || u.addChild(d);
        null == (c = this.gameUi) || c.placeBehindUi(d);
        d.addComponent(UITransform).setContentSize(165, 69);
        var p = d.addComponent(Label);
        p.fontSize = 37.5;
        p.lineHeight = 42;
        p.cacheMode = Label.CacheMode.CHAR;
        p.overflow = Label.Overflow.CLAMP;
        p.enableWrapText = !1;
        p.color = new Color(255, 255, 255, 255);
        p.enableOutline = !0;
        p.outlineColor = new Color(34, 45, 71, 255);
        p.outlineWidth = 3;
        this.worldLabelViews.set(e, {
            node: d,
            anchor: t,
            getText: i,
            yOffset: n,
            faceNormal: r,
            occlusionCenter: a,
            occlusionTargetId: o,
            occlusionBlockerId: l
        });
    }
    removeWorldLabelsForObject(e) {
        var t = this;
        this.worldLabelViews.forEach(function (i, n) {
            (n === e || n.startsWith(e + ':hp:')) &&
                (i.node.destroy(),
                i.anchor.name.startsWith('HpAnchor ') && i.anchor.destroy(),
                t.worldLabelViews.delete(n),
                t.worldLabelOcclusionCache.delete(n));
        });
        this.largeCubeOwnerVisibilityCache.delete(e);
    }
    syncWorldLabels(e) {
        var t = this;
        this.worldLabelOcclusionElapsed += Math.max(0, e);
        this.worldLabelOcclusionElapsed >= 0.1 &&
            ((this.worldLabelOcclusionElapsed = 0),
            this.largeCubeOwnerVisibilityCache.clear(),
            this.worldLabelOcclusionCache.clear());
        if (this.camera && this.uiCamera && this.canvasNode) {
            var i = this.canvasNode.getComponent(UITransform);
            i &&
                this.worldLabelViews.forEach(function (e, n) {
                    var r;
                    if (!e.anchor.isValid) {
                        e.node.destroy();
                        t.worldLabelViews.delete(n);
                        return void t.worldLabelOcclusionCache.delete(n);
                    }
                    var a = e.node.getComponent(Label);
                    if (a) {
                        var o = e.getText();
                        a.string !== o && ((a.string = o), applyLatinFont(a, o));
                    }
                    var s = t.worldLabelWorldPosition;
                    s.set(e.anchor.worldPosition.x, e.anchor.worldPosition.y, e.anchor.worldPosition.z);
                    s.add3f(0, e.yOffset, 0);
                    var l = t.camera.worldToScreen(s, t.worldLabelScreenPosition);
                    t.camera.screenPointToRay(l.x, l.y, t.worldLabelOcclusionWorldRay);
                    var u = t.worldLabelOcclusionWorldRay.d;
                    var c = t.worldLabelToCamera;
                    c.set(-u.x, -u.y, -u.z);
                    if (null != (r = e.occlusionCenter) && r.isValid) {
                        var h = t.worldLabelNormal;
                        var p = e.occlusionCenter.worldPosition;
                        h.set(s.x - p.x, s.y - p.y, s.z - p.z).normalize();
                        e.node.active = Vec3.dot(h, c) > 0;
                        if (!e.node.active) {
                            return;
                        }
                    } else {
                        if (e.faceNormal) {
                            var f = t.worldLabelNormal;
                            f.set(e.faceNormal.x, e.faceNormal.y, e.faceNormal.z);
                            e.anchor.parent && Vec3.transformQuat(f, f, e.anchor.parent.worldRotation);
                            f.normalize();
                            e.node.active = Vec3.dot(f, c) > 0;
                            if (!e.node.active) {
                                return;
                            }
                        } else {
                            e.node.active = !0;
                        }
                    }
                    var m = t.worldLabelOcclusionCache.get(n);
                    if (void 0 === m) {
                        if (e.occlusionTargetId) {
                            var g = t.largeCubeOwnerVisibilityCache.get(e.occlusionTargetId);
                            void 0 === g &&
                                ((g = t.isLargeCubeOwnerCenterVisible(e.occlusionTargetId)),
                                t.largeCubeOwnerVisibilityCache.set(e.occlusionTargetId, g));
                            m = !g;
                        } else {
                            m = e.occlusionBlockerId
                                ? !t.isBlockerScreenVisible(e.occlusionBlockerId)
                                : t.isWorldLabelOccludedByLargeCube(s);
                        }
                        t.worldLabelOcclusionCache.set(n, m);
                    }
                    if (e.node.active && m) {
                        e.node.active = !1;
                    } else {
                        var v = t.uiCamera.screenToWorld(l, t.worldLabelUiWorldPosition);
                        var y = i.convertToNodeSpaceAR(v, t.worldLabelUiPosition);
                        e.node.setPosition(y.x, y.y, 0);
                    }
                });
        }
    }
    isBlockerScreenVisible(e) {
        var t = this;
        var i = this.objectManager.getSpecialObject(e);
        return (
            i instanceof GridBlocker &&
            i.active &&
            i.positions.some(function (e) {
                return t.screenVisibleCellKeys.has(vec3Key(e));
            })
        );
    }
    isLargeCubeOwnerCenterVisible(e) {
        var t;
        if (!this.camera || !this.currentObjectRoot) {
            return !0;
        }
        var i = this.targetNodes.get(e);
        if (null == i || !i.activeInHierarchy) {
            return !1;
        }
        var n = i.worldPosition;
        var r = this.camera.worldToScreen(n, this.worldLabelOcclusionScreenPosition);
        this.camera.screenPointToRay(r.x, r.y, this.worldLabelOcclusionWorldRay);
        var a = this.worldLabelOcclusionCameraLocal;
        var o = this.worldLabelOcclusionAnchorLocal;
        this.currentObjectRoot.inverseTransformPoint(a, this.worldLabelOcclusionWorldRay.o);
        this.currentObjectRoot.inverseTransformPoint(o, n);
        geometry.Ray.fromPoints(this.worldLabelOcclusionRay, a, o);
        var s = null == (t = this.preparedCameraVisibility) ? void 0 : t.cells;
        if (!s || 0 === s.length) {
            return !0;
        }
        for (
            var u,
                c = Number.POSITIVE_INFINITY,
                h = !1,
                d = this.worldLabelOcclusionAabb,
                p = createForOfIteratorHelperLoose(s);
            !(u = p()).done;
        ) {
            var f = u.value;
            d.center.set(f.position.x, f.position.y, f.position.z);
            d.halfExtents.set(0.5, 0.5, 0.5);
            var m = geometry.intersect.rayAABB(this.worldLabelOcclusionRay, d);
            if (!(m <= 0)) {
                var v = f.targetIds.includes(e) && !f.blocked;
                m < c - 0.02 ? ((c = m), (h = v)) : Math.abs(m - c) <= 0.02 && v && (h = !0);
            }
        }
        return c === Number.POSITIVE_INFINITY || h;
    }
    isWorldLabelOccludedByLargeCube(e) {
        if (!this.camera || !this.currentObjectRoot) {
            return !1;
        }
        var t = this.worldLabelOcclusionCameraLocal;
        var i = this.worldLabelOcclusionAnchorLocal;
        var n = this.camera.worldToScreen(e, this.worldLabelOcclusionScreenPosition);
        this.camera.screenPointToRay(n.x, n.y, this.worldLabelOcclusionWorldRay);
        this.currentObjectRoot.inverseTransformPoint(t, this.worldLabelOcclusionWorldRay.o);
        this.currentObjectRoot.inverseTransformPoint(i, e);
        var r = Vec3.distance(t, i);
        if (r <= 0.02) {
            return !1;
        }
        geometry.Ray.fromPoints(this.worldLabelOcclusionRay, t, i);
        for (
            var a, o = this.worldLabelOcclusionAabb, s = createForOfIteratorHelperLoose(this.objectManager.targetables);
            !(a = s()).done;
        ) {
            var u = a.value;
            if (u instanceof LargeCubeTarget && u.visible) {
                var c = this.targetNodes.get(u.id);
                var h = this.objectManager.specialDataByTargetId.get(u.id);
                if (null != c && c.activeInHierarchy && h) {
                    o.center.set(h.center.x, h.center.y, h.center.z);
                    o.halfExtents.set(h.size.x / 2, h.size.y / 2, h.size.z / 2);
                    var p = geometry.intersect.rayAABB(this.worldLabelOcclusionRay, o);
                    if (p > 0 && p < r - 0.02) {
                        return !0;
                    }
                }
            }
        }
        return !1;
    }
    syncSpecialObjectVisuals() {
        var e = this;
        this.objectManager.specialObjects.forEach(function (t) {
            if (t instanceof GridBlocker) {
                var i = e.blockerNodes.get(t.id);
                if (!i) {
                    return;
                }
                t instanceof ColorBoxBlocker && e.syncColorBoxPlanks(i, t);
                if (
                    !t.active ||
                    (t instanceof GiftWrapperBlocker && t.isBreaking) ||
                    (t instanceof PlaypenBlocker && t.isBreaking)
                ) {
                    return void (
                        e.beginBlockerBreakVisual(t, i) ||
                        e.pendingSpecialBreaks.has(t.id) ||
                        (i.destroy(), e.blockerNodes.delete(t.id), e.removeWorldLabelsForObject(t.id))
                    );
                }
                if (e.pendingSpecialBreaks.has(t.id)) {
                    return;
                }
                t instanceof IceWrapperBlocker &&
                    e.objectManager.specialDataByObjectId.get(t.id) &&
                    e.syncIceWrapperVisual(i, t);
            } else {
                var n = e.targetNodes.get(t.id);
                if (n && !e.pendingSpecialBreaks.has(t.id)) {
                    if (t instanceof ShrinkingCoverTarget) {
                        var r = n.getChildByName('ShrinkingCoverVisual');
                        r &&
                            e.applyShrinkingCoverMorphWeights(
                                r,
                                t.horizontalMorphWeight,
                                t.verticalMorphWeight,
                                t.closingProgress,
                                t.correctiveMorphWeight
                            );
                    } else {
                        if (t instanceof LargeCubeTarget) {
                            var a = e.objectManager.specialDataByTargetId.get(t.id);
                            var o = n.getChildByName('LargeCubeVisual');
                            if (a && o) {
                                e.syncLargeCubeWearProgress(t.id, t.crackProgress);
                                e.syncSpecialHitPulse(t.id, n, t.visualHealth, 0.15, 0.05);
                                var s = 2.5 * t.crackProgress;
                                o.setRotationFromEuler(s, 0.65 * -s, 0.35 * s);
                            }
                        } else {
                            if (t instanceof ScrewTarget) {
                                var l;
                                if ('PlaypenModelRoot' === (null == (l = n.parent) ? void 0 : l.name)) {
                                    var u = PLAYPEN_SCREW_VISUAL_TRANSFORMS[Bn(t.id)];
                                    n.setPosition(
                                        u.position.x,
                                        u.position.y + t.sinkProgress * (0.29 - u.position.y),
                                        u.position.z
                                    );
                                } else {
                                    var c = t.positions[0];
                                    if (!c) {
                                        return;
                                    }
                                    n.setPosition(c.x, c.y + 0.35 * t.sinkProgress, c.z);
                                }
                                n.setRotationFromEuler(
                                    t.visualHitCount > 0 ? -4 : 0,
                                    120 * t.visualHitCount,
                                    t.visualHitCount > 0 ? -2 : 0
                                );
                            }
                        }
                    }
                }
            }
        });
    }
    syncTargetVisibility(e, t?) {
        var i = this;
        void 0 === t && (t = !1);
        this.targetVisibilityElapsed += Math.max(0, e);
        (!t && this.targetVisibilityElapsed < 0.1) ||
            ((this.targetVisibilityElapsed = 0),
            this.targetNodes.forEach(function (e, t) {
                var n = i.objectManager.getTargetable(t);
                n &&
                    'Voxel' !== n.kind &&
                    (e.active = i.pendingSpecialBreaks.has(t) || (n.visible && !n.visuallyDestroyed));
            }));
    }
    syncRelationshipVisuals() {
        var e = this;
        var t = this.relationshipActiveKeys;
        var i = this.relationshipBlasters;
        t.clear();
        i.clear();
        for (
            var n, r = this.placeableManager.getQueuedPlaceables(), a = createForOfIteratorHelperLoose(r);
            !(n = a()).done;
        ) {
            var o = n.value;
            o instanceof BlasterController && !this.destroyingBlasterIds.has(o.id) && i.set(o.id, o);
        }
        for (var s, u = createForOfIteratorHelperLoose(this.dockManager.occupied); !(s = u()).done; ) {
            var c = s.value;
            c instanceof BlasterController && !this.destroyingBlasterIds.has(c.id) && i.set(c.id, c);
        }
        for (var h, d = createForOfIteratorHelperLoose(this.pilotDockManager.occupied); !(h = d()).done; ) {
            var p = h.value;
            p instanceof BlasterController && !this.destroyingBlasterIds.has(p.id) && i.set(p.id, p);
        }
        i.forEach(function (n) {
            n.connectedBlasterIds.forEach(function (r) {
                var a = i.get(r);
                if (a) {
                    var o = Tn('connected', n.id, a.id);
                    if (!t.has(o)) {
                        t.add(o);
                        var s = n.id < a.id ? [n, a] : [a, n];
                        var l = s[0];
                        var u = s[1];
                        e.syncRelationshipVisual(o, 'connected', l, u);
                    }
                }
            });
            'broken' !== n.chainState &&
                n.chainedBlasterIds.forEach(function (r) {
                    var a = i.get(r);
                    if (a) {
                        var o = Tn('chain', n.id, a.id);
                        t.add(o);
                        e.syncRelationshipVisual(o, 'chain', n, a);
                    }
                });
        });
        this.relationshipVisuals.forEach(function (i, n) {
            t.has(n) || (i.root.destroy(), e.relationshipVisuals.delete(n));
        });
    }
    syncSpecialPlaceableMotion(e) {
        var t = this;
        this.scissorsAnimationElapsed += Math.max(0, e);
        this.scissorsMechanics.forEach(function (e, i) {
            t.pendingScissorsCuts.has(i) || t.applyScissorsIdleAnimation(i, t.scissorsAnimationElapsed);
        });
        this.pendingHammerHits.forEach(function (e, i) {
            var n = t.blasterNodes.get(i);
            if (n) {
                var r = Math.min(1, e.elapsed / e.moveDuration);
                t.applyHammerHitAnimation(i, e.elapsed);
                n.setWorldPosition(Vec3.lerp(new Vec3(), e.from, e.to, Jn(r)));
                var a = e.elapsed - e.moveDuration - e.holdDuration;
                var o = Math.max(0, Math.min(1, a / e.shrinkDuration));
                var s = Math.max(0, 1 - Qn(o));
                n.setScale(e.startScale.clone().multiplyScalar(s));
            }
        });
        this.pendingPropellerHits.forEach(function (e, i) {
            var n;
            var r = t.blasterNodes.get(i);
            if (r) {
                var a = Math.min(1, e.elapsed / 1);
                r.setWorldPosition(Vec3.lerp(new Vec3(), e.from, e.to, Jn(a)));
                var o =
                    null == (n = r.getChildByName('BlasterVisual')) || null == (n = n.getChildByName('ModelRoot'))
                        ? void 0
                        : n.getChildByName('PropellerFan');
                null == o || o.setRotationFromEuler(0, 720 * e.elapsed, 0);
                var s = Math.max(0, Math.min(1, (e.elapsed - 1) / 0.25));
                r.setScale(e.startScale.clone().multiplyScalar(1 - Yn(s)));
            }
        });
        this.pendingGeneratorExposes.forEach(function (i, n) {
            i.elapsed = Math.min(i.duration, i.elapsed + Math.max(0, e));
            var r = i.duration <= 0 ? 1 : Yn(i.elapsed / i.duration);
            i.node.setScale(i.endScale.clone().multiplyScalar(r));
            i.elapsed >= i.duration && t.pendingGeneratorExposes.delete(n);
        });
        this.pendingScissorsCuts.forEach(function (e, i) {
            var n = t.blasterNodes.get(i);
            if (n) {
                t.applyScissorsCutAnimation(i, e.elapsed);
                if ('moving' !== e.phase) {
                    n.setWorldPosition(e.to);
                    var r = Math.max(0, Math.min(1, (e.elapsed - 0.25) / 0.25));
                    n.setScale(e.startScale.clone().multiplyScalar(1 - r));
                } else {
                    var a = Math.min(1, e.elapsed / 1);
                    n.setWorldPosition(Vec3.lerp(new Vec3(), e.from, e.to, Jn(a)));
                }
            }
        });
        this.pendingGeneratorCollapses.forEach(function (e, i) {
            var n = t.blasterNodes.get(i);
            if (n) {
                var r = 1 - Math.max(0, e.remaining) / e.duration;
                var a = Math.max(0, 1 - Qn(r));
                n.setScale(e.startScale.clone().multiplyScalar(a));
            }
        });
        this.pendingPilotFlights.forEach(function (e, i) {
            var n = t.blasterNodes.get(i);
            if (n) {
                var r = Math.min(1, e.elapsed / e.duration);
                n.setPosition(Wn(e.from, e.control, e.to, r));
                n.setScale(Vec3.lerp(new Vec3(), e.startScale, e.endScale, r));
            }
        });
        this.pendingDockJumps.forEach(function (e, i) {
            var n = t.blasterNodes.get(i);
            if (n) {
                if (e.elapsed < e.delay) {
                    n.setPosition(e.from);
                } else {
                    var r = Math.min(1, (e.elapsed - e.delay) / e.duration);
                    n.setPosition(Wn(e.from, e.control, e.to, Jn(r)));
                    if (e.landingEffect && !(r < 1)) {
                        var a = Math.min(1, (e.elapsed - e.delay - e.duration) / e.landingDuration);
                        var o = a < 0.45 ? Yn(a / 0.45) : Xn((a - 0.45) / 0.55);
                        var s = a < 0.45 ? 1 - 0.44999999999999996 * o : 0.55 + 0.44999999999999996 * o;
                        var l = a < 0.45 ? 1 + 0.21999999999999997 * o : 1.22 + -0.21999999999999997 * o;
                        n.setScale(e.endScale.x * l, e.endScale.y * s, e.endScale.z * l);
                    }
                }
            }
        });
        this.pilotMechanics.forEach(function (i, n) {
            var r;
            var a =
                null == (r = t.blasterNodes.get(n)) ||
                null == (r = r.getChildByName('BlasterVisual')) ||
                null == (r = r.getChildByName('ModelRoot'))
                    ? void 0
                    : r.getChildByName('PilotPropeller');
            if (a) {
                var o = 'flying' === i.state ? 1080 : 'landed' === i.state ? 720 : 180;
                var s = a.eulerAngles;
                a.setRotationFromEuler(s.x, s.y + o * Math.max(0, e), s.z);
            }
        });
    }
    applyHammerHitAnimation(e, t) {
        var i;
        var n =
            null == (i = this.blasterNodes.get(e)) || null == (i = i.getChildByName('BlasterVisual'))
                ? void 0
                : i.getChildByName('ModelRoot');
        if (n) {
            var r = sampleHammerHitPose(t);
            n.setPosition(r.position.x, r.position.y, -r.position.z);
            this.setUnityEulerRotation(n, r.euler.x, r.euler.y, r.euler.z);
        }
    }
    applyScissorsIdleAnimation(e, t) {
        var i;
        var n =
            null == (i = this.blasterNodes.get(e)) || null == (i = i.getChildByName('BlasterVisual'))
                ? void 0
                : i.getChildByName('ModelRoot');
        if (n) {
            var r = sampleScissorsIdlePose(t);
            n.setPosition(r.position.x, r.position.y, r.position.z);
            n.setScale(
                COMPOSITE_PLACEABLE_VISUAL_PROFILES.scissors.model.scale.x,
                COMPOSITE_PLACEABLE_VISUAL_PROFILES.scissors.model.scale.y,
                COMPOSITE_PLACEABLE_VISUAL_PROFILES.scissors.model.scale.z
            );
            this.setUnityEulerRotation(n, r.euler.x, r.euler.y, r.euler.z);
        }
    }
    applyScissorsCutAnimation(e, t) {
        var i;
        var n =
            null == (i = this.blasterNodes.get(e)) || null == (i = i.getChildByName('BlasterVisual'))
                ? void 0
                : i.getChildByName('ModelRoot');
        if (n) {
            var r = sampleScissorsCutPose(t);
            var a = n.getChildByName('ScissorsLeft');
            var o = n.getChildByName('ScissorsRight');
            null == a || a.setPosition(r.leftPosition.x, r.leftPosition.y, r.leftPosition.z);
            a && this.setUnityEulerRotation(a, r.leftAngle, 0, -180);
            o && this.setUnityEulerRotation(o, r.rightAngle, 0, 0);
        }
    }
    setUnityEulerRotation(e, t, i, n) {
        var r = Quat.fromEuler(new Quat(), t, i, n);
        e.setRotation(new Quat(-r.x, -r.y, r.z, r.w));
    }
    syncRelationshipVisual(e, t, i, n) {
        var r = this.blasterNodes.get(i.id);
        var a = this.blasterNodes.get(n.id);
        if (r && a) {
            var o = this.relationshipVisuals.get(e);
            if (this.isQueueEntrancePlaying) {
                o && (o.root.active = !1);
            } else {
                if (r.active && a.active) {
                    if (!o) {
                        var s = new Node(t + ' ' + e);
                        this.node.addChild(s);
                        s.layer = Layers.Enum.DEFAULT;
                        o = {
                            root: s,
                            kind: t
                        };
                        this.relationshipVisuals.set(e, o);
                        if ('connected' === t) {
                            var l = new Node('ConnectionFromVisual');
                            var u = new Node('ConnectionToVisual');
                            s.addChild(l);
                            s.addChild(u);
                            this.applyImportedVisualTransform(l, CONNECTION_VISUAL_PROFILE.mount);
                            this.applyImportedVisualTransform(u, CONNECTION_VISUAL_PROFILE.mount);
                            var c = this.instantiateGameplayPrefab('connection', 'ConnectionFromSegment');
                            var h = this.instantiateGameplayPrefab('connection', 'ConnectionToSegment');
                            l.addChild(c);
                            u.addChild(h);
                            this.applyImportedVisualTransform(c, CONNECTION_VISUAL_PROFILE.model);
                            this.applyImportedVisualTransform(h, CONNECTION_VISUAL_PROFILE.model);
                            var p = this.instantiateGameplayPrefab('connectionNode', 'ConnectionStart');
                            var m = this.instantiateGameplayPrefab('connectionNode', 'ConnectionEnd');
                            s.addChild(p);
                            s.addChild(m);
                            this.applyLayer(s, s.layer);
                        } else {
                            var g = new Node('ChainVisual');
                            s.addChild(g);
                            this.applyImportedVisualTransform(g, CHAIN_VISUAL_PROFILE.mount);
                            var v = this.instantiateGameplayPrefab('chainBase', 'ChainBaseStart');
                            var y = this.instantiateGameplayPrefab('chainBase', 'ChainBaseEnd');
                            s.addChild(v);
                            s.addChild(y);
                            this.applyLayer(s, s.layer);
                            this.applyMechanicMaterialSlots(v, 'chainBase');
                            this.applyMechanicMaterialSlots(y, 'chainBase');
                        }
                    }
                    var b =
                        'magnet' === this.activeGameplayBooster && 'queued' === i.state && 'queued' === n.state
                            ? Ji
                            : Layers.Enum.DEFAULT;
                    this.applyLayer(o.root, b);
                    var S = this.blasterVisualWorldPosition(r);
                    var w = this.blasterVisualWorldPosition(a);
                    var P = this.blasterConnectionJointWorldPosition(r);
                    var C = this.blasterConnectionJointWorldPosition(a);
                    var k = Vec3.subtract(new Vec3(), C, P).length();
                    if (k <= 1e-4) {
                        o.root.active = !1;
                    } else {
                        o.root.active = !0;
                        o.root.setWorldPosition(S);
                        o.root.setWorldRotation(Quat.IDENTITY);
                        if ('connected' === t) {
                            var x = o.root.getChildByName('ConnectionFromVisual');
                            var M = o.root.getChildByName('ConnectionToVisual');
                            var R = o.root.getChildByName('ConnectionStart');
                            var T = o.root.getChildByName('ConnectionEnd');
                            var B = i.hidden + ':' + i.color;
                            var I = n.hidden + ':' + n.color;
                            o.fromMaterialState !== B &&
                                (x && this.applyConnectionMaterial(x, i),
                                R && this.applyConnectionMaterial(R, i),
                                (o.fromMaterialState = B));
                            o.toMaterialState !== I &&
                                (M && this.applyConnectionMaterial(M, n),
                                T && this.applyConnectionMaterial(T, n),
                                (o.toMaterialState = I));
                            var L = Vec3.lerp(new Vec3(), P, C, 0.5);
                            null == x || x.setWorldPosition(P);
                            null == x || x.lookAt(L);
                            null == x || x.setScale(1, 1, 0.5 * k * CONNECTION_VISUAL_PROFILE.lengthScale);
                            null == M || M.setWorldPosition(C);
                            null == M || M.lookAt(L);
                            null == M || M.setScale(1, 1, 0.5 * k * CONNECTION_VISUAL_PROFILE.lengthScale);
                            null == R || R.setWorldPosition(S);
                            null == R || R.setRotationFromEuler(-15, 0, 0);
                            null == T || T.setWorldPosition(w);
                            return void (null == T || T.setRotationFromEuler(-15, 0, 0));
                        }
                        var E = o.root.getChildByName('ChainVisual');
                        if (E) {
                            E.setWorldPosition(P);
                            E.lookAt(C);
                            E.setScale(Vec3.ONE);
                            for (
                                var N = Math.max(
                                        1,
                                        Math.ceil(
                                            Math.max(0, k - CHAIN_VISUAL_PROFILE.startOffset) /
                                                CHAIN_VISUAL_PROFILE.spacing
                                        )
                                    ),
                                    F = Math.min(
                                        i.chainBreakRemainingSeconds || CHAIN_BREAK_DURATION_SECONDS,
                                        n.chainBreakRemainingSeconds || CHAIN_BREAK_DURATION_SECONDS
                                    ),
                                    V =
                                        1 -
                                        Kn(
                                            'breaking' === i.chainState || 'breaking' === n.chainState
                                                ? 1 - F / CHAIN_BREAK_DURATION_SECONDS
                                                : 0
                                        ),
                                    G = E.children.filter(function (e) {
                                        return e.name.startsWith('ChainLink');
                                    });
                                G.length < N;
                            ) {
                                var _ = this.instantiateGameplayPrefab('chain', 'ChainLink ' + G.length);
                                E.addChild(_);
                                G.push(_);
                                this.applyLayer(_, o.root.layer);
                                this.applyMechanicMaterialSlots(_, 'chain');
                            }
                            for (; G.length > N; ) {
                                var O;
                                null == (O = G.pop()) || O.destroy();
                            }
                            G.forEach(function (e, t) {
                                e.setPosition(
                                    0,
                                    0,
                                    -(CHAIN_VISUAL_PROFILE.spacing * t + CHAIN_VISUAL_PROFILE.startOffset)
                                );
                                var i = CHAIN_VISUAL_PROFILE.link.rotation;
                                var n = new Quat(i.x, i.y, i.z, i.w);
                                var r = new Quat();
                                Quat.fromEuler(r, 0, 0, t % 2 == 0 ? 0 : 90);
                                Quat.multiply(n, n, r);
                                e.setRotation(n);
                                e.setScale(
                                    CHAIN_VISUAL_PROFILE.link.scale.x * V,
                                    CHAIN_VISUAL_PROFILE.link.scale.y * V,
                                    CHAIN_VISUAL_PROFILE.link.scale.z * V
                                );
                            });
                            var U = o.root.getChildByName('ChainBaseStart');
                            var H = o.root.getChildByName('ChainBaseEnd');
                            null == U || U.setWorldPosition(S);
                            null == U || U.setRotationFromEuler(-15, 0, 0);
                            null == H || H.setWorldPosition(w);
                            null == H || H.setRotationFromEuler(-15, 0, 0);
                            var z = CHAIN_VISUAL_PROFILE.baseScale * V;
                            null == U || U.setScale(z, z, z);
                            null == H || H.setScale(z, z, z);
                        }
                    }
                } else {
                    o && (o.root.active = !1);
                }
            }
        }
    }
    blasterVisualWorldPosition(e) {
        var t;
        return (null != (t = e.getChildByName('BlasterVisual')) ? t : e).worldPosition.clone();
    }
    blasterConnectionJointWorldPosition(e) {
        var t;
        var i = null != (t = e.getChildByName('BlasterVisual')) ? t : e;
        return Vec3.transformMat4(
            new Vec3(),
            new Vec3(0, CONNECTION_VISUAL_PROFILE.mount.position.y, 0),
            i.worldMatrix
        );
    }
    orientToHpText(e, t) {
        var i = t.hpTexts[0];
        if (i) {
            var n = new Vec3(i.direction.x, i.direction.y, i.direction.z);
            var r = new Vec3(i.up.x, i.up.y, i.up.z);
            if (!(n.lengthSqr() <= 1e-6 || r.lengthSqr() <= 1e-6)) {
                n.normalize();
                r.normalize();
                var a = new Quat();
                Quat.fromViewUp(a, n, r);
                e.setRotation(a);
            }
        }
    }
    toCocosColor(e) {
        var t = getUnityVoxelColor(e);
        return new Color(Math.round(255 * t.r), Math.round(255 * t.g), Math.round(255 * t.b), Math.round(255 * t.a));
    }
    indexBlasterData(e) {
        var t = this;
        this.blasterDataById.clear();
        e.flat().forEach(function e(i) {
            t.blasterDataById.set('blaster:' + i.id, i);
            i.innerBlasters.forEach(e);
        });
    }
    rotateLevelObject(e) {
        if (!this.isVoxelEntrancePlaying) {
            var t = Math.max(0, e);
            if (this.idleRotationStartDelayRemaining > 0) {
                var i = this.idleRotationStartDelayRemaining - t;
                this.idleRotationStartDelayRemaining = Math.max(0, i);
                if (i >= 0) {
                    return;
                }
                t = -i;
            }
            if (
                (null !== this.stuckWarningElapsed || this.autoRotationEnabled) &&
                !this.isObjectDragging &&
                this.objectRoot &&
                !this.levelStateManager.isWin
            ) {
                var n = null === this.stuckWarningElapsed ? 1 : 4;
                this.idleRootEulerYOffset += this.idleRotationSpeedDegrees * n * t;
                this.applyAuthoredRootRotation();
            }
        }
    }
    configureIdleRotation(e) {
        var t = Number.isFinite(e.idleRotationSpeedDegrees) ? e.idleRotationSpeedDegrees : IDLE_ROTATION_SPEED_DEGREES;
        this.idleRotationSpeedDegrees = Math.max(0, t);
    }
    showFirstLevelSelectTutorial() {
        var e;
        var t;
        if ('select-blaster' === this.firstLevelTutorialStep && this.camera) {
            var i = this.placeableManager.getFrontPlaceables().filter(function (e) {
                return e instanceof BlasterController && e.isPlaceable();
            });
            var n =
                null !=
                (e = i.find(function (e) {
                    return 0 === e.column;
                }))
                    ? e
                    : i[0];
            var r = n ? this.blasterNodes.get(n.id) : null;
            if (r) {
                this.firstLevelTutorialTargetBlasterId = n.id;
                this.firstLevelSelectTutorialTracked ||
                    ((this.firstLevelSelectTutorialTracked = !0), PS.track.guideStart(1, !0));
                var a = this.blasterLabelNodes.get(n.id);
                this.showGuideHighlightNodes([r], a ? [a] : []);
                null == (t = this.gameUi) ||
                    t.showFirstLevelSelectTutorial(this.camera.worldToScreen(r.worldPosition, new Vec3()));
            }
        }
    }
    showFirstLevelRotateTutorial() {
        var e;
        'select-blaster' === this.firstLevelTutorialStep &&
            this.camera &&
            this.currentObjectRoot &&
            ((this.firstLevelTutorialStep = 'rotate-object'),
            this.firstLevelRotateTutorialTracked ||
                ((this.firstLevelRotateTutorialTracked = !0), PS.track.guideEnd(1), PS.track.guideStart(2)),
            (this.firstLevelTutorialTargetBlasterId = null),
            this.showGuideHighlightNodes([this.currentObjectRoot]),
            null == (e = this.gameUi) ||
                e.showFirstLevelRotateTutorial(
                    this.camera.worldToScreen(this.currentObjectRoot.worldPosition, new Vec3())
                ));
    }
    finishFirstLevelTutorial() {
        var e;
        'rotate-object' === this.firstLevelTutorialStep &&
            ((this.firstLevelTutorialStep = 'inactive'),
            PS.track.guideEnd(2, !0),
            (this.firstLevelTutorialTargetBlasterId = null),
            this.hideGameplayGuideHighlight(),
            null == (e = this.gameUi) || e.hideFirstLevelTutorial());
    }
    onTouchStart(e) {
        var t;
        (null != (t = this.gameUi) && t.isModalOpen) ||
        null !== this.activeGameplayBooster ||
        this.isMagnetCameraAnimating ||
        this.isVacuumAnimating ||
        this.isQueueEntrancePlaying ||
        this.isVoxelEntrancePlaying
            ? (this.isObjectDragging = !1)
            : 'select-blaster' !== this.firstLevelTutorialStep
              ? ((this.isObjectDragging = null !== this.objectRoot),
                (this.objectDragDistancePixels = 0),
                (this.pendingObjectDragDeltaX = 0),
                (this.pendingObjectDragDeltaY = 0))
              : (this.isObjectDragging = !1);
    }
    onTouchMove(e) {
        var t;
        if (
            !(
                (null != (t = this.gameUi) && t.isModalOpen) ||
                null !== this.activeGameplayBooster ||
                this.isMagnetCameraAnimating ||
                this.isVacuumAnimating ||
                this.isQueueEntrancePlaying ||
                this.isVoxelEntrancePlaying
            ) &&
            this.isObjectDragging &&
            this.objectRoot &&
            this.camera
        ) {
            var i = e.getDeltaX();
            var n = e.getDeltaY();
            this.objectDragDistancePixels += Math.abs(i) + Math.abs(n);
            this.pendingObjectDragDeltaX += i;
            this.pendingObjectDragDeltaY += n;
        }
    }
    applyPendingObjectDragRotation() {
        var e;
        var t = this.pendingObjectDragDeltaX;
        var i = this.pendingObjectDragDeltaY;
        this.pendingObjectDragDeltaX = 0;
        this.pendingObjectDragDeltaY = 0;
        if (
            !((0 === t && 0 === i) || !this.objectRoot || !this.camera || (null != (e = this.gameUi) && e.isModalOpen))
        ) {
            var n = Math.max(-5, Math.min(5, 0.375 * t));
            var r = Math.max(-5, Math.min(5, 0.375 * -i));
            var a = this.camera.node.worldRotation;
            Vec3.transformQuat(this.objectDragCameraUp, Vec3.UP, a).normalize();
            Vec3.transformQuat(this.objectDragCameraRight, Vec3.RIGHT, a).normalize();
            Quat.fromAxisAngle(this.objectDragYawRotation, this.objectDragCameraUp, (n * Math.PI) / 180);
            Quat.fromAxisAngle(this.objectDragPitchRotation, this.objectDragCameraRight, (r * Math.PI) / 180);
            Quat.multiply(this.objectDragRotation, this.objectDragPitchRotation, this.objectDragYawRotation);
            Quat.multiply(this.manualObjectRotation, this.objectDragRotation, this.manualObjectRotation);
            this.applyAuthoredRootRotation();
            this.finishFirstLevelTutorial();
            this.dismissRotateHint();
        }
    }
    onTouchCancel(e) {
        this.isObjectDragging = !1;
        this.objectDragDistancePixels = 0;
        this.pendingObjectDragDeltaX = 0;
        this.pendingObjectDragDeltaY = 0;
    }
    onTouchEnd(e) {
        var t;
        var i = this.objectDragDistancePixels >= 6;
        this.isObjectDragging = !1;
        this.objectDragDistancePixels = 0;
        i || ((this.pendingObjectDragDeltaX = 0), (this.pendingObjectDragDeltaY = 0));
        if (
            !(
                (null != (t = this.gameUi) && t.isModalOpen) ||
                this.isMagnetCameraAnimating ||
                this.isVacuumAnimating ||
                this.isQueueEntrancePlaying ||
                this.isVoxelEntrancePlaying
            ) &&
            !i &&
            'rotate-object' !== this.firstLevelTutorialStep &&
            this.camera &&
            !this.levelStateManager.isWin &&
            !this.levelStateManager.isFailed &&
            ('magnet' !== this.activeGameplayBooster ||
                this.isPointInsideGuideFocusRect(
                    this.getBlasterQueueGuideFocusRect(),
                    e.getLocationX(),
                    e.getLocationY()
                ))
        ) {
            this.camera.screenPointToRay(e.getLocationX(), e.getLocationY(), this.ray);
            if ('vacuum' !== this.activeGameplayBooster) {
                var n = this.pickBlaster(e.getLocationX(), e.getLocationY());
                if (n) {
                    if (
                        'select-blaster' === this.firstLevelTutorialStep &&
                        n.id !== this.firstLevelTutorialTargetBlasterId
                    ) {
                        return;
                    }
                    if ('magnet' === this.activeGameplayBooster) {
                        return void this.moveMagnetBlasterToDock(n);
                    }
                    if (!n.isPlaceable()) {
                        this.shakeBlockedBlasterGroup(n);
                        gameAudio.playSfx('warning');
                        return void this.setStatus('Blaster cannot be moved');
                    }
                    var r = this.dockManager.occupied.length;
                    n.type === BlasterType.Propeller
                        ? this.processFrontSpecialPlaceables()
                        : n.type === BlasterType.Generator
                          ? this.tryEjectGeneratorBlaster(n)
                          : n.pilot
                            ? this.movePilotBlasterToDock(n)
                            : this.moveFrontBlasterToDock(n);
                    this.dockManager.occupied.length > r && this.showFirstLevelRotateTutorial();
                }
            } else {
                var a = this.pickVacuumTarget();
                a
                    ? this.useVacuumBooster(a)
                    : (gameAudio.playSfx('warning'), this.setStatus('Select an exposed voxel'));
            }
        }
    }
    pickBlaster(e, t) {
        if (!this.camera) {
            return null;
        }
        for (
            var i,
                n = null,
                r = Number.POSITIVE_INFINITY,
                a = Number.POSITIVE_INFINITY,
                o = this.placeableManager.getQueuedPlaceables(),
                s = createForOfIteratorHelperLoose(o);
            !(i = s()).done;
        ) {
            var u = i.value;
            if (!this.activeQueueShifts.has(u.id)) {
                var c = this.blasterNodes.get(u.id);
                if (c && c.activeInHierarchy) {
                    var h = c.worldPosition;
                    this.blasterHitCenter.set(h.x, h.y + 0.4, h.z + -0.1);
                    var d = geometry.intersect.rayAABB(
                        this.ray,
                        new geometry.AABB(
                            this.blasterHitCenter.x,
                            this.blasterHitCenter.y,
                            this.blasterHitCenter.z,
                            0.375,
                            0.35,
                            0.375
                        )
                    );
                    if (!(d <= 0)) {
                        var p = this.camera.worldToScreen(this.blasterHitCenter, this.blasterHitScreenPosition);
                        var f = e - p.x;
                        var m = t - p.y;
                        var v = f * f + m * m;
                        (v < r || (v === r && d < a)) && ((n = u), (r = v), (a = d));
                    }
                }
            }
        }
        return n instanceof BlasterController &&
            n.type !== BlasterType.Scissors &&
            n.type !== BlasterType.Hammer &&
            n.type !== BlasterType.Propeller
            ? n
            : null;
    }
    pickVacuumTarget() {
        if (!this.currentObjectRoot) {
            return null;
        }
        var e = new Vec3();
        var t = new Vec3(this.ray.o.x + this.ray.d.x, this.ray.o.y + this.ray.d.y, this.ray.o.z + this.ray.d.z);
        this.currentObjectRoot.inverseTransformPoint(e, this.ray.o);
        this.currentObjectRoot.inverseTransformPoint(t, t);
        for (
            var i,
                n = geometry.Ray.fromPoints(new geometry.Ray(), e, t),
                r = new geometry.AABB(),
                a = null,
                o = Number.POSITIVE_INFINITY,
                s = createForOfIteratorHelperLoose(this.objectManager.targetables);
            !(i = s()).done;
        ) {
            var u = i.value;
            if (isVacuumTargetSelectable(u, this.objectManager.grid)) {
                for (var c, h = createForOfIteratorHelperLoose(u.positions); !(c = h()).done; ) {
                    var p;
                    var f = c.value;
                    if (null == (p = this.objectManager.grid.getCell(f)) || !p.blocked) {
                        r.center.set(f.x, f.y, f.z);
                        r.halfExtents.set(0.5, 0.5, 0.5);
                        var m = geometry.intersect.rayAABB(n, r);
                        m > 0 && m < o && ((a = u), (o = m));
                    }
                }
            }
        }
        return a;
    }
    moveMagnetBlasterToDock(e) {
        var t = this;
        if (e.type === BlasterType.Generator) {
            gameAudio.playSfx('warning');
            return void this.setStatus('Select a movable blaster');
        }
        if (e.pilot) {
            this.stopMagnetBlasterBreathing();
            return void (this.movePilotBlasterToDock(e, !0)
                ? (gameAudio.playSfx('magnetCollect'), this.completeActiveGameplayBooster())
                : this.startMagnetBlasterBreathing());
        }
        var i = this.placeableManager.tryMoveBlasterGroupToDock(e, this.dockManager, !0);
        if (0 === i.length) {
            this.shakeBlockedBlasterGroup(e);
            gameAudio.playSfx('warning');
            return void this.setStatus('Blaster cannot be moved');
        }
        this.stopMagnetBlasterBreathing();
        gameAudio.playSfx('magnetCollect');
        this.realignOccupiedDockNodes(i);
        i.forEach(function (e) {
            t.moveBlasterNodeToDock(e);
            t.applyNormalBlasterDeparture(e, !0);
        });
        this.refreshQueuedBlasters(this.queueColumnCount);
        this.processFrontSpecialPlaceables();
        this.completeActiveGameplayBooster();
        this.setStatus(
            i
                .map(function (e) {
                    return e.id;
                })
                .join(', ') + ' magnetized'
        );
        this.tryFireDockedBlasters(sn);
    }
    showVacuumBooster() {
        var e;
        var t = this;
        this.hideVacuumBooster(!0);
        if (this.camera && this.vacuumBoosterPrefab) {
            var i = instantiate(this.vacuumBoosterPrefab);
            i.name = 'Vacuum Booster';
            this.camera.node.addChild(i);
            i.setPosition(Sn.x + -6, Sn.y, Sn.z);
            i.setRotation(Quat.conjugate(new Quat(), this.camera.node.worldRotation));
            i.setScale(wn);
            this.applyVacuumBoosterMaterials(i);
            this.setGuideHighlightLayer(i);
            var n = (function e(t, i) {
                if (t.name === i) {
                    return t;
                }
                for (var n, r = createForOfIteratorHelperLoose(t.children); !(n = r()).done; ) {
                    var a = e(n.value, i);
                    if (a) {
                        return a;
                    }
                }
                return null;
            })(i, 'VoxelsMovementTarget');
            var r = null != n ? n : new Node('Vacuum Mouth');
            n || (i.addChild(r), r.setPosition(Pn));
            this.vacuumBoosterNode = i;
            this.vacuumMouthNode = r;
            this.vacuumSkeletalAnimation = i.getComponent(SkeletalAnimation);
            this.vacuumSkeletalAnimation && (this.vacuumSkeletalAnimation.useBakedAnimation = !0);
            null == (e = this.vacuumSkeletalAnimation) || e.play('Vacuum_Idle');
            gameAudio.playSfx('booster');
            this.vacuumBoosterTween = tween(i)
                .to(
                    0.3,
                    {
                        position: Sn.clone()
                    },
                    {
                        easing: 'backOut'
                    }
                )
                .call(function () {
                    t.vacuumBoosterTween = null;
                })
                .start();
        }
    }
    applyVacuumBoosterMaterials(e) {
        var t = this;
        if ('VacuumShadow' !== e.name) {
            var i = e.getComponent(MeshRenderer);
            if (i) {
                for (var n = In(i), r = 0; r < n; r += 1) {
                    var a;
                    var o = i.getMaterialInstance(r);
                    if (o) {
                        if (1 === r && this.vacuumHoseTexture) {
                            o.recompileShaders({
                                USE_ALBEDO_MAP: !0
                            });
                            o.setProperty('mainTexture', this.vacuumHoseTexture);
                            o.setProperty('tilingOffset', new Vec4(1.51, 3, 0, 0));
                            o.setProperty('mainColor', new Vec4(0.7176471, 0.7176471, 0.7176471, 1));
                            o.setProperty('roughness', 0.8);
                            o.setProperty('specularIntensity', 0.14);
                            o.setProperty('metallic', 0);
                        } else {
                            var s = Cn[Math.min(r, Cn.length - 1)];
                            o.setProperty('mainColor', er(s.color));
                            o.setProperty('roughness', s.roughness);
                            o.setProperty('specularIntensity', null != (a = s.specularIntensity) ? a : 0.24);
                            o.setProperty('metallic', 0);
                        }
                    }
                }
            }
            e.children.forEach(function (e) {
                return t.applyVacuumBoosterMaterials(e);
            });
        } else {
            e.active = !1;
        }
    }
    hideVacuumBooster(e?) {
        var t;
        var i;
        var n = this;
        void 0 === e && (e = !1);
        gameAudio.stopLoopingSfx('vacuumRunning');
        null == (t = this.vacuumBoosterTween) || t.stop();
        this.vacuumBoosterTween = null;
        null == (i = this.vacuumAnimationTween) || i.stop();
        this.vacuumAnimationTween = null;
        var r = this.vacuumBoosterNode;
        this.vacuumMouthNode = null;
        this.vacuumSkeletalAnimation = null;
        if (r && isValid(r, !0)) {
            if (e) {
                this.vacuumBoosterNode = null;
                return void r.destroy();
            }
            var a = Sn.clone();
            a.x += -6;
            this.vacuumBoosterTween = tween(r)
                .to(
                    0.25,
                    {
                        position: a
                    },
                    {
                        easing: 'backIn'
                    }
                )
                .call(function () {
                    n.vacuumBoosterNode === r && (n.vacuumBoosterNode = null);
                    r.destroy();
                    n.vacuumBoosterTween = null;
                })
                .start();
        } else {
            this.vacuumBoosterNode = null;
        }
    }
    stopVacuumBoosterEffect(e?) {
        void 0 === e && (e = !1);
        this.vacuumVoxelTweens.forEach(function (e) {
            return e.stop();
        });
        this.vacuumVoxelTweens.clear();
        this.isVacuumAnimating = !1;
        this.vacuumPendingVoxelCount = 0;
        this.vacuumCompletionOrigin = null;
        this.cancelVacuumVisualSyncSchedule();
        e
            ? ((this.vacuumVisualSyncPending = !1), (this.vacuumVisibilityBatchElapsed = 0))
            : this.flushVacuumVisualSync(0, !0);
        this.hideVacuumBooster(e);
        this.restoreVacuumQueue(!e);
    }
    hideVacuumQueue() {
        var e;
        null === this.vacuumQueueRowCount && (this.vacuumQueueRowCount = this.visibleQueueRowCount);
        this.setVisibleQueueRowCount(0);
        null == (e = this.gameUi) || e.setDockSlotsVisible(!1);
        this.hideVacuumDockedBlasters();
        this.syncBlasterShadows();
        this.syncRelationshipVisuals();
    }
    restoreVacuumQueue(e?) {
        var t;
        void 0 === e && (e = !0);
        var i = this.vacuumQueueRowCount;
        var n = this.vacuumDockedBlasterRenderStates.size > 0;
        (null !== i || n) &&
            ((this.vacuumQueueRowCount = null),
            null !== i && this.setVisibleQueueRowCount(i),
            null == (t = this.gameUi) || t.setDockSlotsVisible(!0),
            this.restoreVacuumDockedBlasters(),
            e && (this.syncBlasterShadows(), this.syncRelationshipVisuals()));
    }
    hideVacuumDockedBlasters() {
        var e = this;
        this.vacuumDockedBlasterRenderStates.size > 0 ||
            this.dockManager.occupied.forEach(function (t) {
                var i;
                var n;
                if (t instanceof BlasterController) {
                    var r = e.blasterNodes.get(t.id);
                    var a = e.blasterLabelNodes.get(t.id);
                    (r || a) &&
                        (e.vacuumDockedBlasterRenderStates.set(t.id, {
                            nodeActive: null != (i = null == r ? void 0 : r.active) && i,
                            labelActive: null != (n = null == a ? void 0 : a.active) ? n : null
                        }),
                        r && (r.active = !1),
                        a && (a.active = !1));
                }
            });
    }
    restoreVacuumDockedBlasters() {
        var e = this;
        this.vacuumDockedBlasterRenderStates.forEach(function (t, i) {
            var n = e.blasterNodes.get(i);
            n && isValid(n, !0) && (n.active = t.nodeActive);
            var r = e.blasterLabelNodes.get(i);
            r && isValid(r, !0) && null !== t.labelActive && (r.active = t.labelActive);
        });
        this.vacuumDockedBlasterRenderStates.clear();
    }
    playVacuumSuctionAnimation() {
        var e;
        var t = this;
        var i = this.vacuumBoosterNode;
        var n = this.vacuumSkeletalAnimation;
        i &&
            n &&
            (null == (e = this.vacuumAnimationTween) || e.stop(),
            n.play('Vacuum_VacuumStart'),
            (this.vacuumAnimationTween = tween(i)
                .delay(0.5)
                .call(function () {
                    t.vacuumSkeletalAnimation === n && n.play('Vacuum_VacuumLoop');
                    t.vacuumAnimationTween = null;
                })
                .start()));
    }
    playVacuumEndAnimation() {
        var e;
        var t;
        null == (e = this.vacuumAnimationTween) || e.stop();
        this.vacuumAnimationTween = null;
        null == (t = this.vacuumSkeletalAnimation) || t.play('Vacuum_VacuumEnd');
    }
    useVacuumBooster(e) {
        var t;
        var i = this;
        var n = findVacuumTargets(this.objectManager.targetables, e.colorType);
        if (0 === n.length) {
            gameAudio.playSfx('warning');
            return void this.setStatus('No matching voxels');
        }
        this.isVacuumAnimating = !0;
        this.cancelVacuumVisualSyncSchedule();
        this.vacuumVisualSyncPending = !1;
        this.vacuumVisibilityBatchElapsed = 0;
        this.isObjectDragging = !1;
        this.pendingObjectDragDeltaX = 0;
        this.pendingObjectDragDeltaY = 0;
        this.vacuumCompletionOrigin = this.getTargetCenterWorldPosition(e, new Vec3());
        this.vacuumPendingVoxelCount = n.length;
        null == (t = this.gameUi) || t.hidePropGuide();
        this.hideGameplayGuideHighlight();
        this.playVacuumSuctionAnimation();
        gameAudio.playLoopingSfx('vacuumRunning');
        this.consumeVacuumBullets(e.colorType, n.length);
        Dn(n);
        n.forEach(function (e, t) {
            i.beginVacuumVoxelAnimation(e, t, n.length);
        });
        this.flushDirtyVoxelBatchGroups();
        this.setStatus('Vacuuming ' + n.length + ' voxels');
    }
    consumeVacuumBullets(e, t) {
        for (
            var i = this.placeableManager
                    .getQueuedPlaceables()
                    .filter(function (e) {
                        return e instanceof BlasterController;
                    })
                    .sort(function (e, t) {
                        return e.row - t.row;
                    }),
                n = []
                    .concat(this.dockManager.occupied, this.pilotDockManager.occupied)
                    .filter(function (e) {
                        return e instanceof BlasterController;
                    })
                    .reverse(),
                r = t,
                a = 0,
                o = [].concat(n, i);
            a < o.length;
            a++
        ) {
            var s = o[a];
            if (r <= 0) {
                break;
            }
            var l = s.color;
            var u = s.secondaryColor;
            var c = s.consumeBulletsExternally(e, r);
            0 !== c &&
                ((r -= c),
                this.objectManager.onBulletsConsumed(e, c),
                (s.color === l && s.secondaryColor === u) || this.refreshBlasterColorAppearance(s),
                u !== ColorType.None &&
                    s.secondaryColor === ColorType.None &&
                    this.playBlasterColorRevealFeedback(s.id),
                this.updateBlasterLabel(s),
                s.isExhausted && this.removeExternallyExhaustedBlaster(s));
        }
    }
    consumePropellerBullets(e) {
        var t = this;
        var i = new Map();
        e.forEach(function (e) {
            var t;
            i.set(e.colorType, (null != (t = i.get(e.colorType)) ? t : 0) + 1);
        });
        var n = this.placeableManager
            .getQueuedPlaceables()
            .filter(function (e) {
                return e instanceof BlasterController && e.type === BlasterType.Normal;
            })
            .sort(function (e, t) {
                return t.row - e.row;
            });
        var r = [].concat(this.dockManager.occupied, this.pilotDockManager.occupied).filter(function (e) {
            return e instanceof BlasterController && e.type === BlasterType.Normal;
        });
        i.forEach(function (e, i) {
            for (var a = e, o = 0, s = [].concat(n, r); o < s.length; o++) {
                var l = s[o];
                if (a <= 0) {
                    break;
                }
                var u = l.color;
                var c = l.secondaryColor;
                var h = l.consumeBulletsExternally(i, a);
                0 !== h &&
                    ((a -= h),
                    t.objectManager.onBulletsConsumed(i, h),
                    (l.color === u && l.secondaryColor === c) || t.refreshBlasterColorAppearance(l),
                    c !== ColorType.None &&
                        l.secondaryColor === ColorType.None &&
                        t.playBlasterColorRevealFeedback(l.id),
                    t.updateBlasterLabel(l),
                    l.isExhausted && t.removeExternallyExhaustedBlaster(l));
            }
        });
    }
    destroyTargetForPropeller(e) {
        var t;
        if (!e.visuallyDestroyed) {
            var i = this.getTargetCenterWorldPosition(e, new Vec3());
            if (this.objectManager.damageTargetVisually(e.id, e.visualHealth)) {
                i && this.collectGoldenVoxel(e, i);
                var n =
                    'Voxel' === e.kind && this.currentObjectRoot
                        ? this.materializeVoxelMotionNode(e, this.currentObjectRoot)
                        : null != (t = this.targetNodes.get(e.id))
                          ? t
                          : null;
                (!!n && this.beginTargetBreakVisual(e, n)) ||
                    (n && 'Voxel' === e.kind
                        ? this.recycleVoxelTargetNode(e.id, n)
                        : (this.removeVoxelTargetFromBatch(e.id), this.targetNodes.delete(e.id)),
                    this.removeWorldLabelsForObject(e.id));
                this.onLevelTargetDestroyed();
            }
        }
    }
    removeExternallyExhaustedBlaster(e) {
        e.isConnected && e.clearConnectedGroup();
        if ('broken' !== e.chainState || e.chainGroup.length > 1) {
            var t = e.chainGroup.filter(function (t) {
                return t !== e;
            });
            e.clearChainGroup();
            t.forEach(function (e) {
                return e.clearChainGroup();
            });
        }
        if ('queued' === e.state) {
            this.placeableManager.takeFromQueue(e.id);
            e.markRemoved();
            return void this.removePlaceableVisual(e.id);
        }
        'docked' === e.state && this.destroyExhaustedBlaster(e);
    }
    beginVacuumVoxelAnimation(e, t, i) {
        var n = this;
        var r = 0.25 + (3 * t) / Math.max(1, i - 0.5) / 1.5;
        var a = tween(this.node)
            .delay(r)
            .call(function () {
                return n.startVacuumVoxelMotion(e);
            })
            .start();
        this.vacuumVoxelTweens.set(e.id, a);
    }
    startVacuumVoxelMotion(e) {
        var t = this;
        if (this.isVacuumAnimating) {
            if (!this.currentObjectRoot) {
                this.destroyTargetWithVacuum(e);
                return void this.onVacuumVoxelAnimationComplete(e.id, null);
            }
            var i = this.materializeVoxelMotionNode(e, this.currentObjectRoot);
            if (!i || !isValid(i, !0)) {
                this.destroyTargetWithVacuum(e);
                return void this.onVacuumVoxelAnimationComplete(e.id, null);
            }
            gameAudio.playSfx('voxelBreak');
            this.prepareVoxelBreakVisual(e, i);
            this.requestVacuumVisualSync();
            this.removeWorldLabelsForObject(e.id);
            i.setParent(this.node, !0);
            this.applyLayer(i, Layers.Enum.DEFAULT);
            var n = i.position.clone();
            var r = this.currentObjectRoot.worldPosition;
            var a = n.clone().subtract(r);
            a.lengthSqr() <= 1e-5 && a.set(1, 1, 1);
            a.normalize();
            var o = 0.1 + 0.6 * Math.random();
            var s = n.clone().add(a.multiplyScalar(o));
            var l = (0.07 + Math.random() * (0.15 - 0.07)) / 1.5;
            var u = s.clone();
            var c = new Vec3();
            var h = new Vec3();
            var p = new Quat();
            var m = i.rotation.clone();
            var g = i.scale.clone().multiplyScalar(0.25);
            var v = Quat.fromEuler(new Quat(), 360 * Math.random(), 360 * Math.random(), 360 * Math.random());
            var y = tween(i)
                .call(function () {
                    return t.damageTargetForVacuum(e);
                })
                .to(l, {
                    position: s
                })
                .parallel(
                    tween().to(
                        0.3,
                        {
                            position: s
                        },
                        {
                            easing: 'backIn',
                            onUpdate: function (e, n) {
                                t.syncVacuumVoxelToMouth(i, u, c, h, n);
                                Quat.slerp(p, m, v, n);
                                i.setRotation(p);
                            }
                        }
                    ),
                    tween().to(
                        0.19999999999999998,
                        {
                            scale: g
                        },
                        {
                            easing: 'backIn'
                        }
                    )
                )
                .call(function () {
                    t.syncVacuumVoxelToMouth(i, u, c, h, 1);
                    i.setRotation(v);
                    t.onVacuumVoxelAnimationComplete(e.id, i);
                })
                .start();
            this.vacuumVoxelTweens.set(e.id, y);
        }
    }
    syncVacuumVoxelToMouth(e, t, i, n, r) {
        var a;
        var o = null != (a = this.vacuumMouthNode) ? a : this.vacuumBoosterNode;
        var s = e.parent;
        o &&
            isValid(o, !0) &&
            s &&
            (s.inverseTransformPoint(i, o.worldPosition), Vec3.lerp(n, t, i, r), e.setPosition(n));
    }
    damageTargetForVacuum(e) {
        var t;
        var i = null != (t = this.getTargetCenterWorldPosition(e, new Vec3())) ? t : void 0;
        this.objectManager.damageTarget(e.id, e.health);
        this.objectManager.damageTargetVisually(e.id, e.visualHealth) &&
            (i && this.collectGoldenVoxel(e, i), this.onLevelTargetDestroyed(), this.requestVacuumVisualSync());
    }
    requestVacuumVisualSync() {
        this.vacuumVisualSyncPending = !0;
        this.vacuumVisualSyncScheduled ||
            ((this.vacuumVisualSyncScheduled = !0),
            director.once(Director.EVENT_AFTER_UPDATE, this.onVacuumVisualSyncAfterUpdate, this));
    }
    onVacuumVisualSyncAfterUpdate() {
        this.vacuumVisualSyncScheduled = !1;
        if (!isValid(this.node, !0)) {
            this.vacuumVisualSyncPending = !1;
            return void (this.vacuumVisibilityBatchElapsed = 0);
        }
        this.flushDirtyVoxelBatchGroups();
    }
    cancelVacuumVisualSyncSchedule() {
        this.vacuumVisualSyncScheduled &&
            (director.off(Director.EVENT_AFTER_UPDATE, this.onVacuumVisualSyncAfterUpdate, this),
            (this.vacuumVisualSyncScheduled = !1));
    }
    flushVacuumVisualSync(e?, t?) {
        void 0 === e && (e = 0);
        void 0 === t && (t = !1);
        this.dirtyVoxelBatchGroupKeys.size > 0 && this.flushDirtyVoxelBatchGroups();
        (t || this.vacuumVisualSyncPending) &&
            ((this.vacuumVisibilityBatchElapsed += Math.max(0, e)),
            (!t && this.vacuumVisibilityBatchElapsed < 0.05) ||
                ((this.vacuumVisualSyncPending = !1),
                (this.vacuumVisibilityBatchElapsed = 0),
                this.flushNewlyRevealedVoxelNodes(),
                this.refreshCameraVisibility(0, !0),
                this.syncTargetVisibility(0, !0),
                this.flushDirtyVoxelBatchGroups()));
    }
    destroyTargetWithVacuum(e) {
        this.damageTargetForVacuum(e);
        this.removeVoxelTargetFromBatch(e.id);
        this.targetNodes.delete(e.id);
        this.removeWorldLabelsForObject(e.id);
    }
    onVacuumVoxelAnimationComplete(e, t) {
        this.vacuumVoxelTweens.delete(e);
        t && this.recycleVoxelTargetNode(e, t);
        this.vacuumPendingVoxelCount = Math.max(0, this.vacuumPendingVoxelCount - 1);
        0 === this.vacuumPendingVoxelCount && this.finishVacuumBooster();
    }
    finishVacuumBooster() {
        var e;
        if (this.isVacuumAnimating) {
            this.isVacuumAnimating = !1;
            var t = null == (e = this.vacuumCompletionOrigin) ? void 0 : e.clone();
            this.vacuumCompletionOrigin = null;
            this.playVacuumEndAnimation();
            this.completeActiveGameplayBooster();
            this.cancelVacuumVisualSyncSchedule();
            this.flushVacuumVisualSync(0, !0);
            this.refreshQueuedBlasters(this.queueColumnCount);
            this.processFrontSpecialPlaceables();
            this.levelStateManager.isWin ? this.completeCurrentLevel(t) : this.setStatus('Vacuum complete');
        }
    }
    moveFrontBlasterToDock(e) {
        var t = this;
        var i = e.column;
        var n = this.placeableManager.tryMoveFrontGroupToDock(i, this.dockManager);
        if (0 === n.length) {
            this.shakeBlockedBlasterGroup(e);
            gameAudio.playSfx('warning');
            return void this.setStatus('No empty dock slot');
        }
        this.realignOccupiedDockNodes(n);
        n.forEach(function (e) {
            t.moveBlasterNodeToDock(e);
            t.applyNormalBlasterDeparture(e, !0);
        });
        this.refreshQueuedBlasters(this.queueColumnCount);
        this.processFrontSpecialPlaceables();
        this.setStatus(
            n
                .map(function (e) {
                    return e.id;
                })
                .join(', ') + ' docked'
        );
        new SettingsState(sys.localStorage).getState().vibrationEnabled && this.platformService.vibrateShort();
        this.tryFireDockedBlasters(sn);
    }
    shakeBlockedBlasterGroup(e) {
        var t = this;
        e.connectedGroup.forEach(function (e) {
            t.shakeBlockedBlaster(e);
        });
    }
    shakeBlockedBlaster(e) {
        var t;
        var i = this;
        var n = this.blasterNodes.get(e.id);
        var r = null == n ? void 0 : n.getChildByName('BlasterVisual');
        if (r) {
            null == (t = this.blockedBlasterShakes.get(e.id)) || t.stop();
            r.setPosition(Vec3.ZERO);
            var a;
            var o = function () {
                return i.syncIceOverlayPosition(r);
            };
            o();
            a = tween(r)
                .to(
                    0.04,
                    {
                        position: new Vec3(-0.05, 0, 0)
                    },
                    {
                        onUpdate: o
                    }
                )
                .to(
                    0.08,
                    {
                        position: new Vec3(0.05, 0, 0)
                    },
                    {
                        onUpdate: o
                    }
                )
                .to(
                    0.08,
                    {
                        position: new Vec3(-0.05, 0, 0)
                    },
                    {
                        onUpdate: o
                    }
                )
                .to(
                    0.08,
                    {
                        position: new Vec3(0.05, 0, 0)
                    },
                    {
                        onUpdate: o
                    }
                )
                .to(
                    0.04,
                    {
                        position: Vec3.ZERO
                    },
                    {
                        onUpdate: o
                    }
                )
                .call(function () {
                    o();
                    i.blockedBlasterShakes.get(e.id) === a && i.blockedBlasterShakes.delete(e.id);
                });
            this.blockedBlasterShakes.set(e.id, a);
            a.start();
        }
    }
    applyNormalBlasterDeparture(e, t?) {
        var i = this;
        void 0 === t && (t = !1);
        if (e.type === BlasterType.Normal) {
            t || this.placeableManager.notifyBlasterLeftQueue(e);
            var n = this.objectManager.onBlasterLeftQueue();
            this.bulletEffectGraphics &&
                this.bulletEffectTransform &&
                this.camera &&
                this.uiCamera &&
                n.forEach(function (e) {
                    if (!e.active) {
                        var t = i.blockerNodes.get(e.id);
                        t &&
                            i.iceBreakSpine.playOnce(i.bulletEffectGraphics.node, {
                                position: i.worldToCanvasPoint(t.worldPosition),
                                scale: 1.5,
                                width: 156,
                                height: 96
                            });
                    }
                });
        }
    }
    playQueueIceBreakSpines(e) {
        if (0 !== e.length && this.bulletEffectGraphics && this.bulletEffectTransform && this.camera && this.uiCamera) {
            for (var t, i = 0, n = createForOfIteratorHelperLoose(e); !(t = n()).done; ) {
                var r;
                var a = t.value;
                if (i >= 4) {
                    break;
                }
                var o = this.blasterNodes.get(a);
                if (null != o && o.activeInHierarchy) {
                    var s = null != (r = o.getChildByName('BlasterVisual')) ? r : o;
                    this.iceBreakSpine.playOnce(this.bulletEffectGraphics.node, {
                        position: this.worldToCanvasPoint(s.worldPosition),
                        scale: 1.5,
                        width: 156,
                        height: 96
                    });
                    i += 1;
                }
            }
        }
    }
    tryBeginMegaMerge() {
        var e = this;
        if (!(this.pendingMegaMerge || this.levelStateManager.isWin || this.levelStateManager.isFailed)) {
            var t = this.dockManager.findMegaMergeCandidate();
            if (
                t &&
                !t.some(function (t) {
                    return e.pendingDockJumps.has(t.id);
                }) &&
                !t.some(function (t) {
                    return !e.blasterNodes.has(t.id);
                })
            ) {
                var i = this.dockManager.firstAvailableAfterRelease(t);
                var n = this.dockSlotNodes.get(i);
                var r = BlasterController.createMega('mega:' + ++this.megaBlasterSequence, t);
                if (n && r) {
                    var a = this.getDockBlasterPosition(n.position, r);
                    var o = a.clone().add3f(0, 1.15, 0);
                    var s = new Map();
                    var l = new Map();
                    var u = new Map();
                    t.forEach(function (t) {
                        var i = e.blasterNodes.get(t.id);
                        var n = i.position.clone();
                        s.set(t.id, n);
                        l.set(t.id, n.clone().add3f(0, 0.65, 0));
                        u.set(t.id, i.scale.clone());
                        e.mergingBlasterIds.add(t.id);
                        e.dockedBlasterShotTimers.delete(t.id);
                        e.blasterMorphAnimationElapsed.delete(t.id);
                    });
                    this.pendingMegaMerge = {
                        sources: t,
                        mega: r,
                        elapsed: 0,
                        targetSlot: i,
                        targetPosition: a,
                        mergePosition: o,
                        sourceFrom: s,
                        sourceLifted: l,
                        sourceScales: u,
                        megaNode: null
                    };
                    1 === this.currentLevelIndex &&
                        !this.saveService.hasShownMegaMergeGuide() &&
                        this.gameUi &&
                        (this.saveService.markMegaMergeGuideShown(), this.gameUi.showMegaMergeGuide());
                    this.prepareMegaMergeSpine();
                    this.setStatus(
                        'Merging ' +
                            t
                                .map(function (e) {
                                    return e.id;
                                })
                                .join(', ')
                    );
                }
            }
        }
    }
    updateMegaMergeAnimation(e) {
        var t;
        var i;
        var n;
        var r;
        var a = this;
        var o = this.pendingMegaMerge;
        if (o) {
            o.elapsed += Math.max(0, e);
            if (o.elapsed < 0.16) {
                var s = Yn(o.elapsed / 0.16);
                o.sources.forEach(function (e) {
                    var t = a.blasterNodes.get(e.id);
                    var i = o.sourceFrom.get(e.id);
                    var n = o.sourceLifted.get(e.id);
                    t && i && n && t.setPosition(Vec3.lerp(new Vec3(), i, n, s));
                });
            } else {
                if (o.elapsed < 0.4) {
                    var l = Jn((o.elapsed - 0.16) / 0.24);
                    o.sources.forEach(function (e, t) {
                        var i = a.blasterNodes.get(e.id);
                        var n = o.sourceLifted.get(e.id);
                        var r = o.sourceScales.get(e.id);
                        i &&
                            n &&
                            r &&
                            (i.setPosition(Vec3.lerp(new Vec3(), n, o.mergePosition, l)),
                            i.setScale(r.clone().multiplyScalar(1 - 0.38 * l)),
                            i.setRotationFromEuler(0, 180 + 120 * (t - 1) * l, 0));
                    });
                } else {
                    if (!o.megaNode) {
                        var u;
                        var c;
                        var h;
                        var p;
                        var f = this.dockManager.replaceWithMega(o.sources, o.mega);
                        if (f < 0) {
                            return void this.cancelMegaMerge(o);
                        }
                        gameAudio.playSfx('merge');
                        new SettingsState(sys.localStorage).getState().vibrationEnabled &&
                            this.platformService.vibrateShort();
                        var m = this.dockSlotNodes.get(f);
                        m && ((o.targetSlot = f), (o.targetPosition = this.getDockBlasterPosition(m.position, o.mega)));
                        o.sources.forEach(function (e) {
                            return a.removePlaceableVisual(e.id);
                        });
                        this.createDetachedBlasterNode(o.mega, o.mergePosition);
                        o.megaNode = null != (u = this.blasterNodes.get(o.mega.id)) ? u : null;
                        null == (c = o.megaNode) || c.setRotationFromEuler(0, 180, 0);
                        null == (h = o.megaNode) || h.setScale(1, 1, 1);
                        var g = null == (p = o.megaNode) ? void 0 : p.worldPosition;
                        g
                            ? this.playMegaMergeSpine(g) ||
                              this.megaMergeFlashes.push({
                                  worldPosition: g.clone(),
                                  elapsed: 0,
                                  phase: _n(o.mega.id)
                              })
                            : this.cancelMegaMergeSpinePreparation();
                        this.mergingBlasterIds.add(o.mega.id);
                    }
                    var v = Math.min(1, (o.elapsed - 0.4) / 0.22);
                    var y = Xn(v);
                    null == (t = o.megaNode) ||
                        t.setPosition(Vec3.lerp(new Vec3(), o.mergePosition, o.targetPosition, y));
                    var b = 0.08 * Math.sin(Math.PI * v);
                    null == (i = o.megaNode) || i.setScale(1 + b, 1 + b, 1 + b);
                    v < 1 ||
                        (null == (n = o.megaNode) || n.setPosition(o.targetPosition),
                        null == (r = o.megaNode) || r.setScale(1, 1, 1),
                        o.sources.forEach(function (e) {
                            return a.mergingBlasterIds.delete(e.id);
                        }),
                        this.mergingBlasterIds.delete(o.mega.id),
                        this.dockedBlasterShotTimers.set(o.mega.id, 0),
                        this.updateBlasterLabel(o.mega),
                        (this.pendingMegaMerge = null),
                        this.setStatus(o.mega.id + ' merged, bullets ' + o.mega.bulletCount));
                }
            }
        }
    }
    prepareMegaMergeSpine() {
        this.megaMergeSpineReleaseSequence += 1;
        this.megaMergeSpineWanted = !0;
        this.ensureMegaMergeSpineData();
    }
    ensureMegaMergeSpineData() {
        var e = this;
        return this.megaMergeSpineData
            ? Promise.resolve(this.megaMergeSpineData)
            : (this.megaMergeSpineLoadPromise ||
                  (this.megaMergeSpineLoadPromise = Promise.all([
                      ensureSpineWasmLoaded(),
                      loadStartupBundle(STARTUP_BUNDLES.spineEffects)
                  ])
                      .then(function (e) {
                          var t = e[1];
                          return new Promise(function (e) {
                              t.load('spine/三个炮塔合成时粒子动画/tap', sp.SkeletonData, function (t, i) {
                                  if (t || !i) {
                                      console.error('[CubeLand] Mega merge Spine load failed', t);
                                      return void e(null);
                                  }
                                  e(i);
                              });
                          });
                      })
                      .then(function (t) {
                          return t
                              ? isValid(e.node, !0)
                                  ? ((e.megaMergeSpineData = t),
                                    e.releaseMegaMergeSpineDataIfIdle(),
                                    e.megaMergeSpineData)
                                  : (assetManager.releaseAsset(t as any), null)
                              : null;
                      })
                      .catch(function (e) {
                          console.error('[CubeLand] Mega merge Spine runtime load failed', e);
                          return null;
                      })
                      .finally(function () {
                          e.megaMergeSpineLoadPromise = null;
                      })),
              this.megaMergeSpineLoadPromise);
    }
    playMegaMergeSpine(e) {
        var t = this;
        if (!(this.bulletEffectGraphics && this.bulletEffectTransform && this.camera && this.uiCamera)) {
            this.megaMergeSpineWanted = !1;
            this.releaseMegaMergeSpineDataIfIdle();
            return !1;
        }
        if (!this.megaMergeSpineData) {
            var i = ++this.megaMergeSpineReleaseSequence;
            var n = e.clone();
            this.megaMergeSpineWanted = !0;
            this.ensureMegaMergeSpineData().then(function (e) {
                if (i === t.megaMergeSpineReleaseSequence && t.megaMergeSpineWanted) {
                    return e
                        ? void t.playMegaMergeSpine(n)
                        : ((t.megaMergeSpineWanted = !1), void t.releaseMegaMergeSpineDataIfIdle());
                }
            });
            return !0;
        }
        this.megaMergeSpineWanted = !1;
        var r = this.acquireMegaMergeSpine();
        r.node.setPosition(this.worldToCanvasPoint(e));
        r.node.setScale(1.5, 1.5, 1);
        r.skeletonData = this.megaMergeSpineData;
        r.premultipliedAlpha = !1;
        r.node.active = !0;
        this.activeMegaMergeSpines.add(r);
        r.setCompleteListener(function () {
            setTimeout(function () {
                return t.recycleMegaMergeSpine(r);
            }, 0);
        });
        r.setAnimation(0, 'idle', !1);
        return !0;
    }
    acquireMegaMergeSpine() {
        var e = this.megaMergeSpinePool.pop();
        if (e && isValid(e.node, !0)) {
            return e;
        }
        var t = new Node('MegaMergeSpine');
        t.layer = Layers.Enum.UI_2D;
        t.active = !1;
        this.bulletEffectGraphics.node.addChild(t);
        t.addComponent(UITransform).setContentSize(204, 168);
        return t.addComponent(sp.Skeleton);
    }
    recycleMegaMergeSpine(e) {
        this.activeMegaMergeSpines.delete(e) &&
            (e.clearTracks(),
            (e.skeletonData = null),
            (e.node.active = !1),
            isValid(e.node, !0) && this.megaMergeSpinePool.push(e),
            this.releaseMegaMergeSpineDataIfIdle());
    }
    cancelMegaMergeSpinePreparation() {
        this.megaMergeSpineWanted = !1;
        this.releaseMegaMergeSpineDataIfIdle();
    }
    releaseMegaMergeSpineDataIfIdle() {
        var e = this;
        if (!(this.megaMergeSpineWanted || this.activeMegaMergeSpines.size > 0) && this.megaMergeSpineData) {
            var t = this.megaMergeSpineData;
            var i = ++this.megaMergeSpineReleaseSequence;
            this.megaMergeSpinePool.forEach(function (e) {
                return e.node.destroy();
            });
            this.megaMergeSpinePool.length = 0;
            director.once(Director.EVENT_END_FRAME, function () {
                i !== e.megaMergeSpineReleaseSequence ||
                    e.megaMergeSpineWanted ||
                    e.activeMegaMergeSpines.size > 0 ||
                    e.megaMergeSpineData !== t ||
                    (assetManager.releaseAsset(t), (e.megaMergeSpineData = null));
            });
        }
    }
    clearMegaMergeSpineEffects() {
        var e = this;
        this.megaMergeSpineWanted = !1;
        [].concat(this.activeMegaMergeSpines).forEach(function (t) {
            e.recycleMegaMergeSpine(t);
        });
        this.releaseMegaMergeSpineDataIfIdle();
    }
    cancelMegaMerge(e) {
        var t = this;
        e.sources.forEach(function (i) {
            var n = t.blasterNodes.get(i.id);
            var r = e.sourceFrom.get(i.id);
            var a = e.sourceScales.get(i.id);
            n && r && a && (n.setPosition(r), n.setScale(a));
            t.mergingBlasterIds.delete(i.id);
        });
        this.pendingMegaMerge = null;
        this.cancelMegaMergeSpinePreparation();
    }
    tryFireDockedBlasters(e) {
        if (null !== this.activeGameplayBooster || this.levelStateManager.isWin || this.levelStateManager.isFailed) {
            this.rotateHintVisible && this.dismissRotateHint();
        } else {
            for (var t, i = 0, n = createForOfIteratorHelperLoose(this.dockManager.occupied); !(t = n()).done; ) {
                var r = t.value;
                i += this.tryFireDockedBlaster(r, e);
            }
            for (var a, o = createForOfIteratorHelperLoose(this.pilotDockManager.occupied); !(a = o()).done; ) {
                var s = a.value;
                i += this.tryFireDockedBlaster(s, e);
            }
            this.updateRotateHint(e, i);
            var u = this.dockManager.occupied.length + this.pilotDockManager.occupied.length;
            0 === i &&
                u > 0 &&
                this.setStatus('Targets left ' + this.levelStateManager.remainingTargetables + ' | Docked ' + u);
        }
    }
    hasAvailablePlaceableMove() {
        var e = this;
        return this.placeableManager.getFrontPlaceables().some(function (t) {
            return t instanceof BlasterController && ('breaking' === t.chainState || e.canAutoPlayPlaceBlaster(t));
        });
    }
    canAutoPlayPlaceBlaster(e) {
        return (
            !!e.isPlaceable() &&
            (e.type === BlasterType.Generator
                ? (null != (t = null == (i = this.generatorMechanics.get(e.id)) ? void 0 : i.remainingCount) ? t : 0) >
                      0 && this.dockManager.emptyCount > 0
                : e.pilot
                  ? this.pilotDockManager.emptyCount > 0
                  : e.type === BlasterType.Scissors
                    ? this.getGiftWrapperTargets().length > 0
                    : e.type === BlasterType.Hammer
                      ? this.objectManager.walls.some(function (e) {
                            return e.active && !e.isBreaking;
                        })
                      : e.type === BlasterType.Propeller
                        ? this.createPropellerVoxelPorts().length > 0
                        : e.connectedGroup.every(function (e) {
                              return e.isPlaceable();
                          }) && e.connectedGroup.length <= this.dockManager.emptyCount)
        );
        var t;
        var i;
    }
    canAutoPlayMagnetBlaster(e) {
        return (
            !(e.type === BlasterType.Generator || !e.isPlaceable(!0)) &&
            (e.pilot
                ? this.pilotDockManager.emptyCount > 0
                : e.connectedGroup.every(function (e) {
                      return e.isPlaceable(!0);
                  }) && e.connectedGroup.length <= this.dockManager.emptyCount)
        );
    }
    hasHiddenRotateHintTarget() {
        if (this.hasAvailablePlaceableMove()) {
            return !1;
        }
        var e = new Set(
            this.screenVisibleTargetables.map(function (e) {
                return e.id;
            })
        );
        var t = this.objectManager.targetables.filter(function (e) {
            return !e.destroyed && !e.visuallyDestroyed;
        });
        return this.dockManager.occupied.some(function (i) {
            return (
                i instanceof BlasterController &&
                i.bulletCount > 0 &&
                t.some(function (t) {
                    return !e.has(t.id) && i.canTarget(t);
                })
            );
        });
    }
    updateRotateHint(e, t) {
        var i;
        var n;
        var r = Math.max(0, e);
        this.rotateHintCooldown = Math.max(0, this.rotateHintCooldown - r);
        if (
            !this.isGameplayReady ||
            'inactive' !== this.firstLevelTutorialStep ||
            !0 === (null == (i = this.gameUi) ? void 0 : i.isModalOpen) ||
            this.autoFinishActive ||
            null !== this.activeGameplayBooster ||
            this.isBoosterRewardPending ||
            this.levelStateManager.isWin ||
            this.levelStateManager.isFailed ||
            this.isLevelTransitioning ||
            0 !== t ||
            0 !== this.bullets.length ||
            !this.hasHiddenRotateHintTarget()
        ) {
            this.rotateHintElapsed = 0;
            return void (this.rotateHintVisible && this.dismissRotateHint());
        }
        this.rotateHintVisible ||
            this.rotateHintCooldown > 0 ||
            ((this.rotateHintElapsed += r),
            this.rotateHintElapsed < 2 ||
                !this.camera ||
                !this.currentObjectRoot ||
                ((this.rotateHintVisible = !0),
                null == (n = this.gameUi) ||
                    n.showRotateHint(this.camera.worldToScreen(this.currentObjectRoot.worldPosition, new Vec3()))));
    }
    dismissRotateHint() {
        var e;
        this.rotateHintElapsed = 0;
        this.rotateHintCooldown = 5;
        this.rotateHintVisible && ((this.rotateHintVisible = !1), null == (e = this.gameUi) || e.hideRotateHint());
    }
    tryFireDockedBlaster(e, t) {
        var i;
        if (!(e instanceof BlasterController)) {
            return 0;
        }
        var n = e;
        if (
            this.destroyingBlasterIds.has(n.id) ||
            this.mergingBlasterIds.has(n.id) ||
            this.pendingDockJumps.has(n.id)
        ) {
            return 0;
        }
        var r = this.pilotMechanics.get(n.id);
        if (r && !r.canShoot) {
            return 0;
        }
        var a = Math.max(0, t);
        var o = null != (i = this.dockedBlasterShotTimers.get(n.id)) ? i : 0;
        if (o > 0) {
            var s = Math.max(0, o - a);
            this.dockedBlasterShotTimers.set(n.id, s);
            if (s > 0) {
                return 0;
            }
        }
        var l = this.findTargetForBlaster(n);
        if (!l) {
            null !== this.stuckWarningElapsed ||
                0 !== this.getInFlightBulletCount(n.id) ||
                this.blasterMorphAnimationElapsed.has(n.id) ||
                this.resetDockedBlasterAim([n]);
            return 0;
        }
        if (!this.fire(n, l)) {
            return 0;
        }
        this.cancelStuckWarning();
        var u = 1;
        if (n.isMega && !n.isExhausted) {
            var c = this.findTargetForBlaster(n, l.id);
            c && this.fire(n, c, 0.1) && (u += 1);
        }
        n.isExhausted || this.dockedBlasterShotTimers.set(n.id, sn);
        return u;
    }
    updateBlasterMorphAnimations(e) {
        var t = this;
        var i = Math.max(0, e);
        this.blasterMorphAnimationElapsed.forEach(function (e, n) {
            var r = t.blasterNodes.get(n);
            if (r) {
                var a = Math.min(BLASTER_SHOOT_MORPH_DURATION_SECONDS, e + i);
                t.applyBlasterShootAnimation(r, a);
                a >= BLASTER_SHOOT_MORPH_DURATION_SECONDS
                    ? t.blasterMorphAnimationElapsed.delete(n)
                    : t.blasterMorphAnimationElapsed.set(n, a);
            } else {
                t.blasterMorphAnimationElapsed.delete(n);
            }
        });
    }
    applyBlasterShootAnimation(e, t) {
        var i;
        this.applyMorphWeights(e, sampleBlasterShootMorphWeights(t));
        var n = sampleMegaBlasterMuzzleOffset(t);
        (null != (i = e.getChildByName('BlasterVisual')) ? i : e)
            .getComponentsInChildren(MeshRenderer)
            .forEach(function (e) {
                for (var t = In(e), i = 0; i < t; i += 1) {
                    var r;
                    null == (r = e.getMaterialInstance(i)) || r.setProperty('muzzleOffset', n);
                }
            });
    }
    fire(e, t?, i?) {
        var n;
        var r;
        void 0 === t && (t = null);
        void 0 === i && (i = null);
        var a = null != (n = t) ? n : this.findTargetForBlaster(e);
        var o = this.blasterNodes.get(e.id);
        var s = a ? this.targetNodes.get(a.id) : null;
        var l = 'Voxel' === (null == a ? void 0 : a.kind) ? this.currentObjectRoot : s;
        if (!a || !o || !l) {
            this.setStatus('No matching target or bullets');
            return !1;
        }
        var u = this.getTargetWorldPosition(a, null != s ? s : null);
        if (!u || !e.consumeBullet()) {
            this.setStatus('No matching target or bullets');
            return !1;
        }
        this.blasterMorphAnimationElapsed.has(e.id) ||
            (this.blasterMorphAnimationElapsed.set(e.id, 0), this.applyBlasterShootAnimation(o, 0));
        this.updateBlasterLabel(e);
        this.objectManager.damageTarget(a.id, 1);
        this.objectManager.onBulletsConsumed(e.color, 1);
        var c = l.inverseTransformPoint(new Vec3(), u);
        var h = this.getBlasterMuzzlePosition(e, o, u, null != (r = i) ? r : e.isMega ? -0.1 : 0);
        var p = this.acquireBulletNode(a.id);
        var f = getUnityBlasterPalette(e.color).base;
        this.bullets.push({
            node: p,
            blaster: e,
            target: a,
            targetTransform: l,
            targetLocalPoint: c,
            from: h.clone(),
            to: u,
            elapsed: 0,
            nextShotAt: sn,
            trailPoints: [
                {
                    worldPosition: h.clone(),
                    time: 0
                }
            ],
            color: f,
            canvasX: 0,
            canvasY: 0
        });
        this.incrementInFlightBulletCount(e.id);
        e.isExhausted &&
            (e.revealSecondaryColor()
                ? (this.refreshBlasterColorAppearance(e), this.playBlasterColorRevealFeedback(e.id))
                : this.destroyExhaustedBlaster(e));
        this.setStatus(e.id + ' fired, bullets ' + e.bulletCount);
        return !0;
    }
    refreshBlasterColorAppearance(e) {
        var t = this;
        var i = this.blasterNodes.get(e.id);
        i && this.ensureBlasterVisual(e, i);
        this.updateBlasterLabel(e);
        e.connectedBlasterIds.forEach(function (i) {
            var n;
            var r = Tn('connected', e.id, i);
            null == (n = t.relationshipVisuals.get(r)) || n.root.destroy();
            t.relationshipVisuals.delete(r);
        });
    }
    acquireBulletNode(e) {
        var t;
        var i = null != (t = this.bulletNodePool.pop()) ? t : new Node();
        i.parent !== this.node && ((i.active = !1), this.node.addChild(i));
        i.name = 'Bullet ' + e;
        i.layer = Layers.Enum.DEFAULT;
        i.active = !1;
        return i;
    }
    recycleBulletNode(e) {
        e.active = !1;
        this.bulletNodePool.length < 256 ? this.bulletNodePool.push(e) : e.destroy();
    }
    getTargetWorldPosition(e, t) {
        var i = this;
        if ('Voxel' === e.kind) {
            if (!this.currentObjectRoot) {
                return null;
            }
            var n = e.positions.filter(function (t) {
                var n;
                return null == (n = i.objectManager.grid.getCell(t)) ? void 0 : n.targetables.includes(e);
            });
            var r = n[Math.floor(Math.random() * n.length)];
            var a = r ? new Vec3(r.x, r.y, r.z) : this.targetCenter(e);
            return Vec3.transformMat4(new Vec3(), a, this.currentObjectRoot.worldMatrix);
        }
        if (!t) {
            return null;
        }
        var o = e.positions.filter(function (t) {
            var n;
            return null == (n = i.objectManager.grid.getCell(t)) ? void 0 : n.targetables.includes(e);
        });
        if (o.length <= 1 || !t.parent) {
            return t.worldPosition.clone();
        }
        var s = o[Math.floor(Math.random() * o.length)];
        return Vec3.transformMat4(new Vec3(), new Vec3(s.x, s.y, s.z), t.parent.worldMatrix);
    }
    getBlasterMuzzlePosition(e, t, i, n?) {
        void 0 === n && (n = 0);
        var r = t.worldPosition.clone();
        var a = i;
        var o = new Vec3(a.x - r.x, 0, a.z - r.z);
        o.lengthSqr() > 1e-6 && (o.normalize(), t.lookAt(new Vec3(a.x, r.y, a.z)));
        var s = e.isMega ? 1 : this.gameplayVisualTuning.bottomScale;
        var l = e.isMega ? 1 : this.gameplayVisualTuning.bottomScale;
        var u = e.isMega ? 0.33 : 0.267;
        var c = e.isMega ? 0.58 : 0.46;
        var h = new Vec3(-o.z, 0, o.x);
        return r
            .add3f(0, u * s, 0)
            .add(o.multiplyScalar(c * l))
            .add(h.multiplyScalar(n));
    }
    findTargetForBlaster(e, t?) {
        var i;
        void 0 === t && (t = null);
        for (
            var n,
                r = this.blasterNodes.get(e.id),
                a = null != (i = null == r ? void 0 : r.worldPosition) ? i : null,
                o = null,
                s = Number.POSITIVE_INFINITY,
                u = createForOfIteratorHelperLoose(this.screenVisibleTargetables);
            !(n = u()).done;
        ) {
            var c = n.value;
            if (c.id !== t && e.canTarget(c)) {
                var h = this.getTargetCenterWorldPosition(c, this.targetSelectionWorldPosition);
                if (h) {
                    var d = a ? Gn(a, h) : 0;
                    d < s && ((s = d), (o = c));
                }
            }
        }
        return o;
    }
    updateBullets(e) {
        for (var t = this.bullets.length - 1; t >= 0; t -= 1) {
            var i = this.bullets[t];
            i.elapsed += e;
            isValid(i.targetTransform, !0) &&
                Vec3.transformMat4(i.to, i.targetLocalPoint, i.targetTransform.worldMatrix);
            var n = Zn(Math.min(1, i.elapsed / 0.24));
            var r = Vec3.distance(i.from, i.to);
            var a = Math.min(7 * n * 3 * Math.max(0, e), 1, r);
            var o = r > 0 ? a / r : 1;
            Vec3.lerp(i.from, i.from, i.to, o);
            var s = i.trailPoints[i.trailPoints.length - 1];
            for (
                Vec3.squaredDistance(s.worldPosition, i.from) >= 0.010000000000000002 &&
                i.trailPoints.push({
                    worldPosition: i.from.clone(),
                    time: i.elapsed
                });
                i.trailPoints.length > 1 && (i.elapsed - i.trailPoints[0].time > 0.17 || i.trailPoints.length > 6);
            ) {
                i.trailPoints.shift();
            }
            r - a <= 0.1 && this.resolveBullet(t);
        }
    }
    resolveBullet(e) {
        var t = this.bullets[e];
        var i = t.from.clone();
        this.bulletImpacts.push({
            worldPosition: i,
            color: t.color,
            elapsed: 0
        });
        this.recycleBulletNode(t.node);
        this.bullets.splice(e, 1);
        this.decrementInFlightBulletCount(t.blaster.id);
        var n = t.target.visualHealth;
        var r = this.objectManager.damageTargetVisually(t.target.id, 1);
        t.target.visualHealth < n && gameAudio.playSfx('voxelBreak');
        if (r) {
            var a;
            this.collectGoldenVoxel(t.target, i);
            var o =
                'Voxel' === t.target.kind && this.currentObjectRoot
                    ? this.materializeVoxelMotionNode(t.target, this.currentObjectRoot)
                    : null != (a = this.targetNodes.get(t.target.id))
                      ? a
                      : null;
            (!!o && this.beginTargetBreakVisual(t.target, o)) ||
                (this.spawnVoxelFragments(i, t.target.colorType, 4, 'Voxel' === t.target.kind),
                'Voxel' === t.target.kind
                    ? o
                        ? this.recycleVoxelTargetNode(t.target.id, o)
                        : (this.removeVoxelTargetFromBatch(t.target.id), this.targetNodes.delete(t.target.id))
                    : (null == o || o.destroy(), this.targetNodes.delete(t.target.id)),
                this.removeWorldLabelsForObject(t.target.id));
            this.onLevelTargetDestroyed();
        }
        this.levelStateManager.isWin
            ? this.completeCurrentLevel(i)
            : this.setStatus('Targets left ' + this.levelStateManager.remainingTargetables);
    }
    completeCurrentLevel(e?, t?) {
        var i = this;
        void 0 === t && (t = 1.5);
        if (!this.isLevelTransitioning) {
            this.finishFirstLevelTutorial();
            this.temporaryGoldenCoins = 0;
            this.isLevelTransitioning = !0;
            this.breakAllWallsForCompletion();
            var n = this.levelEntrySequence;
            var r = nextLevelIndex(this.currentLevelIndex, this.levelCount);
            this.saveService.setLevelIndex(r);
            this.saveService.recordPassLevelCompleted(this.currentLevelIndex);
            var a;
            var o = this.levelEntryStaminaReceipts.get(n);
            o && (this.saveService.refundCompletedLevelEntry(o), this.levelEntryStaminaReceipts.delete(n));
            this.saveService.setLastResult('win');
            e && (null == (a = this.gameUi) || a.playWorldCompletionConfetti(this.worldToCanvasPoint(e)));
            var s = function () {
                var e;
                var t;
                n === i.levelEntrySequence &&
                    (PS.track.levelPass(i.currentLevelIndex, {
                        durationSeconds: i.getLevelDurationSeconds(),
                        reviveCount: i.levelReviveCount
                    }),
                    gameAudio.playSfx('win'),
                    i.setStatus('LEVEL ' + i.currentLevelIndex + ' COMPLETE'),
                    null == (e = i.gameUi) ||
                        e.setCompletionShareRewardAvailable(i.saveService.canClaimDailyCompletionShareReward()),
                    null == (t = i.gameUi) || t.showCompleted());
            };
            t <= 0 ? s() : this.scheduleOnce(s, t);
        }
    }
    updateAutoPlay(e) {
        var t;
        var i;
        var n;
        var r;
        var a;
        var o;
        var s;
        var l = this;
        if (isAutoPlayEnabled() && this.isGameplayReady && !this.isRewardedAdShowing) {
            var u = Math.max(0, e);
            this.hasAutoPlayActivityInProgress()
                ? (this.autoPlayShotIdleElapsed = 0)
                : (this.autoPlayShotIdleElapsed += u);
            this.autoPlayActionDelay = Math.max(0, this.autoPlayActionDelay - u);
            if (!(this.autoPlayActionDelay > 0)) {
                if (this.levelStateManager.isWin) {
                    return this.autoPlayResultHandled
                        ? (this.onGameUiNext(), void (this.autoPlayActionDelay = 2.4))
                        : ((this.autoPlayResultHandled = !0), void (this.autoPlayActionDelay = 2.4));
                }
                if (this.levelStateManager.isFailed) {
                    return this.autoPlayResultHandled
                        ? (this.onGameUiRewardedRevive(), void (this.autoPlayActionDelay = 2.4))
                        : ((this.autoPlayResultHandled = !0), void (this.autoPlayActionDelay = 0.8));
                }
                this.autoPlayResultHandled = !1;
                if (null != (t = this.gameUi) && t.isGameplayUnlockOpen) {
                    return this.autoPlayGameplayUnlockWaiting
                        ? (this.gameUi.confirmGameplayUnlock(),
                          (this.autoPlayGameplayUnlockWaiting = !1),
                          void this.scheduleNextAutoPlayAction())
                        : ((this.autoPlayGameplayUnlockWaiting = !0), void (this.autoPlayActionDelay = 0.8));
                }
                this.autoPlayGameplayUnlockWaiting = !1;
                if (this.pendingGameplayBoosterPurchase) {
                    this.onGameUiPropPurchaseFree();
                    return void (this.autoPlayActionDelay = 2.4);
                }
                if (
                    this.isLevelTransitioning ||
                    (null != (i = this.gameUi) && i.isModalOpen) ||
                    this.isMagnetCameraAnimating ||
                    this.isVacuumAnimating ||
                    this.isQueueEntrancePlaying ||
                    this.isVoxelEntrancePlaying
                ) {
                    this.autoPlayActionDelay = 0.8;
                } else {
                    if ('magnet' === this.activeGameplayBooster) {
                        var c = this.placeableManager.getQueuedPlaceables().find(function (e) {
                            return e instanceof BlasterController && l.canAutoPlayMagnetBlaster(e);
                        });
                        c ? this.moveMagnetBlasterToDock(c) : this.cancelActiveGameplayBooster();
                        return void this.scheduleNextAutoPlayAction();
                    }
                    if ('vacuum' === this.activeGameplayBooster) {
                        var h = this.screenVisibleTargetables.find(function (e) {
                            return isVacuumTargetSelectable(e, l.objectManager.grid);
                        });
                        h ? this.useVacuumBooster(h) : this.cancelActiveGameplayBooster();
                        return void this.scheduleNextAutoPlayAction();
                    }
                    if (this.hasAutoPlayPlacementTransitionInProgress()) {
                        this.autoPlayRecoveryStep = 0;
                        return void this.scheduleNextAutoPlayAction();
                    }
                    this.refreshCameraVisibility(0, !0);
                    var d = this.placeableManager.getFrontPlaceables().filter(function (e) {
                        return e instanceof BlasterController && l.canAutoPlayPlaceBlaster(e);
                    });
                    var p = new Set(
                        this.screenVisibleTargetables
                            .filter(function (e) {
                                return !e.destroyed;
                            })
                            .map(function (e) {
                                return e.colorType;
                            })
                    );
                    var f = new Set(
                        this.objectManager.targetables
                            .filter(function (e) {
                                return !e.destroyed;
                            })
                            .map(function (e) {
                                return e.colorType;
                            })
                    );
                    var m = this.placeableManager.getQueuedPlaceables();
                    var g = new Map();
                    m.forEach(function (e) {
                        e instanceof BlasterController && e.row > 0 && !g.has(e.column) && g.set(e.column, e);
                    });
                    var v =
                        null !=
                        (n =
                            null !=
                            (r =
                                null !=
                                (a =
                                    null !=
                                    (o =
                                        null !=
                                        (s = d.find(function (e) {
                                            return p.has(e.color);
                                        }))
                                            ? s
                                            : d.find(function (e) {
                                                  return (
                                                      e.type === BlasterType.Scissors ||
                                                      e.type === BlasterType.Hammer ||
                                                      e.type === BlasterType.Propeller ||
                                                      e.type === BlasterType.Generator
                                                  );
                                              }))
                                        ? o
                                        : d.find(function (e) {
                                              var t = g.get(e.column);
                                              return void 0 !== t && p.has(t.color);
                                          }))
                                    ? a
                                    : d.find(function (e) {
                                          return f.has(e.color);
                                      }))
                                ? r
                                : d.find(function (e) {
                                      var t = g.get(e.column);
                                      return void 0 !== t && f.has(t.color);
                                  }))
                            ? n
                            : d[0];
                    if (v) {
                        var y = v.state;
                        v.type === BlasterType.Propeller
                            ? this.processFrontSpecialPlaceables()
                            : v.type === BlasterType.Generator
                              ? this.tryEjectGeneratorBlaster(v)
                              : v.pilot
                                ? this.movePilotBlasterToDock(v)
                                : this.moveFrontBlasterToDock(v);
                        if (v.state !== y) {
                            this.showFirstLevelRotateTutorial();
                            this.autoPlayRecoveryStep = 0;
                            this.autoPlayShotIdleElapsed = 0;
                            return void this.scheduleNextAutoPlayAction();
                        }
                    }
                    if (this.hasAutoPlayActivityInProgress()) {
                        this.autoPlayRecoveryStep = 0;
                        return void this.scheduleNextAutoPlayAction();
                    }
                    this.refreshCameraVisibility(0, !0);
                    if (this.canAnyDockedBlasterShootVisibleTarget()) {
                        this.autoPlayRecoveryStep = 0;
                        return void this.scheduleNextAutoPlayAction();
                    }
                    if (this.autoPlayShotIdleElapsed >= 1.2 && this.hasAutoPlayHiddenShootableTarget()) {
                        this.rotateAutoPlayView();
                        this.autoPlayShotIdleElapsed = 0;
                        return void this.scheduleNextAutoPlayAction();
                    }
                    this.rotateAutoPlayView();
                    this.autoPlayRecoveryStep += 1;
                    this.autoPlayRecoveryStep >= 36 && this.tryAutoPlayRecovery()
                        ? (this.autoPlayActionDelay = 0.8)
                        : this.scheduleNextAutoPlayAction();
                }
            }
        }
    }
    tryAutoPlayRecovery() {
        if (this.hasAutoPlayActivityInProgress()) {
            return !1;
        }
        this.refreshCameraVisibility(0, !0);
        if (this.canAnyDockedBlasterShootVisibleTarget() || this.hasAvailablePlaceableMove()) {
            this.autoPlayRecoveryStep = 0;
            return !1;
        }
        if (0 === this.dockManager.emptyCount) {
            var e = this.dockManager.slotCount;
            this.onGameUiUnlockDockSlot();
            if (this.isRewardedAdShowing || this.dockManager.slotCount > e) {
                return !0;
            }
        }
        var t = this.saveService.getState().inventory;
        var i = t.magicWand > 0 ? 1 : t.magnet > 0 ? 0 : t.vacuum > 0 ? 2 : 1;
        this.onGameUiProp(i);
        return !0;
    }
    hasAutoPlayActivityInProgress() {
        return this.bullets.length > 0 || this.hasAutoPlayPlacementTransitionInProgress();
    }
    hasAutoPlayPlacementTransitionInProgress() {
        return this.pendingPilotFlights.size > 0 || this.pendingDockJumps.size > 0 || null !== this.pendingMegaMerge;
    }
    canAnyDockedBlasterShootVisibleTarget() {
        var e = this;
        return [].concat(this.dockManager.occupied, this.pilotDockManager.occupied).some(function (t) {
            var i;
            return (
                t instanceof BlasterController &&
                t.bulletCount > 0 &&
                (!t.pilot || !0 === (null == (i = e.pilotMechanics.get(t.id)) ? void 0 : i.canShoot)) &&
                e.screenVisibleTargetables.some(function (e) {
                    return t.canTarget(e);
                })
            );
        });
    }
    hasAutoPlayHiddenShootableTarget() {
        var e = this;
        var t = new Set(
            this.screenVisibleTargetables.map(function (e) {
                return e.id;
            })
        );
        return [].concat(this.dockManager.occupied, this.pilotDockManager.occupied).some(function (i) {
            var n;
            return (
                i instanceof BlasterController &&
                i.bulletCount > 0 &&
                (!i.pilot || !0 === (null == (n = e.pilotMechanics.get(i.id)) ? void 0 : n.canShoot)) &&
                e.objectManager.targetables.some(function (e) {
                    return e.visible && !e.destroyed && !e.visuallyDestroyed && !t.has(e.id) && i.canTarget(e);
                })
            );
        });
    }
    rotateAutoPlayView() {
        this.pendingObjectDragDeltaX += 32;
        if (this.autoPlayRotationPatternStep % 6 == 5) {
            var e = Math.floor(this.autoPlayRotationPatternStep / 6) % 2 == 0 ? 1 : -1;
            this.pendingObjectDragDeltaY += 11.2 * e;
        }
        this.applyPendingObjectDragRotation();
        this.autoPlayRotationPatternStep += 1;
    }
    scheduleNextAutoPlayAction() {
        this.autoPlayActionDelay = 0.35 + 0.4 * Math.random();
    }
    requestGameplayBooster(e) {
        var t;
        if (this.saveService.getState().inventory[e] > 0) {
            this.activateGameplayBooster(e, !0);
        } else {
            this.pendingGameplayBoosterPurchase = e;
            this.hideBlasterLabelsForPropPurchase();
            var i = this.saveService.getState();
            null == (t = this.gameUi) || t.showPropPurchase(e, i.coins);
        }
    }
    activateGameplayBooster(e, t) {
        var i;
        this.cancelActiveGameplayBooster();
        if ('magicWand' === e) {
            return 0 === this.placeableManager.shuffleQueuedBlasters().length
                ? (gameAudio.playSfx('warning'), void this.setStatus('No blasters to shuffle'))
                : (this.consumeGameplayBooster(e, t),
                  gameAudio.playSfx('refresh'),
                  this.refreshQueuedBlasters(this.queueColumnCount),
                  this.processFrontSpecialPlaceables(),
                  void this.setStatus('Queue shuffled'));
        }
        this.activeGameplayBooster = e;
        this.activeBoosterConsumesInventory = t;
        'magnet' === e && (this.expandMagnetCameraView(), this.startMagnetBlasterBreathing());
        this.showGameplayGuideHighlight(e);
        'vacuum' === e && (this.hideVacuumQueue(), this.showVacuumBooster());
        null == (i = this.gameUi) ||
            i.showPropGuide(e, 'magnet' === e ? this.getBlasterQueueGuideFocusRect() : this.getVacuumGuideFocusRect());
        this.setStatus('magnet' === e ? 'Select a blaster' : 'Select an exposed voxel');
    }
    expandMagnetCameraView() {
        var e;
        var t = this;
        if (this.camera) {
            this.cancelMagnetCameraAnimation();
            this.isMagnetCameraAnimating = !0;
            this.isObjectDragging = !1;
            this.pendingObjectDragDeltaX = 0;
            this.pendingObjectDragDeltaY = 0;
            this.setVisibleQueueRowCount(6);
            this.refreshQueuedBlasters(this.queueColumnCount);
            var i = this.camera.node;
            var n = i.position.clone();
            var r = Vec3.transformQuat(new Vec3(), Vec3.UP, this.camera.node.rotation).normalize();
            var a = i.forward.clone().normalize();
            var o = Vec3.scaleAndAdd(new Vec3(), n, r, -2);
            Vec3.scaleAndAdd(o, o, a, -4);
            null == (e = this.gameUi) || e.setBackgroundCanvasWorldVerticalOffset(2, 0.25);
            this.magnetCameraNormalPosition = n;
            this.magnetCameraTween = tween(i)
                .to(
                    0.25,
                    {
                        position: o
                    },
                    {
                        easing: 'sineInOut'
                    }
                )
                .call(function () {
                    t.isMagnetCameraAnimating && ((t.isMagnetCameraAnimating = !1), (t.magnetCameraTween = null));
                })
                .start();
        }
    }
    cancelMagnetCameraAnimation() {
        var e;
        var t = this;
        var i = this.magnetCameraNormalPosition;
        this.stopMagnetCameraAnimation();
        this.setVisibleQueueRowCount(3);
        this.refreshQueuedBlasters(this.queueColumnCount);
        null == (e = this.gameUi) || e.setBackgroundCanvasWorldVerticalOffset(0, 0.16);
        this.camera &&
            i &&
            ((this.isMagnetCameraAnimating = !0),
            (this.magnetCameraTween = tween(this.camera.node)
                .to(
                    0.16,
                    {
                        position: i
                    },
                    {
                        easing: 'sineInOut'
                    }
                )
                .call(function () {
                    t.magnetCameraTween = null;
                    t.isMagnetCameraAnimating = !1;
                })
                .start()));
    }
    stopMagnetCameraAnimation(e?) {
        var t;
        void 0 === e && (e = !1);
        var i = this.magnetCameraNormalPosition;
        null == (t = this.magnetCameraTween) || t.stop();
        this.magnetCameraTween = null;
        this.magnetCameraNormalPosition = null;
        this.isMagnetCameraAnimating = !1;
        e &&
            i &&
            this.camera &&
            isValid(this.camera, !0) &&
            isValid(this.camera.node, !0) &&
            this.camera.node.setPosition(i);
    }
    startMagnetBlasterBreathing() {
        var e = this;
        this.stopClickableBlasterSway();
        this.stopMagnetBlasterBreathing();
        this.placeableManager.getQueuedPlaceables().forEach(function (t) {
            if (t instanceof BlasterController) {
                var i = e.blasterNodes.get(t.id);
                if (null != i && i.activeInHierarchy) {
                    var n = i.scale.clone();
                    var r = new Vec3(1.08 * n.x, 1.08 * n.y, 1.08 * n.z);
                    var a = tween(i)
                        .to(
                            0.45,
                            {
                                scale: r
                            },
                            {
                                easing: 'sineInOut'
                            }
                        )
                        .to(
                            0.45,
                            {
                                scale: n
                            },
                            {
                                easing: 'sineInOut'
                            }
                        )
                        .union()
                        .repeatForever();
                    e.magnetBlasterBreathingBaseScales.set(t.id, n);
                    e.magnetBlasterBreathingTweens.set(t.id, a);
                    a.start();
                }
            }
        });
    }
    stopMagnetBlasterBreathing() {
        var e = this;
        this.magnetBlasterBreathingTweens.forEach(function (t, i) {
            t.stop();
            var n = e.blasterNodes.get(i);
            var r = e.magnetBlasterBreathingBaseScales.get(i);
            n && r && isValid(n, !0) && n.setScale(r);
        });
        this.magnetBlasterBreathingTweens.clear();
        this.magnetBlasterBreathingBaseScales.clear();
    }
    completeGameplayBoosterPurchase(e) {
        var t;
        var i;
        var n = this;
        this.pendingGameplayBoosterPurchase === e &&
            ((this.pendingGameplayBoosterPurchase = null),
            this.saveService.addInventory(e, 1),
            null == (t = this.gameUi) || t.updatePropCounts(this.getGameplayPropCounts()),
            null == (i = this.gameUi) || i.hidePropPurchase(),
            this.restoreBlasterLabelsAfterPropPurchase(),
            this.rewardReceivedPopup
                ? this.rewardReceivedPopup.show({
                      iconSpritePath: Yi[e],
                      amount: 1,
                      onConfirm: function () {
                          return n.activateGameplayBooster(e, !0);
                      }
                  })
                : this.activateGameplayBooster(e, !0));
    }
    hideBlasterLabelsForPropPurchase() {
        var e = this;
        this.blasterLabelNodes.forEach(function (t) {
            var i;
            null == (i = e.gameUi) || i.restoreBehindUi(t);
        });
    }
    restoreBlasterLabelsAfterPropPurchase() {
        var e = this;
        this.blasterLabelNodes.forEach(function (t) {
            var i;
            return null == (i = e.gameUi) ? void 0 : i.restoreBehindUi(t);
        });
    }
    completeActiveGameplayBooster() {
        var e = this.activeGameplayBooster;
        var t = this.activeBoosterConsumesInventory;
        this.cancelActiveGameplayBooster();
        e && this.consumeGameplayBooster(e, t);
    }
    consumeGameplayBooster(e, t) {
        var i;
        t && this.saveService.tryConsumeInventory(e);
        null == (i = this.gameUi) || i.updatePropCounts(this.getGameplayPropCounts());
        PS.track.levelProp(this.currentLevelIndex, e, {
            progress: this.levelStateManager.progressPercentage
        });
    }
    cancelActiveGameplayBooster() {
        var e;
        this.activeGameplayBooster = null;
        this.activeBoosterConsumesInventory = !1;
        this.stopMagnetBlasterBreathing();
        this.cancelMagnetCameraAnimation();
        this.hideGameplayGuideHighlight();
        this.hideVacuumBooster();
        this.restoreVacuumQueue();
        null == (e = this.gameUi) || e.hidePropGuide();
    }
    showGameplayGuideHighlight(e) {
        var t = this;
        var i =
            'magnet' === e
                ? this.placeableManager
                      .getQueuedPlaceables()
                      .map(function (e) {
                          return t.blasterNodes.get(e.id);
                      })
                      .filter(function (e) {
                          return Boolean(e);
                      })
                : this.currentObjectRoot
                  ? [this.currentObjectRoot]
                  : [];
        var n =
            'magnet' === e
                ? this.placeableManager
                      .getQueuedPlaceables()
                      .map(function (e) {
                          return t.blasterLabelNodes.get(e.id);
                      })
                      .filter(function (e) {
                          return Boolean(e);
                      })
                : Array.from(this.worldLabelViews.values()).map(function (e) {
                      return e.node;
                  });
        this.showGuideHighlightNodes(i, n);
    }
    showGuideHighlightNodes(e, t?) {
        var i;
        var n;
        var r = this;
        void 0 === t && (t = []);
        this.hideGameplayGuideHighlight();
        if (this.camera && 0 !== e.length) {
            e.forEach(function (e) {
                return r.setGuideHighlightLayer(e);
            });
            var a = new Node('Gameplay Guide Highlight Camera');
            this.camera.node.addChild(a);
            var o = a.addComponent(Camera);
            o.projection = this.camera.projection;
            o.orthoHeight = this.camera.orthoHeight;
            o.fov = this.camera.fov;
            o.near = this.camera.near;
            o.far = this.camera.far;
            o.priority =
                (null != (i = null == (n = this.uiCamera) ? void 0 : n.priority) ? i : this.camera.priority) + 10;
            o.clearFlags = Camera.ClearFlag.DEPTH_ONLY;
            o.visibility = Ji;
            this.guideHighlightCameraNode = a;
            t.forEach(function (e) {
                var t;
                null == (t = r.gameUi) || t.placeAboveUi(e);
                r.setGuideLabelLayer(e);
            });
            this.createGuideLabelCamera(o.priority + 1);
            'inactive' !== this.firstLevelTutorialStep && this.createGuideTutorialCamera(o.priority + 2);
        }
    }
    setGuideHighlightLayer(e) {
        var t = this;
        this.guideHighlightOriginalLayers.has(e) || this.guideHighlightOriginalLayers.set(e, e.layer);
        e.layer = Ji;
        e.children.forEach(function (e) {
            return t.setGuideHighlightLayer(e);
        });
    }
    hideGameplayGuideHighlight() {
        var e;
        var t;
        var i;
        var n = this;
        this.guideHighlightOriginalLayers.forEach(function (e, t) {
            isValid(t) && (t.layer = e);
        });
        this.guideHighlightOriginalLayers.clear();
        null == (e = this.guideHighlightCameraNode) || e.destroy();
        this.guideHighlightCameraNode = null;
        this.guideLabelOriginalLayers.forEach(function (e, t) {
            isValid(t) && (t.layer = e);
        });
        this.guideLabelOriginalLayers.clear();
        null == (t = this.guideLabelCameraNode) || t.destroy();
        this.guideLabelCameraNode = null;
        null == (i = this.guideTutorialCameraNode) || i.destroy();
        this.guideTutorialCameraNode = null;
        this.voxelFragments.forEach(function (e) {
            n.applyLayer(e.node, Layers.Enum.DEFAULT);
        });
        this.blasterLabelNodes.forEach(function (e) {
            var t;
            return null == (t = n.gameUi) ? void 0 : t.restoreBehindUi(e);
        });
        this.worldLabelViews.forEach(function (e) {
            var t;
            return null == (t = n.gameUi) ? void 0 : t.restoreBehindUi(e.node);
        });
    }
    setGuideLabelLayer(e) {
        this.guideLabelOriginalLayers.has(e) || this.guideLabelOriginalLayers.set(e, e.layer);
        e.layer = GAMEPLAY_GUIDE_LABEL_LAYER;
    }
    createGuideLabelCamera(e) {
        if (this.uiCamera && !this.guideLabelCameraNode) {
            var t = new Node('Gameplay Guide Label Camera');
            this.uiCamera.node.addChild(t);
            var i = t.addComponent(Camera);
            i.projection = this.uiCamera.projection;
            i.orthoHeight = this.uiCamera.orthoHeight;
            i.fov = this.uiCamera.fov;
            i.near = this.uiCamera.near;
            i.far = this.uiCamera.far;
            i.priority = e;
            i.clearFlags = Camera.ClearFlag.DEPTH_ONLY;
            i.visibility = GAMEPLAY_GUIDE_LABEL_LAYER;
            this.guideLabelCameraNode = t;
        }
    }
    createGuideTutorialCamera(e) {
        if (this.uiCamera && !this.guideTutorialCameraNode) {
            var t = new Node('First Level Tutorial Content Camera');
            this.uiCamera.node.addChild(t);
            var i = t.addComponent(Camera);
            i.projection = this.uiCamera.projection;
            i.orthoHeight = this.uiCamera.orthoHeight;
            i.fov = this.uiCamera.fov;
            i.near = this.uiCamera.near;
            i.far = this.uiCamera.far;
            i.priority = e;
            i.clearFlags = Camera.ClearFlag.DEPTH_ONLY;
            i.visibility = FIRST_LEVEL_TUTORIAL_CONTENT_LAYER;
            this.guideTutorialCameraNode = t;
        }
    }
    getGameplayPropCounts() {
        var e = this.saveService.getState().inventory;
        return Ki.map(function (t) {
            return e[t];
        });
    }
    getBlasterQueueGuideFocusRect() {
        var e = view.getVisibleSize();
        if (!this.camera) {
            return {
                minX: 0,
                minY: 0,
                maxX: e.width,
                maxY: 0.42 * e.height
            };
        }
        for (
            var t,
                i = new Vec3(),
                n = Number.POSITIVE_INFINITY,
                r = Number.POSITIVE_INFINITY,
                a = Number.NEGATIVE_INFINITY,
                o = Number.NEGATIVE_INFINITY,
                s = createForOfIteratorHelperLoose(this.placeableManager.getQueuedPlaceables());
            !(t = s()).done;
        ) {
            var u = t.value;
            if (u instanceof BlasterController) {
                var c = this.blasterNodes.get(u.id);
                null != c &&
                    c.activeInHierarchy &&
                    (this.camera.worldToScreen(c.worldPosition, i),
                    (n = Math.min(n, i.x)),
                    (r = Math.min(r, i.y)),
                    (a = Math.max(a, i.x)),
                    (o = Math.max(o, i.y)));
            }
        }
        return Number.isFinite(n)
            ? Fn(
                  {
                      minX: n - 90,
                      minY: r - 110,
                      maxX: a + 90,
                      maxY: o + 120
                  },
                  e.width,
                  e.height
              )
            : {
                  minX: 0,
                  minY: 0,
                  maxX: e.width,
                  maxY: 0.42 * e.height
              };
    }
    isPointInsideGuideFocusRect(e, t, i) {
        return t >= e.minX && t <= e.maxX && i >= e.minY && i <= e.maxY;
    }
    getVacuumGuideFocusRect() {
        var e = view.getVisibleSize();
        var t =
            this.camera && this.currentObjectRoot
                ? this.camera.worldToScreen(this.currentObjectRoot.worldPosition, new Vec3())
                : new Vec3(0.5 * e.width, 0.62 * e.height);
        var i = 0.42 * e.width;
        var n = 0.28 * e.height;
        return Fn(
            {
                minX: t.x - i,
                minY: t.y - n,
                maxX: t.x + i,
                maxY: t.y + n
            },
            e.width,
            e.height
        );
    }
    returnHomeForStaminaRecovery() {
        sys.localStorage.setItem(HOME_ROUTE_KEY, 'stamina');
        sys.localStorage.removeItem(HOME_ROUTE_TOAST_KEY);
        this.onGameUiHome();
    }
    claimCompletionReward(e) {
        var t;
        var i = this;
        if (
            this.completionRewardClaimed ||
            this.completionRewardPending ||
            !this.levelStateManager.isWin ||
            !this.isLevelTransitioning
        ) {
            return !1;
        }
        this.completionRewardClaimed = !0;
        null == (t = this.gameUi) || t.setCompletionActionsEnabled(!1);
        var n = GAME_ECONOMY_CONFIG.completionBaseCoins * e;
        var r = this.saveService.getState().coins;
        this.saveService.addCoins(n);
        this.setStatus('Rewarded ' + n + ' coins');
        var a = function () {
            var e;
            null == (e = i.gameUi) || e.updateCoins(i.saveService.getState().coins);
            i.enterNextLevel();
        };
        this.gameUi ? this.gameUi.playCompletionCoinReward(e, r, n, a) : a();
        return !0;
    }
    enterNextLevel() {
        if (this.levelStateManager.isWin && this.isLevelTransitioning) {
            var e = nextLevelIndex(this.currentLevelIndex, this.levelCount);
            this.saveService.setLevelIndex(e);
            this.loadLevel(e);
        }
    }
    resolveReviveCompensation() {
        var e = this;
        if (0 !== this.reviveCompensationBlasters.length && !this.levelStateManager.isWin) {
            var t = this.objectManager.grid.occupancyRevision;
            if (this.reviveCompensationGridRevision !== t) {
                var i;
                var n = resolveRemovedBlasterTargets(this.reviveCompensationBlasters, this.objectManager);
                this.reviveCompensationGridRevision = this.objectManager.grid.occupancyRevision;
                this.reviveCompensationBlasters = this.reviveCompensationBlasters.filter(function (e) {
                    return e.bulletCount > 0 || e.secondaryColor !== ColorType.None;
                });
                n.forEach(function (t) {
                    var n;
                    var r;
                    var a = e.targetNodes.get(t.id);
                    var o = null != (n = e.getTargetCenterWorldPosition(t, new Vec3())) ? n : void 0;
                    i = null != (r = null == o ? void 0 : o.clone()) ? r : i;
                    o && e.collectGoldenVoxel(t, o);
                    'Voxel' === t.kind
                        ? a
                            ? e.recycleVoxelTargetNode(t.id, a)
                            : e.removeVoxelTargetFromBatch(t.id)
                        : (null == a || a.destroy(), e.targetNodes.delete(t.id));
                    e.removeWorldLabelsForObject(t.id);
                    e.onLevelTargetDestroyed();
                });
                0 !== n.length &&
                    (this.flushNewlyRevealedVoxelNodes(),
                    this.refreshCameraVisibility(0, !0),
                    this.syncTargetVisibility(0, !0),
                    this.flushDirtyVoxelBatchGroups(),
                    this.levelStateManager.isWin && this.completeCurrentLevel(i));
            }
        }
    }
    showStaminaRecoveryForRestart(e) {
        if (this.canvasNode && this.staminaRecoveryPopupPrefab) {
            this.pendingStaminaRestartReason = e;
            if (!this.staminaRecoveryPopup) {
                var t;
                var i = instantiate(this.staminaRecoveryPopupPrefab);
                this.canvasNode.addChild(i);
                this.staminaRecoveryPopup = new StaminaRecoveryPopupController(i, this.saveService, {
                    onClose: this.closeStaminaRecoveryForRestart,
                    onCoinPurchase: this.purchaseStaminaForRestart,
                    onRewardedAd: this.recoverStaminaForRestartByAd
                });
                var n = null == (t = this.canvasNode.getComponent(UITransform)) ? void 0 : t.contentSize;
                n && this.staminaRecoveryPopup.resize(n.width, n.height);
            }
            this.staminaRecoveryPopup.refresh();
            this.staminaRecoveryPopup.node.setSiblingIndex(this.canvasNode.children.length - 1);
            this.staminaRecoveryPopup.node.active = !0;
            playPopupOpenAnimation(this.staminaRecoveryPopup.node);
        }
    }
    restartCurrentLevel(e) {
        this.levelExitTracked ||
            (this.saveService.canEnterLevel(this.currentLevelIndex)
                ? ((this.levelExitTracked = !0),
                  PS.track.levelReplay(this.currentLevelIndex, {
                      progress: this.levelStateManager.progressPercentage,
                      durationSeconds: this.getLevelDurationSeconds(),
                      reviveCount: this.levelReviveCount,
                      reason: e
                  }),
                  this.loadLevel(this.currentLevelIndex))
                : this.showStaminaRecoveryForRestart(e));
    }
    collectGoldenVoxel(e, t) {
        var i;
        'Voxel' === e.kind &&
            e.colorType === ColorType.Golden &&
            ((this.temporaryGoldenCoins += 1),
            this.saveService.addCoins(1),
            null == (i = this.gameUi) || i.updateCoins(this.saveService.getState().coins),
            this.spawnGoldenCoinIcon(t));
    }
    spawnGoldenCoinIcon(e) {
        var t;
        var i = this;
        if (
            this.canvasNode &&
            this.camera &&
            this.uiCamera &&
            this.bulletEffectTransform &&
            this.goldenCoinSpriteFrame
        ) {
            var n = new Node('GoldenCoinIcon');
            n.layer = Layers.Enum.UI_2D;
            this.canvasNode.addChild(n);
            null == (t = this.gameUi) || t.placeBehindUi(n);
            n.addComponent(UITransform).setContentSize(64, 64);
            var r = n.addComponent(Sprite);
            r.sizeMode = Sprite.SizeMode.CUSTOM;
            r.spriteFrame = this.goldenCoinSpriteFrame;
            var a = n.addComponent(UIOpacity);
            a.opacity = 255;
            var o = this.worldToCanvasPoint(new Vec3(e.x, e.y, e.z)).clone();
            var s = o.clone().add3f(0, 140, 0);
            n.setPosition(o);
            this.goldenCoinIconNodes.add(n);
            tween(a)
                .to(
                    1,
                    {
                        opacity: 0
                    },
                    {
                        easing: 'quadIn'
                    }
                )
                .start();
            tween(n)
                .to(
                    1,
                    {
                        position: s
                    },
                    {
                        easing: 'quadOut'
                    }
                )
                .call(function () {
                    i.goldenCoinIconNodes.delete(n);
                    n.destroy();
                })
                .start();
        }
    }
    refundTemporaryGoldenCoins() {
        var e;
        if (!(this.temporaryGoldenCoins <= 0)) {
            var t = this.temporaryGoldenCoins;
            this.temporaryGoldenCoins = 0;
            this.saveService.addCoins(-t);
            null == (e = this.gameUi) || e.updateCoins(this.saveService.getState().coins);
        }
    }
    onLevelTargetDestroyed() {
        this.levelStateManager.onTargetDestroyed();
        var e = this.levelStateManager.progressPercentage;
        var t = Math.floor(e / 10);
        t <= this.lastTrackedLevelProgressBucket ||
            ((this.lastTrackedLevelProgressBucket = t),
            PS.track.levelProgress(this.currentLevelIndex, e, {
                durationSeconds: this.getLevelDurationSeconds()
            }));
    }
    getLevelDurationSeconds() {
        return Math.max(0, Math.floor((Date.now() - this.levelStartedAtMs) / 1e3));
    }
    evaluateStuckState(e) {
        var t = this;
        if (
            !this.isGameplayReady ||
            this.autoFinishActive ||
            null !== this.activeGameplayBooster ||
            this.isBoosterRewardPending ||
            null !== this.stuckWarningElapsed ||
            this.levelStateManager.isWin ||
            this.levelStateManager.isFailed ||
            this.isLevelTransitioning
        ) {
            this.stuckNoMoveElapsed = 0;
        } else {
            if (this.hasAvailablePlaceableMove()) {
                this.stuckNoMoveElapsed = 0;
            } else {
                this.stuckNoMoveElapsed += Math.max(0, e);
                if (this.stuckNoMoveElapsed >= 5) {
                    this.beginStuckWarning();
                } else {
                    if (
                        !(
                            this.bullets.length > 0 ||
                            this.pendingScissorsCuts.size > 0 ||
                            this.pendingHammerHits.size > 0 ||
                            this.pendingPropellerHits.size > 0 ||
                            this.pendingGeneratorCollapses.size > 0 ||
                            this.pendingKeyUnlocks.size > 0 ||
                            this.pendingPilotFlights.size > 0 ||
                            this.pendingDockJumps.size > 0 ||
                            this.activeQueueShifts.size > 0 ||
                            this.pendingBlasterDestructions.size > 0 ||
                            this.pendingSpecialBreaks.size > 0
                        )
                    ) {
                        var i = this.screenVisibleTargetables;
                        var n = [].concat(this.dockManager.occupied, this.pilotDockManager.occupied);
                        if (
                            n.some(function (e) {
                                var n;
                                return (
                                    e instanceof BlasterController &&
                                    e.bulletCount > 0 &&
                                    (!e.pilot ||
                                        !0 === (null == (n = t.pilotMechanics.get(e.id)) ? void 0 : n.canShoot)) &&
                                    i.some(function (t) {
                                        return e.canTarget(t);
                                    })
                                );
                            })
                        ) {
                            this.stuckNoMoveElapsed = 0;
                        } else {
                            this.refreshCameraVisibility(0, !0);
                            var r = this.screenVisibleTargetables;
                            (n.some(function (e) {
                                var i;
                                return (
                                    e instanceof BlasterController &&
                                    e.bulletCount > 0 &&
                                    (!e.pilot ||
                                        !0 === (null == (i = t.pilotMechanics.get(e.id)) ? void 0 : i.canShoot)) &&
                                    r.some(function (t) {
                                        return e.canTarget(t);
                                    })
                                );
                            }) ||
                                Array.from(this.scissorsMechanics.values()).some(function (e) {
                                    return 'utility-docked' === e.state && t.getGiftWrapperTargets().length > 0;
                                })) &&
                                (this.stuckNoMoveElapsed = 0);
                        }
                    }
                }
            }
        }
    }
    resetDockedBlasterAim(e) {
        var t = this;
        e.forEach(function (e) {
            if (e instanceof BlasterController && !t.destroyingBlasterIds.has(e.id)) {
                var i = t.blasterNodes.get(e.id);
                !i ||
                    t.pendingDockJumps.has(e.id) ||
                    t.mergingBlasterIds.has(e.id) ||
                    i.setRotationFromEuler(0, 180, 0);
            }
        });
    }
    beginStuckWarning() {
        var e;
        var t = this;
        null === this.stuckWarningElapsed &&
            ((this.stuckWarningElapsed = 0),
            (this.stuckNoMoveElapsed = 0),
            this.stuckWarningBlasterBases.clear(),
            [].concat(this.dockManager.occupied, this.pilotDockManager.occupied).forEach(function (e) {
                if (e instanceof BlasterController) {
                    var i = t.blasterNodes.get(e.id);
                    i && t.stuckWarningBlasterBases.set(e.id, i.eulerAngles.clone());
                }
            }),
            null == (e = this.gameUi) ||
                e.setDockSlotWarning(
                    0,
                    this.dockManager.occupied.map(function (e) {
                        return e.dockIndex;
                    })
                ));
    }
    cancelStuckWarning() {
        var e;
        var t = this;
        this.stuckNoMoveElapsed = 0;
        null !== this.stuckWarningElapsed &&
            ((this.stuckWarningElapsed = null),
            this.stuckWarningBlasterBases.forEach(function (e, i) {
                var n;
                null == (n = t.blasterNodes.get(i)) || n.setRotationFromEuler(e.x, e.y, e.z);
            }),
            this.stuckWarningBlasterBases.clear(),
            null == (e = this.gameUi) || e.setDockSlotWarning(null));
    }
    updateStuckWarning(e) {
        var t;
        var i = this;
        if (null !== this.stuckWarningElapsed) {
            this.stuckWarningElapsed += Math.max(0, e);
            var n = this.stuckWarningElapsed;
            var r = 18 * Math.sin(n * Math.PI * 2);
            this.stuckWarningBlasterBases.forEach(function (e, t) {
                var n = i.blasterNodes.get(t);
                n && n.setRotationFromEuler(e.x, e.y + r, e.z);
            });
            null == (t = this.gameUi) ||
                t.setDockSlotWarning(
                    n,
                    this.dockManager.occupied.map(function (e) {
                        return e.dockIndex;
                    })
                );
            n < 3 || (this.cancelStuckWarning(), this.finishStuckFailure());
        }
    }
    finishStuckFailure() {
        var e;
        var t;
        if (this.levelStateManager.markFailed()) {
            this.saveService.setLastResult('fail');
            gameAudio.playSfx('lose');
            this.setStatus('LEVEL ' + this.currentLevelIndex + ' FAILED');
            var i = this.saveService.getStaminaSnapshot();
            null == (e = this.gameUi) || e.setInfiniteStamina('infinite' === i.mode);
            var n = null == (t = this.gameUi) ? void 0 : t.showStuck();
            this.levelLoseTracked ||
                ((this.levelLoseTracked = !0),
                PS.track.levelLose(this.currentLevelIndex, {
                    progress: this.levelStateManager.progressPercentage,
                    durationSeconds: this.getLevelDurationSeconds(),
                    reviveCount: this.levelReviveCount,
                    isReviveShow: 'revive' === n
                }),
                'failed' === n && this.refundTemporaryGoldenCoins());
            if ('revive' === n) {
                var r = this.levelEntryStaminaReceipts.get(this.levelEntrySequence);
                var a = i.current;
                var o = r && !r.charged ? this.saveService.consumeStamina() : a;
                this.pendingFailureStamina = {
                    before: null != r && r.charged ? r.staminaBefore : a,
                    after: o
                };
            } else {
                var s;
                null == (s = this.gameUi) || s.updateStamina(i.current);
            }
        }
    }
    spawnVoxelFragments(e, t, i, n) {
        var r;
        var a;
        void 0 === i && (i = 4);
        void 0 === n && (n = !1);
        n && this.spawnVoxelFogBurst(e);
        var o = getUnityVoxelColor(t);
        var s = Math.max(0, Math.floor(i));
        var l = e.clone();
        var u = new Vec3(0, 0, -1);
        this.camera && (u.set(this.camera.node.worldPosition).subtract(e), u.lengthSqr() > 1e-6 && u.normalize());
        l.add(u.clone().multiplyScalar(1));
        for (
            var c = 'rotate-object' === this.firstLevelTutorialStep ? Ji : Layers.Enum.DEFAULT,
                h =
                    null != (r = null == (a = this.currentObjectRoot) ? void 0 : a.worldScale.x)
                        ? r
                        : levelObjectScale().x,
                p = 0;
            p < s;
            p += 1
        ) {
            for (; this.voxelFragments.length >= 128; ) {
                this.recycleOldestVoxelFragment();
            }
            var f = this.acquireVoxelFragmentNode();
            f.setWorldPosition(l);
            var m = h * (0.1 + 0.4 * Math.random());
            f.setScale(m, m, m);
            this.applyLayer(f, c);
            this.applyVoxelMaterialColor(f, o, t);
            var g = Math.random() * Math.PI * 2;
            var v = 0.65 + 1.15 * Math.random();
            var y = new Vec3(Math.cos(g) * v, -(0.7 + 1.4 * Math.random()), Math.sin(g) * v);
            this.enforceVoxelFragmentCameraVelocity(y, u);
            this.voxelFragments.push({
                node: f,
                position: l.clone(),
                trailPoints: [
                    {
                        worldPosition: l.clone(),
                        time: 0
                    }
                ],
                spawnOrder: this.voxelFragmentSpawnOrder,
                cameraDirection: u.clone(),
                rotation: new Vec3(),
                scale: new Vec3(m, m, m),
                velocity: y,
                angularVelocity: new Vec3(
                    180 + 420 * Math.random(),
                    180 + 420 * Math.random(),
                    180 + 420 * Math.random()
                ),
                elapsed: 0,
                lifetime: 0.3 + 0.2 * Math.random()
            });
            this.voxelFragmentSpawnOrder += 1;
        }
    }
    enforceVoxelFragmentCameraVelocity(e, t) {
        var i = Vec3.dot(e, t);
        if (!(i >= 1)) {
            var n = 1 - i;
            e.add3f(t.x * n, t.y * n, t.z * n);
        }
    }
    spawnVoxelFogBurst(e) {
        this.voxelFogBursts.length >= 12 && this.voxelFogBursts.shift();
        this.voxelFogBursts.push({
            worldPosition: e.clone(),
            elapsed: 0
        });
    }
    acquireVoxelFragmentNode() {
        var e;
        var t =
            null != (e = this.voxelFragmentNodePool.pop())
                ? e
                : this.instantiateGameplayPrefab('voxel', 'VoxelFragment');
        t.parent !== this.node && ((t.active = !1), this.node.addChild(t));
        t.name = 'VoxelFragment';
        t.active = !0;
        t.layer = Layers.Enum.DEFAULT;
        t.setRotationFromEuler(0, 0, 0);
        this.applyLayer(t, Layers.Enum.DEFAULT);
        return t;
    }
    recycleVoxelFragmentNode(e) {
        e.active = !1;
        this.applyLayer(e, Layers.Enum.DEFAULT);
        this.voxelFragmentNodePool.length < 256 ? this.voxelFragmentNodePool.push(e) : e.destroy();
    }
    recycleVoxelFragment(e) {
        e.trailPoints.length = 0;
        this.recycleVoxelFragmentNode(e.node);
    }
    recycleOldestVoxelFragment() {
        if (0 !== this.voxelFragments.length) {
            for (var e = 0, t = 1; t < this.voxelFragments.length; t += 1) {
                this.voxelFragments[t].spawnOrder < this.voxelFragments[e].spawnOrder && (e = t);
            }
            var i = this.voxelFragments.splice(e, 1)[0];
            this.recycleVoxelFragment(i);
        }
    }
    updateVoxelFragments(e) {
        for (var t = Math.max(0, e), i = this.voxelFragments.length - 1; i >= 0; i -= 1) {
            var n = this.voxelFragments[i];
            n.elapsed += t;
            if (n.elapsed >= n.lifetime) {
                this.recycleVoxelFragment(n);
                var r = this.voxelFragments.pop();
                r && i < this.voxelFragments.length && (this.voxelFragments[i] = r);
            } else {
                n.velocity.y -= 3.8 * t;
                this.enforceVoxelFragmentCameraVelocity(n.velocity, n.cameraDirection);
                n.position.add3f(n.velocity.x * t, n.velocity.y * t, n.velocity.z * t);
                n.rotation.add3f(n.angularVelocity.x * t, n.angularVelocity.y * t, n.angularVelocity.z * t);
                var a = n.trailPoints[n.trailPoints.length - 1];
                for (
                    Vec3.squaredDistance(a.worldPosition, n.position) >= 0.0006250000000000001 &&
                    n.trailPoints.push({
                        worldPosition: n.position.clone(),
                        time: n.elapsed
                    });
                    n.trailPoints.length > 1 && n.elapsed - n.trailPoints[0].time > 0.14;
                ) {
                    n.trailPoints.shift();
                }
                n.node.setRTS(n.rotation, n.position, n.scale);
            }
        }
    }
    drawBulletEffects(e, t) {
        if (this.bulletEffectGraphics && this.camera && this.canvasNode) {
            var i = this.bulletEffectGraphics;
            if (
                this.bullets.length > 0 ||
                this.voxelFragments.length > 0 ||
                this.landingSmokeParticles.length > 0 ||
                this.bulletImpacts.length > 0 ||
                this.voxelFogBursts.length > 0 ||
                this.megaMergeFlashes.length > 0
            ) {
                this.bulletEffectsDrawn = !0;
                i.clear();
                var n = t ? tr() : 0;
                this.drawVoxelFragmentTrails(i);
                this.finishPerformanceHotspotSample(6, n, t);
                n = t ? tr() : 0;
                for (var r = this.landingSmokeParticles.length - 1; r >= 0; r -= 1) {
                    var a = this.landingSmokeParticles[r];
                    a.elapsed += Math.max(0, e);
                    if (a.elapsed >= 0.42) {
                        this.landingSmokeParticles.splice(r, 1);
                    } else {
                        var o = a.elapsed / 0.42;
                        var s = Yn(o);
                        var l = Math.pow(1 - o, 1.5);
                        var u = this.worldToCanvasPoint(a.worldPosition);
                        this.landingSmokeColor.a = Math.round(125 * l);
                        i.fillColor = this.landingSmokeColor;
                        for (var c = 0; c < 9; c += 1) {
                            var h = a.phase + (c * Math.PI * 2) / 9;
                            var d = s * (52 + (c % 3) * 11);
                            var p = 13 + o * (16 + (c % 2) * 6);
                            i.circle(u.x + Math.cos(h) * d, u.y + Math.sin(h) * d * 0.32 + 6 * o, p);
                            i.fill();
                        }
                    }
                }
                this.finishPerformanceHotspotSample(20, n, t);
                this.finishPerformanceHotspotSample(8, n, t);
                var f = (n = t ? tr() : 0);
                this.projectBulletCanvasPositions();
                this.drawBulletTrails(i);
                this.finishPerformanceHotspotSample(17, f, t);
                f = t ? tr() : 0;
                this.drawBulletBodies(i);
                this.finishPerformanceHotspotSample(18, f, t);
                this.finishPerformanceHotspotSample(7, n, t);
                for (var m = (n = t ? tr() : 0), g = this.bulletImpacts.length - 1; g >= 0; g -= 1) {
                    var v = this.bulletImpacts[g];
                    v.elapsed += Math.max(0, e);
                    if (v.elapsed >= 0.24) {
                        this.bulletImpacts.splice(g, 1);
                    } else {
                        var y = v.elapsed / 0.24;
                        var b = this.worldToCanvasPoint(v.worldPosition);
                        this.bulletImpactColor.a = Math.round(42 * (1 - y));
                        i.fillColor = this.bulletImpactColor;
                        Un(i, b.x, b.y, 10 + 28 * y);
                    }
                }
                for (var S = this.voxelFogBursts.length - 1; S >= 0; S -= 1) {
                    var w = this.voxelFogBursts[S];
                    w.elapsed += Math.max(0, e);
                    if (w.elapsed >= 0.3) {
                        this.voxelFogBursts.splice(S, 1);
                    } else {
                        var P = w.elapsed / 0.3;
                        var C = this.worldToCanvasPoint(w.worldPosition);
                        this.voxelFogBurstColor.a = Math.round(160 * Math.pow(1 - P, 1.25));
                        i.fillColor = this.voxelFogBurstColor;
                        i.circle(C.x, C.y, 18 + 60 * Yn(P));
                        i.fill();
                    }
                }
                this.finishPerformanceHotspotSample(21, m, t);
                m = t ? tr() : 0;
                for (var k = this.megaMergeFlashes.length - 1; k >= 0; k -= 1) {
                    var x = this.megaMergeFlashes[k];
                    x.elapsed += Math.max(0, e);
                    if (x.elapsed >= 0.27) {
                        this.megaMergeFlashes.splice(k, 1);
                    } else {
                        var M = x.elapsed / 0.27;
                        var R = Math.pow(1 - M, 1.35);
                        var T = this.worldToCanvasPoint(x.worldPosition);
                        var B = (10 + 54 * Yn(M)) * R;
                        i.lineWidth = 3 + 3 * R;
                        this.megaMergeStrokeColor.a = Math.round(220 * R);
                        i.strokeColor = this.megaMergeStrokeColor;
                        for (var I = 0; I < 8; I += 1) {
                            var L = x.phase + (I * Math.PI * 2) / 8;
                            i.moveTo(T.x, T.y);
                            i.lineTo(T.x + Math.cos(L) * B, T.y + Math.sin(L) * B * 0.72);
                            i.stroke();
                        }
                        this.megaMergeCoreColor.a = Math.round(245 * R);
                        i.fillColor = this.megaMergeCoreColor;
                        i.circle(T.x, T.y, 7 + 14 * R);
                        i.fill();
                        this.megaMergeStarColor.a = Math.round(220 * R);
                        i.fillColor = this.megaMergeStarColor;
                        On(i, T.x, T.y, 10 + 14 * R, x.phase);
                    }
                }
                this.finishPerformanceHotspotSample(23, m, t);
                this.finishPerformanceHotspotSample(8, n, t);
            } else {
                this.bulletEffectsDrawn && (i.clear(), (this.bulletEffectsDrawn = !1));
            }
        }
    }
    drawBulletTrails(e) {
        e.fillColor = this.bulletTrailColor;
        for (var t, i = createForOfIteratorHelperLoose(this.bullets); !(t = i()).done; ) {
            var n = t.value;
            if (!(n.trailPoints.length - 1 < 1)) {
                var r = this.worldToCanvasPoint(n.trailPoints[0].worldPosition);
                Hn(e, r.x, r.y, n.canvasX, n.canvasY, 15);
            }
        }
    }
    projectBulletCanvasPositions() {
        for (var e, t = createForOfIteratorHelperLoose(this.bullets); !(e = t()).done; ) {
            var i = e.value;
            var n = this.worldToCanvasPoint(i.from);
            i.canvasX = n.x;
            i.canvasY = n.y;
        }
    }
    drawBulletBodies(e) {
        if (0 !== this.bullets.length) {
            for (var t, i = createForOfIteratorHelperLoose(this.bullets); !(t = i()).done; ) {
                var n = t.value;
                e.fillColor = this.bulletBodyColor;
                Un(e, n.canvasX, n.canvasY, 15);
            }
        }
    }
    drawVoxelFragmentTrails(e) {
        e.fillColor = this.voxelFragmentTrailColor;
        for (var t, i = createForOfIteratorHelperLoose(this.voxelFragments); !(t = i()).done; ) {
            var n = t.value;
            if (!(n.trailPoints.length < 2)) {
                var r = this.worldToCanvasPoint(n.trailPoints[0].worldPosition);
                var a = r.x;
                var o = r.y;
                var s = this.worldToCanvasPoint(n.position);
                Hn(e, a, o, s.x, s.y, 10);
            }
        }
    }
    worldToCanvasPoint(e) {
        var t = this.camera.worldToScreen(e, this.bulletEffectScreenPoint);
        var i = this.uiCamera.screenToWorld(t, this.bulletEffectUiWorldPoint);
        return this.bulletEffectTransform.convertToNodeSpaceAR(i, this.bulletEffectCanvasPoint);
    }
    destroyExhaustedBlaster(e) {
        var t = this;
        var i = e.isConnected ? [].concat(e.connectedGroup) : [e];
        if (
            !i.some(function (e) {
                return !e.isExhausted;
            })
        ) {
            var n = i
                .map(function (e) {
                    return e.id;
                })
                .sort()
                .join('|');
            if (!this.pendingBlasterDestructions.has(n)) {
                var r = this.pilotMechanics.has(e.id) ? this.pilotDockManager : this.dockManager;
                i.forEach(function (e) {
                    t.dockedBlasterShotTimers.delete(e.id);
                    t.blasterMorphAnimationElapsed.delete(e.id);
                    t.destroyingBlasterIds.add(e.id);
                });
                this.pendingBlasterDestructions.set(n, {
                    releaseBlaster: e,
                    members: i,
                    dock: r,
                    delay: 0,
                    elapsed: 0,
                    nodeScales: new Map(
                        i.map(function (e) {
                            var i;
                            var n;
                            return [
                                e.id,
                                null != (i = null == (n = t.blasterNodes.get(e.id)) ? void 0 : n.scale.clone())
                                    ? i
                                    : Vec3.ONE.clone()
                            ];
                        })
                    ),
                    nodePositions: new Map(
                        i.map(function (e) {
                            var i;
                            var n;
                            return [
                                e.id,
                                null != (i = null == (n = t.blasterNodes.get(e.id)) ? void 0 : n.position.clone())
                                    ? i
                                    : Vec3.ZERO.clone()
                            ];
                        })
                    ),
                    nodeRotations: new Map(
                        i.map(function (e) {
                            var i;
                            var n;
                            return [
                                e.id,
                                null != (i = null == (n = t.blasterNodes.get(e.id)) ? void 0 : n.rotation.clone())
                                    ? i
                                    : Quat.IDENTITY.clone()
                            ];
                        })
                    ),
                    rotationAxes: new Map(
                        i.map(function (e) {
                            var i = t.blasterNodes.get(e.id);
                            return [e.id, i ? t.getBlasterRotationAxis(i) : Vec3.UP.clone()];
                        })
                    ),
                    rotationCenters: new Map(
                        i.map(function (e) {
                            var i = t.blasterNodes.get(e.id);
                            return [e.id, i ? t.getBlasterRotationCenter(i) : Vec3.ZERO.clone()];
                        })
                    ),
                    worldPositions: new Map(
                        i.map(function (e) {
                            var i;
                            var n;
                            return [
                                e.id,
                                null != (i = null == (n = t.blasterNodes.get(e.id)) ? void 0 : n.worldPosition.clone())
                                    ? i
                                    : Vec3.ZERO.clone()
                            ];
                        })
                    ),
                    labelScales: new Map(
                        i.map(function (e) {
                            var i;
                            var n;
                            return [
                                e.id,
                                null != (i = null == (n = t.blasterLabelNodes.get(e.id)) ? void 0 : n.scale.clone())
                                    ? i
                                    : Vec3.ONE.clone()
                            ];
                        })
                    ),
                    disappearEffectPlayed: !1
                });
            }
        }
    }
    beginReviveBlasterDestruction(e) {
        var t = this;
        var i = e.filter(function (e) {
            return e instanceof BlasterController;
        });
        if (0 !== i.length) {
            var n =
                'revive:' +
                i
                    .map(function (e) {
                        return e.id;
                    })
                    .sort()
                    .join('|');
            i.forEach(function (e) {
                t.destroyingBlasterIds.add(e.id);
            });
            this.pendingBlasterDestructions.set(n, {
                releaseBlaster: i[0],
                members: i,
                dock: this.dockManager,
                delay: 0.5,
                elapsed: 0,
                nodeScales: new Map(
                    i.map(function (e) {
                        var i;
                        var n;
                        return [
                            e.id,
                            null != (i = null == (n = t.blasterNodes.get(e.id)) ? void 0 : n.scale.clone())
                                ? i
                                : Vec3.ONE.clone()
                        ];
                    })
                ),
                nodePositions: new Map(
                    i.map(function (e) {
                        var i;
                        var n;
                        return [
                            e.id,
                            null != (i = null == (n = t.blasterNodes.get(e.id)) ? void 0 : n.position.clone())
                                ? i
                                : Vec3.ZERO.clone()
                        ];
                    })
                ),
                nodeRotations: new Map(
                    i.map(function (e) {
                        var i;
                        var n;
                        return [
                            e.id,
                            null != (i = null == (n = t.blasterNodes.get(e.id)) ? void 0 : n.rotation.clone())
                                ? i
                                : Quat.IDENTITY.clone()
                        ];
                    })
                ),
                rotationAxes: new Map(
                    i.map(function (e) {
                        var i = t.blasterNodes.get(e.id);
                        return [e.id, i ? t.getBlasterRotationAxis(i) : Vec3.UP.clone()];
                    })
                ),
                rotationCenters: new Map(
                    i.map(function (e) {
                        var i = t.blasterNodes.get(e.id);
                        return [e.id, i ? t.getBlasterRotationCenter(i) : Vec3.ZERO.clone()];
                    })
                ),
                worldPositions: new Map(
                    i.map(function (e) {
                        var i;
                        var n;
                        return [
                            e.id,
                            null != (i = null == (n = t.blasterNodes.get(e.id)) ? void 0 : n.worldPosition.clone())
                                ? i
                                : Vec3.ZERO.clone()
                        ];
                    })
                ),
                labelScales: new Map(
                    i.map(function (e) {
                        var i;
                        var n;
                        return [
                            e.id,
                            null != (i = null == (n = t.blasterLabelNodes.get(e.id)) ? void 0 : n.scale.clone())
                                ? i
                                : Vec3.ONE.clone()
                        ];
                    })
                ),
                disappearEffectPlayed: !1
            });
        }
    }
    updateBlasterDestructionAnimations(e) {
        var t = this;
        var i = Math.max(0, e);
        this.pendingBlasterDestructions.forEach(function (e, n) {
            e.elapsed = Math.min(e.delay + BLASTER_DESTRUCTION_DURATION_SECONDS, e.elapsed + i);
            if (!(e.elapsed < e.delay)) {
                var r = e.elapsed - e.delay;
                var a = sampleBlasterDestructionScale(r);
                var o = 0.72 * sampleBlasterDestructionJump(r);
                var s = 360 * sampleBlasterDestructionRotation(r);
                e.members.forEach(function (i) {
                    var n;
                    var r;
                    var l;
                    var u;
                    var c;
                    var h;
                    var p;
                    var m = t.blasterNodes.get(i.id);
                    var g = null != (n = e.nodeScales.get(i.id)) ? n : Vec3.ONE;
                    var v = g.clone().multiplyScalar(a);
                    null == m || m.setScale(v);
                    var y = null != (r = e.nodePositions.get(i.id)) ? r : Vec3.ZERO;
                    var b = Quat.fromAxisAngle(
                        new Quat(),
                        null != (l = e.rotationAxes.get(i.id)) ? l : Vec3.UP,
                        (-s * Math.PI) / 180
                    );
                    var S = Quat.multiply(new Quat(), b, null != (u = e.nodeRotations.get(i.id)) ? u : Quat.IDENTITY);
                    var w = null != (c = e.rotationCenters.get(i.id)) ? c : Vec3.ZERO;
                    var P = Vec3.transformQuat(
                        new Vec3(),
                        qn(w, g),
                        null != (h = e.nodeRotations.get(i.id)) ? h : Quat.IDENTITY
                    );
                    var C = Vec3.transformQuat(new Vec3(), qn(w, v), S);
                    null == m || m.setPosition(y.x + P.x - C.x, y.y + o + P.y - C.y, y.z + P.z - C.z);
                    null == m || m.setRotation(S);
                    var k = t.blasterLabelNodes.get(i.id);
                    var x = null != (p = e.labelScales.get(i.id)) ? p : Vec3.ONE;
                    null == k || k.setScale(x.clone().multiplyScalar(a));
                });
                !e.disappearEffectPlayed &&
                    r >= BLASTER_DESTRUCTION_PARTICLE_SECONDS &&
                    ((e.disappearEffectPlayed = !0),
                    e.members.forEach(function (i) {
                        var n = e.worldPositions.get(i.id);
                        n &&
                            t.bulletEffectGraphics &&
                            t.bulletEffectTransform &&
                            t.camera &&
                            t.uiCamera &&
                            t.blasterDisappearSpine.playOnce(t.bulletEffectGraphics.node, {
                                position: t.worldToCanvasPoint(n),
                                scale: 0.825,
                                width: 684,
                                height: 244
                            });
                    }));
                r < BLASTER_DESTRUCTION_DURATION_SECONDS ||
                    (gameAudio.playSfx('solve'),
                    e.dock.release(e.releaseBlaster),
                    e.members.forEach(function (e) {
                        var i;
                        null == (i = t.pilotMechanics.get(e.id)) || i.destroy();
                        t.pendingDockJumps.delete(e.id);
                        t.destroyingBlasterIds.delete(e.id);
                        t.removePlaceableVisual(e.id);
                    }),
                    t.pendingBlasterDestructions.delete(n));
            }
        });
    }
    getBlasterRotationCenter(e) {
        var t = new Vec3(Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY);
        var i = new Vec3(Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY);
        var n = !1;
        e.getComponentsInChildren(MeshRenderer).forEach(function (e) {
            var r;
            var a = null == (r = e.model) ? void 0 : r.worldBounds;
            a &&
                ((n = !0),
                (t.x = Math.min(t.x, a.center.x - a.halfExtents.x)),
                (t.y = Math.min(t.y, a.center.y - a.halfExtents.y)),
                (t.z = Math.min(t.z, a.center.z - a.halfExtents.z)),
                (i.x = Math.max(i.x, a.center.x + a.halfExtents.x)),
                (i.y = Math.max(i.y, a.center.y + a.halfExtents.y)),
                (i.z = Math.max(i.z, a.center.z + a.halfExtents.z)));
        });
        if (!n) {
            return new Vec3(0, 0.31, 0.07);
        }
        var r = Vec3.lerp(new Vec3(), t, i, 0.5);
        return e.inverseTransformPoint(new Vec3(), r);
    }
    getBlasterRotationAxis(e) {
        var t;
        var i = Vec3.UP.clone();
        var n = null == (t = e.parent) ? void 0 : t.worldRotation;
        if (!n) {
            return i.normalize();
        }
        var r = Quat.conjugate(new Quat(), n);
        return Vec3.transformQuat(i, i, r).normalize();
    }
    incrementInFlightBulletCount(e) {
        this.inFlightBulletCounts.set(e, this.getInFlightBulletCount(e) + 1);
    }
    decrementInFlightBulletCount(e) {
        var t = Math.max(0, this.getInFlightBulletCount(e) - 1);
        0 !== t ? this.inFlightBulletCounts.set(e, t) : this.inFlightBulletCounts.delete(e);
    }
    getInFlightBulletCount(e) {
        var t;
        return null != (t = this.inFlightBulletCounts.get(e)) ? t : 0;
    }
    clearGameplayNodes() {
        var e;
        var t;
        var i;
        var n;
        var r = this;
        this.blasterDisappearSpine.stopAll();
        this.iceBreakSpine.stopAll();
        this.isQueueEntrancePlaying = !1;
        this.isVoxelEntrancePlaying = !1;
        this.pendingDifficultySurge = !1;
        this.firstLevelTutorialStep = 'inactive';
        this.firstLevelTutorialTargetBlasterId = null;
        null == (e = this.gameUi) || e.hideFirstLevelTutorial();
        null == (t = this.gameUi) || t.hideMegaMergeGuide();
        this.rotateHintElapsed = 0;
        this.rotateHintCooldown = 0;
        this.rotateHintVisible = !1;
        null == (i = this.gameUi) || i.hideRotateHint();
        this.stopVacuumBoosterEffect(!0);
        this.stopMagnetBlasterBreathing();
        this.stopMagnetCameraAnimation(!0);
        this.restoreBlasterLabelsAfterPropPurchase();
        this.hideGameplayGuideHighlight();
        this.cancelStuckWarning();
        this.stuckNoMoveElapsed = 0;
        this.activeQueueShifts.forEach(function (e) {
            return e.tween.stop();
        });
        this.activeQueueShifts.clear();
        this.pendingBlasterRevealEffects.clear();
        this.activeUtilityKeyShifts.forEach(function (e) {
            return e.tween.stop();
        });
        this.activeUtilityKeyShifts.clear();
        this.blockedBlasterShakes.forEach(function (e) {
            return e.stop();
        });
        this.blockedBlasterShakes.clear();
        this.swayingClickableBlasterIds.clear();
        this.clickableBlasterJellyElapsed = 0;
        for (var a = 0, o = Array.from(this.targetNodes.entries()); a < o.length; a++) {
            var s = o[a];
            var l = s[0];
            var u = s[1];
            var c = this.objectManager.getTargetable(l);
            'Voxel' === (null == c ? void 0 : c.kind) ? this.recycleVoxelTargetNode(l, u) : u.destroy();
        }
        this.flushDirtyVoxelBatchGroups();
        for (var h = 0, d = Array.from(this.voxelBatchGroups.entries()); h < d.length; h++) {
            var p = d[h];
            var f = p[0];
            var m = p[1];
            this.destroyVoxelBatchGroup(f, m);
        }
        this.voxelBatchGroups.clear();
        this.voxelBatchGroupKeyByTargetId.clear();
        this.voxelRotationsByTargetId.clear();
        this.dirtyVoxelBatchGroupKeys.clear();
        for (var g = 0, v = Array.from(this.wallBatchGroups.entries()); g < v.length; g++) {
            var y = v[g];
            var b = y[0];
            var S = y[1];
            this.destroyWallBatchGroup(b, S);
        }
        this.wallBatchGroups.clear();
        this.wallBatchGroupKeyByWallId.clear();
        this.wallRotationsByWallId.clear();
        this.blasterNodes.forEach(function (e) {
            return e.destroy();
        });
        this.blasterLabelNodes.forEach(function (e) {
            return e.destroy();
        });
        this.blasterShadowNodes.forEach(function (e) {
            return e.destroy();
        });
        this.bullets.forEach(function (e) {
            return r.recycleBulletNode(e.node);
        });
        this.dockSlotNodes.forEach(function (e) {
            return e.destroy();
        });
        this.pilotDockSlotNodes.forEach(function (e) {
            return e.destroy();
        });
        this.blockerNodes.forEach(function (e) {
            return e.destroy();
        });
        this.worldLabelViews.forEach(function (e) {
            return e.node.destroy();
        });
        this.targetNodes.clear();
        this.blasterNodes.clear();
        this.blasterVisualKeys.clear();
        this.blasterHiddenStates.clear();
        this.blasterLabelNodes.clear();
        this.blasterShadowNodes.clear();
        this.dockSlotNodes.clear();
        this.pilotDockSlotNodes.clear();
        this.blockerNodes.clear();
        this.worldLabelViews.clear();
        this.worldLabelOcclusionElapsed = 0.1;
        this.largeCubeOwnerVisibilityCache.clear();
        this.worldLabelOcclusionCache.clear();
        this.dockedBlasterShotTimers.clear();
        this.scissorsMechanics.clear();
        this.generatorMechanics.clear();
        this.hammerMechanics.clear();
        this.propellerMechanics.clear();
        this.pilotMechanics.clear();
        this.pendingScissorsCuts.clear();
        this.pendingHammerHits.clear();
        this.pendingPropellerHits.clear();
        this.pendingGeneratorCollapses.clear();
        this.pendingGeneratorExposes.clear();
        this.generatorExposedIds.clear();
        this.generatorExposedVisualKeys.clear();
        this.generatorExposedModelNodes.clear();
        this.pendingKeyUnlocks.clear();
        this.handledKeyUnlocks.clear();
        this.pendingPilotFlights.clear();
        this.pendingDockJumps.clear();
        this.pendingBlasterDestructions.clear();
        this.destroyingBlasterIds.clear();
        this.pendingMegaMerge = null;
        this.mergingBlasterIds.clear();
        this.megaBlasterSequence = 0;
        this.pendingSpecialBreaks.clear();
        this.specialVisualMetrics.clear();
        this.pendingSpecialHitPulses.clear();
        this.colorBoxPlankLayouts.clear();
        this.colorBoxStartedPlankCounts.clear();
        this.pendingColorBoxPlankBreaks.clear();
        this.largeCubeMaterialStates.forEach(function (e) {
            return e.material.destroy();
        });
        this.largeCubeMaterialStates.clear();
        this.largeCubeMaterialsNeedSync = !1;
        this.inFlightBulletCounts.clear();
        this.reviveCompensationBlasters = [];
        this.reviveCompensationGridRevision = -1;
        this.blasterMorphAnimationElapsed.clear();
        this.screenVisibleTargetables = [];
        this.screenVisibleCellKeys.clear();
        this.cameraVisibleTargetIds.clear();
        this.relationshipVisuals.forEach(function (e) {
            isValid(e.root, !0) && e.root.destroy();
        });
        this.relationshipVisuals.clear();
        this.pilotDockManager.clear();
        this.bullets.length = 0;
        this.bulletImpacts.length = 0;
        this.voxelFogBursts.length = 0;
        this.goldenCoinIconNodes.forEach(function (e: any) {
            return e.destroy();
        });
        this.goldenCoinIconNodes.clear();
        this.megaMergeFlashes.length = 0;
        this.clearMegaMergeSpineEffects();
        this.landingSmokeParticles.length = 0;
        this.voxelFragments.forEach(function (e) {
            return r.recycleVoxelFragment(e);
        });
        this.voxelFragments.length = 0;
        null == (n = this.bulletEffectGraphics) || n.clear();
        this.bulletEffectsDrawn = !1;
        this.objectRoot = null;
        this.currentObjectRoot = null;
        this.isObjectDragging = !1;
        this.objectDragDistancePixels = 0;
        this.pendingObjectDragDeltaX = 0;
        this.pendingObjectDragDeltaY = 0;
        this.queueColumnCount = 0;
        this.utilityRetryElapsed = 0;
        this.cameraVisibilityElapsed = 0;
        this.targetVisibilityElapsed = 0;
        var w = new Set([].concat(this.bulletNodePool, this.voxelFragmentNodePool));
        this.node.children.slice().forEach(function (e) {
            isValid(e, !0) && !w.has(e) && e.destroy();
        });
    }
    destroyVoxelNodePool() {
        this.voxelNodePool.forEach(function (e) {
            isValid(e, !0) && e.destroy();
        });
        this.voxelNodePool.length = 0;
    }
    destroyPooledEffectNodes() {
        this.bulletNodePool.forEach(function (e) {
            return e.destroy();
        });
        this.bulletNodePool.length = 0;
        this.voxelFragmentNodePool.forEach(function (e) {
            return e.destroy();
        });
        this.voxelFragmentNodePool.length = 0;
        this.voxelBreakVisualPool.forEach(function (e) {
            return e.destroy();
        });
        this.voxelBreakVisualPool.length = 0;
    }
    setStatus(e) {
        this.statusMessage = e;
    }
    registerBrowserDebugProbe(...args: any[]) {}
    unregisterBrowserDebugProbe() {
        var e = 'undefined' != typeof window ? window : globalThis;
        e.__cubelandDebug === this.browserDebugProbe && delete e.__cubelandDebug;
        this.browserDebugProbe = null;
    }
    createDebugSnapshot() {
        var e;
        var t;
        var i;
        var n;
        var r;
        var a = this;
        var o = null != (e = null == (t = this.camera) ? void 0 : t.node) ? e : null;
        var s = this.objectManager.targetables.filter(function (e) {
            return 'Voxel' === e.kind;
        });
        var l = Array.from(this.targetNodes.entries()).filter(function (e) {
            var t;
            var i = e[0];
            return 'Voxel' === (null == (t = a.objectManager.getTargetable(i)) ? void 0 : t.kind);
        });
        var u = s.length;
        var c = s.filter(function (e) {
            return e.visible && !e.visuallyDestroyed;
        }).length;
        var h = l.length;
        var d = l.filter(function (e) {
            return e[1].active;
        }).length;
        var p = this.voxelNodePool.length;
        return {
            runtimeRevision: 'mechanics-v11-2026-07-15',
            levelResourcePath: this.levelResourcePath,
            sceneName: null != (i = null == (n = this.node.scene) ? void 0 : n.name) ? i : null,
            status: this.statusMessage,
            queueColumnCount: this.queueColumnCount,
            isWin: this.levelStateManager.isWin,
            isFailed: this.levelStateManager.isFailed,
            remainingTargetables: this.levelStateManager.remainingTargetables,
            visibleTargetsByColor: this.createDebugVisibleTargetCounts(),
            dockedBlasters: this.createDebugDockedBlasters(),
            specialObjects: this.createDebugSpecialObjects(),
            frontPlaceables: this.placeableManager.getFrontPlaceables().map(function (e) {
                return {
                    id: e.id,
                    column: e.column,
                    row: e.row,
                    state: e.state,
                    type: e.type
                };
            }),
            pendingMechanics: {
                scissors: this.pendingScissorsCuts.size,
                hammer: this.pendingHammerHits.size,
                propeller: this.pendingPropellerHits.size,
                generatorCollapse: this.pendingGeneratorCollapses.size,
                generatorExpose: this.pendingGeneratorExposes.size,
                keyUnlock: this.pendingKeyUnlocks.size,
                pilotFlight: this.pendingPilotFlights.size,
                specialBreak: this.pendingSpecialBreaks.size
            },
            objectRootRotation: this.objectRoot
                ? ((r = this.objectRoot.rotation),
                  {
                      x: r.x,
                      y: r.y,
                      z: r.z,
                      w: r.w
                  })
                : null,
            nodeCounts: {
                rootChildren: this.node.children.length,
                targets: this.targetNodes.size,
                activeTargets: Array.from(this.targetNodes.values()).filter(function (e) {
                    return e.active;
                }).length,
                blasters: this.blasterNodes.size,
                dockSlots: this.dockSlotNodes.size,
                bullets: this.bullets.length,
                gameplayPrefabs: this.gameplayPrefabs.size
            },
            voxelMetrics: {
                logicalVoxelCount: u,
                exposedVoxelCount: c,
                materializedVoxelCount: h,
                activeVoxelCount: d,
                pooledVoxelCount: p,
                levelCreateDurationMs: this.levelCreateDurationMs,
                lastExposureDeltaCount: this.lastExposureDeltaCount
            },
            camera:
                this.camera && o
                    ? {
                          name: o.name,
                          position: $n(o.worldPosition),
                          euler: $n(o.eulerAngles),
                          projection: this.camera.projection,
                          fov: this.camera.fov,
                          orthoHeight: this.camera.orthoHeight,
                          visibility: this.camera.visibility
                      }
                    : null,
            samplePoints: this.createDebugSamplePoints()
        };
    }
    createDebugVisibleTargetCounts() {
        var e = {};
        this.screenVisibleTargetables.forEach(function (t) {
            var i;
            var n;
            var r = null != (i = ColorType[t.colorType]) ? i : String(t.colorType);
            e[r] = (null != (n = e[r]) ? n : 0) + 1;
        });
        return e;
    }
    createDebugDockedBlasters() {
        var e = this;
        var t = this.screenVisibleTargetables;
        return []
            .concat(this.dockManager.occupied, this.pilotDockManager.occupied)
            .filter(function (e) {
                return e instanceof BlasterController;
            })
            .map(function (i) {
                var n;
                var r;
                var a;
                return {
                    id: i.id,
                    color: null != (n = ColorType[i.color]) ? n : String(i.color),
                    bulletCount: i.bulletCount,
                    hidden: i.hidden,
                    matchingTargetCount: t.filter(function (e) {
                        return i.canTarget(e);
                    }).length,
                    inFlightBulletCount: e.getInFlightBulletCount(i.id),
                    pilotState: null != (r = null == (a = e.pilotMechanics.get(i.id)) ? void 0 : a.state) ? r : null
                };
            });
    }
    createDebugSamplePoints() {
        var e;
        var t;
        var i = this;
        var n = {
            objectRoot: this.objectRoot,
            dockCenter: null != (e = this.dockSlotNodes.get(2)) ? e : null,
            firstBlaster: null != (t = this.blasterNodes.values().next().value) ? t : null
        };
        var r = {};
        Object.entries(n).forEach(function (e) {
            var t;
            var n = e[0];
            var a = e[1];
            r[n] = i.createDebugSamplePoint(null != (t = null == a ? void 0 : a.worldPosition) ? t : null);
        });
        return r;
    }
    activateDebugFrontColumn(e) {
        var t = this.placeableManager.getFrontPlaceables().find(function (t) {
            return t.column === Math.floor(e);
        });
        return (
            t instanceof BlasterController &&
            (t.type === BlasterType.Generator
                ? this.tryEjectGeneratorBlaster(t)
                : t.pilot
                  ? this.movePilotBlasterToDock(t)
                  : this.moveFrontBlasterToDock(t),
            !0)
        );
    }
    createDebugSpecialObjects() {
        var e = this;
        return this.objectManager.specialObjects.map(function (t) {
            var i;
            var n;
            var r = t instanceof LargeCubeTarget && null != (i = e.largeCubeMaterialStates.get(t.id)) ? i : null;
            return {
                id: t.id,
                kind: t.kind,
                active: t instanceof GridBlocker ? t.active : !t.visuallyDestroyed,
                health: 'health' in t && 'number' == typeof t.health ? t.health : null,
                visualHealth: 'visualHealth' in t && 'number' == typeof t.visualHealth ? t.visualHealth : null,
                breaking:
                    e.pendingSpecialBreaks.has(t.id) ||
                    (t instanceof GiftWrapperBlocker && t.isBreaking) ||
                    (t instanceof PlaypenBlocker && t.isBreaking),
                largeCubeWear: r
                    ? {
                          effectName: r.material.effectName,
                          current: r.progress,
                          target: r.progress,
                          rendererCount: r.rendererSlots.length,
                          materialAssigned:
                              r.rendererSlots.length > 0 &&
                              r.rendererSlots.every(function (e) {
                                  var t = e.renderer;
                                  var i = e.materialIndex;
                                  return t.getSharedMaterial(i) === r.material;
                              }),
                          uniformAvailable: 0 !== r.wearProgressHandle,
                          wearSamplerAvailable: Boolean(
                              null == (n = r.material.passes[0]) ? void 0 : n.getHandle('shiftNoiseTexture')
                          ),
                          texturesReady: Boolean(
                              e.largeCubeBaseTexture && e.largeCubeNoiseTexture && e.largeCubeMaskTexture
                          )
                      }
                    : null
            };
        });
    }
    createDebugSamplePoint(e) {
        return e && this.camera
            ? {
                  world: $n(e),
                  screen: $n(this.camera.worldToScreen(e, new Vec3()))
              }
            : {
                  world: e ? $n(e) : null,
                  screen: null
              };
    }
}
