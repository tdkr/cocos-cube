


function _OverloadYield(t: any, e: any) {
    this.v = t, this.k = e;
}

function _AsyncGenerator(e: any) {
    var r, t;
    function resume(r, t) {
        try {
            var n = e[r](t),
                o = n.value,
                u = o instanceof _OverloadYield;
            Promise.resolve(u ? o.v : o).then(function (t) {
                if (u) {
                    var i = "return" === r ? "return" : "next";
                    if (!o.k || t.done) return resume(i, t);
                    t = e[i](t).value;
                }
                settle(n.done ? "return" : "normal", t);
            }, function (e) {
                resume("throw", e);
            });
        } catch (e) {
            settle("throw", e);
        }
    }
    function settle(e, n) {
        switch (e) {
            case "return":
                r.resolve({
                    value: n,
                    done: !0
                });
                break;
            case "throw":
                r.reject(n);
                break;
            default:
                r.resolve({
                    value: n,
                    done: !1
                });
        }
        (r = r.next) ? resume(r.key, r.arg) : t = null;
    }
    this._invoke = function (e, n) {
        return new Promise(function (o, u) {
            var i = {
                key: e,
                arg: n,
                resolve: o,
                reject: u,
                next: null
            };
            t ? t = t.next = i : (r = t = i, resume(e, n));
        });
    }, "function" != typeof e.return && (this.return = void 0);
}

export function awaitAsyncGenerator(e: any) {
    return new _OverloadYield(e, 0);
}
export function wrapAsyncGenerator(fn) {
    return function () {
        return new _AsyncGenerator(fn.apply(this, arguments));
    };
}

export function asyncIterator(r) {
    var n: any,
        t: any,
        o: any,
        e = 2;
    for ("undefined" != typeof Symbol && (t = (Symbol as any).asyncIterator, o = (Symbol as any).iterator); e--;) {
        if (t && null != (n = r[t])) return n.call(r);
        if (o && null != (n = r[o])) return AsyncFromSyncIterator(n.call(r));
        t = "@@asyncIterator", o = "@@iterator";
    }
    throw new TypeError("Object is not async iterable");
}


export function regeneratorRuntime() {
    var t: any,
        e: any = {},
        r = Object.prototype,
        n = r.hasOwnProperty,
        o = Object.defineProperty || function (t: any, e, r) {
            t[e] = r.value;
        },
        i = "function" == typeof Symbol ? Symbol : {} as any,
        a = i.iterator || "@@iterator",
        c = i.asyncIterator || "@@asyncIterator",
        u = i.toStringTag || "@@toStringTag";
    var define: any = function (t: any, e?: any, r?: any) {
        return Object.defineProperty(t, e, {
            value: r,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }), t[e];
    };
    try {
        define({}, "");
    } catch (t) {
        define = function (t: any, e: any, r: any) {
            return t[e] = r;
        };
    }
    function wrap(t: any, e?: any, r?: any, n?: any) {
        var i = e && e.prototype instanceof Generator ? e : Generator,
            a = Object.create(i.prototype),
            c = new (Context as any)(n || []);
        return o(a, "_invoke", {
            value: makeInvokeMethod(t, r, c)
        }), a;
    }
    function tryCatch(t: any, e: any, r: any) {
        try {
            return {
                type: "normal",
                arg: t.call(e, r)
            };
        } catch (t) {
            return {
                type: "throw",
                arg: t
            };
        }
    }
    e.wrap = wrap;
    var h = "suspendedStart",
        l = "suspendedYield",
        f = "executing",
        s = "completed",
        y = {};
    function Generator() { }
    function GeneratorFunction() { }
    function GeneratorFunctionPrototype() { }
    var p: any = {};
    define(p, a, function () {
        return this;
    });
    var d = Object.getPrototypeOf,
        v = d && d(d(values([])));
    v && v !== r && n.call(v, a) && (p = v);
    var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p);
    function defineIteratorMethods(t: any) {
        ["next", "throw", "return"].forEach(function (e) {
            define(t, e, function (t: any) {
                return this._invoke(e, t);
            });
        });
    }
    function AsyncIterator(t: any, e: any) {
        function invoke(r: any, o: any, i: any, a: any) {
            var c = tryCatch(t[r], t, o);
            if ("throw" !== c.type) {
                var u = c.arg,
                    h = u.value;
                return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t: any) {
                    invoke("next", t, i, a);
                }, function (t: any) {
                    invoke("throw", t, i, a);
                }) : e.resolve(h).then(function (t: any) {
                    u.value = t, i(u);
                }, function (t: any) {
                    return invoke("throw", t, i, a);
                });
            }
            a(c.arg);
        }
        var r: any;
        o(this, "_invoke", {
            value: function (t: any, n: any) {
                function callInvokeWithMethodAndArg() {
                    return new e(function (e: any, r: any) {
                        invoke(t, n, e, r);
                    });
                }
                return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
            }
        });
    }
    function makeInvokeMethod(e: any, r: any, n: any) {
        var o = h;
        return function (i: any, a: any) {
            if (o === f) throw new Error("Generator is already running");
            if (o === s) {
                if ("throw" === i) throw a;
                return {
                    value: t,
                    done: !0
                };
            }
            for (n.method = i, n.arg = a; ;) {
                var c = n.delegate;
                if (c) {
                    var u = maybeInvokeDelegate(c, n);
                    if (u) {
                        if (u === y) continue;
                        return u;
                    }
                }
                if ("next" === n.method) n.sent = n._sent = n.arg; else if ("throw" === n.method) {
                    if (o === h) throw o = s, n.arg;
                    n.dispatchException(n.arg);
                } else "return" === n.method && n.abrupt("return", n.arg);
                o = f;
                var p = tryCatch(e, r, n);
                if ("normal" === p.type) {
                    if (o = n.done ? s : l, p.arg === y) continue;
                    return {
                        value: p.arg,
                        done: n.done
                    };
                }
                "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg);
            }
        };
    }
    function maybeInvokeDelegate(e: any, r: any): any {
        var n = r.method,
            o = e.iterator[n];
        if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y;
        var i = tryCatch(o, e.iterator, r.arg);
        if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y;
        var a = i.arg;
        return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y);
    }
    function pushTryEntry(t: any) {
        var e: any = {
            tryLoc: t[0]
        };
        1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), (this as any).tryEntries.push(e);
    }
    function resetTryEntry(t: any) {
        var e = t.completion || {};
        e.type = "normal", delete e.arg, t.completion = e;
    }
    function Context(t: any) {
        (this as any).tryEntries = [{
            tryLoc: "root"
        }];
        t.forEach(pushTryEntry, this), (this as any).reset(!0);
    }
    function values(e: any) {
        if (e || "" === e) {
            var r = e[a];
            if (r) return r.call(e);
            if ("function" == typeof e.next) return e;
            if (!isNaN(e.length)) {
                var o = -1,
                    i: any = function next(): any {
                        for (; ++o < e.length;) if (n.call(e, o)) return (next as any).value = e[o], (next as any).done = !1, next;
                        return (next as any).value = t, (next as any).done = !0, next;
                    };
                return i.next = i;
            }
        }
        throw new TypeError(typeof e + " is not iterable");
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", {
        value: GeneratorFunctionPrototype,
        configurable: !0
    }), o(GeneratorFunctionPrototype, "constructor", {
        value: GeneratorFunction,
        configurable: !0
    }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t: any) {
        var e = "function" == typeof t && t.constructor;
        return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name));
    }, e.mark = function (t: any) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t;
    }, e.awrap = function (t: any) {
        return {
            __await: t
        };
    }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () {
        return this;
    }), e.AsyncIterator = AsyncIterator, e.async = function (t: any, r: any, n: any, o: any, i: any) {
        void 0 === i && (i = Promise);
        var a = new (AsyncIterator as any)(wrap(t, r, n, o), i);
        return e.isGeneratorFunction(r) ? a : a.next().then(function (t: any) {
            return t.done ? t.value : a.next();
        });
    }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () {
        return this;
    }), define(g, "toString", function () {
        return "[object Generator]";
    }), e.keys = function (t: any) {
        var e = Object(t),
            r: any[] = [];
        for (var n in e) r.push(n);
        return r.reverse(), function next(): any {
            for (; r.length;) {
                var t = r.pop();
                if (t in e) return (next as any).value = t, (next as any).done = !1, next;
            }
            return (next as any).done = !0, next;
        };
    }, e.values = values, Context.prototype = {
        constructor: Context,
        reset: function (e: any) {
            if ((this as any).prev = 0, (this as any).next = 0, (this as any).sent = (this as any)._sent = t, (this as any).done = !1, (this as any).delegate = null, (this as any).method = "next", (this as any).arg = t, (this as any).tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && ((this as any)[r] = t);
        },
        stop: function () {
            this.done = !0;
            var t = this.tryEntries[0].completion;
            if ("throw" === t.type) throw t.arg;
            return this.rval;
        },
        dispatchException: function (e: any) {
            if (this.done) throw e;
            var r = this;
            function handle(n: any, o?: any) {
                return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o;
            }
            for (var o = this.tryEntries.length - 1; o >= 0; --o) {
                var i = this.tryEntries[o],
                    a = i.completion;
                if ("root" === i.tryLoc) return handle("end");
                if (i.tryLoc <= this.prev) {
                    var c = n.call(i, "catchLoc"),
                        u = n.call(i, "finallyLoc");
                    if (c && u) {
                        if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
                        if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
                    } else if (c) {
                        if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
                    } else {
                        if (!u) throw new Error("try statement without catch or finally");
                        if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
                    }
                }
            }
        },
        abrupt: function (t: any, e: any) {
            for (var r = this.tryEntries.length - 1; r >= 0; --r) {
                var o = this.tryEntries[r];
                if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                    var i = o;
                    break;
                }
            }
            i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null);
            var a = i ? i.completion : {};
            return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a);
        },
        complete: function (t: any, e: any) {
            if ("throw" === t.type) throw t.arg;
            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y;
        },
        finish: function (t: any) {
            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                var r = this.tryEntries[e];
                if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y;
            }
        },
        catch: function (t: any) {
            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                var r = this.tryEntries[e];
                if (r.tryLoc === t) {
                    var n = r.completion;
                    if ("throw" === n.type) {
                        var o = n.arg;
                        resetTryEntry(r);
                    }
                    return o;
                }
            }
            throw new Error("illegal catch attempt");
        },
        delegateYield: function (e: any, r: any, n: any) {
            return this.delegate = {
                iterator: values(e),
                resultName: r,
                nextLoc: n
            }, "next" === this.method && (this.arg = t), y;
        }
    }, e;
}

function _arrayLikeToArray(arr: any, len?: any) {
    if (len == null || len > arr.length) len = arr.length;
    for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
    return arr2;
}


function _unsupportedIterableToArray(o: any, minLen?: any) {
    if (!o) return;
    if (typeof o === "string") return _arrayLikeToArray(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(o);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
}
export function asyncGeneratorStep(gen: any, resolve: any, reject: any, _next: any, _throw: any, key: any, arg: any) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
export function asyncToGenerator(fn: any): (...args: any[]) => any {
    return function (...args: any[]) {
        var self: any = this;
        return new Promise(function (resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value: any) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err: any) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });

    };
}




export function createForOfIteratorHelperLoose(obj?: any, allowArrayLike?: any) {
    var it = typeof Symbol !== "undefined" && obj[Symbol.iterator] || obj["@@iterator"];
    if (it) return (it = it.call(obj)).next.bind(it);
    if (Array.isArray(obj) || (it = _unsupportedIterableToArray(obj)) || allowArrayLike && obj && typeof obj.length === "number") {
        if (it) obj = it;
        var i = 0;
        return function () {
            if (i >= obj.length) return {
                done: true
            };
            return {
                done: false,
                value: obj[i++]
            };
        };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}

export function isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if ((Reflect.construct as any).sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () { })); return true; } catch (e) { return false; } }
export function _possibleConstructorReturn(self: any, call: any) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return assertThisInitialized(self); }
export function assertThisInitialized(self: any) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }



export function _typeof(obj: any) { return (_typeof as any) = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj: any) { return typeof obj; } : function (obj: any) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, (_typeof as any)(obj); }

export function getPrototypeOf(o: any) {
    return (Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o: any) { return o.__proto__ || Object.getPrototypeOf(o); })(o);
}
export const setPrototypeOf = Object.setPrototypeOf ?? function (o: any, p: any) { o.__proto__ = p; return o; };
export function get(target: any, property: any, receiver: any) { if (typeof Reflect !== "undefined" && Reflect.get) { (get as any) = Reflect.get; } else { (get as any) = function _get(target: any, property: any, receiver: any) { var base = _superPropBase(target, property); if (!base) return; var desc = Object.getOwnPropertyDescriptor(base, property); if (desc.get) { return desc.get.call(arguments.length < 3 ? target : receiver); } return desc.value; }; } return (get as any).apply(this, arguments); }

function _superPropBase(object: any, property: any) {
    for (; !Object.prototype.hasOwnProperty.call(object, property) && null !== (object = getPrototypeOf(object)););
    return object;
}

export function createSuper(Derived: any) {
    var hasNativeReflectConstruct = isNativeReflectConstruct();
    return function _createSuperInternal() {
        var Super = getPrototypeOf(Derived), result;
        if (hasNativeReflectConstruct) {
            var NewTarget = getPrototypeOf(this).constructor;
            result = Reflect.construct(Super, arguments as any, NewTarget);
        } else {
            result = Super.apply(this, arguments);
        }
        return _possibleConstructorReturn(this, result);
    };
}


export function inherits(subClass: any, superClass: any) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) setPrototypeOf(subClass, superClass); }


export function classCallCheck(instance: any, Constructor: any) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

export function defineProperty(obj: any, key: any, value: any) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

export function createForOfIteratorHelper(o: any, allowArrayLike?: any) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() { }; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e: any) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err: any; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2: any) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }

export function ownKeys(e: any, r?: any) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o: any = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function (r: any) {
            return Object.getOwnPropertyDescriptor(e, r)?.enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
export function objectSpread2(e: any) {
    for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
            defineProperty(e, r, t[r]);
        }) :
            (Object as any).getOwnPropertyDescriptors ? Object.defineProperties(e, (Object as any).getOwnPropertyDescriptors(t))
                : ownKeys(Object(t)).forEach(function (r: any) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r) as any);
                });
    }
    return e;
}

export function toConsumableArray(arr: any): Array<any> {
    return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || [];
}

export function _arrayWithoutHoles(arr: any) {
    if (Array.isArray(arr)) return _arrayLikeToArray(arr);
}
function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}

function _iterableToArray(iter: any) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}

function _isNativeReflectConstruct() {
    if (typeof Reflect === "undefined" || !Reflect.construct) return false;
    if ((Reflect.construct as any).sham) return false;
    if (typeof Proxy === "function") return true;
    try {
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () { }));
        return true;
    } catch (e) {
        return false;
    }
}

export const construct = function (Parent: any, args: any, Class?: any) {
    let _construct: any
    if (_isNativeReflectConstruct()) {
        _construct = (Reflect.construct as any).bind();
    } else {
        _construct = function (Parent: any, args: any, Class: any) {
            var a = [null];
            a.push.apply(a, args);
            const Constructor = Function.bind.apply(Parent, a as any);
            var instance = new (Constructor as any)();
            if (Class) setPrototypeOf(instance, Class.prototype);
            return instance;
        };
    }
    return _construct.apply(null, arguments);
}

export function slicedToArray(arr: any, i: any) {
    return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
}

function _arrayWithHoles(arr: any) {
    if (Array.isArray(arr)) return arr;
}

function _iterableToArrayLimit(r: any, l: any) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
        var e,
            n,
            i,
            u,
            a = [],
            f = !0,
            o = !1;
        try {
            if (i = (t = t.call(r)).next, 0 === l) {
                if (Object(t) !== t) return;
                f = !1;
            } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
        } catch (r) {
            o = !0, n = r;
        } finally {
            try {
                if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
            } finally {
                if (o) throw n;
            }
        }
        return a;
    }
}

function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}

function AsyncFromSyncIterator(r: any) {
    function AsyncFromSyncIteratorContinuation(r: any) {
        if (Object(r) !== r) return Promise.reject(new TypeError(r + " is not an object."));
        var n = r.done;
        return Promise.resolve(r.value).then(function (r) {
            return {
                value: r,
                done: n
            };
        });
    }
    (AsyncFromSyncIterator as any) = function (r: any) {
        this.s = r, this.n = r.next;
    };
    (AsyncFromSyncIterator as any).prototype = {
        s: null,
        n: null,
        next: function () {
            return AsyncFromSyncIteratorContinuation(this.n.apply(this.s, arguments));
        },
        return: function (r: any) {
            var n = this.s.return;
            return void 0 === n ? Promise.resolve({
                value: r,
                done: !0
            }) : AsyncFromSyncIteratorContinuation(n.apply(this.s, arguments));
        },
        throw: function (r: any) {
            var n = this.s.return;
            return void 0 === n ? Promise.reject(r) : AsyncFromSyncIteratorContinuation(n.apply(this.s, arguments));
        }
    };
    return new (AsyncFromSyncIterator as any)(r);
}

export const inheritsLoose = function (subClass: any, superClass: any) {
    subClass.prototype = Object.create(superClass.prototype);
    subClass.prototype.constructor = subClass;
    setPrototypeOf(subClass, superClass);
};

function _defineProperties(target: any, props: any) {
    for (var i = 0; i < props.length; i++) {
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
    }
}

function _toPropertyKey(arg: any) {
    var key = _toPrimitive(arg, "string");
    return "symbol" == typeof key ? key : String(key);
}

function _toPrimitive(input: any, hint: any) {
    if ("object" != typeof input || !input) return input;
    var prim = input[Symbol.toPrimitive];
    if (void 0 !== prim) {
        var res = prim.call(input, hint || "default");
        if ("object" != typeof res) return res;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === hint ? String : Number)(input);
}

export function createClass(Constructor: any, protoProps?: any, staticProps?: any) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", {
        writable: false
    });
    return Constructor;
}

var _wrapNativeSuperImpl: any;
export function wrapNativeSuper(Class: any) {
    var _cache = typeof Map === "function" ? new Map() : undefined;
    _wrapNativeSuperImpl = function wrapNativeSuperInner(Class: any) {
        if (Class === null || !_isNativeFunction(Class)) return Class;
        if (typeof Class !== "function") {
            throw new TypeError("Super expression must either be null or a function");
        }
        if (typeof _cache !== "undefined") {
            if (_cache.has(Class)) return _cache.get(Class);
            _cache.set(Class, Wrapper);
        }
        function Wrapper() {
            return construct(Class, arguments, getPrototypeOf(this).constructor);
        }
        Wrapper.prototype = Object.create(Class.prototype, {
            constructor: {
                value: Wrapper,
                enumerable: false,
                writable: true,
                configurable: true
            }
        });
        return setPrototypeOf(Wrapper, Class);
    };
    return _wrapNativeSuperImpl(Class);
}

function _isNativeFunction(fn: any) {
    try {
        return Function.toString.call(fn).indexOf("[native code]") !== -1;
    } catch (e) {
        return typeof fn === "function";
    }
}

