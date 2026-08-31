/*uuid:98558da0-a5da-40d7-a265-6a74d9f01037,compressedUuid:985582gpdpA16JlanTZ8BA3*/
import { _decorator, ScrollView, Node, instantiate, Label, Button, Component } from 'cc';
const { ccclass, property } = _decorator;
/*generateKey:*/
@ccclass('SeegTest')
export class SeegTest extends Component {
    @property({ type: ScrollView })
    btnSV = null;
    @property({ type: Node })
    btn = null;
    @property({ type: ScrollView })
    textSV = null;
    @property({ type: Node })
    txt = null;
    _guideId = 0;
    MAX_GUIDE_ID = 3;
    _levelCurrent = 0;
    _levelProgress = 0;
    orderId = '';
    start() {
        var e = this;
        window['seeg'].initSdk({
            success: function () {
                e._addText('初始化成功');
                e._initList();
            }
        });
        this._setSdkEvent();
    }
    _setSdkEvent() {
        var e = this;
        window['seeg'].setSdkEvent({
            appReview: function (e) {
                e(5);
            },
            appUpdate: function (e) {
                e({
                    title: '更新',
                    content: '更新内容',
                    submitText: '更新'
                });
            },
            sdkInterstitial: function (t) {
                e._addText('插屏广告状态: ' + t);
            }
        });
    }
    _initList() {
        var e = this;
        var t = [
            this._getLoginData,
            this._getGameConfig,
            this._setArchiveData,
            this._getArchiveData,
            this._setUserInfo,
            this._showBannerAd,
            this._hideBannerAd,
            this._showInterstitialAd,
            this._showRewardedVideoAd,
            this._queryFailOrder,
            this._pay,
            this._consumeOrder,
            this._restoreOrder,
            this._getProvinceData,
            this._setProvinceRankData,
            this._getProvinceRankData,
            this._setPersonRankData,
            this._getPersonRankData,
            this._reportEvent,
            this._setSuperProperties,
            this._reportUserInfo,
            this._trackGuideStart,
            this._trackGuideEnd,
            this._trackLevelStart,
            this._trackLevelLose,
            this._trackLevelPass,
            this._trackLevelRevive,
            this._trackLevelPropUse,
            this._trackLevelOperate,
            this._trackLevelQuit,
            this._trackLevelReplay,
            this._trackLevelProgress
        ];
        [
            '获取登录信息',
            '获取游戏配置',
            '设置存档数据',
            '获取存档数据',
            '设置用户信息',
            '展示横幅',
            '隐藏横幅',
            '播放插屏',
            '播放激励',
            '查询失败订单',
            '拉起支付',
            '消耗订单',
            '恢复购买',
            '获取所在省份',
            '上报省份排行榜',
            '获取省份排行榜',
            '上报个人排行榜',
            '获取个人排行榜',
            '上报数数事件',
            '设置通用参数',
            '上报用户数据',
            '引导开始',
            '引导完成',
            '关卡开始',
            '关卡失败',
            '关卡通关',
            '关卡复活',
            '道具使用',
            '关键操作',
            '退出关卡',
            '关卡重玩',
            '关卡进度'
        ].forEach(function (i, n) {
            e._createBtn(i, t[n], n);
        });
    }
    _initAd() {
        window['seeg'].initBannerAd({});
        window['seeg'].initInterstitialAd({});
        window['seeg'].initRewardedVideoAd({});
    }
    _getLoginData() {
        var e = this;
        window['seeg'].getLoginData({
            success: function (t) {
                e._addText('获取登录数据成功: ' + JSON.stringify(t));
            },
            fail: function (t) {
                e._addText('获取登录数据失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('获取登录数据完成');
            }
        });
    }
    _getGameConfig() {
        var e = this;
        window['seeg'].getGameConfig({
            success: function (t) {
                e._addText('获取配置成功: ' + JSON.stringify(t));
                e._initAd();
            },
            fail: function (t) {
                e._addText('获取配置失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('获取配置完成');
            }
        });
    }
    _setArchiveData() {
        var e = this;
        window['seeg'].setArchiveData({
            data: {
                testKV: 1,
                'testObj.a': '1'
            },
            success: function () {
                e._addText('非实时设置存档数据成功');
            }
        });
        window['seeg'].setArchiveData({
            sync: !0,
            data: {
                testSync: '1'
            },
            success: function () {
                e._addText('实时设置存档数据成功');
            },
            fail: function (t) {
                e._addText('实时设置存档数据失败: ' + JSON.stringify(t));
            }
        });
    }
    _getArchiveData() {
        var e = this;
        var t = {};
        window['seeg'].setArchiveData({
            data: t
        });
        window['seeg'].setArchiveData({
            data: {
                data: t
            },
            success: function () {},
            fail: function (e) {}
        });
        window['seeg'].getArchiveData({
            success: function (t) {
                console.log('获取存档数据成功: ' + JSON.stringify(t));
                e._addText('获取存档数据成功: ' + JSON.stringify(t));
            },
            fail: function (t) {
                e._addText('获取存档数据失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('获取存档数据完成');
            }
        });
    }
    _setUserInfo() {
        window['seeg'].setUserInfo({
            nickname: 'test',
            avatar: 'https://img.yzcdn.cn/vant/ipad.png',
            gender: 1
        });
    }
    _showBannerAd() {
        window['seeg'].showBannerAd({});
    }
    _hideBannerAd() {
        window['seeg'].hideBannerAd({});
    }
    _showInterstitialAd() {
        var e = this;
        window['seeg'].showInterstitialAd({
            positionTag: '测试',
            success: function () {
                e._addText('展示插屏广告成功');
            },
            fail: function (t) {
                e._addText('展示插屏广告失败: ' + JSON.stringify(t));
            }
        });
    }
    _showRewardedVideoAd() {
        var e = this;
        window['seeg'].showRewardedVideoAd({
            position: 1,
            scene: '测试',
            positionTag: '测试',
            success: function (t) {
                e._addText('展示激励广告成功: ' + JSON.stringify(t));
            },
            fail: function (t) {
                e._addText('展示激励广告失败: ' + JSON.stringify(t));
            }
        });
    }
    _queryFailOrder() {
        var e = this;
        window['seeg'].queryFailOrder({
            success: function (t) {
                e._addText('查询失败订单成功: ' + JSON.stringify(t));
            },
            fail: function (t) {
                e._addText('查询失败订单失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('查询失败订单完成');
            }
        });
    }
    _pay() {
        var e = this;
        window['seeg'].pay({
            productId: 'KPV1',
            userId: '',
            success: function (t) {
                e._addText('支付成功: ' + JSON.stringify(t));
                e.orderId = t.orderId;
            },
            fail: function (t) {
                e._addText('支付失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('支付完成');
            }
        });
    }
    _consumeOrder() {
        var e = this;
        window['seeg'].consumeOrder({
            orderId: this.orderId,
            success: function (t) {
                e._addText('消耗订单成功: ' + JSON.stringify(t));
            },
            fail: function (t) {
                e._addText('消耗订单失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('消耗订单完成');
            }
        });
    }
    _restoreOrder() {
        var e = this;
        window['seeg'].restoreOrder({
            success: function (t) {
                e._addText('恢复订单成功: ' + JSON.stringify(t));
            },
            fail: function (t) {
                e._addText('恢复订单失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('恢复订单完成');
            }
        });
    }
    _getProvinceData() {
        var e = this;
        window['seeg'].getProvinceData({
            success: function (t) {
                e._addText('获取用户省份成功: ' + JSON.stringify(t));
            },
            fail: function (t) {
                e._addText('获取用户省份失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('获取用户省份完成');
            }
        });
    }
    _setProvinceRankData() {
        window['seeg'].setProvinceRankData({
            type: 'ProvinceTest',
            timeType: window['seeg'].TimeType.WEEK,
            num: 1
        });
    }
    _getProvinceRankData() {
        var e = this;
        window['seeg'].getProvinceRankData({
            type: 'ProvinceTest',
            timeType: window['seeg'].TimeType.WEEK,
            success: function (t) {
                e._addText('获取省份排行榜数据成功: ' + JSON.stringify(t));
            },
            fail: function (t) {
                e._addText('获取省份排行榜数据失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('获取省份排行榜数据完成');
            }
        });
    }
    _setPersonRankData() {
        window['seeg'].setPersonRankData({
            type: 'PersonTest',
            timeType: window['seeg'].TimeType.WEEK,
            num: 1
        });
    }
    _getPersonRankData() {
        var e = this;
        window['seeg'].getPersonRankData({
            type: 'PersonTest',
            timeType: window['seeg'].TimeType.WEEK,
            success: function (t) {
                e._addText('获取个人排行榜数据成功: ' + JSON.stringify(t));
            },
            fail: function (t) {
                e._addText('获取个人排行榜数据失败: ' + JSON.stringify(t));
            },
            complete: function () {
                e._addText('获取个人排行榜数据完成');
            }
        });
    }
    _reportEvent() {
        window['seeg'].reportEvent('testName', {
            testKey: 'testValue'
        });
    }
    _setSuperProperties() {
        window['seeg'].setSuperProperties({
            hp: 1
        });
    }
    _reportUserInfo() {
        window['seeg'].reportUserInfo('user_set', {
            max_level: this._levelCurrent
        });
    }
    _trackGuideStart() {
        this._guideId++;
        this._guideId >= this.MAX_GUIDE_ID && (this._guideId = this.MAX_GUIDE_ID);
        window['seeg'].trackGuideStart({
            id: this._guideId,
            first: 1 == this._guideId
        });
    }
    _trackGuideEnd() {
        window['seeg'].trackGuideEnd({
            id: this._guideId,
            last: this._guideId == this.MAX_GUIDE_ID
        });
    }
    _trackLevelStart() {
        this._levelProgress = 0;
        window['seeg'].setSuperProperties({
            level_code: 1
        });
        window['seeg'].trackLevelStart({
            level: this._levelCurrent,
            dn: {
                enter_level_id: 0.55,
                enter_level_name: '关卡名',
                game_mode: '简单模式',
                level_id: 1,
                chapter_id: 1,
                coin_amount: 100,
                stamina_value: 10,
                level_value: 1
            }
        });
    }
    _trackLevelLose() {
        window['seeg'].trackLevelLose();
    }
    _trackLevelPass() {
        window['seeg'].trackLevelPass();
        this._levelCurrent++;
    }
    _trackLevelRevive() {
        window['seeg'].trackLevelRevive();
    }
    _trackLevelPropUse() {
        window['seeg'].trackLevelPropUse({
            prop: 'test_prop'
        });
    }
    _trackLevelOperate() {
        window['seeg'].trackLevelOperate({
            operate: 'test_operate'
        });
    }
    _trackLevelQuit() {
        window['seeg'].trackLevelQuit({
            quitType: 'test_quit'
        });
    }
    _trackLevelReplay() {
        window['seeg'].trackLevelReplay({
            replayType: 'test_replay'
        });
    }
    _trackLevelProgress() {
        this._levelProgress += 5;
        this._levelProgress > 100 && (this._levelProgress = 100);
        window['seeg'].trackLevelProgress({
            progress: this._levelProgress
        });
    }
    _createBtn(e, t, i) {
        var n = instantiate(this.btn);
        n.parent = this.btnSV.content;
        n.active = !0;
        n.getChildByName('Label').getComponent(Label).string = e;
        n.on(Button.EventType.CLICK, t, this);
    }
    _addText(e) {
        var t = this;
        this.textSV.content.children.length > 5 && this.textSV.content.children[0].destroy();
        var i = instantiate(this.txt);
        i.active = !0;
        i.parent = this.textSV.content;
        i.getComponent(Label).string = e;
        this.scheduleOnce(function () {
            t.textSV.scrollToBottom(0.2);
        }, 0.2);
    }
}
