/*uuid:0224bcfe-3c81-4c54-9f33-2287ba577dcb,compressedUuid:0224bz+PIFMVJ8zIoe6V33L*/
import { UI_DESIGN_WIDTH, UI_DESIGN_HEIGHT } from './UiDesign';
var o = {
    bottomScale: {
        min: 0.5,
        max: 1.2,
        step: 0.05
    },
    shadowOffsetX: {
        min: -100,
        max: 100,
        step: 2
    },
    shadowOffsetY: {
        min: -100,
        max: 100,
        step: 2
    },
    shadowOpacity: {
        min: 0,
        max: 1,
        step: 0.05
    }
};
function s(e, t, i) {
    var a = 'number' == typeof t ? t : (UI_DESIGN_HEIGHT * e) / UI_DESIGN_WIDTH;
    var o = null != i ? i : t;
    var s = Math.max(1e-6, Math.min(e / UI_DESIGN_WIDTH, a / UI_DESIGN_HEIGHT));
    return {
        top: Math.max(0, o.top) / s,
        bottom: Math.max(0, o.bottom) / s
    };
}
export function adjustGameplayVisualTuning(e, i, n) {
    var r;
    var a = o[i];
    var s = Math.max(a.min, Math.min(a.max, e[i] + a.step * n));
    return Object.assign({}, e, (((r = {})[i] = Number(s.toFixed(2))), r));
}
export function computeGameUiLayout(e, t, i) {
    var a = Math.max(1e-6, Math.min(e / UI_DESIGN_WIDTH, t / UI_DESIGN_HEIGHT));
    var o = Math.max(UI_DESIGN_WIDTH, e / a);
    var l = Math.max(UI_DESIGN_HEIGHT, t / a);
    var u = s(e, t, i);
    var c = 0.5 * l - Math.max(96, u.top + 48);
    return {
        visibleWidth: o,
        visibleHeight: l,
        contentScale: a,
        safeInsets: u,
        settings: {
            x: 0.5 * -o + 50,
            y: c
        },
        levelTitle: {
            x: 0,
            y: c
        },
        autoRotate: {
            x: 0.5 * -o + 90,
            y: -140
        },
        dockSlotsY: -395,
        propTrayY: 0.5 * -l + 56.5,
        propsY: 0.5 * -l + 111
    };
}
export const computeGameUiSafeInsets = s;
export const GAMEPLAY_BOTTOM_ELEMENT_SCALE = 0.85;
export const DEFAULT_GAMEPLAY_VISUAL_TUNING = {
    bottomScale: GAMEPLAY_BOTTOM_ELEMENT_SCALE,
    shadowOffsetX: -18,
    shadowOffsetY: 52,
    shadowOpacity: 0.25
};
