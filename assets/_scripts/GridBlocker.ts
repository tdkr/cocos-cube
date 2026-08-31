/*uuid:d7b2ce74-5c1b-439a-a6b9-e8fdefc4beb3,compressedUuid:d7b2c50XBtDmqa56P3vxL6z*/
/*generateKey:*/
// 注意：GridBlocker 必须保持为「函数构造函数（ES5 风格）」而不能用 ES6 class。
// 原因：SpecialObjectMechanics.ts 中的 HealthBlocker(u) 等子类使用 ES5 的
// inheritsLoose + GridBlocker.call(this, ...) 方式继承，
// 而 ES6 class 构造函数不能用 .call() 调用，会导致：
// "Class constructor GridBlocker cannot be invoked without 'new'"。
export function GridBlocker(e, t, i, n) {
    this.active = !0;
    this.id = e;
    this.kind = t;
    this.positions = i;
    this.onDeactivated = n;
}
GridBlocker.prototype.deactivate = function () {
    var e;
    return !!this.active && ((this.active = !1), null == (e = this.onDeactivated) || e.call(this, this), !0);
};
