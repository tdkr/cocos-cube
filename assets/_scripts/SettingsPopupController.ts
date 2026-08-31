/*uuid:67fdeca5-8ee7-4a99-8652-dd45ef47eee6,compressedUuid:67fdeyljudKmYZS3UXvR+7m*/
import { regeneratorRuntime } from './shared.utils';
import { createForOfIteratorHelperLoose, asyncToGenerator } from './shared.utils';
import {
    resources,
    SpriteFrame,
    UITransform,
    input,
    Input,
    isValid,
    Button,
    KeyCode,
    instantiate,
    Sprite,
    Label,
    sys,
    BlockInputEvents
} from 'cc';
import { SettingsState } from './SettingsState';
import { gameAudio } from './GameAudio';
import { ProjectConfig } from './ProjectConfig';
import { PS } from './PS';
import { adjustGameplayVisualTuning, DEFAULT_GAMEPLAY_VISUAL_TUNING } from './GameUiLayout';
import { playPopupOpenAnimation, playPopupElementGroups } from './PopupOpenAnimation';
import { REMOTE_LEVEL_SOURCES, setRemoteLevelSource, getRemoteLevelSource } from './LevelPath';
import { isAutoPlayEnabled, setAutoPlayEnabled } from './AutoPlayState';
import { showGlobalToast } from './GlobalToast';
var A = ['sprite/button_yy2/spriteFrame', 'sprite/button_yy1/spriteFrame'];
var F = ['sprite/button_yx2/spriteFrame', 'sprite/button_yx1/spriteFrame'];
var D = ['sprite/button_zd2/spriteFrame', 'sprite/button_zd1/spriteFrame'];
var V = !1;
var G = 0;
function _(e, t) {
    e.setPosition(e.position.x, t, e.position.z);
}
function O(e, t) {
    var i = U(e, t);
    if (!i) {
        throw new Error('[SettingsPopup] Missing authored node: ' + t);
    }
    return i;
}
function U(e, i) {
    if (e.name === i) {
        return e;
    }
    for (var n, r = createForOfIteratorHelperLoose(e.children); !(n = r()).done; ) {
        var a = U(n.value, i);
        if (a) {
            return a;
        }
    }
    return null;
}
function H(e, t) {
    var i = O(e, t).getComponent(Label);
    if (!i) {
        throw new Error('[SettingsPopup] Authored node has no Label component: ' + t);
    }
    return i;
}
function z(e) {
    if (!/^\d+$/.test(e)) {
        return null;
    }
    var t = Number(e);
    return Number.isSafeInteger(t) && t > 0 ? t : null;
}
/*generateKey:*/
export class SettingsPopupController {
    state = new SettingsState(sys.localStorage);
    bindings = [];
    spritePaths = new Map();
    returnHomeButton = void 0;
    restartButton = void 0;
    skipLevelButton = void 0;
    skipLevelBubble = void 0;
    testPanel = void 0;
    testLevelInputLabel = void 0;
    testCoinInputLabel = void 0;
    testPassTimeInputLabel = void 0;
    gameplayTuningRoot = void 0;
    nightModeButton = void 0;
    remoteLevelSourceButton = void 0;
    abTestGroupButton = void 0;
    autoPlayButton = void 0;
    versionLabelNode = void 0;
    settingsCloseButton = void 0;
    elementAnimationGroups = void 0;
    activeTestInput = null;
    testPanelStandalone = !1;
    performanceOverlayEnabled = !1;
    levelDraft = '';
    coinDraft = '';
    passDaysDraft = '';
    gameplayVisualTuning = Object.assign({}, DEFAULT_GAMEPLAY_VISUAL_TUNING);
    root;
    options;
    constructor(e, t) {
        var n;
        var r;
        var a = this;
        this.root = e;
        this.options = t;
        this.returnHomeButton = O(e, 'ReturnHomeButton');
        this.restartButton = O(e, 'RestartButton');
        this.skipLevelButton = O(e, 'SkipLevelButton');
        this.skipLevelBubble = O(e, 'SkipLevelBubble');
        this.testPanel = O(e, 'TestPanel');
        null != this.testPanel.getComponent(BlockInputEvents) || this.testPanel.addComponent(BlockInputEvents);
        this.testLevelInputLabel = H(e, 'TestLevelInputLabel');
        this.testCoinInputLabel = H(e, 'TestCoinInputLabel');
        this.testPassTimeInputLabel = this.createPassTimeControls();
        this.gameplayTuningRoot = O(e, 'TestGameplayTuningRoot');
        this.gameplayTuningRoot.active = Boolean(
            (null == (n = t.testTools) ? void 0 : n.getGameplayVisualTuning) &&
            t.testTools.onGameplayVisualTuningChanged
        );
        this.nightModeButton = this.createNightModeButton();
        this.remoteLevelSourceButton = this.createRemoteLevelSourceButton();
        this.abTestGroupButton = this.createAbTestGroupButton();
        this.autoPlayButton = this.createAutoPlayButton();
        this.versionLabelNode = O(e, 'VersionLabel');
        this.settingsCloseButton = O(e, 'SettingsCloseButton');
        this.refreshVersionLabel();
        this.elementAnimationGroups = [
            [this.settingsCloseButton],
            [
                O(e, 'MusicToggleButton'),
                O(e, 'MusicSettingsLabel'),
                O(e, 'SoundToggleButton'),
                O(e, 'SoundSettingsLabel'),
                O(e, 'VibrationToggleButton'),
                O(e, 'VibrationSettingsLabel')
            ],
            t.showReturnHome
                ? [this.returnHomeButton, this.restartButton, this.skipLevelButton, this.skipLevelBubble]
                : []
        ];
        this.returnHomeButton.active = t.showReturnHome;
        this.restartButton.active = Boolean(t.onRestart);
        this.skipLevelButton.active = Boolean(t.onSkipLevel);
        this.skipLevelBubble.active = Boolean(t.onSkipLevel);
        var o = O(e, 'SettingsArtwork').getComponent(UITransform);
        if (!t.showReturnHome) {
            o && o.setContentSize(o.contentSize.width, 830);
            for (
                var s = 0, l = ['MusicSettingsLabel', 'SoundSettingsLabel', 'VibrationSettingsLabel'];
                s < l.length;
                s++
            ) {
                _(O(e, l[s]), 77.274);
            }
            for (
                var d = 0, p = ['MusicToggleButton', 'SoundToggleButton', 'VibrationToggleButton'];
                d < p.length;
                d++
            ) {
                _(O(e, p[d]), -62.748);
            }
            _(O(e, 'VersionLabel'), -300);
            _(O(e, 'SettingsCloseButton'), 320);
        }
        this.bind('SettingsCloseButton', t.onClose);
        this.bind(
            'VersionLabel',
            function () {
                a.copyPlayerId();
            },
            !1
        );
        this.bind('TestPanelCloseButton', this.onTestPanelClose);
        this.bind('TestLevelInputButton', function () {
            return a.activateTestInput('level');
        });
        this.bind('TestLevelApplyButton', this.applyLevelInput);
        this.bind('TestCoinInputButton', function () {
            return a.activateTestInput('coins');
        });
        this.bind('TestCoinApplyButton', this.applyCoinInput);
        this.testPassTimeInputLabel &&
            (this.bind('TestPassTimeInputButton', function () {
                return a.activateTestInput('passDays');
            }),
            this.bind('TestPassTimeApplyButton', this.applyPassTimeInput));
        var f = O(e, 'TestPerformanceToggleButton');
        f.active = Boolean(null == (r = t.testTools) ? void 0 : r.onPerformanceOverlayChanged);
        f.active && this.bind('TestPerformanceToggleButton', this.togglePerformanceOverlay);
        this.gameplayTuningRoot.active && this.bindGameplayVisualTuningButtons();
        this.nightModeButton && this.bind('TestNightModeToggleButton', this.toggleNightMode);
        this.remoteLevelSourceButton && this.bind('TestRemoteLevelSourceToggleButton', this.toggleRemoteLevelSource);
        this.abTestGroupButton && this.bind('TestAbTestGroupToggleButton', this.toggleAbTestGroup);
        this.autoPlayButton && this.bind('TestAutoPlayToggleButton', this.toggleAutoPlay);
        this.bind('TestClearDataButton', this.clearTestData);
        for (
            var m = function (e) {
                    a.bind('TestKeypadDigit' + e, function () {
                        return a.appendTestDigit(String(e));
                    });
                },
                g = 0;
            g <= 9;
            g += 1
        ) {
            m(g);
        }
        this.bind('TestKeypadBackspaceButton', this.removeLastTestDigit);
        this.bind('TestKeypadClearButton', this.clearActiveTestInput);
        this.bind('MusicToggleButton', function () {
            gameAudio.syncMusicSetting(a.state.toggleMusic());
            a.refresh();
        });
        this.bind('SoundToggleButton', function () {
            a.state.toggleSound();
            a.refresh();
        });
        this.bind('VibrationToggleButton', function () {
            a.state.toggleVibration();
            a.tryUnlockTestToolsFromVibrationToggle();
            a.refresh();
        });
        t.onReturnHome && this.bind('ReturnHomeButton', t.onReturnHome);
        t.onRestart && this.bind('RestartButton', t.onRestart);
        t.onSkipLevel && this.bind('SkipLevelButton', t.onSkipLevel);
        input.on(Input.EventType.KEY_DOWN, this.onTestInputKeyDown, this);
        this.hide();
    }
    copyPlayerId = asyncToGenerator(
        regeneratorRuntime().mark(function e() {
            var t;
            var i;
            return regeneratorRuntime().wrap(
                function (e) {
                    for (;;) {
                        switch ((e.prev = e.next)) {
                            case 0:
                                i = PS.initialized ? (null == (t = PS.cloud.userId) ? void 0 : t.trim()) : void 0;
                                e.t0 = i;
                                if (!e.t0) {
                                    e.next = 8;
                                    break;
                                }
                                e.next = 5;
                                return PS.platform.setClipboard(i);
                            case 5:
                                e.t1 = e.sent.ok;
                                if (!e.t1) {
                                    e.next = 8;
                                    break;
                                }
                                showGlobalToast('复制ID成功', this.root.parent);
                            case 8:
                            case 'end':
                                return e.stop();
                        }
                    }
                },
                e,
                this
            );
        })
    );
    tryUnlockTestToolsFromVibrationToggle() {
        this.options.testTools &&
            ((G += 1) < 10 ||
                ((G = 0),
                (V = !0),
                null == this.options.onTestToolsUnlocked || (this.options.onTestToolsUnlocked as any)(),
                this.showTestPanel()));
    }
    hideTestPanel() {
        this.testPanel.active = !1;
        this.activeTestInput = null;
        this.testPanelStandalone && ((this.testPanelStandalone = !1), this.setSettingsSurfaceActive(!0));
    }
    onTestPanelClose() {
        var e = this.testPanelStandalone;
        this.hideTestPanel();
        e && this.options.onClose();
    }
    removeLastTestDigit() {
        'level' === this.activeTestInput
            ? (this.levelDraft = this.levelDraft.slice(0, -1))
            : 'coins' === this.activeTestInput
              ? (this.coinDraft = this.coinDraft.slice(0, -1))
              : 'passDays' === this.activeTestInput && (this.passDaysDraft = this.passDaysDraft.slice(0, -1));
        this.refreshTestInputs();
    }
    clearActiveTestInput() {
        'level' === this.activeTestInput
            ? (this.levelDraft = '')
            : 'coins' === this.activeTestInput
              ? (this.coinDraft = '')
              : 'passDays' === this.activeTestInput && (this.passDaysDraft = '');
        this.refreshTestInputs();
    }
    applyLevelInput() {
        var e;
        var t = z(this.levelDraft);
        null !== t && ((this.activeTestInput = null), null == (e = this.options.testTools) || e.onJumpToLevel(t));
    }
    applyCoinInput() {
        var e;
        var t = z(this.coinDraft);
        null !== t &&
            (null == (e = this.options.testTools) || e.onAddCoins(t),
            (this.activeTestInput = null),
            (this.coinDraft = ''),
            this.refreshTestInputs());
    }
    applyPassTimeInput() {
        var e;
        var t = z(this.passDaysDraft);
        null !== t &&
            (null == (e = this.options.testTools) || null == e.onAdvancePassTime || e.onAdvancePassTime(t),
            (this.activeTestInput = null),
            (this.passDaysDraft = ''),
            this.refreshTestInputs());
    }
    clearTestData() {
        var e;
        null == (e = this.options.testTools) || e.onClearData();
        this.levelDraft = '1';
        this.coinDraft = '';
        this.passDaysDraft = '';
        this.activeTestInput = null;
        this.refreshTestInputs();
    }
    togglePerformanceOverlay() {
        var e;
        this.performanceOverlayEnabled = !this.performanceOverlayEnabled;
        null == (e = this.options.testTools) ||
            null == e.onPerformanceOverlayChanged ||
            e.onPerformanceOverlayChanged(this.performanceOverlayEnabled);
        this.refreshPerformanceToggle();
    }
    toggleNightMode() {
        var e;
        var t;
        var i;
        var n = !(
            null !=
                (e =
                    null == (t = this.options.testTools) || null == t.getNightModeEnabled
                        ? void 0
                        : t.getNightModeEnabled()) && e
        );
        null == (i = this.options.testTools) || null == i.onNightModeChanged || i.onNightModeChanged(n);
        this.refreshNightModeToggle();
    }
    toggleRemoteLevelSource() {
        var e;
        var t = getRemoteLevelSource();
        var i = 'test' === t ? 'online' : 'online' === t ? 'abtest' : 'test';
        setRemoteLevelSource(i);
        this.refreshRemoteLevelSourceToggle();
        null == (e = this.options.testTools) || null == e.onRemoteLevelSourceChanged || e.onRemoteLevelSourceChanged(i);
    }
    toggleAbTestGroup() {
        var e;
        var t;
        var i;
        var n = !(
            null !=
                (e =
                    null == (t = this.options.testTools) || null == t.getAbTestGroupEnabled
                        ? void 0
                        : t.getAbTestGroupEnabled()) && e
        );
        this.refreshAbTestGroupToggle();
        null == (i = this.options.testTools) || null == i.onAbTestGroupChanged || i.onAbTestGroupChanged(n);
    }
    toggleAutoPlay() {
        var e;
        var t = !isAutoPlayEnabled();
        setAutoPlayEnabled(t);
        this.refreshAutoPlayToggle();
        null == (e = this.options.testTools) || null == e.onAutoPlayChanged || e.onAutoPlayChanged(t);
    }
    get isOpen() {
        return this.root.active;
    }
    get isTestPanelUnlocked() {
        return Boolean(this.options.testTools) && V;
    }
    preloadAssets() {
        for (var e, i = new Set([].concat(A, F, D)), n = createForOfIteratorHelperLoose(i); !(e = n()).done; ) {
            var r = e.value;
            resources.preload(r, SpriteFrame, function () {});
        }
    }
    show() {
        (this.testPanelStandalone && this.testPanel.active) ||
            ((this.root.active = !0),
            this.setSettingsSurfaceActive(!0),
            playPopupOpenAnimation(this.root),
            playPopupElementGroups(this.elementAnimationGroups),
            this.hideTestPanel(),
            this.refresh());
    }
    showTestPanel(e?) {
        var t;
        var i;
        void 0 === e && (e = !1);
        this.options.testTools &&
            (null == (t = (i = this.options).onTestToolsUnlocked) || (t as any).call(i),
            (this.testPanelStandalone = e),
            this.root.active || (this.root.active = !0),
            e && this.setSettingsSurfaceActive(!1),
            (this.testPanel.active = !0),
            playPopupOpenAnimation(this.testPanel),
            (this.activeTestInput = null),
            (this.levelDraft = String(this.options.testTools.getCurrentLevel())),
            (this.coinDraft = ''),
            (this.passDaysDraft = ''),
            this.refreshTestInputs(),
            this.refreshPerformanceToggle(),
            this.refreshGameplayVisualTuning(),
            this.refreshNightModeToggle(),
            this.refreshRemoteLevelSourceToggle(),
            this.refreshAbTestGroupToggle(),
            this.refreshAutoPlayToggle());
    }
    hide() {
        this.hideTestPanel();
        this.root.active = !1;
    }
    resize(e, t) {
        var i;
        var n;
        null == (i = this.root.getComponent(UITransform)) || i.setContentSize(e, t);
        null == (n = O(this.root, 'SettingsDimmer').getComponent(UITransform)) || n.setContentSize(e, t);
    }
    destroy() {
        input.off(Input.EventType.KEY_DOWN, this.onTestInputKeyDown, this);
        for (var e, i = createForOfIteratorHelperLoose(this.bindings); !(e = i()).done; ) {
            var n = e.value;
            isValid(n.node, !0) && n.node.off(Button.EventType.CLICK, n.callback, this);
        }
        this.bindings.length = 0;
        this.spritePaths.clear();
    }
    setSettingsSurfaceActive(e) {
        for (
            var t = 0,
                i = [
                    'SettingsArtwork',
                    'MusicSettingsLabel',
                    'SoundSettingsLabel',
                    'VibrationSettingsLabel',
                    'SettingsCloseButton',
                    'MusicToggleButton',
                    'SoundToggleButton',
                    'VibrationToggleButton',
                    'ReturnHomeButton',
                    'RestartButton',
                    'SkipLevelButton',
                    'SkipLevelBubble',
                    'SettingsTitleTapArea'
                ];
            t < i.length;
            t++
        ) {
            var n = i[t];
            O(this.root, n).active = e;
        }
        this.returnHomeButton.active = e && this.options.showReturnHome;
        this.restartButton.active = e && Boolean(this.options.onRestart);
        this.skipLevelButton.active = e && Boolean(this.options.onSkipLevel);
        this.skipLevelBubble.active = e && Boolean(this.options.onSkipLevel);
        this.versionLabelNode.active = e;
    }
    activateTestInput(e) {
        this.activeTestInput !== e &&
            ('level' === e
                ? (this.levelDraft = '')
                : 'coins' === e
                  ? (this.coinDraft = '')
                  : (this.passDaysDraft = ''));
        this.activeTestInput = e;
        this.refreshTestInputs();
    }
    onTestInputKeyDown(e) {
        if (this.testPanel.active && null !== this.activeTestInput) {
            var t = (function (e) {
                return e >= KeyCode.DIGIT_0 && e <= KeyCode.DIGIT_9
                    ? String(e - KeyCode.DIGIT_0)
                    : e >= KeyCode.NUM_0 && e <= KeyCode.NUM_9
                      ? String(e - KeyCode.NUM_0)
                      : null;
            })(e.keyCode);
            if (null === t) {
                if (e.keyCode !== KeyCode.BACKSPACE) {
                    return e.keyCode === KeyCode.ESCAPE
                        ? ((this.activeTestInput = null), void this.refreshTestInputs())
                        : void (
                              (e.keyCode !== KeyCode.ENTER && e.keyCode !== KeyCode.NUM_ENTER) ||
                              ('level' === this.activeTestInput
                                  ? this.applyLevelInput()
                                  : 'coins' === this.activeTestInput
                                    ? this.applyCoinInput()
                                    : this.applyPassTimeInput())
                          );
                }
                this.removeLastTestDigit();
            } else {
                this.appendTestDigit(t);
            }
        }
    }
    appendTestDigit(e) {
        null !== this.activeTestInput &&
            (('level' === this.activeTestInput
                ? this.levelDraft
                : 'coins' === this.activeTestInput
                  ? this.coinDraft
                  : this.passDaysDraft
            ).length >= 8 ||
                ('level' === this.activeTestInput
                    ? (this.levelDraft += e)
                    : 'coins' === this.activeTestInput
                      ? (this.coinDraft += e)
                      : (this.passDaysDraft += e),
                this.refreshTestInputs()));
    }
    refreshPerformanceToggle() {
        H(this.root, 'TestPerformanceToggleButtonLabel').string = this.performanceOverlayEnabled
            ? '性能监控：开'
            : '性能监控：关';
    }
    refreshNightModeToggle() {
        var e;
        this.nightModeButton &&
            (H(this.nightModeButton, 'TestNightModeToggleButtonLabel').string =
                null != (e = this.options.testTools) && null != e.getNightModeEnabled && e.getNightModeEnabled()
                    ? '夜间模式：开'
                    : '夜间模式：关');
    }
    refreshRemoteLevelSourceToggle() {
        if (this.remoteLevelSourceButton) {
            var e = getRemoteLevelSource();
            H(this.remoteLevelSourceButton, 'TestRemoteLevelSourceToggleButtonLabel').string =
                '关卡源：' + REMOTE_LEVEL_SOURCES[e];
        }
    }
    refreshAbTestGroupToggle() {
        var e;
        this.abTestGroupButton &&
            (H(this.abTestGroupButton, 'TestAbTestGroupToggleButtonLabel').string =
                null != (e = this.options.testTools) && null != e.getAbTestGroupEnabled && e.getAbTestGroupEnabled()
                    ? '关卡分组：AB测试组'
                    : '关卡分组：正常组');
    }
    refreshAutoPlayToggle() {
        this.autoPlayButton &&
            (H(this.autoPlayButton, 'TestAutoPlayToggleButtonLabel').string = isAutoPlayEnabled()
                ? '自动玩：开'
                : '自动玩：关');
    }
    bindGameplayVisualTuningButtons() {
        var e = this;
        [
            {
                key: 'bottomScale',
                name: 'BottomScale'
            },
            {
                key: 'shadowOffsetX',
                name: 'ShadowX'
            },
            {
                key: 'shadowOffsetY',
                name: 'ShadowY'
            },
            {
                key: 'shadowOpacity',
                name: 'ShadowOpacity'
            }
        ].forEach(function (t) {
            var i = t.key;
            var n = t.name;
            e.bind('Test' + n + 'DecreaseButton', function () {
                return e.adjustGameplayVisualTuning(i, -1);
            });
            e.bind('Test' + n + 'IncreaseButton', function () {
                return e.adjustGameplayVisualTuning(i, 1);
            });
        });
    }
    adjustGameplayVisualTuning(e, t) {
        var i;
        this.gameplayVisualTuning = adjustGameplayVisualTuning(this.gameplayVisualTuning, e, t);
        null == (i = this.options.testTools) ||
            null == i.onGameplayVisualTuningChanged ||
            i.onGameplayVisualTuningChanged(this.gameplayVisualTuning);
        this.refreshGameplayVisualTuningLabels();
    }
    refreshGameplayVisualTuning() {
        var e;
        var t;
        this.gameplayTuningRoot.active &&
            ((this.gameplayVisualTuning =
                null !=
                (e =
                    null == (t = this.options.testTools) || null == t.getGameplayVisualTuning
                        ? void 0
                        : t.getGameplayVisualTuning())
                    ? e
                    : Object.assign({}, DEFAULT_GAMEPLAY_VISUAL_TUNING)),
            this.refreshGameplayVisualTuningLabels());
    }
    refreshGameplayVisualTuningLabels() {
        var e = this.gameplayVisualTuning;
        H(this.gameplayTuningRoot, 'TestBottomScaleValueLabel').string = '底部缩放：' + e.bottomScale.toFixed(2);
        H(this.gameplayTuningRoot, 'TestShadowXValueLabel').string = '阴影 X：' + e.shadowOffsetX;
        H(this.gameplayTuningRoot, 'TestShadowYValueLabel').string = '阴影 Y：' + e.shadowOffsetY;
        H(this.gameplayTuningRoot, 'TestShadowOpacityValueLabel').string =
            '阴影透明度：' + Math.round(100 * e.shadowOpacity) + '%';
    }
    refreshTestInputs() {
        var e = this.levelDraft || '_';
        var t = this.coinDraft || '0';
        this.testLevelInputLabel.string = '关卡：' + e + ('level' === this.activeTestInput ? '|' : '');
        this.testCoinInputLabel.string = '金币：' + t + ('coins' === this.activeTestInput ? '|' : '');
        if (this.testPassTimeInputLabel) {
            var i;
            var n;
            var r =
                'passDays' === this.activeTestInput
                    ? this.passDaysDraft || '0'
                    : String(
                          null !=
                              (i =
                                  null == (n = this.options.testTools) || null == n.getPassTimeOffsetDays
                                      ? void 0
                                      : n.getPassTimeOffsetDays())
                              ? i
                              : 0
                      );
            this.testPassTimeInputLabel.string =
                '通行证调时：+' + r + '天' + ('passDays' === this.activeTestInput ? '|' : '');
        }
    }
    createPassTimeControls() {
        var e;
        if (null == (e = this.options.testTools) || !e.onAdvancePassTime) {
            return null;
        }
        var t = instantiate(O(this.root, 'TestCoinInputButton'));
        t.name = 'TestPassTimeInputButton';
        _(t, 200);
        this.testPanel.addChild(t);
        var i = H(t, 'TestCoinInputLabel');
        i.node.name = 'TestPassTimeInputLabel';
        var n = instantiate(O(this.root, 'TestCoinApplyButton'));
        n.name = 'TestPassTimeApplyButton';
        _(n, 200);
        this.testPanel.addChild(n);
        H(n, 'TestCoinApplyButtonLabel').string = '调时';
        return i;
    }
    createNightModeButton() {
        var e;
        if (
            null == (e = this.options.testTools) ||
            !e.getNightModeEnabled ||
            !this.options.testTools.onNightModeChanged
        ) {
            return null;
        }
        var t = instantiate(O(this.root, 'TestPerformanceToggleButton'));
        t.name = 'TestNightModeToggleButton';
        t.setPosition(0, 370, 0);
        H(t, 'TestPerformanceToggleButtonLabel').node.name = 'TestNightModeToggleButtonLabel';
        this.testPanel.addChild(t);
        return t;
    }
    createRemoteLevelSourceButton() {
        var e;
        var t;
        if (null == (e = this.options.testTools) || !e.onAbTestGroupChanged) {
            return null;
        }
        var i = instantiate(O(this.root, 'TestPerformanceToggleButton'));
        i.name = 'TestRemoteLevelSourceToggleButton';
        i.setPosition(0, 370, 0);
        null == (t = i.getComponent(UITransform)) || t.setContentSize(360, 70);
        this.nightModeButton && this.nightModeButton.setPosition(300, 370, 0);
        H(i, 'TestPerformanceToggleButtonLabel').node.name = 'TestRemoteLevelSourceToggleButtonLabel';
        this.testPanel.addChild(i);
        return i;
    }
    createAbTestGroupButton() {
        var e;
        var t;
        if (null == (e = this.options.testTools) || !e.onRemoteLevelSourceChanged) {
            return null;
        }
        var i = instantiate(O(this.root, 'TestPerformanceToggleButton'));
        i.name = 'TestAbTestGroupToggleButton';
        i.setPosition(0, 290, 0);
        null == (t = i.getComponent(UITransform)) || t.setContentSize(360, 70);
        H(i, 'TestPerformanceToggleButtonLabel').node.name = 'TestAbTestGroupToggleButtonLabel';
        this.testPanel.addChild(i);
        return i;
    }
    createAutoPlayButton() {
        var e;
        if (null == (e = this.options.testTools) || !e.onAutoPlayChanged) {
            return null;
        }
        var t = instantiate(O(this.root, 'TestPerformanceToggleButton'));
        t.name = 'TestAutoPlayToggleButton';
        t.setPosition(-300, 370, 0);
        H(t, 'TestPerformanceToggleButtonLabel').node.name = 'TestAutoPlayToggleButtonLabel';
        this.testPanel.addChild(t);
        return t;
    }
    bind(e, t, i?) {
        void 0 === i && (i = !0);
        var n = O(this.root, e);
        if (!n.getComponent(Button)) {
            throw new Error('[SettingsPopup] Authored node has no Button component: ' + e);
        }
        var a = this;
        var r = function () {
            i && gameAudio.playUiSoundForName(e);
            t.call(a);
        };
        n.on(Button.EventType.CLICK, r, this);
        this.bindings.push({
            node: n,
            callback: r
        });
    }
    refresh() {
        var e = this.state.getState();
        this.setSprite('MusicToggleButton', A[Number(e.musicEnabled)]);
        this.setSprite('SoundToggleButton', F[Number(e.soundEnabled)]);
        this.setSprite('VibrationToggleButton', D[Number(e.vibrationEnabled)]);
        this.refreshVersionLabel();
    }
    refreshVersionLabel() {
        var e;
        var t = PS.initialized ? (null == (e = PS.cloud.userId) ? void 0 : e.trim()) : void 0;
        H(this.root, 'VersionLabel').string = t
            ? 'v' + ProjectConfig.clientVersion + '  ID:' + t
            : 'v' + ProjectConfig.clientVersion;
    }
    setSprite(e, t) {
        var i = this;
        var n = O(this.root, e);
        var r = n.getComponent(Sprite);
        r &&
            this.spritePaths.get(n) !== t &&
            (this.spritePaths.set(n, t),
            resources.load(t, SpriteFrame, function (e, a) {
                !e && isValid(n, !0) && i.spritePaths.get(n) === t && (r.spriteFrame = a);
            }));
    }
}
