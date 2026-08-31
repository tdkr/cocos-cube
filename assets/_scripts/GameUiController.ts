/*uuid:81f22672-e6e4-4734-804b-ae16d00bc54a,compressedUuid:81f22Zy5uRHNIBLrhbQC8VK*/
import { createForOfIteratorHelperLoose } from './shared.utils';
import {
    Node,
    Layers,
    Label,
    Color,
    Tween,
    tween,
    Vec3,
    Button,
    Sprite,
    resources,
    SpriteFrame,
    UITransform,
    assetManager,
    Texture2D,
    ImageAsset,
    UIOpacity,
    BlockInputEvents,
    instantiate,
    Camera,
    Canvas,
    Graphics,
    sys
} from 'cc';
import { GAMEPLAY_BOTTOM_ELEMENT_SCALE } from './GameUiLayout';
import { GameUiState } from './GameUiState';
import { SettingsPopupController } from './SettingsPopupController';
import { playPopupOpenAnimation, playPopupElementGroups, prewarmPopupNode } from './PopupOpenAnimation';
import { gameAudio } from './GameAudio';
import { GAME_ECONOMY_CONFIG } from './GameEconomyConfig';
import { CompletionConfetti } from './CompletionConfetti';
import { CompletionCoinReward } from './CompletionCoinReward';
import { ExitRestartConfirmPopupController } from './ExitRestartConfirmPopupController';
import { loadStartupBundle, STARTUP_BUNDLES, loadSpriteFrame } from './StartupBundleLoader';
import { getGameplayUnlockProgress } from './GameplayUnlockProgress';
import { ManagedSpineEffect } from './ManagedSpineEffect';
import { applyBlasterNumberFont } from './BlasterNumberFont';
import { SettingsState } from './SettingsState';
import { levelDataIndexForProgress, levelThumbnailLocalPathForIndex } from './LevelPath';
var j = 'sprite/night/spriteFrame';
var W = 'sprite/night_base/spriteFrame';
var q = 'sprite/icon_video3/spriteFrame';
var K = 'sprite/yun_night/spriteFrame';
var Y = 'sprite/day_night_track/spriteFrame';
var J = 'sprite/day_night_sun/spriteFrame';
var Q = 'sprite/day_night_moon/spriteFrame';
var $ = 'sprite/loading_logo/spriteFrame';
var ee = {
    magnet: {
        titlePath: 'sprite/ryz/spriteFrame',
        iconPath: 'sprite/prop1/spriteFrame',
        purchaseDescription: '选择任意一个炮台进入槽位'
    },
    magicWand: {
        titlePath: 'sprite/sjcp/spriteFrame',
        iconPath: 'sprite/prop2/spriteFrame',
        purchaseDescription: '重新排列炮台队列'
    },
    vacuum: {
        titlePath: 'sprite/xcq2/spriteFrame',
        iconPath: 'sprite/prop3/spriteFrame',
        purchaseDescription: '选择一种颜色清理'
    }
};
function te(e, t, i, n, o?, s?) {
    void 0 === o && (o = 0);
    void 0 === s && (s = 0);
    var l = new Node(e);
    l.layer = Layers.Enum.UI_2D;
    t.addChild(l);
    l.addComponent(UITransform).setContentSize(i, n);
    l.setPosition(o, s);
    return l;
}
function ie(e, t, i) {
    var n;
    var r = null != (n = e.getComponent(Graphics)) ? n : e.addComponent(Graphics);
    r.clear();
    r.fillColor = new Color(0, 0, 0, 160);
    r.rect(0.5 * -t, 0.5 * -i, t, i);
    r.fill();
}
function ne(e) {
    var t = Math.max(0, Math.ceil(e / 1e3));
    var i = Math.floor(t / 60);
    var n = t % 60;
    return String(i).padStart(2, '0') + ':' + String(n).padStart(2, '0');
}
function re(e, t) {
    var i = e.getChildByPath(t);
    if (!i) {
        throw new Error('[GameUI] Missing authored node: ' + t);
    }
    return i;
}
function ae(e) {
    return e.active ? [e] : [];
}
function oe(e) {
    var t = e.getComponent(Label);
    if (!t) {
        throw new Error('[GameUI] ' + e.name + ' is missing Label');
    }
    return t;
}
function se(e) {
    var t = e.getComponent(Button);
    if (!t) {
        throw new Error('[GameUI] ' + e.name + ' is missing Button');
    }
    return t;
}
function le(e) {
    var t = e.getComponent(Sprite);
    if (!t) {
        throw new Error('[GameUI] ' + e.name + ' is missing Sprite');
    }
    return t;
}
function ue(e) {
    var t = e.getComponent(UITransform);
    if (!t) {
        throw new Error('[GameUI] ' + e.name + ' is missing UITransform');
    }
    return t;
}
function ce(e, t, i) {
    var n;
    (null != (n = e.getComponent(UITransform)) ? n : e.addComponent(UITransform)).setContentSize(t, i);
}
function he(e, i) {
    e.layer = i;
    for (var n, r = createForOfIteratorHelperLoose(e.children); !(n = r()).done; ) {
        he(n.value, i);
    }
}
export const GAMEPLAY_GUIDE_LABEL_LAYER = 1 << 21;
export const FIRST_LEVEL_TUTORIAL_CONTENT_LAYER = 1 << 22;
export const DIFFICULTY_SURGE_LEVEL = 2;
/*generateKey:*/
export class GameUiController {
    state = new GameUiState();
    layout = void 0;
    gameplayCamera = void 0;
    uiCamera = void 0;
    previousGameplayClearFlags = void 0;
    backgroundCamera = void 0;
    backgroundCameraNode = void 0;
    backgroundCanvasNode = void 0;
    backgroundCanvasTransform = void 0;
    backgroundScreenPosition = new Vec3();
    backgroundWorldPosition = new Vec3();
    backgroundCanvasPosition = new Vec3();
    backgroundRoot = void 0;
    backgroundSprite = void 0;
    dockSlotRow = void 0;
    dockSlotSprites = [];
    dockUnlockIcons = [];
    dockUnlockButtons = [];
    nightModeSprites = [];
    uiRoot = void 0;
    settingsPopupRoot = void 0;
    settingsPopup = void 0;
    exitRestartConfirmPopup = void 0;
    hudRoot = void 0;
    dayNightToggle = void 0;
    dayNightToggleIcon = void 0;
    settingsState = new SettingsState(sys.localStorage);
    autoRotateEnabledIcon = void 0;
    autoRotateDisabledIcon = void 0;
    propTray = void 0;
    coinBar = void 0;
    staminaStatus = void 0;
    staminaHeart = void 0;
    staminaHeartValue = void 0;
    staminaValue = void 0;
    normalStaminaHeartSpriteFrame = void 0;
    levelTransition = void 0;
    levelTransitionBackground = void 0;
    levelTransitionPattern = void 0;
    levelTransitionIcon = void 0;
    levelTransitionPatternSpriteFrame = null;
    overlay = void 0;
    resultMask = void 0;
    homeButton = void 0;
    completionShareButton = void 0;
    completionShareRewardBubble = void 0;
    completePanel = void 0;
    revivePanel = void 0;
    reviveSpineGuide = void 0;
    failedPanel = void 0;
    completeElementGroups = void 0;
    reviveElementGroups = void 0;
    failedElementGroups = void 0;
    propPurchaseView = void 0;
    propGuideView = void 0;
    firstLevelTutorialView = void 0;
    rotateHintView = void 0;
    gameplayUnlockView = void 0;
    megaMergeGuideView = void 0;
    gameplayUnlockGlowSpine = new ManagedSpineEffect({
        resourcePath: 'spine/旋转闪光/UINoviceBattlePassView_giftLight',
        nodeName: 'GameplayUnlockGlowSpine',
        maxPoolSize: 1
    });
    gameplayUnlockGlowHandle = null;
    difficultySurgeView = void 0;
    levelTitleLabel = void 0;
    levelTitleArtworkRoot = void 0;
    levelTitleArtworkRequest = 0;
    levelThumbnailRoot = void 0;
    levelThumbnailSlots = [];
    loadLevelThumbnailsRemotely = void 0;
    getLevelCount = void 0;
    levelThumbnailRequest = 0;
    completeLevelLabel = void 0;
    completeLevelExpandedY = void 0;
    completionRewardLabel = void 0;
    doubleRewardLabel = void 0;
    completionUnlockHintLabel = void 0;
    completionProgressLabel = void 0;
    completionProgressBar = void 0;
    completionFeatureSilhouette = void 0;
    completionFeatureReveal = void 0;
    completionFeatureNodes = void 0;
    completionCompactNodes = void 0;
    doubleRewardButton = void 0;
    nextLevelButton = void 0;
    failedLevelLabel = void 0;
    heartNodes = [];
    heartActiveNodes = [];
    failedInfiniteHeartSprite = void 0;
    failedEmptyHeartSpriteFrame = void 0;
    infiniteStamina = !1;
    animatingLostHeartIndex = null;
    coinLabel = void 0;
    completionConfetti = void 0;
    completionCoinReward = void 0;
    coinIcon = void 0;
    completionFireworksSpine = new ManagedSpineEffect({
        resourcePath: 'spine/获胜结束 烟花/reward_caidai',
        nodeName: 'CompletionFireworksSpine',
        maxPoolSize: 2
    });
    completionFireworksHandles = [null, null];
    reviveGuideSpine = new ManagedSpineEffect({
        resourcePath: 'spine/复活spine引导图/复活2',
        nodeName: 'ReviveGuideSpine',
        animation: 'animation',
        maxPoolSize: 1
    });
    reviveGuideSpineHandle = null;
    dockUnlockGlowSpine = new ManagedSpineEffect({
        resourcePath: 'spine/看视频解锁槽位上浮光效果/cooking_upgrade_effect',
        nodeName: 'DockUnlockGlowSpine',
        maxPoolSize: 2
    });
    dockUnlockGlowHandles = [null, null];
    propVideoBadges = [];
    propCountBadges = [];
    propCountLabels = [];
    propButtons = [];
    performanceOverlayRoot = void 0;
    performanceOverlayLabel = void 0;
    buttonBindings = [];
    spriteLoadPaths = new Map();
    completionFeatureLoadPath = '';
    completionFeatureRevealRatio = 0;
    completionShareRewardAvailable = !1;
    guideFocusRect = null;
    gameplayBottomScale = GAMEPLAY_BOTTOM_ELEMENT_SCALE;
    difficultySurgeSequence = 0;
    isNightModeEnabled;
    overflow;
    enableWrapText = !1;
    active: any;
    width: any;
    height: any;
    root: any;
    thumbnail: any;
    constructor(e) {
        var t;
        var i;
        var n;
        var s = this;
        this.isNightModeEnabled = this.settingsState.getState().nightModeEnabled;
        this.setNightMode = function (e) {
            s.isNightModeEnabled = e;
            s.settingsState.getState().nightModeEnabled !== e && s.settingsState.toggleNightMode();
            s.refreshDayNightToggle();
            s.nightModeSprites.forEach(function (t) {
                var i = t.sprite;
                var n = t.daySpriteFrame;
                var r = t.nightPath;
                if (!e) {
                    s.spriteLoadPaths.delete(i);
                    return void (i.spriteFrame = n);
                }
                s.setSpriteFrame(i, r);
            });
        };
        this.toggleNightMode = function () {
            s.setNightMode(!s.isNightModeEnabled);
        };
        this.layout = e.layout;
        this.loadLevelThumbnailsRemotely = e.loadLevelThumbnailsRemotely;
        this.getLevelCount = e.getLevelCount;
        this.gameplayCamera = e.gameplayCamera;
        this.uiCamera =
            null != (t = null == (i = e.canvas.getComponent(Canvas)) ? void 0 : i.cameraComponent) ? t : null;
        this.previousGameplayClearFlags = e.gameplayCamera.clearFlags;
        var l = this.createBackgroundInfrastructure(e.sceneRoot);
        this.backgroundCamera = l.camera;
        this.backgroundCameraNode = l.cameraNode;
        this.backgroundCanvasNode = l.canvasNode;
        this.backgroundCanvasTransform =
            null != (n = this.backgroundCanvasNode.getComponent(UITransform))
                ? n
                : this.backgroundCanvasNode.addComponent(UITransform);
        this.backgroundRoot = instantiate(e.backgroundPrefab);
        this.backgroundCanvasNode.addChild(this.backgroundRoot);
        he(this.backgroundRoot, Layers.Enum.UI_3D);
        this.backgroundSprite = le(this.backgroundRoot);
        this.nightModeSprites.push({
            sprite: this.backgroundSprite,
            daySpriteFrame: this.backgroundSprite.spriteFrame,
            nightPath: j
        });
        this.dockSlotRow = re(this.backgroundRoot, 'DockSlotRow');
        for (var u = 0; u < 8; u += 1) {
            var p = re(this.backgroundRoot, 'DockSlotRow/DockSlot' + (u + 1)).getComponent(Sprite);
            p &&
                (this.dockSlotSprites.push(p),
                this.nightModeSprites.push({
                    sprite: p,
                    daySpriteFrame: p.spriteFrame,
                    nightPath: W
                }));
        }
        for (var f = 6; f < 8; f += 1) {
            var g;
            var v = f + 1;
            var y = re(this.backgroundRoot, 'DockSlotRow/DockSlot' + v);
            var b = re(this.backgroundRoot, 'DockSlotRow/DockSlot' + v + '/DockUnlockIcon' + v);
            this.dockUnlockIcons.push(b);
            var w = b.getComponent(Sprite);
            w &&
                this.nightModeSprites.push({
                    sprite: w,
                    daySpriteFrame: w.spriteFrame,
                    nightPath: q
                });
            this.dockUnlockButtons.push(null != (g = y.getComponent(Button)) ? g : y.addComponent(Button));
        }
        for (var C = 0, T = ['CloudTopRight', 'CloudUpperLeft', 'CloudMiddleRight']; C < T.length; C++) {
            var B = T[C];
            var I = le(re(this.backgroundRoot, B));
            this.nightModeSprites.push({
                sprite: I,
                daySpriteFrame: I.spriteFrame,
                nightPath: K
            });
        }
        this.uiRoot = instantiate(e.uiPrefab);
        e.canvas.addChild(this.uiRoot);
        he(this.uiRoot, Layers.Enum.UI_2D);
        this.settingsPopupRoot = instantiate(e.settingsPopupPrefab);
        this.uiRoot.addChild(this.settingsPopupRoot);
        this.settingsPopup = new SettingsPopupController(this.settingsPopupRoot, {
            showReturnHome: !0,
            onClose: function () {
                return s.settingsPopup.hide();
            },
            onReturnHome: function () {
                return s.showExitRestartConfirm('return-home');
            },
            onRestart: function () {
                return s.showExitRestartConfirm('restart');
            },
            onSkipLevel: e.callbacks.onSkipLevel,
            onTestToolsUnlocked: function () {
                null == e.callbacks.onTestMode || e.callbacks.onTestMode();
                re(s.uiRoot, 'GameHud/TestPanelButton').active = !0;
            },
            testTools: {
                getCurrentLevel: e.callbacks.getCurrentLevel,
                onJumpToLevel: e.callbacks.onTestJumpToLevel,
                onAddCoins: e.callbacks.onTestAddCoins,
                onClearData: e.callbacks.onTestClearData,
                onPerformanceOverlayChanged: function (t) {
                    s.setPerformanceOverlayEnabled(t);
                    e.callbacks.onTestPerformanceOverlayChanged(t);
                },
                getGameplayVisualTuning: e.callbacks.getGameplayVisualTuning,
                onGameplayVisualTuningChanged: e.callbacks.onTestGameplayVisualTuningChanged,
                getNightModeEnabled: function () {
                    return s.isNightModeEnabled;
                },
                onNightModeChanged: this.setNightMode,
                onRemoteLevelSourceChanged: e.callbacks.onTestRemoteLevelSourceChanged,
                getAbTestGroupEnabled: e.callbacks.getTestAbTestGroupEnabled,
                onAbTestGroupChanged: e.callbacks.onTestAbTestGroupChanged,
                onAutoPlayChanged: e.callbacks.onTestAutoPlayChanged
            }
        });
        var L = instantiate(e.exitRestartConfirmPopupPrefab);
        this.uiRoot.addChild(L);
        this.exitRestartConfirmPopup = new ExitRestartConfirmPopupController(L, {
            onCancel: function () {
                s.hideStaminaStatus();
                s.settingsPopup.show();
            },
            onReturnHome: function () {
                s.hideStaminaStatus();
                e.callbacks.onHome();
            },
            onRestart: function () {
                s.hideStaminaStatus();
                e.callbacks.onRestart();
            }
        });
        this.hudRoot = re(this.uiRoot, 'GameHud');
        var E = this.createDayNightToggle();
        this.dayNightToggle = E.root;
        this.dayNightToggleIcon = E.icon;
        this.bindCreatedButton(this.dayNightToggle, this.toggleNightMode);
        this.refreshDayNightToggle();
        this.isNightModeEnabled && this.setNightMode(!0);
        var D = this.createPerformanceOverlay();
        this.performanceOverlayRoot = D.root;
        this.performanceOverlayLabel = D.label;
        re(this.uiRoot, 'GameHud/TestPanelButton').active = this.settingsPopup.isTestPanelUnlocked;
        this.autoRotateEnabledIcon = re(this.uiRoot, 'GameHud/AutoRotateButton/AutoRotateEnabledIcon');
        this.autoRotateDisabledIcon = re(this.uiRoot, 'GameHud/AutoRotateButton/AutoRotateDisabledIcon');
        this.propTray = re(this.uiRoot, 'GameHud/PropTray');
        this.coinBar = re(this.uiRoot, 'GameHud/CoinBar');
        this.staminaStatus = re(this.uiRoot, 'GameHud/StaminaStatus');
        this.staminaHeart = le(re(this.staminaStatus, 'StaminaHeart'));
        this.staminaHeartValue = oe(re(this.staminaStatus, 'StaminaHeart/StaminaHeartValue'));
        this.staminaValue = oe(re(this.staminaStatus, 'StaminaValue'));
        this.normalStaminaHeartSpriteFrame = this.staminaHeart.spriteFrame;
        this.levelTransition = re(this.uiRoot, 'LevelTransition');
        this.levelTransitionBackground = re(this.levelTransition, 'LevelTransitionBackground');
        this.levelTransitionPattern = this.createLevelTransitionPattern();
        this.levelTransitionIcon = re(this.levelTransition, 'LevelTransitionIcon');
        this.overlay = re(this.uiRoot, 'GameResultOverlay');
        this.resultMask = re(this.uiRoot, 'GameResultOverlay/mask');
        this.homeButton = re(this.uiRoot, 'GameResultOverlay/ResultHomeButton');
        this.completionShareButton = se(re(this.uiRoot, 'GameResultOverlay/CompletionShareButton'));
        this.completionShareRewardBubble = re(this.uiRoot, 'GameResultOverlay/CompletionShareRewardBubble');
        this.completePanel = re(this.uiRoot, 'GameResultOverlay/CompletePanel');
        this.revivePanel = re(this.uiRoot, 'GameResultOverlay/RevivePanel');
        this.reviveSpineGuide = re(this.revivePanel, 'ReviveSpineGuide');
        this.failedPanel = re(this.uiRoot, 'GameResultOverlay/FailedPanel');
        this.completeElementGroups = [
            [re(this.completePanel, 'DoubleRewardButton'), re(this.completePanel, 'NextLevelButton')]
        ];
        var V;
        var G = re(this.revivePanel, 'FreeReviveButton');
        var O = re(this.revivePanel, 'CoinReviveButton');
        O.active = !1;
        G.setPosition(G.position.x, 0.5 * (G.position.y + O.position.y), G.position.z);
        G.setScale(1.1, 1.1, G.scale.z);
        this.reviveElementGroups = [[re(this.revivePanel, 'CloseButton')], [G]];
        this.failedElementGroups = [[re(this.failedPanel, 'CloseButton')], [re(this.failedPanel, 'RetryButton')]];
        this.propPurchaseView = this.createPropPurchaseView(e.propPurchasePopupPrefab, e.callbacks);
        this.propGuideView = this.createPropGuideView(e.propGuidePopupPrefab, e.callbacks);
        this.firstLevelTutorialView = this.createFirstLevelTutorialView();
        this.rotateHintView = this.createRotateHintView();
        this.gameplayUnlockView = this.createGameplayUnlockView(e.gameplayUnlockPopupPrefab);
        this.megaMergeGuideView = this.createMegaMergeGuideView(e.megaMergeGuidePopupPrefab);
        this.difficultySurgeView = this.createDifficultySurgeView();
        this.completionConfetti = new CompletionConfetti(this.uiRoot);
        this.completionCoinReward = new CompletionCoinReward(this.uiRoot);
        this.levelTitleLabel = oe(re(this.uiRoot, 'GameHud/LevelTitle'));
        this.levelTitleArtworkRoot = new Node('LevelTitleArtwork');
        this.levelTitleArtworkRoot.layer = Layers.Enum.UI_2D;
        this.levelTitleArtworkRoot.addComponent(UITransform);
        this.levelTitleLabel.node.addChild(this.levelTitleArtworkRoot);
        this.levelThumbnailRoot = this.createLevelThumbnailRow();
        this.completeLevelLabel = oe(re(this.uiRoot, 'GameResultOverlay/CompletePanel/CompleteLevel'));
        this.completeLevelExpandedY = this.completeLevelLabel.node.position.y;
        this.completionRewardLabel = oe(re(this.uiRoot, 'GameResultOverlay/CompletePanel/RewardAmount'));
        this.doubleRewardLabel = oe(re(this.uiRoot, 'GameResultOverlay/CompletePanel/DoubleRewardButton/RewardAmount'));
        this.completionUnlockHintLabel = oe(re(this.completePanel, 'UnlockHint'));
        this.completionProgressLabel = oe(re(this.completePanel, 'ProgressText'));
        this.completionProgressBar = le(re(this.completePanel, 'ProgressBar'));
        this.completionFeatureSilhouette = le(re(this.completePanel, 'feature'));
        this.completionFeatureReveal = this.createCompletionFeatureReveal(this.completionFeatureSilhouette);
        this.completionFeatureNodes = [
            this.completionFeatureSilhouette.node,
            this.completionUnlockHintLabel.node,
            re(this.completePanel, 'Progress'),
            this.completionProgressBar.node,
            this.completionProgressLabel.node
        ];
        this.completionCompactNodes = [
            re(this.completePanel, 'prop5'),
            this.completionRewardLabel.node,
            re(this.completePanel, 'DoubleRewardButton'),
            re(this.completePanel, 'NextLevelButton')
        ].map(function (e) {
            return {
                node: e,
                expandedY: e.position.y
            };
        });
        this.doubleRewardButton = se(re(this.uiRoot, 'GameResultOverlay/CompletePanel/DoubleRewardButton'));
        this.nextLevelButton = se(re(this.uiRoot, 'GameResultOverlay/CompletePanel/NextLevelButton'));
        this.failedLevelLabel = oe(re(this.uiRoot, 'GameResultOverlay/FailedPanel/FailedLevel'));
        for (var H = 0; H < 5; H += 1) {
            var z = re(this.uiRoot, 'GameResultOverlay/FailedPanel/Heart' + (H + 1));
            this.heartNodes.push(z);
            this.heartActiveNodes.push(re(z, 'active'));
        }
        this.failedInfiniteHeartSprite = le(this.heartNodes[2]);
        this.failedEmptyHeartSpriteFrame = this.failedInfiniteHeartSprite.spriteFrame;
        this.coinLabel = oe(re(this.uiRoot, 'GameHud/CoinBar/CoinValue'));
        this.coinIcon = le(re(this.uiRoot, 'GameHud/CoinBar/CoinIcon'));
        (V = this.coinLabel).overflow = Label.Overflow.SHRINK;
        V.enableWrapText = !1;
        for (var Y = 0; Y < 3; Y += 1) {
            this.propButtons.push(re(this.uiRoot, 'GameHud/PropButton' + (Y + 1)));
            this.propVideoBadges.push(re(this.uiRoot, 'GameHud/PropButton' + (Y + 1) + '/PropVideoBadge' + (Y + 1)));
            this.propCountBadges.push(re(this.uiRoot, 'GameHud/PropButton' + (Y + 1) + '/PropCountBadge' + (Y + 1)));
            this.propCountLabels.push(
                oe(
                    re(
                        this.uiRoot,
                        'GameHud/PropButton' + (Y + 1) + '/PropCountBadge' + (Y + 1) + '/PropCount' + (Y + 1)
                    )
                )
            );
        }
        this.bindAuthoredButtons(e.callbacks);
        this.applyLayout(e.canvas);
        this.coinBar.setParent(this.uiRoot, !0);
        this.staminaStatus.setParent(this.uiRoot, !0);
        this.prepareHudLabelBatch();
        this.hideModal();
        this.showLevelTransition();
    }
    setNightMode(e) {
        this.isNightModeEnabled = e;
        this.settingsState.getState().nightModeEnabled !== e && this.settingsState.toggleNightMode();
        this.refreshDayNightToggle();
        this.nightModeSprites.forEach(function (t) {
            var i = t.sprite;
            var n = t.daySpriteFrame;
            var r = t.nightPath;
            if (!e) {
                this.spriteLoadPaths.delete(i);
                return void (i.spriteFrame = n);
            }
            this.setSpriteFrame(i, r);
        });
    }
    toggleNightMode() {
        this.setNightMode(!this.isNightModeEnabled);
    }
    get isModalOpen() {
        return (
            this.overlay.active ||
            this.settingsPopup.isOpen ||
            this.propPurchaseView.root.active ||
            this.gameplayUnlockView.root.active
        );
    }
    get isGameplayUnlockOpen() {
        return this.gameplayUnlockView.root.active;
    }
    prepareHudLabelBatch() {
        var e = new Node('HudLabelLayer');
        e.layer = Layers.Enum.UI_2D;
        this.hudRoot.addChild(e);
        [this.levelTitleLabel].concat(this.propCountLabels).forEach(function (t) {
            t.cacheMode = Label.CacheMode.CHAR;
            t.overflow = Label.Overflow.CLAMP;
            t.enableWrapText = !1;
            t.node.setParent(e, !0);
        });
        this.propCountLabels.forEach(function (e) {
            return applyBlasterNumberFont(e, !1);
        });
    }
    setPerformanceOverlayEnabled(e) {
        this.performanceOverlayRoot.active = e;
    }
    setPerformanceOverlayText(e) {
        this.performanceOverlayLabel.string !== e && (this.performanceOverlayLabel.string = e);
    }
    createPerformanceOverlay() {
        var e = te(
            'PerformanceOverlay',
            this.hudRoot,
            540,
            210,
            0.5 * -this.layout.visibleWidth + 270 + 18,
            0.5 * this.layout.visibleHeight - Math.max(18, this.layout.safeInsets.top) - 105
        );
        (function (e, t, i?) {
            var n;
            var r = null != (n = e.getComponent(Graphics)) ? n : e.addComponent(Graphics);
            r.clear();
            r.fillColor = new Color(25, 39, 43, 176);
            r.rect(-270, -105, 540, 210);
            r.fill();
        })(e);
        var t = (function (e, t, i, n, r, a, s, l, u, c) {
            var h = te('PerformanceOverlayLabel', t, 508, 186, 0, 0).addComponent(Label);
            h.string = '';
            h.fontSize = 24;
            h.lineHeight = Math.round(1.15 * 24);
            h.color = r;
            h.horizontalAlign = Label.HorizontalAlign.CENTER;
            h.verticalAlign = Label.VerticalAlign.CENTER;
            h.overflow = Label.Overflow.SHRINK;
            h.enableWrapText = !1;
            h.isBold = !0;
            return h;
        })(0, e, 0, 0, new Color(255, 255, 255, 255));
        t.horizontalAlign = Label.HorizontalAlign.LEFT;
        t.verticalAlign = Label.VerticalAlign.TOP;
        t.overflow = Label.Overflow.CLAMP;
        t.enableWrapText = !0;
        t.isBold = !1;
        t.cacheMode = Label.CacheMode.CHAR;
        e.active = !1;
        return {
            root: e,
            label: t
        };
    }
    getBackgroundCanvasNode() {
        return this.backgroundCanvasNode;
    }
    setBackgroundCanvasWorldVerticalOffset(e, t) {
        var i = this;
        var n = (e / Math.max(0.001, 2 * this.gameplayCamera.orthoHeight)) * this.layout.visibleHeight;
        n > 0 && ce(this.backgroundRoot, this.layout.visibleWidth, this.layout.visibleHeight + 2 * n);
        Tween.stopAllByTarget(this.backgroundRoot);
        tween(this.backgroundRoot)
            .to(
                t,
                {
                    position: new Vec3(0, n, 0)
                },
                {
                    easing: 'sineInOut'
                }
            )
            .call(function () {
                n <= 0 && ce(i.backgroundRoot, i.layout.visibleWidth, i.layout.visibleHeight);
            })
            .start();
    }
    positionBackgroundNode(e, t) {
        var i = this.gameplayCamera.worldToScreen(t, this.backgroundScreenPosition);
        var n = this.backgroundCamera.screenToWorld(i, this.backgroundWorldPosition);
        var r = this.backgroundCanvasTransform.convertToNodeSpaceAR(n, this.backgroundCanvasPosition);
        e.setPosition(r.x, r.y, 0);
    }
    confirmGameplayUnlock() {
        return (
            !!this.gameplayUnlockView.root.active &&
            (this.gameplayUnlockView.continueButton.emit(Button.EventType.CLICK), !0)
        );
    }
    showPropPurchase(e, t) {
        var i;
        var n;
        var r;
        var a = ee[e];
        this.setExtraSpriteFrame(this.propPurchaseView.panelSprite, 'sprite/popup/spriteFrame');
        this.setExtraSpriteFrame(this.propPurchaseView.freeButtonSprite, 'sprite/button_mf-001/spriteFrame');
        this.setExtraSpriteFrame(this.propPurchaseView.coinButtonSprite, 'sprite/button_green/spriteFrame');
        this.propPurchaseView.title.sizeMode = Sprite.SizeMode.RAW;
        n = this.propPurchaseView.closeButtonNode;
        r = Sprite.SizeMode.RAW;
        n.getComponentsInChildren(Sprite).forEach(function (e) {
            e.sizeMode = r;
        });
        this.setExtraSpriteFrame(this.propPurchaseView.title, a.titlePath);
        this.setSpriteFrame(this.propPurchaseView.icon, a.iconPath);
        this.propPurchaseView.description.string = a.purchaseDescription;
        this.propPurchaseView.coinCost.string = String(GAME_ECONOMY_CONFIG.gameplayPropCoinCost);
        this.propPurchaseView.coinButton.interactable = !0;
        this.propPurchaseView.root.active = !0;
        this.showCoinBar();
        playPopupOpenAnimation(
            null != (i = this.propPurchaseView.root.getChildByName('Panel')) ? i : this.propPurchaseView.root
        );
        playPopupElementGroups([
            ae(this.propPurchaseView.closeButtonNode),
            ae(this.propPurchaseView.freeButtonNode),
            ae(this.propPurchaseView.coinButtonNode)
        ]);
    }
    hidePropPurchase() {
        this.propPurchaseView.root.active = !1;
        this.hideCoinBar();
    }
    showPropGuide(e, t) {
        var i = 'magnet' === e;
        this.guideFocusRect = t;
        this.propGuideView.title.string = i ? '任意指' : '吸尘器';
        this.propGuideView.description.string = i ? '选择任意一个炮台进入槽位' : '选择一种颜色清理!';
        this.setExtraSpriteFrame(this.propGuideView.panelSprite, 'sprite/card3/spriteFrame');
        this.setSpriteFrame(this.propGuideView.icon, i ? ee.magnet.iconPath : ee.vacuum.iconPath);
        this.propTray.active = !1;
        this.propButtons.forEach(function (e) {
            e.active = !1;
        });
        this.propCountLabels.forEach(function (e) {
            e.node.active = !1;
        });
        this.layoutGuidePanel(e);
        this.propGuideView.root.active = !0;
    }
    hidePropGuide() {
        var e = this;
        this.guideFocusRect = null;
        this.propGuideView.root.active = !1;
        this.propTray.active = !0;
        this.propButtons.forEach(function (e) {
            e.active = !0;
        });
        this.propCountLabels.forEach(function (t, i) {
            t.node.active = e.propCountBadges[i].active;
        });
    }
    showFirstLevelSelectTutorial(e) {
        var t = this.screenToUiPosition(e);
        var i = this.firstLevelTutorialView;
        var n = i.root;
        var r = i.copy;
        var a = i.hand;
        r.node.setPosition(0, 0, 0);
        this.setExtraSpriteFrame(r, 'sprite/tutorial_select_copy/spriteFrame');
        this.startTutorialCopyBreathing(r);
        a.node.setPosition(t.x + 90, t.y - 70, 0);
        a.node.setRotationFromEuler(0, 0, 270);
        a.node.setScale(1, 1, 1);
        this.setExtraSpriteFrame(a, 'sprite/hand/spriteFrame');
        Tween.stopAllByTarget(a.node);
        tween(a.node)
            .to(
                0.32,
                {
                    scale: new Vec3(0.88, 0.88, 1)
                },
                {
                    easing: 'sineInOut'
                }
            )
            .to(
                0.32,
                {
                    scale: Vec3.ONE
                },
                {
                    easing: 'sineInOut'
                }
            )
            .union()
            .repeatForever()
            .start();
        n.active = !0;
    }
    showFirstLevelRotateTutorial(e) {
        var t = this.screenToUiPosition(e);
        var i = this.firstLevelTutorialView;
        var n = i.root;
        var r = i.copy;
        var a = i.hand;
        var o = t.x + 270;
        var s = new Vec3(o, t.y + 160, 0);
        var h = new Vec3(o, t.y - 160, 0);
        r.node.setPosition(0, 0, 0);
        this.setExtraSpriteFrame(r, 'sprite/tutorial_rotate_copy/spriteFrame');
        this.startTutorialCopyBreathing(r);
        a.node.setPosition(s);
        a.node.setRotationFromEuler(0, 0, 270);
        a.node.setScale(1, 1, 1);
        this.setExtraSpriteFrame(a, 'sprite/hand/spriteFrame');
        Tween.stopAllByTarget(a.node);
        tween(a.node)
            .to(
                0.9,
                {
                    position: h
                },
                {
                    easing: 'sineInOut'
                }
            )
            .delay(0.2)
            .call(function () {
                return a.node.setPosition(s);
            })
            .union()
            .repeatForever()
            .start();
        n.active = !0;
    }
    hideFirstLevelTutorial() {
        this.stopTutorialCopyBreathing(this.firstLevelTutorialView.copy);
        Tween.stopAllByTarget(this.firstLevelTutorialView.hand.node);
        this.firstLevelTutorialView.root.active = !1;
    }
    showRotateHint(e) {
        var t = this.screenToUiPosition(e);
        var i = this.rotateHintView;
        var n = i.root;
        var r = i.copy;
        var a = i.hand;
        var o = t.x + 270;
        var s = new Vec3(o, t.y + 160, 0);
        var h = new Vec3(o, t.y - 160, 0);
        r.node.setPosition(0, 0, 0);
        r.node.setScale(1, 1, 1);
        this.setExtraSpriteFrame(r, 'sprite/rotate_hint_copy/spriteFrame');
        this.startTutorialCopyBreathing(r);
        a.node.setPosition(s);
        a.node.setRotationFromEuler(0, 0, 270);
        a.node.setScale(1, 1, 1);
        this.setExtraSpriteFrame(a, 'sprite/hand/spriteFrame');
        Tween.stopAllByTarget(a.node);
        tween(a.node)
            .to(
                0.9,
                {
                    position: h
                },
                {
                    easing: 'sineInOut'
                }
            )
            .delay(0.2)
            .call(function () {
                return a.node.setPosition(s);
            })
            .union()
            .repeatForever()
            .start();
        n.active = !0;
    }
    hideRotateHint() {
        this.stopTutorialCopyBreathing(this.rotateHintView.copy);
        Tween.stopAllByTarget(this.rotateHintView.hand.node);
        this.rotateHintView.root.active = !1;
    }
    startTutorialCopyBreathing(e) {
        var t = e.node;
        Tween.stopAllByTarget(t);
        t.setScale(1, 1, 1);
        tween(t)
            .to(
                0.55,
                {
                    scale: new Vec3(1.06, 1.06, 1)
                },
                {
                    easing: 'sineInOut'
                }
            )
            .to(
                0.55,
                {
                    scale: Vec3.ONE
                },
                {
                    easing: 'sineInOut'
                }
            )
            .union()
            .repeatForever()
            .start();
    }
    stopTutorialCopyBreathing(e) {
        Tween.stopAllByTarget(e.node);
        e.node.setScale(1, 1, 1);
    }
    isPropGuideTouchAllowed(e, t) {
        var i = this.guideFocusRect;
        return null !== i && e >= i.minX && e <= i.maxX && t >= i.minY && t <= i.maxY;
    }
    showSettings() {
        this.settingsPopup.show();
    }
    preloadSettingsAssets() {
        this.settingsPopup.preloadAssets();
        for (var e = 0, t = [j, W, q, K, Y, J, Q]; e < t.length; e++) {
            var i = t[e];
            resources.preload(i, SpriteFrame, function () {});
        }
        for (
            var n = 0,
                r = [
                    this.settingsPopupRoot,
                    this.overlay,
                    this.gameplayUnlockView.root,
                    this.completePanel,
                    this.revivePanel,
                    this.failedPanel
                ];
            n < r.length;
            n++
        ) {
            prewarmPopupNode(r[n]);
        }
    }
    showTestPanel(e?) {
        void 0 === e && (e = !1);
        this.settingsPopup.showTestPanel(e);
    }
    createDayNightToggle() {
        var e = te('DayNightToggle', this.hudRoot, 147, 75);
        var t = e.addComponent(Sprite);
        t.sizeMode = Sprite.SizeMode.CUSTOM;
        e.addComponent(Button).transition = Button.Transition.NONE;
        var i = te('DayNightToggleIcon', e, 63, 63).addComponent(Sprite);
        i.sizeMode = Sprite.SizeMode.CUSTOM;
        this.setSpriteFrame(t, Y);
        return {
            root: e,
            icon: i
        };
    }
    refreshDayNightToggle() {
        this.dayNightToggleIcon.node.setPosition(this.isNightModeEnabled ? 36 : -36, 0, 0);
        this.setSpriteFrame(this.dayNightToggleIcon, this.isNightModeEnabled ? Q : J);
    }
    setGameplayBottomScale(e) {
        this.gameplayBottomScale = Math.max(0.5, Math.min(1.2, e));
        this.applyGameplayBottomScale();
    }
    setAutoRotateEnabled(e) {
        this.autoRotateEnabledIcon.active = e;
        this.autoRotateDisabledIcon.active = !e;
    }
    setDockSlotCount(e) {
        var t = this;
        this.stopDockUnlockGlowSpines();
        var i = Math.max(6, Math.min(8, Math.floor(e)));
        this.dockUnlockIcons.forEach(function (e, n) {
            var r = 6 + n;
            e.active = r >= i;
            t.dockUnlockButtons[n].interactable = r === i;
        });
    }
    setDockSlotsVisible(e) {
        this.dockSlotRow.active = e;
        e || this.stopDockUnlockGlowSpines();
    }
    setDockUnlockEnabled(e) {
        var t = e
            ? this.dockUnlockIcons.findIndex(function (e) {
                  return e.active;
              })
            : -1;
        this.dockUnlockButtons.forEach(function (e, i) {
            e.interactable = i === t;
        });
    }
    playDockSlotUnlockEffect(e) {
        var t;
        var i = e - 6;
        var n = this.dockSlotRow.getChildByName('DockSlot' + (e + 1));
        !n ||
            i < 0 ||
            i >= this.dockUnlockGlowHandles.length ||
            (null == (t = this.dockUnlockGlowHandles[i]) || t.stop(),
            (this.dockUnlockGlowHandles[i] = this.dockUnlockGlowSpine.playOnce(n, {
                width: 200,
                height: 144
            })));
    }
    playBlasterRevealEffect(e) {
        this.dockUnlockGlowSpine.playOnce(this.uiRoot, {
            position: this.screenToUiPosition(e),
            width: 200,
            height: 144
        });
    }
    setDockSlotWarning(e, t?) {
        void 0 === t && (t = []);
        var i = new Set(t);
        var n = null === e ? 0 : 0.5 * (Math.sin(Math.max(0, e) * Math.PI * 4) + 1);
        this.dockSlotSprites.forEach(function (t, r) {
            if (i.has(r) && null !== e) {
                var a = Math.round(255 - 145 * n);
                t.color = new Color(255, a, a, 255);
            } else {
                t.color = new Color(255, 255, 255, 255);
            }
        });
    }
    placeBehindUi(e) {
        e.setSiblingIndex(Math.max(0, this.uiRoot.getSiblingIndex() - 1));
    }
    placeAboveUi(e) {
        e.setSiblingIndex(this.uiRoot.getSiblingIndex() + 1);
    }
    restoreBehindUi(e) {
        this.placeBehindUi(e);
    }
    getDockSlotScreenPosition(e) {
        var t = this.dockSlotRow.getChildByName('DockSlot' + (e + 1));
        return t ? this.backgroundCamera.worldToScreen(t.worldPosition, new Vec3()) : null;
    }
    startLevel(e, t?, i?, n?) {
        void 0 === t && (t = 0);
        void 0 === i && (i = [0, 0, 1]);
        void 0 === n && (n = 5);
        this.hideDifficultySurge();
        this.hideMegaMergeGuide();
        this.hideFirstLevelTutorial();
        this.state.startLevel(e);
        this.updateLevelTitleArtwork(this.state.levelIndex);
        this.updateLevelThumbnails(this.state.levelIndex);
        this.completeLevelLabel.string = '第 ' + this.state.levelIndex + ' 关';
        this.failedLevelLabel.string = '第 ' + this.state.levelIndex + ' 关';
        this.updateCoins(t);
        this.updatePropCounts(i);
        this.updateStamina(n);
        this.setCompletionActionsEnabled(!0);
        this.renderCompletionUnlockProgress();
        this.hideModal();
    }
    updateLevelTitleArtwork(e) {
        var t = this;
        this.levelTitleLabel.string = '关卡' + e;
        this.levelTitleLabel.enabled = !0;
        this.levelTitleArtworkRoot.active = !1;
        var i = ++this.levelTitleArtworkRequest;
        var n = ['sprite/game_level_title/text_gk/spriteFrame'].concat(
            String(e)
                .split('')
                .map(function (e) {
                    return 'sprite/game_level_title/' + e + '/spriteFrame';
                })
        );
        resources.load(n, SpriteFrame, function (e, n) {
            var o;
            if (!e && i === t.levelTitleArtworkRequest && t.levelTitleArtworkRoot.isValid) {
                for (var s = 0, l = [].concat(t.levelTitleArtworkRoot.children); s < l.length; s++) {
                    l[s].destroy();
                }
                var u = n.map(function (e) {
                    return e.rect;
                });
                var c = u.reduce(function (e, t) {
                    return e + t.width;
                }, 0);
                var h = u.reduce(function (e, t) {
                    return Math.max(e, t.height);
                }, 0);
                var p = 0.5 * -c;
                n.forEach(function (e, i) {
                    var n = u[i];
                    var o = new Node('LevelTitlePart' + (i + 1));
                    o.layer = Layers.Enum.UI_2D;
                    o.addComponent(UITransform).setContentSize(n.width, n.height);
                    var s = o.addComponent(Sprite);
                    s.sizeMode = Sprite.SizeMode.CUSTOM;
                    s.spriteFrame = e;
                    o.setPosition(p + 0.5 * n.width, 0, 0);
                    t.levelTitleArtworkRoot.addChild(o);
                    p += n.width;
                });
                null == (o = t.levelTitleArtworkRoot.getComponent(UITransform)) || o.setContentSize(c, h);
                var f = 75 / h;
                t.levelTitleArtworkRoot.setScale(f, f, 1);
                t.levelTitleArtworkRoot.active = !0;
                t.levelTitleLabel.enabled = !1;
            } else {
                e && console.warn('[GameUI] Failed to load level title artwork', e);
            }
        });
    }
    createLevelThumbnailRow() {
        var e = this;
        var t = new Node('LevelThumbnailRow');
        t.layer = Layers.Enum.UI_2D;
        t.addComponent(UITransform).setContentSize(393, 69);
        this.hudRoot.addChild(t);
        for (
            var i = function () {
                    var i = new Node('LevelThumbnailSlot' + (n + 1));
                    i.layer = Layers.Enum.UI_2D;
                    i.addComponent(UITransform).setContentSize(69, 69);
                    t.addChild(i);
                    var o = i.addComponent(Sprite);
                    o.sizeMode = Sprite.SizeMode.CUSTOM;
                    resources.load('sprite/level-thumbnail-card/spriteFrame', SpriteFrame, function (e, t) {
                        !e && i.isValid && (o.spriteFrame = t);
                    });
                    var s = new Node('Thumbnail');
                    s.layer = Layers.Enum.UI_2D;
                    s.addComponent(UITransform).setContentSize(55, 55);
                    i.addChild(s);
                    var l = s.addComponent(Sprite);
                    l.sizeMode = Sprite.SizeMode.CUSTOM;
                    i.active = !1;
                    e.levelThumbnailSlots.push({
                        root: i,
                        card: o,
                        thumbnail: l
                    });
                },
                n = 0;
            n < 5;
            n += 1
        ) {
            i();
        }
        return t;
    }
    updateLevelThumbnails(e) {
        for (var t = this, i = ++this.levelThumbnailRequest, n = [], r = e - 2; r <= e + 2; r += 1) {
            r >= 1 && n.push(r);
        }
        var a = 69 * n.length + 12 * Math.max(0, n.length - 1);
        this.levelThumbnailSlots.forEach(function (t, i) {
            var r = n[i];
            t.root.active = void 0 !== r;
            t.thumbnail.spriteFrame = null;
            if (void 0 !== r) {
                t.root.setPosition(0.5 * -a + 34.5 + 81 * i, 0, 0);
                var o = r === e ? 1.15 : 0.82;
                t.root.setScale(o, o, 1);
            }
        });
        n.forEach(function (e, n) {
            var r = t.levelThumbnailSlots[n];
            if (null != r && r.root.active) {
                var a = levelDataIndexForProgress(e, t.getLevelCount());
                var o = levelThumbnailLocalPathForIndex(a);
                resources.load(o, ImageAsset, function (e, n) {
                    if (!e && n && i === t.levelThumbnailRequest && t.levelThumbnailRoot.isValid) {
                        var a = new Texture2D();
                        a.image = n;
                        var s = new SpriteFrame();
                        s.texture = a;
                        r.thumbnail.spriteFrame = s;
                    } else {
                        e && console.warn('[GameUI] Failed to load level thumbnail: ' + o, e);
                    }
                });
            }
        });
    }
    showLevelTransition() {
        this.levelTransition.active = !0;
        this.levelTransition.setSiblingIndex(this.uiRoot.children.length - 1);
        this.startLevelTransitionPatternScroll();
        this.startLevelTransitionIconPulse();
    }
    createLevelTransitionPattern() {
        var e = this;
        var i = new Node('LevelTransitionPattern');
        i.layer = Layers.Enum.UI_2D;
        i.addComponent(UITransform);
        this.levelTransition.insertChild(i, 1);
        resources.load($, SpriteFrame, function (n, r) {
            if (n) {
                console.warn('[LevelTransition] Failed to load ' + $, n);
            } else {
                e.levelTransitionPatternSpriteFrame = r;
                for (var a, o = createForOfIteratorHelperLoose(i.children); !(a = o()).done; ) {
                    var s = a.value.getComponent(Sprite);
                    s && (s.spriteFrame = r);
                }
            }
        });
        return i;
    }
    rebuildLevelTransitionPattern() {
        for (var e = 0, t = [].concat(this.levelTransitionPattern.children); e < t.length; e++) {
            t[e].destroy();
        }
        var i = this.layout.visibleWidth;
        var n = this.layout.visibleHeight;
        ce(this.levelTransitionPattern, i, n);
        for (var o = Math.ceil(n / 330) + 4, s = Math.ceil(i / 360) + 4, l = -2; l < o - 2; l += 1) {
            for (var u = 180 * Math.abs(l % 2), c = -2; c < s - 2; c += 1) {
                var h = new Node('LevelTransitionPattern_' + l + '_' + c);
                h.layer = Layers.Enum.UI_2D;
                h.addComponent(UITransform).setContentSize(125, 138);
                h.setPosition(0.5 * -i + 360 * c + u, 0.5 * -n + 330 * l);
                h.angle = -45;
                var p = h.addComponent(Sprite);
                p.sizeMode = Sprite.SizeMode.CUSTOM;
                p.spriteFrame = this.levelTransitionPatternSpriteFrame;
                this.levelTransitionPattern.addChild(h);
            }
        }
    }
    startLevelTransitionPatternScroll() {
        var e = this;
        Tween.stopAllByTarget(this.levelTransitionPattern);
        this.levelTransitionPattern.setPosition(0, 0, 0);
        tween(this.levelTransitionPattern)
            .to(6, {
                position: new Vec3(180, 330, 0)
            })
            .call(function () {
                return e.levelTransitionPattern.setPosition(0, 0, 0);
            })
            .union()
            .repeatForever()
            .start();
    }
    startLevelTransitionIconPulse() {
        Tween.stopAllByTarget(this.levelTransitionIcon);
        this.levelTransitionIcon.setScale(0.9, 0.9, 1);
        tween(this.levelTransitionIcon)
            .to(
                0.55,
                {
                    scale: new Vec3(1.08, 1.08, 1)
                },
                {
                    easing: 'sineInOut'
                }
            )
            .to(
                0.55,
                {
                    scale: new Vec3(0.9, 0.9, 1)
                },
                {
                    easing: 'sineInOut'
                }
            )
            .union()
            .repeatForever()
            .start();
    }
    showGameplayUnlock(e) {
        this.hideFirstLevelTutorial();
        this.gameplayUnlockView.name.string = e.name;
        this.gameplayUnlockView.description.string = e.description;
        this.setResultSpriteFrame(this.gameplayUnlockView.title, 'sprite/gameplay_unlock_title/spriteFrame');
        this.setResultSpriteFrame(this.gameplayUnlockView.feature, e.spritePath, 520, 520);
        this.gameplayUnlockView.root.setSiblingIndex(this.uiRoot.children.length - 1);
        this.gameplayUnlockView.root.active = !0;
        this.playGameplayUnlockGlow();
        var t = [
            [this.gameplayUnlockView.title.node],
            [this.gameplayUnlockView.feature.node],
            [this.gameplayUnlockView.name.node],
            [this.gameplayUnlockView.unlocked],
            [this.gameplayUnlockView.description.node],
            [this.gameplayUnlockView.continueButton]
        ];
        playPopupOpenAnimation(this.gameplayUnlockView.content, {
            animateContent: !1,
            sound: 'newItem'
        });
        playPopupElementGroups(t);
    }
    hideGameplayUnlock() {
        this.stopGameplayUnlockGlow();
        this.gameplayUnlockView.root.active = !1;
    }
    showMegaMergeGuide() {
        this.hideFirstLevelTutorial();
        var e = this.megaMergeGuideView;
        e.root.setSiblingIndex(this.uiRoot.children.length - 1);
        e.root.active = !0;
        playPopupOpenAnimation(e.content, {
            animateContent: !1,
            sound: 'newItem'
        });
        playPopupElementGroups([[e.title], [e.megaBlaster], [e.arrow], e.sources, [e.instruction], [e.continueButton]]);
    }
    hideMegaMergeGuide() {
        this.megaMergeGuideView.root.active = !1;
    }
    hideLevelTransition() {
        Tween.stopAllByTarget(this.levelTransitionPattern);
        Tween.stopAllByTarget(this.levelTransitionIcon);
        this.levelTransitionIcon.setScale(1, 1, 1);
        this.levelTransition.active = !1;
    }
    showDifficultySurgeForLevel(e, t) {
        e !== DIFFICULTY_SURGE_LEVEL ? null == t || t() : this.showDifficultySurge(t);
    }
    setInfiniteStamina(e) {
        this.infiniteStamina !== e &&
            ((this.infiniteStamina = e),
            (this.animatingLostHeartIndex = null),
            this.heartNodes.forEach(function (t, i) {
                t.active = !e || 2 === i;
            }),
            this.heartNodes[2].setScale(e ? 1.25 : 1, e ? 1.25 : 1, 1),
            this.heartActiveNodes.forEach(function (e) {
                Tween.stopAllByTarget(e);
                e.active = !1;
                e.setScale(1, 1, 1);
                var t = e.getComponent(UIOpacity);
                t && (t.opacity = 255);
            }),
            e
                ? this.setSpriteFrame(this.failedInfiniteHeartSprite, 'sprite/heart_infinite/spriteFrame')
                : (this.spriteLoadPaths.delete(this.failedInfiniteHeartSprite),
                  (this.failedInfiniteHeartSprite.spriteFrame = this.failedEmptyHeartSpriteFrame)));
    }
    updateStaminaStatus(e) {
        var t = 'infinite' === e.mode;
        this.staminaHeartValue.node.active = !t;
        if (t) {
            this.setSpriteFrame(this.staminaHeart, 'sprite/heart_infinite/spriteFrame');
            return void (this.staminaValue.string = ne(e.infiniteRemainingMs));
        }
        this.spriteLoadPaths.delete(this.staminaHeart);
        this.staminaHeart.spriteFrame = this.normalStaminaHeartSpriteFrame;
        this.staminaHeartValue.string = String(e.current);
        this.staminaValue.string = e.current >= e.max ? '已满' : ne(e.regenRemainingMs);
    }
    updateStamina(e, t?) {
        var i;
        var n = this;
        void 0 === t && (t = e);
        if (this.infiniteStamina) {
            this.heartActiveNodes.forEach(function (e) {
                e.active = !1;
            });
        } else {
            var r = Math.max(0, Math.min(this.heartActiveNodes.length, Math.floor(e)));
            var a = Math.max(0, Math.min(this.heartActiveNodes.length, Math.floor(t)));
            var o = r < a && a > 0;
            var s = o ? r : -1;
            var l = o ? s : this.animatingLostHeartIndex;
            this.heartActiveNodes.forEach(function (e, t) {
                e.active = t < r || t === l;
            });
            if (o) {
                var h = this.heartActiveNodes[s];
                if (h) {
                    var d = null != (i = h.getComponent(UIOpacity)) ? i : h.addComponent(UIOpacity);
                    this.animatingLostHeartIndex = s;
                    tween(h).stop();
                    h.setScale(1, 1, 1);
                    d.opacity = 255;
                    tween(h)
                        .to(0.12, {
                            scale: new Vec3(1.5, 1.5, 1)
                        })
                        .parallel(
                            tween(h).to(0.16, {
                                scale: new Vec3(1.65, 1.65, 1)
                            }),
                            tween(d).to(0.16, {
                                opacity: 0
                            })
                        )
                        .call(function () {
                            n.animatingLostHeartIndex === s && (n.animatingLostHeartIndex = null);
                            h.active = !1;
                            h.setScale(1, 1, 1);
                            d.opacity = 255;
                        })
                        .start();
                }
            }
        }
    }
    updateCoins(e) {
        var t = Math.max(0, Math.floor(e));
        this.coinLabel.string = (function (e) {
            if (e < 1e3) {
                return String(e);
            }
            var t = e / 1e3;
            return (Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2)) + 'K';
        })(t);
    }
    setCompletionRewardAmounts(e, t) {
        var i = Math.max(0, Math.floor(e));
        var n = Math.max(0, Math.floor(t));
        this.completionRewardLabel.string = '+' + i;
        this.doubleRewardLabel.string = String(n);
    }
    setCompletionActionsEnabled(e) {
        this.doubleRewardButton.interactable = e;
        this.nextLevelButton.interactable = e;
    }
    setCompletionShareEnabled(e) {
        this.completionShareButton.interactable = e;
    }
    setCompletionShareRewardAvailable(e) {
        this.completionShareRewardAvailable = e;
        this.completionShareRewardBubble.active = this.completePanel.active && e;
    }
    updatePropCounts(e) {
        for (var t = 0; t < this.propVideoBadges.length; t += 1) {
            var i;
            var n = Math.max(0, Math.floor(null != (i = e[t]) ? i : 0));
            this.propVideoBadges[t].active = 0 === n;
            this.propCountBadges[t].active = n > 0;
            this.propCountLabels[t].node.active = n > 0 && !this.propGuideView.root.active;
            this.propCountLabels[t].string = String(n);
        }
    }
    showCompleted() {
        if (!this.state.complete()) {
            return !1;
        }
        this.renderCompletionUnlockProgress();
        this.showMode('completed');
        this.stopCompletionFireworks();
        var e = 0.5 * this.layout.visibleWidth;
        this.completionFireworksHandles[0] = this.completionFireworksSpine.playOnce(this.completePanel, {
            position: new Vec3(-e, 160, 0),
            scale: 1.5,
            width: 256,
            height: 400
        });
        this.completionFireworksHandles[1] = this.completionFireworksSpine.playOnce(this.completePanel, {
            position: new Vec3(e, 160, 0),
            scale: 1.5,
            flipX: !0,
            width: 256,
            height: 400
        });
        return !0;
    }
    playWorldCompletionConfetti(e) {
        this.completionConfetti.playWorldBurst(e);
    }
    playCompletionCoinReward(e, t, i, n) {
        var r = this;
        var a = (e > 1 ? this.doubleRewardButton.node : this.nextLevelButton.node).getWorldPosition(new Vec3());
        var o = this.coinIcon.node.getWorldPosition(new Vec3());
        var s = this.uiRoot.inverseTransformPoint(new Vec3(), a);
        var l = this.uiRoot.inverseTransformPoint(new Vec3(), o);
        var h = this.coinIcon.spriteFrame;
        var d = t + i;
        var p = !1;
        var f = !1;
        var m = function () {
            p && f && (r.updateCoins(d), n());
        };
        var g = !1;
        var v = function () {
            g ||
                ((g = !0),
                gameAudio.playSfx('coinReward'),
                tween({
                    value: t
                })
                    .to(
                        0.8,
                        {
                            value: d
                        },
                        {
                            easing: 'quadOut',
                            onUpdate: function (e) {
                                r.updateCoins(Math.round(e.value));
                            }
                        }
                    )
                    .call(function () {
                        r.updateCoins(d);
                        p = !0;
                        m();
                    })
                    .start());
        };
        if (!h) {
            v();
            f = !0;
            return void m();
        }
        this.completionCoinReward.play(s, l, h, v, function () {
            f = !0;
            m();
        });
    }
    showStuck() {
        var e = this.state.onStuck();
        ('revive' !== e && 'failed' !== e) || this.showMode(e);
        return e;
    }
    acceptRevive() {
        return !!this.state.acceptRevive() && (this.hideModal(), !0);
    }
    abandonRevive() {
        return !!this.state.abandonRevive() && (this.showMode('failed'), !0);
    }
    hideModal() {
        this.stopCompletionFireworks();
        this.stopReviveGuideSpine();
        this.setDockSlotWarning(null);
        this.settingsPopup.hide();
        this.hidePropPurchase();
        this.hidePropGuide();
        this.hideGameplayUnlock();
        this.overlay.active = !1;
        this.homeButton.active = !1;
        this.completionShareButton.node.active = !1;
        this.completionShareRewardBubble.active = !1;
        this.completePanel.active = !1;
        this.revivePanel.active = !1;
        this.failedPanel.active = !1;
        this.hideStaminaStatus();
        this.hideCoinBar();
    }
    showPreviewMode(e) {
        if ('playing' === e) {
            this.state.resumePlaying();
            return void this.hideModal();
        }
        this.state.startLevel(this.state.levelIndex);
        'completed' !== e
            ? (this.showStuck(), 'failed' === e && (this.state.acceptRevive(), this.showStuck()))
            : this.showCompleted();
    }
    destroy() {
        this.levelThumbnailRequest += 1;
        this.stopCompletionFireworks();
        this.completionFireworksSpine.destroy();
        this.stopReviveGuideSpine();
        this.reviveGuideSpine.destroy();
        this.stopDockUnlockGlowSpines();
        this.dockUnlockGlowSpine.destroy();
        this.stopGameplayUnlockGlow();
        this.gameplayUnlockGlowSpine.destroy();
        this.hideDifficultySurge();
        this.completionConfetti.destroy();
        this.completionCoinReward.destroy();
        this.settingsPopup.destroy();
        this.exitRestartConfirmPopup.destroy();
        for (var e, i = createForOfIteratorHelperLoose(this.buttonBindings); !(e = i()).done; ) {
            var n = e.value;
            n.node.off(Button.EventType.CLICK, n.callback);
        }
        this.buttonBindings.length = 0;
        this.gameplayCamera.clearFlags = this.previousGameplayClearFlags;
        this.backgroundCameraNode.destroy();
        this.backgroundCanvasNode.destroy();
        this.uiRoot.destroy();
    }
    createDifficultySurgeView() {
        var e = te('DifficultySurgeOverlay', this.uiRoot, this.layout.visibleWidth, this.layout.visibleHeight);
        e.addComponent(BlockInputEvents);
        var t = te('Mask', e, this.layout.visibleWidth, this.layout.visibleHeight);
        ie(t, this.layout.visibleWidth, this.layout.visibleHeight);
        var i = 1.08 * this.layout.visibleWidth;
        var n = te('Banner', e, i, i / 2.052919708029197);
        var r = n.addComponent(Sprite);
        var o = n.addComponent(UIOpacity);
        r.sizeMode = Sprite.SizeMode.CUSTOM;
        n.active = !1;
        e.active = !1;
        he(e, Layers.Enum.UI_2D);
        return {
            root: e,
            mask: t,
            banner: n,
            bannerSprite: r,
            bannerOpacity: o
        };
    }
    showDifficultySurge(e) {
        var t = this;
        var i = this.difficultySurgeView;
        var n = i.root;
        var r = i.banner;
        var a = i.bannerSprite;
        var o = i.bannerOpacity;
        var s = ++this.difficultySurgeSequence;
        var h = function () {
            s === t.difficultySurgeSequence && (t.hideDifficultySurge(), null == e || e());
        };
        n.setSiblingIndex(this.uiRoot.children.length - 1);
        n.active = !0;
        r.active = !1;
        this.setExtraSpriteFrame(
            a,
            'sprite/hard/spriteFrame',
            function () {
                if (s === t.difficultySurgeSequence && n.active && t.state.levelIndex === DIFFICULTY_SURGE_LEVEL) {
                    var e = ue(r).contentSize.width;
                    var i = 0.5 * t.layout.visibleWidth + 0.5 * e + 80;
                    var a = i * Math.tan((17 * Math.PI) / 180);
                    var d = new Vec3(-i, -a, 0);
                    Tween.stopAllByTarget(r);
                    Tween.stopAllByTarget(o);
                    r.setPosition(d);
                    o.opacity = 255;
                    r.active = !0;
                    gameAudio.playSfx('difficultySurge');
                    tween(r)
                        .to(
                            0.32,
                            {
                                position: Vec3.ZERO
                            },
                            {
                                easing: 'cubicOut'
                            }
                        )
                        .start();
                    tween(o)
                        .delay(0.32 + 0.5)
                        .to(
                            0.32,
                            {
                                opacity: 0
                            },
                            {
                                easing: 'sineIn'
                            }
                        )
                        .call(h)
                        .start();
                }
            },
            function () {
                s === t.difficultySurgeSequence && h();
            }
        );
    }
    hideDifficultySurge() {
        var e = this.difficultySurgeView;
        var t = e.root;
        var i = e.banner;
        var n = e.bannerSprite;
        var r = e.bannerOpacity;
        this.difficultySurgeSequence += 1;
        Tween.stopAllByTarget(i);
        Tween.stopAllByTarget(r);
        r.opacity = 255;
        this.spriteLoadPaths.delete(n);
        i.active = !1;
        t.active = !1;
    }
    createPropPurchaseView(e, t) {
        var i = instantiate(e);
        this.uiRoot.addChild(i);
        var n = re(i, 'Mask');
        var r = re(i, 'Panel');
        var s = le(r);
        var l = le(re(r, 'Title'));
        var u = le(re(r, 'Icon'));
        var c = oe(re(r, 'Description'));
        var h = re(r, 'FreeButton');
        var d = le(h);
        this.bindCreatedButton(h, t.onPropPurchaseFree);
        var p = re(r, 'CoinButton');
        var f = le(p);
        var m = se(p);
        var g = oe(re(p, 'CoinCost'));
        g.string = String(GAME_ECONOMY_CONFIG.gameplayPropCoinCost);
        g.overflow = Label.Overflow.NONE;
        this.bindCreatedButton(p, t.onPropPurchaseCoins);
        var v = re(r, 'CloseButton');
        this.bindCreatedButton(v, t.onPropPurchaseClose);
        i.active = !1;
        he(i, Layers.Enum.UI_2D);
        return {
            root: i,
            mask: n,
            panelSprite: s,
            closeButtonNode: v,
            freeButtonNode: h,
            freeButtonSprite: d,
            coinButtonNode: p,
            coinButtonSprite: f,
            title: l,
            icon: u,
            description: c,
            coinCost: g,
            coinButton: m
        };
    }
    createPropGuideView(e, t) {
        var i = instantiate(e);
        this.uiRoot.addChild(i);
        var n = re(i, 'Mask');
        var r = re(i, 'GuidePanel');
        var o = le(r);
        var s = le(re(r, 'Icon'));
        var l = oe(re(r, 'Title'));
        var u = oe(re(r, 'Description'));
        var c = re(r, 'CloseButton');
        this.bindCreatedButton(c, t.onPropGuideClose);
        i.active = !1;
        he(i, Layers.Enum.UI_2D);
        return {
            root: i,
            mask: n,
            panel: r,
            panelSprite: o,
            icon: s,
            title: l,
            description: u
        };
    }
    createFirstLevelTutorialView() {
        var e = te('FirstLevelTutorial', this.uiRoot, this.layout.visibleWidth, this.layout.visibleHeight);
        ie(
            te('TutorialMask', e, this.layout.visibleWidth, this.layout.visibleHeight),
            this.layout.visibleWidth,
            this.layout.visibleHeight
        );
        var t = te('TutorialCopy', e, 1, 1).addComponent(Sprite);
        t.sizeMode = Sprite.SizeMode.RAW;
        var i = te('TutorialHand', e, 140, 142).addComponent(Sprite);
        i.sizeMode = Sprite.SizeMode.RAW;
        e.active = !1;
        he(e, Layers.Enum.UI_2D);
        t.node.layer = FIRST_LEVEL_TUTORIAL_CONTENT_LAYER;
        i.node.layer = FIRST_LEVEL_TUTORIAL_CONTENT_LAYER;
        return {
            root: e,
            copy: t,
            hand: i
        };
    }
    createRotateHintView() {
        var e = te('RotateHint', this.uiRoot, this.layout.visibleWidth, this.layout.visibleHeight);
        var t = te('RotateHintCopy', e, 1, 1).addComponent(Sprite);
        t.sizeMode = Sprite.SizeMode.RAW;
        var i = te('RotateHintHand', e, 140, 142).addComponent(Sprite);
        i.sizeMode = Sprite.SizeMode.RAW;
        e.active = !1;
        he(e, Layers.Enum.UI_2D);
        return {
            root: e,
            copy: t,
            hand: i
        };
    }
    createGameplayUnlockView(e) {
        var t = this;
        var i = instantiate(e);
        this.uiRoot.addChild(i);
        var n = re(i, 'Mask');
        var r = re(i, 'Content');
        var o = le(re(r, 'Title'));
        var s = le(re(r, 'Feature'));
        var l = oe(re(r, 'FeatureName'));
        var u = re(r, 'Unlocked');
        var c = oe(re(r, 'Description'));
        var h = re(r, 'Continue');
        o.sizeMode = Sprite.SizeMode.RAW;
        i.active = !1;
        he(i, Layers.Enum.UI_2D);
        this.bindCreatedButton(h, function () {
            return t.hideGameplayUnlock();
        });
        return {
            root: i,
            mask: n,
            content: r,
            title: o,
            feature: s,
            name: l,
            unlocked: u,
            description: c,
            continueButton: h
        };
    }
    createMegaMergeGuideView(e) {
        var t = this;
        var i = instantiate(e);
        this.uiRoot.addChild(i);
        var n = re(i, 'Content');
        var r = re(n, 'Title');
        var o = re(n, 'MegaBlaster');
        var s = re(n, 'Arrow');
        var l = [re(n, 'Source1'), re(n, 'Source2'), re(n, 'Source3')];
        var u = re(n, 'Instruction');
        var c = re(n, 'Continue');
        i.active = !1;
        he(i, Layers.Enum.UI_2D);
        this.bindCreatedButton(c, function () {
            return t.hideMegaMergeGuide();
        });
        return {
            root: i,
            content: n,
            title: r,
            megaBlaster: o,
            arrow: s,
            sources: l,
            instruction: u,
            continueButton: c
        };
    }
    playGameplayUnlockGlow() {
        if (!this.gameplayUnlockGlowHandle || this.gameplayUnlockGlowHandle.stopped) {
            var e = this.gameplayUnlockView.feature.node.parent;
            e &&
                (this.gameplayUnlockGlowHandle = this.gameplayUnlockGlowSpine.playLoop(e, {
                    position: this.gameplayUnlockView.feature.node.position,
                    scale: 2.5,
                    width: 940,
                    height: 252,
                    siblingIndex: this.gameplayUnlockView.feature.node.getSiblingIndex()
                }));
        }
    }
    stopGameplayUnlockGlow() {
        var e;
        null == (e = this.gameplayUnlockGlowHandle) || e.stop();
        this.gameplayUnlockGlowHandle = null;
    }
    screenToUiPosition(e) {
        var t;
        var i = (null != (t = this.uiCamera) ? t : this.backgroundCamera).screenToWorld(
            new Vec3(e.x, e.y, 0),
            new Vec3()
        );
        return ue(this.uiRoot).convertToNodeSpaceAR(i, new Vec3());
    }
    bindCreatedButton(e, t) {
        var i = function () {
            gameAudio.playUiSoundForName(e.name);
            t();
        };
        e.on(Button.EventType.CLICK, i);
        this.buttonBindings.push({
            node: e,
            callback: i
        });
    }
    setSpriteFrame(e, t) {
        var i = this;
        this.spriteLoadPaths.set(e, t);
        loadSpriteFrame(t, function (n, r) {
            !n && r
                ? e.node.isValid && i.spriteLoadPaths.get(e) === t && (e.spriteFrame = r)
                : console.error('[GameUI] Failed to load ' + t, n);
        });
    }
    setExtraSpriteFrame(e, t, i?, n?) {
        var r = this;
        this.spriteLoadPaths.set(e, t);
        loadStartupBundle(STARTUP_BUNDLES.extra)
            .then(function (a) {
                return a.load(t, SpriteFrame, function (a, o) {
                    if (a || !o) {
                        console.error('[GameUI] Failed to load ' + t + ' from ' + STARTUP_BUNDLES.extra, a);
                        return void (null == n || n());
                    }
                    e.node.isValid && r.spriteLoadPaths.get(e) === t && ((e.spriteFrame = o), null == i || i());
                });
            })
            .catch(function (e) {
                console.error('[GameUI] Failed to load bundle ' + STARTUP_BUNDLES.extra, e);
                null == n || n();
            });
    }
    setResultSpriteFrame(e, t, i?, n?) {
        var r = this;
        void 0 === i && (i = 0);
        void 0 === n && (n = 0);
        this.spriteLoadPaths.set(e, t);
        loadStartupBundle(STARTUP_BUNDLES.result)
            .then(function (a) {
                return a.load(t, SpriteFrame, function (a, o) {
                    if (!a && o) {
                        if (e.node.isValid && r.spriteLoadPaths.get(e) === t && ((e.spriteFrame = o), i > 0 && n > 0)) {
                            var s = o.rect;
                            var l = Math.min(i / Math.max(1, s.width), n / Math.max(1, s.height));
                            ue(e.node).setContentSize(s.width * l, s.height * l);
                        }
                    } else {
                        console.error('[GameUI] Failed to load ' + t + ' from ' + STARTUP_BUNDLES.result, a);
                    }
                });
            })
            .catch(function (e) {
                console.error('[GameUI] Failed to load bundle ' + STARTUP_BUNDLES.result, e);
            });
    }
    createCompletionFeatureReveal(e) {
        e.color = Color.BLACK;
        var t = ue(e.node);
        var i = new Node('FeatureReveal');
        i.layer = e.node.layer;
        e.node.addChild(i);
        i.addComponent(UITransform).setContentSize(t.contentSize);
        return i.addComponent(Sprite);
    }
    renderCompletionUnlockProgress() {
        var e = getGameplayUnlockProgress(this.state.levelIndex);
        this.setCompletionFeatureLayout(null !== e);
        e &&
            ((this.completionUnlockHintLabel.string =
                0 === e.remainingLevels ? '已解锁新玩法' : '还剩' + e.remainingLevels + '关解锁'),
            (this.completionProgressLabel.string = e.percent + '%'),
            (this.completionProgressBar.type = Sprite.Type.FILLED),
            (this.completionProgressBar.fillType = Sprite.FillType.HORIZONTAL),
            (this.completionProgressBar.fillStart = 0),
            (this.completionProgressBar.fillRange = e.ratio),
            (this.completionFeatureRevealRatio = e.ratio),
            this.completionFeatureReveal.spriteFrame && (this.completionFeatureReveal.fillRange = e.ratio),
            this.loadCompletionFeature(e.feature.spritePath));
    }
    setCompletionFeatureLayout(e) {
        var i = ue(this.completePanel);
        i.setContentSize(i.contentSize.width, e ? 1350 : 830);
        for (var n, r = createForOfIteratorHelperLoose(this.completionFeatureNodes); !(n = r()).done; ) {
            n.value.active = e;
        }
        this.completeLevelLabel.node.setPosition(
            this.completeLevelLabel.node.position.x,
            this.completeLevelExpandedY + (e ? 0 : -250),
            this.completeLevelLabel.node.position.z
        );
        for (var a, o = createForOfIteratorHelperLoose(this.completionCompactNodes); !(a = o()).done; ) {
            var s = a.value;
            var l = s.node;
            var u = s.expandedY;
            l.setPosition(l.position.x, u + (e ? 0 : 300), l.position.z);
        }
    }
    loadCompletionFeature(e) {
        var t = this;
        (this.completionFeatureLoadPath === e &&
            this.completionFeatureSilhouette.spriteFrame &&
            this.completionFeatureReveal.spriteFrame) ||
            ((this.completionFeatureLoadPath = e),
            loadStartupBundle(STARTUP_BUNDLES.result)
                .then(function (i) {
                    return i.load(e, SpriteFrame, function (i, n) {
                        !i && n
                            ? t.completionFeatureSilhouette.node.isValid &&
                              t.completionFeatureLoadPath === e &&
                              ((t.completionFeatureSilhouette.sizeMode = Sprite.SizeMode.TRIMMED),
                              (t.completionFeatureReveal.sizeMode = Sprite.SizeMode.TRIMMED),
                              (t.completionFeatureSilhouette.spriteFrame = n),
                              (t.completionFeatureReveal.spriteFrame = n),
                              ue(t.completionFeatureSilhouette.node).setContentSize(
                                  ue(t.completionFeatureReveal.node).contentSize
                              ),
                              (t.completionFeatureReveal.type = Sprite.Type.FILLED),
                              (t.completionFeatureReveal.fillType = Sprite.FillType.HORIZONTAL),
                              (t.completionFeatureReveal.fillStart = 0),
                              (t.completionFeatureReveal.fillRange = t.completionFeatureRevealRatio))
                            : console.error('[GameUI] Failed to load ' + e + ' from ' + STARTUP_BUNDLES.result, i);
                    });
                })
                .catch(function (e) {
                    console.error('[GameUI] Failed to load bundle ' + STARTUP_BUNDLES.result, e);
                }));
    }
    layoutGuidePanel(e) {
        var t = 0.5 * this.layout.visibleHeight;
        var i = 164 - t + Math.max(45, this.layout.safeInsets.bottom + 45);
        var n = 'magnet' === e ? t - 164 - 680 : i;
        this.propGuideView.panel.setPosition(0, Math.max(i, Math.min(t - 164 - 45, n)));
    }
    showMode(e) {
        'completed' !== e && this.stopCompletionFireworks();
        'revive' !== e && this.stopReviveGuideSpine();
        this.hideFirstLevelTutorial();
        this.overlay.active = !0;
        this.homeButton.active = 'completed' === e;
        this.completePanel.active = 'completed' === e;
        this.completionShareButton.node.active = 'completed' === e;
        this.completionShareRewardBubble.active = 'completed' === e && this.completionShareRewardAvailable;
        this.revivePanel.active = 'revive' === e;
        this.failedPanel.active = 'failed' === e;
        if ('revive' === e) {
            this.stopReviveGuideSpine();
            var t = ue(this.reviveSpineGuide);
            this.reviveGuideSpineHandle = this.reviveGuideSpine.playLoop(this.reviveSpineGuide, {
                width: t.contentSize.width,
                height: t.contentSize.height
            });
        }
        this.showCoinBar();
        var i = 'completed' === e ? this.completePanel : 'revive' === e ? this.revivePanel : this.failedPanel;
        playPopupOpenAnimation(i);
        var n =
            'completed' === e
                ? this.completeElementGroups
                : 'revive' === e
                  ? this.reviveElementGroups
                  : this.failedElementGroups;
        playPopupElementGroups(
            n.map(function (e) {
                return e.filter(function (e) {
                    return e.active;
                });
            })
        );
    }
    stopDockUnlockGlowSpines() {
        var e = this;
        this.dockUnlockGlowHandles.forEach(function (t, i) {
            null == t || t.stop();
            e.dockUnlockGlowHandles[i] = null;
        });
    }
    stopCompletionFireworks() {
        var e = this;
        this.completionFireworksHandles.forEach(function (t, i) {
            null == t || t.stop();
            e.completionFireworksHandles[i] = null;
        });
    }
    stopReviveGuideSpine() {
        var e;
        null == (e = this.reviveGuideSpineHandle) || e.stop();
        this.reviveGuideSpineHandle = null;
    }
    showCoinBar() {
        this.coinBar.active = !0;
        this.coinBar.setSiblingIndex(this.uiRoot.children.length - 1);
    }
    hideCoinBar() {
        this.coinBar.active = !1;
    }
    createBackgroundInfrastructure(e) {
        var t;
        var i = new Node('Game Background Camera');
        i.layer = Layers.Enum.UI_3D;
        i.setPosition(0, 0, 1e3);
        e.addChild(i);
        var n = i.addComponent(Camera);
        n.projection = Camera.ProjectionType.ORTHO;
        n.orthoHeight = 0.5 * this.layout.visibleHeight;
        n.near = 1;
        n.far = 2e3;
        n.priority = this.gameplayCamera.priority - 1;
        n.clearFlags = Camera.ClearFlag.SOLID_COLOR;
        n.clearColor = new Color(188, 231, 247, 255);
        n.visibility = Layers.Enum.UI_3D;
        var o = new Node('GameBackgroundCanvas');
        o.layer = Layers.Enum.UI_3D;
        e.addChild(o);
        var l = o.addComponent(Canvas);
        l.alignCanvasWithScreen = !1;
        l.cameraComponent = n;
        n.orthoHeight = 0.5 * this.layout.visibleHeight;
        (null != (t = o.getComponent(UITransform)) ? t : o.addComponent(UITransform)).setContentSize(
            this.layout.visibleWidth,
            this.layout.visibleHeight
        );
        this.gameplayCamera.clearFlags = Camera.ClearFlag.DEPTH_ONLY;
        return {
            camera: n,
            cameraNode: i,
            canvasNode: o
        };
    }
    bindAuthoredButtons(e) {
        var t = this;
        this.bindButton('GameHud/SettingsButton', e.onSettings);
        this.bindButton('GameHud/TestPanelButton', function () {
            return t.showTestPanel(!0);
        });
        this.bindButton('GameHud/AutoRotateButton', e.onAutoRotateToggle);
        this.dockUnlockButtons.forEach(function (i) {
            i.node.on(Button.EventType.CLICK, e.onUnlockDockSlot);
            t.buttonBindings.push({
                node: i.node,
                callback: e.onUnlockDockSlot
            });
        });
        for (
            var i = function (i) {
                    t.bindButton('GameHud/PropButton' + (i + 1), function () {
                        return e.onProp(i);
                    });
                },
                n = 0;
            n < 3;
            n += 1
        ) {
            i(n);
        }
        this.bindButton('GameResultOverlay/ResultHomeButton', e.onHome);
        this.bindButton('GameResultOverlay/CompletionShareButton', e.onShare);
        this.bindButton('GameResultOverlay/CompletePanel/DoubleRewardButton', e.onReward);
        this.bindButton('GameResultOverlay/CompletePanel/NextLevelButton', e.onNext);
        this.bindButton('GameResultOverlay/RevivePanel/CloseButton', e.onAbandonRevive);
        this.bindButton('GameResultOverlay/RevivePanel/FreeReviveButton', e.onRevive);
        se(re(this.uiRoot, 'GameResultOverlay/RevivePanel/CoinReviveButton')).clickEvents.length = 0;
        this.bindButton('GameResultOverlay/FailedPanel/CloseButton', e.onHome);
        this.bindButton('GameResultOverlay/FailedPanel/RetryButton', e.onRetry);
    }
    bindButton(e, t) {
        var i = re(this.uiRoot, e);
        se(i).clickEvents.length = 0;
        var n = function () {
            gameAudio.playUiSoundForName(e);
            t();
        };
        i.on(Button.EventType.CLICK, n);
        this.buttonBindings.push({
            node: i,
            callback: n
        });
    }
    applyLayout(e) {
        var t;
        (null != (t = e.getComponent(UITransform)) ? t : e.addComponent(UITransform)).setContentSize(
            this.layout.visibleWidth,
            this.layout.visibleHeight
        );
        var i = e.getComponent(Canvas);
        null != i && i.cameraComponent && (i.cameraComponent.orthoHeight = 0.5 * this.layout.visibleHeight);
        ce(this.backgroundRoot, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.uiRoot, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.hudRoot, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.propPurchaseView.root, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.propPurchaseView.mask, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.propGuideView.root, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.propGuideView.mask, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.gameplayUnlockView.root, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.gameplayUnlockView.mask, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.gameplayUnlockView.content, this.layout.visibleWidth, this.layout.visibleHeight);
        var n = 0.5 * this.layout.visibleHeight;
        this.gameplayUnlockView.title.node.setPosition(0, n - 410);
        re(this.gameplayUnlockView.content, 'Continue').setPosition(0, 260 - n);
        ce(this.levelTransition, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.levelTransitionBackground, this.layout.visibleWidth, this.layout.visibleHeight);
        this.rebuildLevelTransitionPattern();
        ce(this.overlay, this.layout.visibleWidth, this.layout.visibleHeight);
        ce(this.resultMask, this.layout.visibleWidth, this.layout.visibleHeight);
        this.completionConfetti.resize(this.layout.visibleWidth, this.layout.visibleHeight);
        this.settingsPopup.resize(this.layout.visibleWidth, this.layout.visibleHeight);
        this.exitRestartConfirmPopup.resize(this.layout.visibleWidth, this.layout.visibleHeight);
        this.backgroundCamera.orthoHeight = 0.5 * this.layout.visibleHeight;
        this.dockSlotRow.setPosition(0, this.layout.dockSlotsY);
        this.applyGameplayBottomScale();
        var r = re(this.uiRoot, 'GameHud/SettingsButton');
        r.setPosition(this.layout.settings.x + 50, this.layout.settings.y, r.position.z);
        re(this.uiRoot, 'GameHud/TestPanelButton').setPosition(-this.layout.settings.x, this.layout.settings.y - 200);
        this.dayNightToggle.setPosition(this.layout.settings.x + 80, this.layout.settings.y - 106);
        this.coinBar.setPosition(this.coinBar.position.x, this.layout.settings.y, this.coinBar.position.z);
        this.staminaStatus.setPosition(
            this.staminaStatus.position.x,
            this.layout.settings.y,
            this.staminaStatus.position.z
        );
        re(this.uiRoot, 'GameHud/LevelTitle').setPosition(this.layout.levelTitle.x, this.layout.levelTitle.y);
        this.levelThumbnailRoot.setPosition(this.layout.levelTitle.x, this.layout.levelTitle.y - 103);
        re(this.uiRoot, 'GameHud/AutoRotateButton').setPosition(this.layout.autoRotate.x, this.layout.autoRotate.y);
        ce(this.propTray, this.layout.visibleWidth, 144);
        this.propTray.setPosition(0, this.layout.propTrayY);
        for (var a = 0; a < 3; a += 1) {
            re(this.uiRoot, 'GameHud/PropButton' + (a + 1)).setPosition(225 * (a - 1), this.layout.propsY);
        }
    }
    applyGameplayBottomScale() {
        this.dockSlotRow.setScale(this.gameplayBottomScale, this.gameplayBottomScale, 1);
        for (var e = 0; e < 3; e += 1) {
            re(this.uiRoot, 'GameHud/PropButton' + (e + 1)).setScale(
                this.gameplayBottomScale,
                this.gameplayBottomScale,
                1
            );
        }
    }
    showExitRestartConfirm(e) {
        this.settingsPopup.hide();
        this.exitRestartConfirmPopup.show(e);
        this.staminaStatus.active = !0;
        this.staminaStatus.setSiblingIndex(this.uiRoot.children.length - 1);
    }
    hideStaminaStatus() {
        this.staminaStatus.active = !1;
    }
}
