// \0rolldown/runtime.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), 
// node_modules/react/cjs/react.production.min.js
s = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.iterator, p = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, m = Object.assign, h = {};
	function g(e, t, n) {
		this.props = e, this.context = t, this.refs = h, this.updater = n || p;
	}
	function _() {}
	g.prototype.isReactComponent = {}, g.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, g.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	}, _.prototype = g.prototype;
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = h, this.updater = n || p;
	}
	var y = v.prototype = new _();
	y.constructor = v, m(y, g.prototype), y.isPureReactComponent = !0;
	var b = Array.isArray, x = Object.prototype.hasOwnProperty, S = { current: null }, C = {
		key: !0,
		ref: !0,
		__self: !0,
		__source: !0
	};
	function w(e, n, r) {
		var i, a = {}, o = null, s = null;
		if (n != null) for (i in n.ref !== void 0 && (s = n.ref), n.key !== void 0 && (o = "" + n.key), n) x.call(n, i) && !C.hasOwnProperty(i) && (a[i] = n[i]);
		var c = arguments.length - 2;
		if (c === 1) a.children = r;
		else if (1 < c) {
			for (var l = Array(c), u = 0; u < c; u++) l[u] = arguments[u + 2];
			a.children = l;
		}
		if (e && e.defaultProps) for (i in c = e.defaultProps) a[i] === void 0 && (a[i] = c[i]);
		return {
			$$typeof: t,
			type: e,
			key: o,
			ref: s,
			props: a,
			_owner: S.current
		};
	}
	function T(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var E = /\/+/g;
	function D(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function O(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n: c = !0;
			}
		}
		if (c) return c = e, o = o(c), e = a === "" ? "." + D(c, 0) : a, b(o) ? (i = "", e != null && (i = e.replace(E, "$&/") + "/"), O(o, r, i, "", function(e) {
			return e;
		})) : o != null && (T(o) && (o = function(e, n) {
			return {
				$$typeof: t,
				type: e.type,
				key: n,
				ref: e.ref,
				props: e.props,
				_owner: e._owner
			};
		}(o, i + (!o.key || c && c.key === o.key ? "" : ("" + o.key).replace(E, "$&/") + "/") + e)), r.push(o)), 1;
		if (c = 0, a = a === "" ? "." : a + ":", b(e)) for (var l = 0; l < e.length; l++) {
			s = e[l];
			var u = a + D(s, l);
			c += O(s, r, i, u, o);
		}
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = f && e[f] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), l = 0; !(s = e.next()).done;) s = s.value, u = a + D(s, l++), c += O(s, r, i, u, o);
		else if (s === "object") throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		return c;
	}
	function k(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return O(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function A(e) {
		if (e._status === -1) {
			var t = e._result;
			(t = t()).then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var j = { current: null }, ee = { transition: null }, te = {
		ReactCurrentDispatcher: j,
		ReactCurrentBatchConfig: ee,
		ReactCurrentOwner: S
	};
	function ne() {
		throw Error("act(...) is not supported in production builds of React.");
	}
	e.Children = {
		map: k,
		forEach: function(e, t, n) {
			k(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return k(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return k(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!T(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	}, e.Component = g, e.Fragment = r, e.Profiler = a, e.PureComponent = v, e.StrictMode = i, e.Suspense = l, e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = te, e.act = ne, e.cloneElement = function(e, n, r) {
		if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
		var i = m({}, e.props), a = e.key, o = e.ref, s = e._owner;
		if (n != null) {
			if (n.ref !== void 0 && (o = n.ref, s = S.current), n.key !== void 0 && (a = "" + n.key), e.type && e.type.defaultProps) var c = e.type.defaultProps;
			for (l in n) x.call(n, l) && !C.hasOwnProperty(l) && (i[l] = n[l] === void 0 && c !== void 0 ? c[l] : n[l]);
		}
		var l = arguments.length - 2;
		if (l === 1) i.children = r;
		else if (1 < l) {
			c = Array(l);
			for (var u = 0; u < l; u++) c[u] = arguments[u + 2];
			i.children = c;
		}
		return {
			$$typeof: t,
			type: e.type,
			key: a,
			ref: o,
			props: i,
			_owner: s
		};
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null,
			_defaultValue: null,
			_globalName: null
		}, e.Provider = {
			$$typeof: o,
			_context: e
		}, e.Consumer = e;
	}, e.createElement = w, e.createFactory = function(e) {
		var t = w.bind(null, e);
		return t.type = e, t;
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = T, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: A
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = ee.transition;
		ee.transition = {};
		try {
			e();
		} finally {
			ee.transition = t;
		}
	}, e.unstable_act = ne, e.useCallback = function(e, t) {
		return j.current.useCallback(e, t);
	}, e.useContext = function(e) {
		return j.current.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e) {
		return j.current.useDeferredValue(e);
	}, e.useEffect = function(e, t) {
		return j.current.useEffect(e, t);
	}, e.useId = function() {
		return j.current.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return j.current.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return j.current.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return j.current.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return j.current.useMemo(e, t);
	}, e.useReducer = function(e, t, n) {
		return j.current.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return j.current.useRef(e);
	}, e.useState = function(e) {
		return j.current.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return j.current.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return j.current.useTransition();
	}, e.version = "18.3.1";
})), 
// node_modules/react/index.js
st = /* @__PURE__ */ e(((e, t) => {
	t.exports = s();
})), 
// node_modules/scheduler/cjs/scheduler.production.min.js
ht = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, v = typeof setImmediate < "u" ? setImmediate : null;
	typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
	function y(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function b(e) {
		if (h = !1, y(e), !m) {
			if (n(c) !== null) m = !0, ee(x);
			else {
				var t = n(l);
				t !== null && te(b, t.startTime - e);
			}
		}
	}
	function x(t, i) {
		m = !1, h && (h = !1, _(w), w = -1), p = !0;
		var a = f;
		try {
			for (y(i), d = n(c); d !== null && (!(d.expirationTime > i) || t && !D());) {
				var o = d.callback;
				if (typeof o == "function") {
					d.callback = null, f = d.priorityLevel;
					var s = o(d.expirationTime <= i);
					i = e.unstable_now(), typeof s == "function" ? d.callback = s : d === n(c) && r(c), y(i);
				} else r(c);
				d = n(c);
			}
			if (d !== null) var u = !0;
			else {
				var g = n(l);
				g !== null && te(b, g.startTime - i), u = !1;
			}
			return u;
		} finally {
			d = null, f = a, p = !1;
		}
	}
	var S = !1, C = null, w = -1, T = 5, E = -1;
	function D() {
		return !(e.unstable_now() - E < T);
	}
	function O() {
		if (C !== null) {
			var t = e.unstable_now();
			E = t;
			var n = !0;
			try {
				n = C(!0, t);
			} finally {
				n ? k() : (S = !1, C = null);
			}
		} else S = !1;
	}
	var k;
	if (typeof v == "function") k = function() {
		v(O);
	};
	else if (typeof MessageChannel < "u") {
		var A = new MessageChannel(), j = A.port2;
		A.port1.onmessage = O, k = function() {
			j.postMessage(null);
		};
	} else k = function() {
		g(O, 0);
	};
	function ee(e) {
		C = e, S || (S = !0, k());
	}
	function te(t, n) {
		w = g(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_continueExecution = function() {
		m || p || (m = !0, ee(x));
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e || (T = 0 < e ? Math.floor(1e3 / e) : 5);
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_getFirstCallbackNode = function() {
		return n(c);
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (_(w), w = -1) : h = !0, te(b, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, ee(x))), r;
	}, e.unstable_shouldYield = D, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), 
// node_modules/scheduler/index.js
i = /* @__PURE__ */ e(((e, t) => {
	t.exports = ht();
})), 
// node_modules/react-dom/cjs/react-dom.production.min.js
a = /* @__PURE__ */ e(((e) => {
	var t = st(), n = i();
	function r(e) {
		for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	var a = /* @__PURE__ */ new Set(), o = {};
	function s(e, t) {
		c(e, t), c(e + "Capture", t);
	}
	function c(e, t) {
		for (o[e] = t, e = 0; e < t.length; e++) a.add(t[e]);
	}
	var l = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, u = Object.prototype.hasOwnProperty, d = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, f = {}, p = {};
	function m(e, t, n, r, i, a, o) {
		this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = a, this.removeEmptyString = o;
	}
	var h = {};
	"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
		h[e] = new m(e, 0, !1, e, null, !1, !1);
	}), [
		["acceptCharset", "accept-charset"],
		["className", "class"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"]
	].forEach(function(e) {
		var t = e[0];
		h[t] = new m(t, 1, !1, e[1], null, !1, !1);
	}), [
		"contentEditable",
		"draggable",
		"spellCheck",
		"value"
	].forEach(function(e) {
		h[e] = new m(e, 2, !1, e.toLowerCase(), null, !1, !1);
	}), [
		"autoReverse",
		"externalResourcesRequired",
		"focusable",
		"preserveAlpha"
	].forEach(function(e) {
		h[e] = new m(e, 2, !1, e, null, !1, !1);
	}), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
		h[e] = new m(e, 3, !1, e.toLowerCase(), null, !1, !1);
	}), [
		"checked",
		"multiple",
		"muted",
		"selected"
	].forEach(function(e) {
		h[e] = new m(e, 3, !0, e, null, !1, !1);
	}), ["capture", "download"].forEach(function(e) {
		h[e] = new m(e, 4, !1, e, null, !1, !1);
	}), [
		"cols",
		"rows",
		"size",
		"span"
	].forEach(function(e) {
		h[e] = new m(e, 6, !1, e, null, !1, !1);
	}), ["rowSpan", "start"].forEach(function(e) {
		h[e] = new m(e, 5, !1, e.toLowerCase(), null, !1, !1);
	});
	var g = /[\-:]([a-z])/g;
	function _(e) {
		return e[1].toUpperCase();
	}
	"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
		var t = e.replace(g, _);
		h[t] = new m(t, 1, !1, e, null, !1, !1);
	}), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
		var t = e.replace(g, _);
		h[t] = new m(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
	}), [
		"xml:base",
		"xml:lang",
		"xml:space"
	].forEach(function(e) {
		var t = e.replace(g, _);
		h[t] = new m(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
	}), ["tabIndex", "crossOrigin"].forEach(function(e) {
		h[e] = new m(e, 1, !1, e.toLowerCase(), null, !1, !1);
	}), h.xlinkHref = new m("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), [
		"src",
		"href",
		"action",
		"formAction"
	].forEach(function(e) {
		h[e] = new m(e, 1, !1, e.toLowerCase(), null, !0, !0);
	});
	function v(e, t, n, r) {
		var i, a = h.hasOwnProperty(t) ? h[t] : null;
		(a === null ? r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N" : a.type !== 0) && (function(e, t, n, r) {
			if (t == null || function(e, t, n, r) {
				if (n !== null && n.type === 0) return !1;
				switch (typeof t) {
					case "function":
					case "symbol": return !0;
					case "boolean": return r ? !1 : n === null ? (e = e.toLowerCase().slice(0, 5)) !== "data-" && e !== "aria-" : !n.acceptsBooleans;
					default: return !1;
				}
			}(e, t, n, r)) return !0;
			if (r) return !1;
			if (n !== null) switch (n.type) {
				case 3: return !t;
				case 4: return !1 === t;
				case 5: return isNaN(t);
				case 6: return isNaN(t) || 1 > t;
			}
			return !1;
		}(t, n, a, r) && (n = null), r || a === null ? (i = t, (u.call(p, i) || !u.call(f, i) && (d.test(i) ? p[i] = !0 : (f[i] = !0, 0))) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type !== 3 && "" : n : (t = a.attributeName, r = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && !0 === n ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
	}
	var y = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, b = Symbol.for("react.element"), x = Symbol.for("react.portal"), S = Symbol.for("react.fragment"), C = Symbol.for("react.strict_mode"), w = Symbol.for("react.profiler"), T = Symbol.for("react.provider"), E = Symbol.for("react.context"), D = Symbol.for("react.forward_ref"), O = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), A = Symbol.for("react.memo"), j = Symbol.for("react.lazy"), ee = Symbol.for("react.offscreen"), te = Symbol.iterator;
	function ne(e) {
		return typeof e != "object" || !e ? null : typeof (e = te && e[te] || e["@@iterator"]) == "function" ? e : null;
	}
	var M = Object.assign, re;
	function ie(e) {
		if (re === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			re = t && t[1] || "";
		}
		return "\n" + re + e;
	}
	var ae = !1;
	function oe(e, t) {
		if (!e || ae) return "";
		ae = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			if (t) {
				if (t = function() {
					throw Error();
				}, Object.defineProperty(t.prototype, "props", { set: function() {
					throw Error();
				} }), typeof Reflect == "object" && Reflect.construct) {
					try {
						Reflect.construct(t, []);
					} catch (e) {
						var r = e;
					}
					Reflect.construct(e, [], t);
				} else {
					try {
						t.call();
					} catch (e) {
						r = e;
					}
					e.call(t.prototype);
				}
			} else {
				try {
					throw Error();
				} catch (e) {
					r = e;
				}
				e();
			}
		} catch (t) {
			if (t && r && typeof t.stack == "string") {
				for (var i = t.stack.split("\n"), a = r.stack.split("\n"), o = i.length - 1, s = a.length - 1; 1 <= o && 0 <= s && i[o] !== a[s];) s--;
				for (; 1 <= o && 0 <= s; o--, s--) if (i[o] !== a[s]) {
					if (o !== 1 || s !== 1) do
						if (o--, s--, 0 > s || i[o] !== a[s]) {
							var c = "\n" + i[o].replace(" at new ", " at ");
							return e.displayName && c.includes("<anonymous>") && (c = c.replace("<anonymous>", e.displayName)), c;
						}
					while (1 <= o && 0 <= s);
					break;
				}
			}
		} finally {
			ae = !1, Error.prepareStackTrace = n;
		}
		return (e = e ? e.displayName || e.name : "") ? ie(e) : "";
	}
	function se(e) {
		switch (e.tag) {
			case 5: return ie(e.type);
			case 16: return ie("Lazy");
			case 13: return ie("Suspense");
			case 19: return ie("SuspenseList");
			case 0:
			case 2:
			case 15: return e = oe(e.type, !1);
			case 11: return e = oe(e.type.render, !1);
			case 1: return e = oe(e.type, !0);
			default: return "";
		}
	}
	function ce(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case S: return "Fragment";
			case x: return "Portal";
			case w: return "Profiler";
			case C: return "StrictMode";
			case O: return "Suspense";
			case k: return "SuspenseList";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case E: return (e.displayName || "Context") + ".Consumer";
			case T: return (e._context.displayName || "Context") + ".Provider";
			case D:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case A: return (t = e.displayName || null) === null ? ce(e.type) || "Memo" : t;
			case j:
				t = e._payload, e = e._init;
				try {
					return ce(e(t));
				} catch {}
		}
		return null;
	}
	function le(e) {
		var t = e.type;
		switch (e.tag) {
			case 24: return "Cache";
			case 9: return (t.displayName || "Context") + ".Consumer";
			case 10: return (t._context.displayName || "Context") + ".Provider";
			case 18: return "DehydratedFragment";
			case 11: return e = t.render, e = e.displayName || e.name || "", t.displayName || (e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
			case 7: return "Fragment";
			case 5: return t;
			case 4: return "Portal";
			case 3: return "Root";
			case 6: return "Text";
			case 16: return ce(t);
			case 8: return t === C ? "StrictMode" : "Mode";
			case 22: return "Offscreen";
			case 12: return "Profiler";
			case 21: return "Scope";
			case 13: return "Suspense";
			case 19: return "SuspenseList";
			case 25: return "TracingMarker";
			case 1:
			case 0:
			case 17:
			case 2:
			case 14:
			case 15:
				if (typeof t == "function") return t.displayName || t.name || null;
				if (typeof t == "string") return t;
		}
		return null;
	}
	function ue(e) {
		switch (typeof e) {
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function de(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function fe(e) {
		e._valueTracker ||= function(e) {
			var t = de(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
			if (!e.hasOwnProperty(t) && n !== void 0 && typeof n.get == "function" && typeof n.set == "function") {
				var i = n.get, a = n.set;
				return Object.defineProperty(e, t, {
					configurable: !0,
					get: function() {
						return i.call(this);
					},
					set: function(e) {
						r = "" + e, a.call(this, e);
					}
				}), Object.defineProperty(e, t, { enumerable: n.enumerable }), {
					getValue: function() {
						return r;
					},
					setValue: function(e) {
						r = "" + e;
					},
					stopTracking: function() {
						e._valueTracker = null, delete e[t];
					}
				};
			}
		}(e);
	}
	function pe(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = de(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	function me(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function he(e, t) {
		return M({}, t, {
			defaultChecked: void 0,
			defaultValue: void 0,
			value: void 0,
			checked: t.checked ?? e._wrapperState.initialChecked
		});
	}
	function ge(e, t) {
		var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked == null ? t.defaultChecked : t.checked;
		n = ue(t.value == null ? n : t.value), e._wrapperState = {
			initialChecked: r,
			initialValue: n,
			controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
		};
	}
	function _e(e, t) {
		(t = t.checked) != null && v(e, "checked", t, !1);
	}
	function et(e, t) {
		_e(e, t);
		var n = ue(t.value), r = t.type;
		if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
		else if (r === "submit" || r === "reset") {
			e.removeAttribute("value");
			return;
		}
		t.hasOwnProperty("value") ? nt(e, t.type, n) : t.hasOwnProperty("defaultValue") && nt(e, t.type, ue(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
	}
	function tt(e, t, n) {
		if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
			var r = t.type;
			if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
			t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
		}
		(n = e.name) !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
	}
	function nt(e, t, n) {
		(t !== "number" || me(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
	}
	var rt = Array.isArray;
	function it(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + ue(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function at(e, t) {
		if (t.dangerouslySetInnerHTML != null) throw Error(r(91));
		return M({}, t, {
			value: void 0,
			defaultValue: void 0,
			children: "" + e._wrapperState.initialValue
		});
	}
	function ot(e, t) {
		var n = t.value;
		if (n == null) {
			if (n = t.children, t = t.defaultValue, n != null) {
				if (t != null) throw Error(r(92));
				if (rt(n)) {
					if (1 < n.length) throw Error(r(93));
					n = n[0];
				}
				t = n;
			}
			n = t ??= "";
		}
		e._wrapperState = { initialValue: ue(n) };
	}
	function ct(e, t) {
		var n = ue(t.value), r = ue(t.defaultValue);
		n != null && ((n = "" + n) !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
	}
	function N(e) {
		var t = e.textContent;
		t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
	}
	function P(e) {
		switch (e) {
			case "svg": return "http://www.w3.org/2000/svg";
			case "math": return "http://www.w3.org/1998/Math/MathML";
			default: return "http://www.w3.org/1999/xhtml";
		}
	}
	function lt(e, t) {
		return e == null || e === "http://www.w3.org/1999/xhtml" ? P(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
	}
	var ut, dt = function(e) {
		return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
			MSApp.execUnsafeLocalFunction(function() {
				return e(t, n, r, i);
			});
		} : e;
	}(function(e, t) {
		if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
		else {
			for (ut ||= document.createElement("div"), ut.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ut.firstChild; e.firstChild;) e.removeChild(e.firstChild);
			for (; t.firstChild;) e.appendChild(t.firstChild);
		}
	});
	function ft(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var pt = {
		animationIterationCount: !0,
		aspectRatio: !0,
		borderImageOutset: !0,
		borderImageSlice: !0,
		borderImageWidth: !0,
		boxFlex: !0,
		boxFlexGroup: !0,
		boxOrdinalGroup: !0,
		columnCount: !0,
		columns: !0,
		flex: !0,
		flexGrow: !0,
		flexPositive: !0,
		flexShrink: !0,
		flexNegative: !0,
		flexOrder: !0,
		gridArea: !0,
		gridRow: !0,
		gridRowEnd: !0,
		gridRowSpan: !0,
		gridRowStart: !0,
		gridColumn: !0,
		gridColumnEnd: !0,
		gridColumnSpan: !0,
		gridColumnStart: !0,
		fontWeight: !0,
		lineClamp: !0,
		lineHeight: !0,
		opacity: !0,
		order: !0,
		orphans: !0,
		tabSize: !0,
		widows: !0,
		zIndex: !0,
		zoom: !0,
		fillOpacity: !0,
		floodOpacity: !0,
		stopOpacity: !0,
		strokeDasharray: !0,
		strokeDashoffset: !0,
		strokeMiterlimit: !0,
		strokeOpacity: !0,
		strokeWidth: !0
	}, mt = [
		"Webkit",
		"ms",
		"Moz",
		"O"
	];
	Object.keys(pt).forEach(function(e) {
		mt.forEach(function(t) {
			t = t + e.charAt(0).toUpperCase() + e.substring(1), pt[t] = pt[e];
		});
	});
	function ht(e, t, n) {
		return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || pt.hasOwnProperty(e) && pt[e] ? ("" + t).trim() : t + "px";
	}
	function gt(e, t) {
		for (var n in e = e.style, t) if (t.hasOwnProperty(n)) {
			var r = n.indexOf("--") === 0, i = ht(n, t[n], r);
			n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
		}
	}
	var _t = M({ menuitem: !0 }, {
		area: !0,
		base: !0,
		br: !0,
		col: !0,
		embed: !0,
		hr: !0,
		img: !0,
		input: !0,
		keygen: !0,
		link: !0,
		meta: !0,
		param: !0,
		source: !0,
		track: !0,
		wbr: !0
	});
	function en(e, t) {
		if (t) {
			if (_t[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(r(137, e));
			if (t.dangerouslySetInnerHTML != null) {
				if (t.children != null) throw Error(r(60));
				if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(r(61));
			}
			if (t.style != null && typeof t.style != "object") throw Error(r(62));
		}
	}
	function tn(e, t) {
		if (e.indexOf("-") === -1) return typeof t.is == "string";
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var nn = null;
	function rn(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var an = null, on = null, sn = null;
	function cn(e) {
		if (e = mp(e)) {
			if (typeof an != "function") throw Error(r(280));
			var t = e.stateNode;
			t && (t = gp(t), an(e.stateNode, e.type, t));
		}
	}
	function ln(e) {
		on ? sn ? sn.push(e) : sn = [e] : on = e;
	}
	function un() {
		if (on) {
			var e = on, t = sn;
			if (sn = on = null, cn(e), t) for (e = 0; e < t.length; e++) cn(t[e]);
		}
	}
	function dn(e, t) {
		return e(t);
	}
	function fn() {}
	var pn = !1;
	function mn(e, t, n) {
		if (pn) return e(t, n);
		pn = !0;
		try {
			return dn(e, t, n);
		} finally {
			pn = !1, (on !== null || sn !== null) && (fn(), un());
		}
	}
	function hn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var i = gp(n);
		if (i === null) return null;
		switch (n = i[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(i = !i.disabled) || (e = e.type, i = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !i;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(r(231, t, typeof n));
		return n;
	}
	var gn = !1;
	if (l) try {
		var _n = {};
		Object.defineProperty(_n, "passive", { get: function() {
			gn = !0;
		} }), window.addEventListener("test", _n, _n), window.removeEventListener("test", _n, _n);
	} catch {
		gn = !1;
	}
	function er(e, t, n, r, i, a, o, s, c) {
		var l = Array.prototype.slice.call(arguments, 3);
		try {
			t.apply(n, l);
		} catch (e) {
			this.onError(e);
		}
	}
	var tr = !1, nr = null, rr = !1, ir = null, ar = { onError: function(e) {
		tr = !0, nr = e;
	} };
	function or(e, t, n, r, i, a, o, s, c) {
		tr = !1, nr = null, er.apply(ar, arguments);
	}
	function sr(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				(t = e).flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function cr(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function lr(e) {
		if (sr(e) !== e) throw Error(r(188));
	}
	function ur(e) {
		return (e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = sr(e)) === null) throw Error(r(188));
				return t === e ? e : null;
			}
			for (var n = e, i = t;;) {
				var a = n.return;
				if (a === null) break;
				var o = a.alternate;
				if (o === null) {
					if ((i = a.return) !== null) {
						n = i;
						continue;
					}
					break;
				}
				if (a.child === o.child) {
					for (o = a.child; o;) {
						if (o === n) return lr(a), e;
						if (o === i) return lr(a), t;
						o = o.sibling;
					}
					throw Error(r(188));
				}
				if (n.return !== i.return) n = a, i = o;
				else {
					for (var s = !1, c = a.child; c;) {
						if (c === n) {
							s = !0, n = a, i = o;
							break;
						}
						if (c === i) {
							s = !0, i = a, n = o;
							break;
						}
						c = c.sibling;
					}
					if (!s) {
						for (c = o.child; c;) {
							if (c === n) {
								s = !0, n = o, i = a;
								break;
							}
							if (c === i) {
								s = !0, i = o, n = a;
								break;
							}
							c = c.sibling;
						}
						if (!s) throw Error(r(189));
					}
				}
				if (n.alternate !== i) throw Error(r(190));
			}
			if (n.tag !== 3) throw Error(r(188));
			return n.stateNode.current === n ? e : t;
		}(e)) === null ? null : dr(e);
	}
	function dr(e) {
		if (e.tag === 5 || e.tag === 6) return e;
		for (e = e.child; e !== null;) {
			var t = dr(e);
			if (t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var fr = n.unstable_scheduleCallback, pr = n.unstable_cancelCallback, mr = n.unstable_shouldYield, hr = n.unstable_requestPaint, F = n.unstable_now, gr = n.unstable_getCurrentPriorityLevel, _r = n.unstable_ImmediatePriority, ei = n.unstable_UserBlockingPriority, ti = n.unstable_NormalPriority, ni = n.unstable_LowPriority, ri = n.unstable_IdlePriority, ii = null, ai = null, oi = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (si(e) / ci | 0) | 0;
	}, si = Math.log, ci = Math.LN2, li = 64, ui = 4194304;
	function di(e) {
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 4194240;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
			case 67108864: return e & 0x7c00000;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0x40000000;
			default: return e;
		}
	}
	function fi(e, t) {
		var n = e.pendingLanes;
		if (n === 0) return 0;
		var r = 0, i = e.suspendedLanes, a = e.pingedLanes, o = n & 0xfffffff;
		if (o !== 0) {
			var s = o & ~i;
			s === 0 ? (a &= o) !== 0 && (r = di(a)) : r = di(s);
		} else (o = n & ~i) === 0 ? a !== 0 && (r = di(a)) : r = di(o);
		if (r === 0) return 0;
		if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, a = t & -t, i >= a || i === 16 && a & 4194240)) return t;
		if (r & 4 && (r |= n & 16), (t = e.entangledLanes) !== 0) for (e = e.entanglements, t &= r; 0 < t;) n = 31 - oi(t), i = 1 << n, r |= e[n], t &= ~i;
		return r;
	}
	function pi(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4: return t + 250;
			case 8:
			case 16:
			case 32:
			case 64:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function mi(e) {
		return (e = e.pendingLanes & -0x40000001) == 0 ? e & 0x40000000 ? 0x40000000 : 0 : e;
	}
	function hi() {
		var e = li;
		return !((li <<= 1) & 4194240) && (li = 64), e;
	}
	function gi(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function _i(e, t, n) {
		e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - oi(t), e[t] = n;
	}
	function ea(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - oi(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	var I = 0;
	function ta(e) {
		return e &= -e, 1 < e ? 4 < e ? e & 0xfffffff ? 16 : 536870912 : 4 : 1;
	}
	var na, ra, ia, aa, oa, sa = !1, ca = [], la = null, ua = null, da = null, fa = /* @__PURE__ */ new Map(), pa = /* @__PURE__ */ new Map(), ma = [], ha = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
	function ga(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				la = null;
				break;
			case "dragenter":
			case "dragleave":
				ua = null;
				break;
			case "mouseover":
			case "mouseout":
				da = null;
				break;
			case "pointerover":
			case "pointerout":
				fa.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": pa.delete(t.pointerId);
		}
	}
	function _a(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = mp(t)) !== null && ra(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function eo(e) {
		var t = pp(e.target);
		if (t !== null) {
			var n = sr(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = cr(n)) !== null) {
						e.blockedOn = t, oa(e.priority, function() {
							ia(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function to(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = po(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				nn = r, n.target.dispatchEvent(r), nn = null;
			} else return (t = mp(n)) !== null && ra(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function no(e, t, n) {
		to(e) && n.delete(t);
	}
	function ro() {
		sa = !1, la !== null && to(la) && (la = null), ua !== null && to(ua) && (ua = null), da !== null && to(da) && (da = null), fa.forEach(no), pa.forEach(no);
	}
	function io(e, t) {
		e.blockedOn === t && (e.blockedOn = null, sa || (sa = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, ro)));
	}
	function ao(e) {
		function t(t) {
			return io(t, e);
		}
		if (0 < ca.length) {
			io(ca[0], e);
			for (var n = 1; n < ca.length; n++) {
				var r = ca[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
		}
		for (la !== null && io(la, e), ua !== null && io(ua, e), da !== null && io(da, e), fa.forEach(t), pa.forEach(t), n = 0; n < ma.length; n++) (r = ma[n]).blockedOn === e && (r.blockedOn = null);
		for (; 0 < ma.length && (n = ma[0]).blockedOn === null;) eo(n), n.blockedOn === null && ma.shift();
	}
	var oo = y.ReactCurrentBatchConfig, so = !0;
	function co(e, t, n, r) {
		var i = I, a = oo.transition;
		oo.transition = null;
		try {
			I = 1, uo(e, t, n, r);
		} finally {
			I = i, oo.transition = a;
		}
	}
	function lo(e, t, n, r) {
		var i = I, a = oo.transition;
		oo.transition = null;
		try {
			I = 4, uo(e, t, n, r);
		} finally {
			I = i, oo.transition = a;
		}
	}
	function uo(e, t, n, r) {
		if (so) {
			var i = po(e, t, n, r);
			if (i === null) nf(e, t, r, fo, n), ga(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return la = _a(la, e, t, n, r, i), !0;
					case "dragenter": return ua = _a(ua, e, t, n, r, i), !0;
					case "mouseover": return da = _a(da, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return fa.set(a, _a(fa.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, pa.set(a, _a(pa.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (ga(e, r), t & 4 && -1 < ha.indexOf(e)) {
				for (; i !== null;) {
					var a = mp(i);
					if (a !== null && na(a), (a = po(e, t, n, r)) === null && nf(e, t, r, fo, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else nf(e, t, r, null, n);
		}
	}
	var fo = null;
	function po(e, t, n, r) {
		if (fo = null, e = rn(r), (e = pp(e)) !== null) {
			if ((t = sr(e)) === null) e = null;
			else if ((n = t.tag) === 13) {
				if ((e = cr(t)) !== null) return e;
				e = null;
			} else if (n === 3) {
				if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
				e = null;
			} else t !== e && (e = null);
		}
		return fo = e, null;
	}
	function mo(e) {
		switch (e) {
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 1;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "toggle":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 4;
			case "message": switch (gr()) {
				case _r: return 1;
				case ei: return 4;
				case ti:
				case ni: return 16;
				case ri: return 536870912;
				default: return 16;
			}
			default: return 16;
		}
	}
	var ho = null, go = null, _o = null;
	function es() {
		if (_o) return _o;
		var e, t = go, n = t.length, r, i = "value" in ho ? ho.value : ho.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return _o = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function ts(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function ns() {
		return !0;
	}
	function rs() {
		return !1;
	}
	function is(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? ns : rs, this.isPropagationStopped = rs, this;
		}
		return M(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ns);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ns);
			},
			persist: function() {},
			isPersistent: ns
		}), t;
	}
	var as = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, os = is(as), ss = M({}, as, {
		view: 0,
		detail: 0
	}), cs = is(ss), ls, us, ds, fs = M({}, ss, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: ac,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== ds && (ds && e.type === "mousemove" ? (ls = e.screenX - ds.screenX, us = e.screenY - ds.screenY) : us = ls = 0, ds = e), ls);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : us;
		}
	}), ps = is(fs), ms = is(M({}, fs, { dataTransfer: 0 })), hs = is(M({}, ss, { relatedTarget: 0 })), gs = is(M({}, as, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), _s = is(M({}, as, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), ec = is(M({}, as, { data: 0 })), tc = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, nc = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, rc = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function ic(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = rc[e]) ? !!t[e] : !1;
	}
	function ac() {
		return ic;
	}
	var oc = is(M({}, ss, {
		key: function(e) {
			if (e.key) {
				var t = tc[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = ts(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? nc[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ac,
		charCode: function(e) {
			return e.type === "keypress" ? ts(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? ts(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), sc = is(M({}, fs, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), cc = is(M({}, ss, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ac
	})), lc = is(M({}, as, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), uc = is(M({}, fs, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), dc = [
		9,
		13,
		27,
		32
	], fc = l && "CompositionEvent" in window, pc = null;
	l && "documentMode" in document && (pc = document.documentMode);
	var mc = l && "TextEvent" in window && !pc, hc = l && (!fc || pc && 8 < pc && 11 >= pc), gc = " ", _c = !1;
	function el(e, t) {
		switch (e) {
			case "keyup": return dc.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function tl(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var nl = !1, rl = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function il(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!rl[e.type] : t === "textarea";
	}
	function al(e, t, n, r) {
		ln(r), t = af(t, "onChange"), 0 < t.length && (n = new os("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var ol = null, sl = null;
	function cl(e) {
		hd(e, 0);
	}
	function ll(e) {
		if (pe(hp(e))) return e;
	}
	function ul(e, t) {
		if (e === "change") return t;
	}
	var dl = !1;
	if (l) {
		var fl;
		if (l) {
			var pl = "oninput" in document;
			if (!pl) {
				var ml = document.createElement("div");
				ml.setAttribute("oninput", "return;"), pl = typeof ml.oninput == "function";
			}
			fl = pl;
		} else fl = !1;
		dl = fl && (!document.documentMode || 9 < document.documentMode);
	}
	function hl() {
		ol && (ol.detachEvent("onpropertychange", gl), sl = ol = null);
	}
	function gl(e) {
		if (e.propertyName === "value" && ll(sl)) {
			var t = [];
			al(t, sl, e, rn(e)), mn(cl, t);
		}
	}
	function _l(e, t, n) {
		e === "focusin" ? (hl(), ol = t, sl = n, ol.attachEvent("onpropertychange", gl)) : e === "focusout" && hl();
	}
	function eu(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ll(sl);
	}
	function tu(e, t) {
		if (e === "click") return ll(t);
	}
	function nu(e, t) {
		if (e === "input" || e === "change") return ll(t);
	}
	var ru = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function iu(e, t) {
		if (ru(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!u.call(t, i) || !ru(e[i], t[i])) return !1;
		}
		return !0;
	}
	function au(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ou(e, t) {
		var n = au(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = au(n);
		}
	}
	function su(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? su(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function cu() {
		for (var e = window, t = me(); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = me(e.document);
		}
		return t;
	}
	function lu(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var uu = l && "documentMode" in document && 11 >= document.documentMode, du = null, fu = null, pu = null, mu = !1;
	function hu(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		mu || du == null || du !== me(r) || (r = du, "selectionStart" in r && lu(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), pu && iu(pu, r) || (pu = r, r = af(fu, "onSelect"), 0 < r.length && (t = new os("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = du)));
	}
	function gu(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var _u = {
		animationend: gu("Animation", "AnimationEnd"),
		animationiteration: gu("Animation", "AnimationIteration"),
		animationstart: gu("Animation", "AnimationStart"),
		transitionend: gu("Transition", "TransitionEnd")
	}, ed = {}, td = {};
	l && (td = document.createElement("div").style, "AnimationEvent" in window || (delete _u.animationend.animation, delete _u.animationiteration.animation, delete _u.animationstart.animation), "TransitionEvent" in window || delete _u.transitionend.transition);
	function nd(e) {
		if (ed[e]) return ed[e];
		if (!_u[e]) return e;
		var t = _u[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in td) return ed[e] = t[n];
		return e;
	}
	var rd = nd("animationend"), id = nd("animationiteration"), ad = nd("animationstart"), od = nd("transitionend"), sd = /* @__PURE__ */ new Map(), cd = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	function ld(e, t) {
		sd.set(e, t), s(t, [e]);
	}
	for (var ud = 0; ud < cd.length; ud++) {
		var dd = cd[ud];
		ld(dd.toLowerCase(), "on" + (dd[0].toUpperCase() + dd.slice(1)));
	}
	ld(rd, "onAnimationEnd"), ld(id, "onAnimationIteration"), ld(ad, "onAnimationStart"), ld("dblclick", "onDoubleClick"), ld("focusin", "onFocus"), ld("focusout", "onBlur"), ld(od, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), s("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), s("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), s("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), s("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), s("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), s("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var fd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), pd = new Set("cancel close invalid load scroll toggle".split(" ").concat(fd));
	function md(e, t, n) {
		var i = e.type || "unknown-event";
		e.currentTarget = n, function(e, t, n, i, a, o, s, c, l) {
			if (or.apply(this, arguments), tr) {
				if (tr) {
					var u = nr;
					tr = !1, nr = null;
				} else throw Error(r(198));
				rr || (rr = !0, ir = u);
			}
		}(i, t, void 0, e), e.currentTarget = null;
	}
	function hd(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					md(i, s, l), a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					md(i, s, l), a = c;
				}
			}
		}
		if (rr) throw e = ir, rr = !1, ir = null, e;
	}
	function L(e, t) {
		var n = t[up];
		n === void 0 && (n = t[up] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (tf(t, e, 2, !1), n.add(r));
	}
	function gd(e, t, n) {
		var r = 0;
		t && (r |= 4), tf(n, e, r, t);
	}
	var _d = "_reactListening" + Math.random().toString(36).slice(2);
	function ef(e) {
		if (!e[_d]) {
			e[_d] = !0, a.forEach(function(t) {
				t !== "selectionchange" && (pd.has(t) || gd(t, !1, e), gd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[_d] || (t[_d] = !0, gd("selectionchange", !1, t));
		}
	}
	function tf(e, t, n, r) {
		switch (mo(t)) {
			case 1:
				var i = co;
				break;
			case 4:
				i = lo;
				break;
			default: i = uo;
		}
		n = i.bind(null, t, n, e), i = void 0, !gn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function nf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i || s.nodeType === 8 && s.parentNode === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && ((c = o.stateNode.containerInfo) === i || c.nodeType === 8 && c.parentNode === i)) return;
					o = o.return;
				}
				for (; s !== null;) {
					if ((o = pp(s)) === null) return;
					if ((c = o.tag) === 5 || c === 6) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		mn(function() {
			var r = a, i = rn(n), o = [];
			e: {
				var s = sd.get(e);
				if (s !== void 0) {
					var c = os, l = e;
					switch (e) {
						case "keypress": if (ts(n) === 0) break e;
						case "keydown":
						case "keyup":
							c = oc;
							break;
						case "focusin":
							l = "focus", c = hs;
							break;
						case "focusout":
							l = "blur", c = hs;
							break;
						case "beforeblur":
						case "afterblur":
							c = hs;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							c = ps;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = ms;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = cc;
							break;
						case rd:
						case id:
						case ad:
							c = gs;
							break;
						case od:
							c = lc;
							break;
						case "scroll":
							c = cs;
							break;
						case "wheel":
							c = uc;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = _s;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup": c = sc;
					}
					var u = !!(t & 4), d = !u && e === "scroll", f = u ? s === null ? null : s + "Capture" : s;
					u = [];
					for (var p = r, m; p !== null;) {
						m = p;
						var h = m.stateNode;
						if (m.tag === 5 && h !== null && (m = h, f !== null && (h = hn(p, f)) != null && u.push(rf(p, h, m))), d) break;
						p = p.return;
					}
					0 < u.length && (s = new c(s, l, null, n, i), o.push({
						event: s,
						listeners: u
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (s = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", s && n !== nn && (l = n.relatedTarget || n.fromElement) && (pp(l) || l[lp])) break e;
					if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? pp(l) : null) !== null && (d = sr(l), l !== d || l.tag !== 5 && l.tag !== 6) && (l = null)) : (c = null, l = r), c !== l)) {
						if (u = ps, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = sc, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = c == null ? s : hp(c), m = l == null ? s : hp(l), s = new u(h, p + "leave", c, n, i), s.target = d, s.relatedTarget = m, h = null, pp(i) === r && (u = new u(f, p + "enter", l, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, c && l) t: {
							for (u = c, f = l, p = 0, m = u; m; m = of(m)) p++;
							for (m = 0, h = f; h; h = of(h)) m++;
							for (; 0 < p - m;) u = of(u), p--;
							for (; 0 < m - p;) f = of(f), m--;
							for (; p--;) {
								if (u === f || f !== null && u === f.alternate) break t;
								u = of(u), f = of(f);
							}
							u = null;
						}
						else u = null;
						c !== null && sf(o, s, c, u, !1), l !== null && d !== null && sf(o, d, l, u, !0);
					}
				}
				e: {
					if (s = r ? hp(r) : window, (c = s.nodeName && s.nodeName.toLowerCase()) === "select" || c === "input" && s.type === "file") var g = ul;
					else if (il(s)) {
						if (dl) g = nu;
						else {
							g = eu;
							var _ = _l;
						}
					} else (c = s.nodeName) && c.toLowerCase() === "input" && (s.type === "checkbox" || s.type === "radio") && (g = tu);
					if (g &&= g(e, r)) {
						al(o, g, n, i);
						break e;
					}
					_ && _(e, s, r), e === "focusout" && (_ = s._wrapperState) && _.controlled && s.type === "number" && nt(s, "number", s.value);
				}
				switch (_ = r ? hp(r) : window, e) {
					case "focusin":
						(il(_) || _.contentEditable === "true") && (du = _, fu = r, pu = null);
						break;
					case "focusout":
						pu = fu = du = null;
						break;
					case "mousedown":
						mu = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						mu = !1, hu(o, n, i);
						break;
					case "selectionchange": if (uu) break;
					case "keydown":
					case "keyup": hu(o, n, i);
				}
				var v;
				if (fc) e: {
					switch (e) {
						case "compositionstart":
							var y = "onCompositionStart";
							break e;
						case "compositionend":
							y = "onCompositionEnd";
							break e;
						case "compositionupdate":
							y = "onCompositionUpdate";
							break e;
					}
					y = void 0;
				}
				else nl ? el(e, n) && (y = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (y = "onCompositionStart");
				y && (hc && n.locale !== "ko" && (nl || y !== "onCompositionStart" ? y === "onCompositionEnd" && nl && (v = es()) : (ho = i, go = "value" in ho ? ho.value : ho.textContent, nl = !0)), _ = af(r, y), 0 < _.length && (y = new ec(y, e, null, n, i), o.push({
					event: y,
					listeners: _
				}), (v || (v = tl(n)) !== null) && (y.data = v))), (v = mc ? function(e, t) {
					switch (e) {
						case "compositionend": return tl(t);
						case "keypress": return t.which === 32 ? (_c = !0, gc) : null;
						case "textInput": return (e = t.data) === gc && _c ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (nl) return e === "compositionend" || !fc && el(e, t) ? (e = es(), _o = go = ho = null, nl = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return hc && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (r = af(r, "onBeforeInput"), 0 < r.length && (i = new ec("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: i,
					listeners: r
				}), i.data = v));
			}
			hd(o, t);
		});
	}
	function rf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function af(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			i.tag === 5 && a !== null && (i = a, (a = hn(e, n)) != null && r.unshift(rf(e, a, i)), (a = hn(e, t)) != null && r.push(rf(e, a, i))), e = e.return;
		}
		return r;
	}
	function of(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5);
		return e || null;
	}
	function sf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (c !== null && c === r) break;
			s.tag === 5 && l !== null && (s = l, i ? (c = hn(n, a)) != null && o.unshift(rf(n, c, s)) : i || (c = hn(n, a)) != null && o.push(rf(n, c, s))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var cf = /\r\n?/g, lf = /\u0000|\uFFFD/g;
	function uf(e) {
		return (typeof e == "string" ? e : "" + e).replace(cf, "\n").replace(lf, "");
	}
	function df(e, t, n) {
		if (t = uf(t), uf(e) !== t && n) throw Error(r(425));
	}
	function ff() {}
	var pf = null, mf = null;
	function hf(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var gf = typeof setTimeout == "function" ? setTimeout : void 0, _f = typeof clearTimeout == "function" ? clearTimeout : void 0, ep = typeof Promise == "function" ? Promise : void 0, tp = typeof queueMicrotask == "function" ? queueMicrotask : ep === void 0 ? gf : function(e) {
		return ep.resolve(null).then(e).catch(np);
	};
	function np(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function rp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$") {
					if (r === 0) {
						e.removeChild(i), ao(t);
						return;
					}
					r--;
				} else n !== "$" && n !== "$?" && n !== "$!" || r++;
			}
			n = i;
		} while (n);
		ao(t);
	}
	function ip(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?") break;
				if (t === "/$") return null;
			}
		}
		return e;
	}
	function ap(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?") {
					if (t === 0) return e;
					t--;
				} else n === "/$" && t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	var op = Math.random().toString(36).slice(2), sp = "__reactFiber$" + op, cp = "__reactProps$" + op, lp = "__reactContainer$" + op, up = "__reactEvents$" + op, dp = "__reactListeners$" + op, fp = "__reactHandles$" + op;
	function pp(e) {
		var t = e[sp];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[lp] || n[sp]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ap(e); e !== null;) {
					if (n = e[sp]) return n;
					e = ap(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function mp(e) {
		return !(e = e[sp] || e[lp]) || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
	}
	function hp(e) {
		if (e.tag === 5 || e.tag === 6) return e.stateNode;
		throw Error(r(33));
	}
	function gp(e) {
		return e[cp] || null;
	}
	var _p = [], em = -1;
	function tm(e) {
		return { current: e };
	}
	function R(e) {
		0 > em || (e.current = _p[em], _p[em] = null, em--);
	}
	function z(e, t) {
		em++, _p[em] = e.current, e.current = t;
	}
	var nm = {}, B = tm(nm), rm = tm(!1), im = nm;
	function am(e, t) {
		var n = e.type.contextTypes;
		if (!n) return nm;
		var r = e.stateNode;
		if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
		var i = {}, a;
		for (a in n) i[a] = t[a];
		return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
	}
	function om(e) {
		return (e = e.childContextTypes) != null;
	}
	function sm() {
		R(rm), R(B);
	}
	function cm(e, t, n) {
		if (B.current !== nm) throw Error(r(168));
		z(B, t), z(rm, n);
	}
	function lm(e, t, n) {
		var i = e.stateNode;
		if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
		for (var a in i = i.getChildContext()) if (!(a in t)) throw Error(r(108, le(e) || "Unknown", a));
		return M({}, n, i);
	}
	function um(e) {
		return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || nm, im = B.current, z(B, e), z(rm, rm.current), !0;
	}
	function dm(e, t, n) {
		var i = e.stateNode;
		if (!i) throw Error(r(169));
		n ? (e = lm(e, t, im), i.__reactInternalMemoizedMergedChildContext = e, R(rm), R(B), z(B, e)) : R(rm), z(rm, n);
	}
	var fm = null, pm = !1, mm = !1;
	function hm(e) {
		fm === null ? fm = [e] : fm.push(e);
	}
	function gm() {
		if (!mm && fm !== null) {
			mm = !0;
			var e = 0, t = I;
			try {
				var n = fm;
				for (I = 1; e < n.length; e++) {
					var r = n[e];
					do
						r = r(!0);
					while (r !== null);
				}
				fm = null, pm = !1;
			} catch (t) {
				throw fm !== null && (fm = fm.slice(e + 1)), fr(_r, gm), t;
			} finally {
				I = t, mm = !1;
			}
		}
		return null;
	}
	var _m = [], eh = 0, th = null, nh = 0, rh = [], ih = 0, ah = null, oh = 1, sh = "";
	function ch(e, t) {
		_m[eh++] = nh, _m[eh++] = th, th = e, nh = t;
	}
	function lh(e, t, n) {
		rh[ih++] = oh, rh[ih++] = sh, rh[ih++] = ah, ah = e;
		var r = oh;
		e = sh;
		var i = 32 - oi(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - oi(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, oh = 1 << 32 - oi(t) + i | n << i | r, sh = a + e;
		} else oh = 1 << a | n << i | r, sh = e;
	}
	function uh(e) {
		e.return !== null && (ch(e, 1), lh(e, 1, 0));
	}
	function dh(e) {
		for (; e === th;) th = _m[--eh], _m[eh] = null, nh = _m[--eh], _m[eh] = null;
		for (; e === ah;) ah = rh[--ih], rh[ih] = null, sh = rh[--ih], rh[ih] = null, oh = rh[--ih], rh[ih] = null;
	}
	var fh = null, ph = null, V = !1, mh = null;
	function hh(e, t) {
		var n = sx(5, null, null, 0);
		n.elementType = "DELETED", n.stateNode = t, n.return = e, (t = e.deletions) === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
	}
	function gh(e, t) {
		switch (e.tag) {
			case 5:
				var n = e.type;
				return (t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t) !== null && (e.stateNode = t, fh = e, ph = ip(t.firstChild), !0);
			case 6: return (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t) !== null && (e.stateNode = t, fh = e, ph = null, !0);
			case 13: return (t = t.nodeType === 8 ? t : null) !== null && (n = ah === null ? null : {
				id: oh,
				overflow: sh
			}, e.memoizedState = {
				dehydrated: t,
				treeContext: n,
				retryLane: 0x40000000
			}, n = sx(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, fh = e, ph = null, !0);
			default: return !1;
		}
	}
	function _h(e) {
		return !!(e.mode & 1) && !(e.flags & 128);
	}
	function eg(e) {
		if (V) {
			var t = ph;
			if (t) {
				var n = t;
				if (!gh(e, t)) {
					if (_h(e)) throw Error(r(418));
					t = ip(n.nextSibling);
					var i = fh;
					t && gh(e, t) ? hh(i, n) : (e.flags = e.flags & -4097 | 2, V = !1, fh = e);
				}
			} else {
				if (_h(e)) throw Error(r(418));
				e.flags = e.flags & -4097 | 2, V = !1, fh = e;
			}
		}
	}
	function tg(e) {
		for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
		fh = e;
	}
	function ng(e) {
		if (e !== fh) return !1;
		if (!V) return tg(e), V = !0, !1;
		var t;
		if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !hf(e.type, e.memoizedProps)), t &&= ph) {
			if (_h(e)) throw rg(), Error(r(418));
			for (; t;) hh(e, t), t = ip(t.nextSibling);
		}
		if (tg(e), e.tag === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(r(317));
			e: {
				for (e = e.nextSibling, t = 0; e;) {
					if (e.nodeType === 8) {
						var n = e.data;
						if (n === "/$") {
							if (t === 0) {
								ph = ip(e.nextSibling);
								break e;
							}
							t--;
						} else n !== "$" && n !== "$!" && n !== "$?" || t++;
					}
					e = e.nextSibling;
				}
				ph = null;
			}
		} else ph = fh ? ip(e.stateNode.nextSibling) : null;
		return !0;
	}
	function rg() {
		for (var e = ph; e;) e = ip(e.nextSibling);
	}
	function ig() {
		ph = fh = null, V = !1;
	}
	function ag(e) {
		mh === null ? mh = [e] : mh.push(e);
	}
	var og = y.ReactCurrentBatchConfig;
	function sg(e, t, n) {
		if ((e = n.ref) !== null && typeof e != "function" && typeof e != "object") {
			if (n._owner) {
				if (n = n._owner) {
					if (n.tag !== 1) throw Error(r(309));
					var i = n.stateNode;
				}
				if (!i) throw Error(r(147, e));
				var a = i, o = "" + e;
				return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(e) {
					var t = a.refs;
					e === null ? delete t[o] : t[o] = e;
				}, t._stringRef = o, t);
			}
			if (typeof e != "string") throw Error(r(284));
			if (!n._owner) throw Error(r(290, e));
		}
		return e;
	}
	function cg(e, t) {
		throw e = Object.prototype.toString.call(t), Error(r(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
	}
	function lg(e) {
		return (0, e._init)(e._payload);
	}
	function ug(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function i(e, t) {
			for (e = /* @__PURE__ */ new Map(); t !== null;) t.key === null ? e.set(t.index, t) : e.set(t.key, t), t = t.sibling;
			return e;
		}
		function a(e, t) {
			return e = ux(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null || (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 2), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? mx(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === S ? d(e, t, n.props.children, r, n.key) : (r = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === j && lg(i) === t.type) ? a(t, n.props) : dx(n.type, n.key, n.props, null, e.mode, r), r.ref = sg(e, t, n), r.return = e, r);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? hx(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? fx(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number") return t = mx("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case b: return n = dx(t.type, t.key, t.props, null, e.mode, n), n.ref = sg(e, null, t), n.return = e, n;
					case x: return t = hx(t, e.mode, n), t.return = e, t;
					case j: return f(e, (0, t._init)(t._payload), n);
				}
				if (rt(t) || ne(t)) return t = fx(t, e.mode, n, null), t.return = e, t;
				cg(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case b: return n.key === i ? l(e, t, n, r) : null;
					case x: return n.key === i ? u(e, t, n, r) : null;
					case j: return i = n._init, p(e, t, i(n._payload), r);
				}
				if (rt(n) || ne(n)) return i === null ? d(e, t, n, r, null) : null;
				cg(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case b: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case x: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case j:
						var a = r._init;
						return m(e, t, n, a(r._payload), i);
				}
				if (rt(r) || ne(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				cg(t, r);
			}
			return null;
		}
		function h(r, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(r, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(r, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(r, d), V && ch(r, h), l;
			if (d === null) {
				for (; h < s.length; h++) (d = f(r, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return V && ch(r, h), l;
			}
			for (d = i(r, d); h < s.length; h++) (g = m(d, r, h, s[h], c)) !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(r, e);
			}), V && ch(r, h), l;
		}
		function g(a, s, c, l) {
			var u = ne(c);
			if (typeof u != "function") throw Error(r(150));
			if ((c = u.call(c)) == null) throw Error(r(151));
			for (var d = u = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), V && ch(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return V && ch(a, g), u;
			}
			for (h = i(a, h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), V && ch(a, g), u;
		}
		function _(e, r, i, o) {
			if (typeof i == "object" && i && i.type === S && i.key === null && (i = i.props.children), typeof i == "object" && i) {
				switch (i.$$typeof) {
					case b:
						e: {
							for (var c = i.key, l = r; l !== null;) {
								if (l.key === c) {
									if ((c = i.type) === S) {
										if (l.tag === 7) {
											n(e, l.sibling), r = a(l, i.props.children), r.return = e, e = r;
											break e;
										}
									} else if (l.elementType === c || typeof c == "object" && c && c.$$typeof === j && lg(c) === l.type) {
										n(e, l.sibling), r = a(l, i.props), r.ref = sg(e, l, i), r.return = e, e = r;
										break e;
									}
									n(e, l);
									break;
								}
								t(e, l), l = l.sibling;
							}
							i.type === S ? (r = fx(i.props.children, e.mode, o, i.key), r.return = e, e = r) : (o = dx(i.type, i.key, i.props, null, e.mode, o), o.ref = sg(e, r, i), o.return = e, e = o);
						}
						return s(e);
					case x:
						e: {
							for (l = i.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === i.containerInfo && r.stateNode.implementation === i.implementation) {
										n(e, r.sibling), r = a(r, i.children || []), r.return = e, e = r;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							r = hx(i, e.mode, o), r.return = e, e = r;
						}
						return s(e);
					case j: return l = i._init, _(e, r, l(i._payload), o);
				}
				if (rt(i)) return h(e, r, i, o);
				if (ne(i)) return g(e, r, i, o);
				cg(e, i);
			}
			return typeof i == "string" && i !== "" || typeof i == "number" ? (i = "" + i, r !== null && r.tag === 6 ? (n(e, r.sibling), r = a(r, i)) : (n(e, r), r = mx(i, e.mode, o)), r.return = e, e = r, s(e)) : n(e, r);
		}
		return _;
	}
	var dg = ug(!0), fg = ug(!1), pg = tm(null), mg = null, hg = null, gg = null;
	function _g() {
		gg = hg = mg = null;
	}
	function e_(e) {
		var t = pg.current;
		R(pg), e._currentValue = t;
	}
	function t_(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function n_(e, t) {
		mg = e, gg = hg = null, (e = e.dependencies) !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (r2 = !0), e.firstContext = null);
	}
	function r_(e) {
		var t = e._currentValue;
		if (gg !== e) {
			if (e = {
				context: e,
				memoizedValue: t,
				next: null
			}, hg === null) {
				if (mg === null) throw Error(r(308));
				hg = e, mg.dependencies = {
					lanes: 0,
					firstContext: e
				};
			} else hg = hg.next = e;
		}
		return t;
	}
	var i_ = null;
	function a_(e) {
		i_ === null ? i_ = [e] : i_.push(e);
	}
	function o_(e, t, n, r) {
		var i = t.interleaved;
		return i === null ? (n.next = n, a_(t)) : (n.next = i.next, i.next = n), t.interleaved = n, s_(e, r);
	}
	function s_(e, t) {
		e.lanes |= t;
		var n = e.alternate;
		for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, (n = e.alternate) !== null && (n.childLanes |= t), n = e, e = e.return;
		return n.tag === 3 ? n.stateNode : null;
	}
	var c_ = !1;
	function l_(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				interleaved: null,
				lanes: 0
			},
			effects: null
		};
	}
	function u_(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			effects: e.effects
		});
	}
	function d_(e, t) {
		return {
			eventTime: e,
			lane: t,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function f_(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, J & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, s_(e, n);
		}
		return (i = r.interleaved) === null ? (t.next = t, a_(r)) : (t.next = i.next, i.next = t), r.interleaved = t, s_(e, n);
	}
	function p_(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194240)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ea(e, n);
		}
	}
	function m_(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						eventTime: n.eventTime,
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: n.callback,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				effects: r.effects
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	function h_(e, t, n, r) {
		var i = e.updateQueue;
		c_ = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane, p = s.eventTime;
				if ((r & f) === f) {
					u !== null && (u = u.next = {
						eventTime: p,
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: s.callback,
						next: null
					});
					e: {
						var m = e, h = s;
						switch (f = t, p = n, h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(p, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(p, d, f) : m) == null) break e;
								d = M({}, d, f);
								break e;
							case 2: c_ = !0;
						}
					}
					s.callback !== null && s.lane !== 0 && (e.flags |= 64, (f = i.effects) === null ? i.effects = [s] : f.push(s));
				} else p = {
					eventTime: p,
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					f = s, s = f.next, f.next = null, i.lastBaseUpdate = f, i.shared.pending = null;
				}
			} while (1);
			if (u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, (t = i.shared.interleaved) !== null) {
				i = t;
				do
					o |= i.lane, i = i.next;
				while (i !== t);
			} else a === null && (i.shared.lanes = 0);
			d6 |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function g_(e, t, n) {
		if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
			var i = e[t], a = i.callback;
			if (a !== null) {
				if (i.callback = null, i = n, typeof a != "function") throw Error(r(191, a));
				a.call(i);
			}
		}
	}
	var __ = {}, e1 = tm(__), t1 = tm(__), n1 = tm(__);
	function r1(e) {
		if (e === __) throw Error(r(174));
		return e;
	}
	function i1(e, t) {
		switch (z(n1, t), z(t1, e), z(e1, __), e = t.nodeType) {
			case 9:
			case 11:
				t = (t = t.documentElement) ? t.namespaceURI : lt(null, "");
				break;
			default: e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = lt(t, e);
		}
		R(e1), z(e1, t);
	}
	function a1() {
		R(e1), R(t1), R(n1);
	}
	function o1(e) {
		r1(n1.current);
		var t = r1(e1.current), n = lt(t, e.type);
		t !== n && (z(t1, e), z(e1, n));
	}
	function s1(e) {
		t1.current === e && (R(e1), R(t1));
	}
	var H = tm(0);
	function c1(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || n.data === "$?" || n.data === "$!")) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var l1 = [];
	function u1() {
		for (var e = 0; e < l1.length; e++) l1[e]._workInProgressVersionPrimary = null;
		l1.length = 0;
	}
	var d1 = y.ReactCurrentDispatcher, f1 = y.ReactCurrentBatchConfig, p1 = 0, U = null, W = null, G = null, m1 = !1, h1 = !1, g1 = 0, _1 = 0;
	function K() {
		throw Error(r(321));
	}
	function e0(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!ru(e[n], t[n])) return !1;
		return !0;
	}
	function t0(e, t, n, i, a, o) {
		if (p1 = o, U = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, d1.current = e === null || e.memoizedState === null ? ny : ry, e = n(i, a), h1) {
			o = 0;
			do {
				if (h1 = !1, g1 = 0, 25 <= o) throw Error(r(301));
				o += 1, G = W = null, t.updateQueue = null, d1.current = iy, e = n(i, a);
			} while (h1);
		}
		if (d1.current = ty, t = W !== null && W.next !== null, p1 = 0, G = W = U = null, m1 = !1, t) throw Error(r(300));
		return e;
	}
	function n0() {
		var e = g1 !== 0;
		return g1 = 0, e;
	}
	function r0() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return G === null ? U.memoizedState = G = e : G = G.next = e, G;
	}
	function i0() {
		if (W === null) {
			var e = U.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = W.next;
		var t = G === null ? U.memoizedState : G.next;
		if (t !== null) G = t, W = e;
		else {
			if (e === null) throw Error(r(310));
			W = e, e = {
				memoizedState: W.memoizedState,
				baseState: W.baseState,
				baseQueue: W.baseQueue,
				queue: W.queue,
				next: null
			}, G === null ? U.memoizedState = G = e : G = G.next = e;
		}
		return G;
	}
	function a0(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function o0(e) {
		var t = i0(), n = t.queue;
		if (n === null) throw Error(r(311));
		n.lastRenderedReducer = e;
		var i = W, a = i.baseQueue, o = n.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			i.baseQueue = a = o, n.pending = null;
		}
		if (a !== null) {
			o = a.next, i = i.baseState;
			var c = s = null, l = null, u = o;
			do {
				var d = u.lane;
				if ((p1 & d) === d) l !== null && (l = l.next = {
					lane: 0,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}), i = u.hasEagerState ? u.eagerState : e(i, u.action);
				else {
					var f = {
						lane: d,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					};
					l === null ? (c = l = f, s = i) : l = l.next = f, U.lanes |= d, d6 |= d;
				}
				u = u.next;
			} while (u !== null && u !== o);
			l === null ? s = i : l.next = c, ru(i, t.memoizedState) || (r2 = !0), t.memoizedState = i, t.baseState = s, t.baseQueue = l, n.lastRenderedState = i;
		}
		if ((e = n.interleaved) !== null) {
			a = e;
			do
				o = a.lane, U.lanes |= o, d6 |= o, a = a.next;
			while (a !== e);
		} else a === null && (n.lanes = 0);
		return [t.memoizedState, n.dispatch];
	}
	function s0(e) {
		var t = i0(), n = t.queue;
		if (n === null) throw Error(r(311));
		n.lastRenderedReducer = e;
		var i = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			ru(o, t.memoizedState) || (r2 = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, i];
	}
	function c0() {}
	function l0(e, t) {
		var n = U, i = i0(), a = t(), o = !ru(i.memoizedState, a);
		if (o && (i.memoizedState = a, r2 = !0), i = i.queue, rv(f0.bind(null, n, i, e), [e]), i.getSnapshot !== t || o || G !== null && G.memoizedState.tag & 1) {
			if (n.flags |= 2048, g0(9, d0.bind(null, n, i, a, t), void 0, null), Y === null) throw Error(r(349));
			p1 & 30 || u0(n, t, a);
		}
		return a;
	}
	function u0(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = U.updateQueue) === null ? (t = {
			lastEffect: null,
			stores: null
		}, U.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function d0(e, t, n, r) {
		t.value = n, t.getSnapshot = r, p0(t) && m0(e);
	}
	function f0(e, t, n) {
		return n(function() {
			p0(t) && m0(e);
		});
	}
	function p0(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !ru(e, n);
		} catch {
			return !0;
		}
	}
	function m0(e) {
		var t = s_(e, 1);
		t !== null && pb(t, e, 1, -1);
	}
	function h0(e) {
		var t = r0();
		return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
			pending: null,
			interleaved: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: a0,
			lastRenderedState: e
		}, t.queue = e, e = e.dispatch = hv.bind(null, U, e), [t.memoizedState, e];
	}
	function g0(e, t, n, r) {
		return e = {
			tag: e,
			create: t,
			destroy: n,
			deps: r,
			next: null
		}, (t = U.updateQueue) === null ? (t = {
			lastEffect: null,
			stores: null
		}, U.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function _0() {
		return i0().memoizedState;
	}
	function ev(e, t, n, r) {
		var i = r0();
		U.flags |= e, i.memoizedState = g0(1 | t, n, void 0, r === void 0 ? null : r);
	}
	function tv(e, t, n, r) {
		var i = i0();
		r = r === void 0 ? null : r;
		var a = void 0;
		if (W !== null) {
			var o = W.memoizedState;
			if (a = o.destroy, r !== null && e0(r, o.deps)) {
				i.memoizedState = g0(t, n, a, r);
				return;
			}
		}
		U.flags |= e, i.memoizedState = g0(1 | t, n, a, r);
	}
	function nv(e, t) {
		return ev(8390656, 8, e, t);
	}
	function rv(e, t) {
		return tv(2048, 8, e, t);
	}
	function iv(e, t) {
		return tv(4, 2, e, t);
	}
	function av(e, t) {
		return tv(4, 4, e, t);
	}
	function ov(e, t) {
		if (typeof t == "function") return e = e(), t(e), function() {
			t(null);
		};
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function sv(e, t, n) {
		return n = n == null ? null : n.concat([e]), tv(4, 4, ov.bind(null, t, e), n);
	}
	function cv() {}
	function lv(e, t) {
		var n = i0();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return r !== null && t !== null && e0(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function uv(e, t) {
		var n = i0();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return r !== null && t !== null && e0(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
	}
	function dv(e, t, n) {
		return p1 & 21 ? (ru(n, t) || (n = hi(), U.lanes |= n, d6 |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, r2 = !0), e.memoizedState = n);
	}
	function fv(e, t) {
		var n = I;
		I = n !== 0 && 4 > n ? n : 4, e(!0);
		var r = f1.transition;
		f1.transition = {};
		try {
			e(!1), t();
		} finally {
			I = n, f1.transition = r;
		}
	}
	function pv() {
		return i0().memoizedState;
	}
	function mv(e, t, n) {
		var r = fb(e);
		if (n = {
			lane: r,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, gv(e)) _v(t, n);
		else if ((n = o_(e, t, n, r)) !== null) {
			var i = db();
			pb(n, e, r, i), ey(n, t, r);
		}
	}
	function hv(e, t, n) {
		var r = fb(e), i = {
			lane: r,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (gv(e)) _v(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, ru(s, o)) {
					var c = t.interleaved;
					c === null ? (i.next = i, a_(t)) : (i.next = c.next, c.next = i), t.interleaved = i;
					return;
				}
			} catch {}
			(n = o_(e, t, i, r)) !== null && (i = db(), pb(n, e, r, i), ey(n, t, r));
		}
	}
	function gv(e) {
		var t = e.alternate;
		return e === U || t !== null && t === U;
	}
	function _v(e, t) {
		h1 = m1 = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ey(e, t, n) {
		if (n & 4194240) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ea(e, n);
		}
	}
	var ty = {
		readContext: r_,
		useCallback: K,
		useContext: K,
		useEffect: K,
		useImperativeHandle: K,
		useInsertionEffect: K,
		useLayoutEffect: K,
		useMemo: K,
		useReducer: K,
		useRef: K,
		useState: K,
		useDebugValue: K,
		useDeferredValue: K,
		useTransition: K,
		useMutableSource: K,
		useSyncExternalStore: K,
		useId: K,
		unstable_isNewReconciler: !1
	}, ny = {
		readContext: r_,
		useCallback: function(e, t) {
			return r0().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: r_,
		useEffect: nv,
		useImperativeHandle: function(e, t, n) {
			return n = n == null ? null : n.concat([e]), ev(4194308, 4, ov.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return ev(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			return ev(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = r0();
			return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
		},
		useReducer: function(e, t, n) {
			var r = r0();
			return t = n === void 0 ? t : n(t), r.memoizedState = r.baseState = t, e = {
				pending: null,
				interleaved: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: t
			}, r.queue = e, e = e.dispatch = mv.bind(null, U, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = r0();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: h0,
		useDebugValue: cv,
		useDeferredValue: function(e) {
			return r0().memoizedState = e;
		},
		useTransition: function() {
			var e = h0(!1), t = e[0];
			return e = fv.bind(null, e[1]), r0().memoizedState = e, [t, e];
		},
		useMutableSource: function() {},
		useSyncExternalStore: function(e, t, n) {
			var i = U, a = r0();
			if (V) {
				if (n === void 0) throw Error(r(407));
				n = n();
			} else {
				if (n = t(), Y === null) throw Error(r(349));
				p1 & 30 || u0(i, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, nv(f0.bind(null, i, o, e), [e]), i.flags |= 2048, g0(9, d0.bind(null, i, o, n, t), void 0, null), n;
		},
		useId: function() {
			var e = r0(), t = Y.identifierPrefix;
			if (V) {
				var n = sh, r = oh;
				n = (r & ~(1 << 32 - oi(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = g1++, 0 < n && (t += "H" + n.toString(32)), t += ":";
			} else n = _1++, t = ":" + t + "r" + n.toString(32) + ":";
			return e.memoizedState = t;
		},
		unstable_isNewReconciler: !1
	}, ry = {
		readContext: r_,
		useCallback: lv,
		useContext: r_,
		useEffect: rv,
		useImperativeHandle: sv,
		useInsertionEffect: iv,
		useLayoutEffect: av,
		useMemo: uv,
		useReducer: o0,
		useRef: _0,
		useState: function() {
			return o0(a0);
		},
		useDebugValue: cv,
		useDeferredValue: function(e) {
			return dv(i0(), W.memoizedState, e);
		},
		useTransition: function() {
			return [o0(a0)[0], i0().memoizedState];
		},
		useMutableSource: c0,
		useSyncExternalStore: l0,
		useId: pv,
		unstable_isNewReconciler: !1
	}, iy = {
		readContext: r_,
		useCallback: lv,
		useContext: r_,
		useEffect: rv,
		useImperativeHandle: sv,
		useInsertionEffect: iv,
		useLayoutEffect: av,
		useMemo: uv,
		useReducer: s0,
		useRef: _0,
		useState: function() {
			return s0(a0);
		},
		useDebugValue: cv,
		useDeferredValue: function(e) {
			var t = i0();
			return W === null ? t.memoizedState = e : dv(t, W.memoizedState, e);
		},
		useTransition: function() {
			return [s0(a0)[0], i0().memoizedState];
		},
		useMutableSource: c0,
		useSyncExternalStore: l0,
		useId: pv,
		unstable_isNewReconciler: !1
	};
	function ay(e, t) {
		if (e && e.defaultProps) {
			for (var n in t = M({}, t), e = e.defaultProps) t[n] === void 0 && (t[n] = e[n]);
			return t;
		}
		return t;
	}
	function oy(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : M({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var sy = {
		isMounted: function(e) {
			return (e = e._reactInternals) ? sr(e) === e : !1;
		},
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = db(), i = fb(e), a = d_(r, i);
			a.payload = t, n != null && (a.callback = n), (t = f_(e, a, i)) !== null && (pb(t, e, i, r), p_(t, e, i));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = db(), i = fb(e), a = d_(r, i);
			a.tag = 1, a.payload = t, n != null && (a.callback = n), (t = f_(e, a, i)) !== null && (pb(t, e, i, r), p_(t, e, i));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = db(), r = fb(e), i = d_(n, r);
			i.tag = 2, t != null && (i.callback = t), (t = f_(e, i, r)) !== null && (pb(t, e, r, n), p_(t, e, r));
		}
	};
	function cy(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !iu(n, r) || !iu(i, a) : !0;
	}
	function ly(e, t, n) {
		var r = !1, i = nm, a = t.contextType;
		return typeof a == "object" && a ? a = r_(a) : (i = om(t) ? im : B.current, r = t.contextTypes, a = (r = r != null) ? am(e, i) : nm), t = new t(n, a), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = sy, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = a), t;
	}
	function uy(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && sy.enqueueReplaceState(t, t.state, null);
	}
	function dy(e, t, n, r) {
		var i = e.stateNode;
		i.props = n, i.state = e.memoizedState, i.refs = {}, l_(e);
		var a = t.contextType;
		typeof a == "object" && a ? i.context = r_(a) : (a = om(t) ? im : B.current, i.context = am(e, a)), i.state = e.memoizedState, typeof (a = t.getDerivedStateFromProps) == "function" && (oy(e, t, a, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && sy.enqueueReplaceState(i, i.state, null), h_(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
	}
	function fy(e, t) {
		try {
			var n = "", r = t;
			do
				n += se(r), r = r.return;
			while (r);
			var i = n;
		} catch (e) {
			i = "\nError generating stack: " + e.message + "\n" + e.stack;
		}
		return {
			value: e,
			source: t,
			stack: i,
			digest: null
		};
	}
	function py(e, t, n) {
		return {
			value: e,
			source: null,
			stack: n ?? null,
			digest: t ?? null
		};
	}
	var my = typeof WeakMap == "function" ? WeakMap : Map;
	function hy(e, t, n) {
		n = d_(-1, n), n.tag = 3, n.payload = { element: null };
		var r = t.value;
		return n.callback = function() {
			tb || (tb = !0, nb = r);
		}, n;
	}
	function gy(e, t, n) {
		n = d_(-1, n), n.tag = 3;
		var r = e.type.getDerivedStateFromError;
		if (typeof r == "function") {
			var i = t.value;
			n.payload = function() {
				return r(i);
			}, n.callback = function() {};
		}
		var a = e.stateNode;
		return a !== null && typeof a.componentDidCatch == "function" && (n.callback = function() {
			typeof r != "function" && (rb === null ? rb = /* @__PURE__ */ new Set([this]) : rb.add(this));
			var e = t.stack;
			this.componentDidCatch(t.value, { componentStack: e === null ? "" : e });
		}), n;
	}
	function _y(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new my();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (i.add(n), e = ex.bind(null, e, t, n), t.then(e, e));
	}
	function e2(e) {
		do {
			var t;
			if ((t = e.tag === 13) && (t = e.memoizedState, t = t === null || t.dehydrated !== null), t) return e;
			e = e.return;
		} while (e !== null);
		return null;
	}
	function t2(e, t, n, r, i) {
		return e.mode & 1 ? (e.flags |= 65536, e.lanes = i) : e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = d_(-1, 1), t.tag = 2, f_(n, t, 1))), n.lanes |= 1), e;
	}
	var n2 = y.ReactCurrentOwner, r2 = !1;
	function i2(e, t, n, r) {
		t.child = e === null ? fg(t, null, n, r) : dg(t, e.child, n, r);
	}
	function a2(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		return n_(t, i), r = t0(e, t, n, r, a, i), n = n0(), e !== null && !r2 ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, o4(e, t, i)) : (V && n && uh(t), t.flags |= 1, i2(e, t, r, i), t.child);
	}
	function o2(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !cx(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = a, s2(e, t, a, r, i)) : (e = dx(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, (e.lanes & i) === 0) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? iu : n, n(o, r) && e.ref === t.ref) return o4(e, t, i);
		}
		return t.flags |= 1, e = ux(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function s2(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (iu(a, r) && e.ref === t.ref) {
				if (r2 = !1, t.pendingProps = r = a, (e.lanes & i) !== 0) e.flags & 131072 && (r2 = !0);
				else return t.lanes = e.lanes, o4(e, t, i);
			}
		}
		return u2(e, t, n, r, i);
	}
	function c2(e, t, n) {
		var r = t.pendingProps, i = r.children, a = e === null ? null : e.memoizedState;
		if (r.mode === "hidden") {
			if (!(t.mode & 1)) t.memoizedState = {
				baseLanes: 0,
				cachePool: null,
				transitions: null
			}, z(l6, c6), c6 |= n;
			else {
				if (!(n & 0x40000000)) return e = a === null ? n : a.baseLanes | n, t.lanes = t.childLanes = 0x40000000, t.memoizedState = {
					baseLanes: e,
					cachePool: null,
					transitions: null
				}, t.updateQueue = null, z(l6, c6), c6 |= e, null;
				t.memoizedState = {
					baseLanes: 0,
					cachePool: null,
					transitions: null
				}, r = a === null ? n : a.baseLanes, z(l6, c6), c6 |= r;
			}
		} else a === null ? r = n : (r = a.baseLanes | n, t.memoizedState = null), z(l6, c6), c6 |= r;
		return i2(e, t, i, n), t.child;
	}
	function l2(e, t) {
		var n = t.ref;
		(e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
	}
	function u2(e, t, n, r, i) {
		var a = om(n) ? im : B.current;
		return a = am(t, a), n_(t, i), n = t0(e, t, n, r, a, i), r = n0(), e !== null && !r2 ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, o4(e, t, i)) : (V && r && uh(t), t.flags |= 1, i2(e, t, n, i), t.child);
	}
	function d2(e, t, n, r, i) {
		if (om(n)) {
			var a = !0;
			um(t);
		} else a = !1;
		if (n_(t, i), t.stateNode === null) a4(e, t), ly(t, n, r), dy(t, n, r, i), r = !0;
		else if (e === null) {
			var o = t.stateNode, s = t.memoizedProps;
			o.props = s;
			var c = o.context, l = n.contextType;
			typeof l == "object" && l ? l = r_(l) : (l = om(n) ? im : B.current, l = am(t, l));
			var u = n.getDerivedStateFromProps, d = typeof u == "function" || typeof o.getSnapshotBeforeUpdate == "function";
			d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (s !== r || c !== l) && uy(t, o, r, l), c_ = !1;
			var f = t.memoizedState;
			o.state = f, h_(t, r, o, i), c = t.memoizedState, s !== r || f !== c || rm.current || c_ ? (typeof u == "function" && (oy(t, n, u, r), c = t.memoizedState), (s = c_ || cy(t, n, s, r, f, c, l)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = c), o.props = r, o.state = c, o.context = l, r = s) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			o = t.stateNode, u_(e, t), s = t.memoizedProps, l = t.type === t.elementType ? s : ay(t.type, s), o.props = l, d = t.pendingProps, f = o.context, typeof (c = n.contextType) == "object" && c ? c = r_(c) : (c = om(n) ? im : B.current, c = am(t, c));
			var p = n.getDerivedStateFromProps;
			(u = typeof p == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (s !== d || f !== c) && uy(t, o, r, c), c_ = !1, f = t.memoizedState, o.state = f, h_(t, r, o, i);
			var m = t.memoizedState;
			s !== d || f !== m || rm.current || c_ ? (typeof p == "function" && (oy(t, n, p, r), m = t.memoizedState), (l = c_ || cy(t, n, l, r, f, m, c) || !1) ? (u || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, m, c), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, m, c)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), o.props = r, o.state = m, o.context = c, r = l) : (typeof o.componentDidUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return f2(e, t, n, r, a, i);
	}
	function f2(e, t, n, r, i, a) {
		l2(e, t);
		var o = !!(t.flags & 128);
		if (!r && !o) return i && dm(t, n, !1), o4(e, t, a);
		r = t.stateNode, n2.current = t;
		var s = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
		return t.flags |= 1, e !== null && o ? (t.child = dg(t, e.child, null, a), t.child = dg(t, null, s, a)) : i2(e, t, s, a), t.memoizedState = r.state, i && dm(t, n, !0), t.child;
	}
	function p2(e) {
		var t = e.stateNode;
		t.pendingContext ? cm(e, t.pendingContext, t.pendingContext !== t.context) : t.context && cm(e, t.context, !1), i1(e, t.containerInfo);
	}
	function m2(e, t, n, r, i) {
		return ig(), ag(i), t.flags |= 256, i2(e, t, n, r), t.child;
	}
	var h2 = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0
	};
	function g2(e) {
		return {
			baseLanes: e,
			cachePool: null,
			transitions: null
		};
	}
	function _2(e, t, n) {
		var i = t.pendingProps, a = H.current, o = !1, s = !!(t.flags & 128), c;
		if ((c = s) || (c = e !== null && e.memoizedState === null ? !1 : !!(a & 2)), c ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), z(H, a & 1), e === null) return eg(t), (e = t.memoizedState) !== null && (e = e.dehydrated) !== null ? (t.lanes = t.mode & 1 ? e.data === "$!" ? 8 : 0x40000000 : 1, null) : (s = i.children, e = i.fallback, o ? (i = t.mode, o = t.child, s = {
			mode: "hidden",
			children: s
		}, !(i & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = s) : o = px(s, i, 0, null), e = fx(e, i, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = g2(n), t.memoizedState = h2, e) : e4(t, s));
		if ((a = e.memoizedState) !== null && (c = a.dehydrated) !== null) return function(e, t, n, i, a, o, s) {
			if (n) return t.flags & 256 ? (t.flags &= -257, i = py(Error(r(422))), t4(e, t, s, i)) : t.memoizedState === null ? (o = i.fallback, a = t.mode, i = px({
				mode: "visible",
				children: i.children
			}, a, 0, null), o = fx(o, a, s, null), o.flags |= 2, i.return = t, o.return = t, i.sibling = o, t.child = i, t.mode & 1 && dg(t, e.child, null, s), t.child.memoizedState = g2(s), t.memoizedState = h2, o) : (t.child = e.child, t.flags |= 128, null);
			if (!(t.mode & 1)) return t4(e, t, s, null);
			if (a.data === "$!") {
				if (i = a.nextSibling && a.nextSibling.dataset) var c = i.dgst;
				return i = c, o = Error(r(419)), i = py(o, i, void 0), t4(e, t, s, i);
			}
			if (c = (s & e.childLanes) !== 0, r2 || c) {
				if ((i = Y) !== null) {
					switch (s & -s) {
						case 4:
							a = 2;
							break;
						case 16:
							a = 8;
							break;
						case 64:
						case 128:
						case 256:
						case 512:
						case 1024:
						case 2048:
						case 4096:
						case 8192:
						case 16384:
						case 32768:
						case 65536:
						case 131072:
						case 262144:
						case 524288:
						case 1048576:
						case 2097152:
						case 4194304:
						case 8388608:
						case 16777216:
						case 33554432:
						case 67108864:
							a = 32;
							break;
						case 536870912:
							a = 268435456;
							break;
						default: a = 0;
					}
					(a = (a & (i.suspendedLanes | s)) === 0 ? a : 0) !== 0 && a !== o.retryLane && (o.retryLane = a, s_(e, a), pb(i, e, a, -1));
				}
				return c8(), i = py(Error(r(421))), t4(e, t, s, i);
			}
			return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = nx.bind(null, e), a._reactRetry = t, null) : (e = o.treeContext, ph = ip(a.nextSibling), fh = t, V = !0, mh = null, e !== null && (rh[ih++] = oh, rh[ih++] = sh, rh[ih++] = ah, oh = e.id, sh = e.overflow, ah = t), t = e4(t, i.children), t.flags |= 4096, t);
		}(e, t, s, i, c, a, n);
		if (o) {
			o = i.fallback, s = t.mode, a = e.child, c = a.sibling;
			var l = {
				mode: "hidden",
				children: i.children
			};
			return !(s & 1) && t.child !== a ? (i = t.child, i.childLanes = 0, i.pendingProps = l, t.deletions = null) : (i = ux(a, l), i.subtreeFlags = a.subtreeFlags & 0xe00000), c === null ? (o = fx(o, s, n, null), o.flags |= 2) : o = ux(c, o), o.return = t, i.return = t, i.sibling = o, t.child = i, i = o, o = t.child, s = e.child.memoizedState, s = s === null ? g2(n) : {
				baseLanes: s.baseLanes | n,
				cachePool: null,
				transitions: s.transitions
			}, o.memoizedState = s, o.childLanes = e.childLanes & ~n, t.memoizedState = h2, i;
		}
		return o = e.child, e = o.sibling, i = ux(o, {
			mode: "visible",
			children: i.children
		}), !(t.mode & 1) && (i.lanes = n), i.return = t, i.sibling = null, e !== null && ((n = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
	}
	function e4(e, t) {
		return t = px({
			mode: "visible",
			children: t
		}, e.mode, 0, null), t.return = e, e.child = t;
	}
	function t4(e, t, n, r) {
		return r !== null && ag(r), dg(t, e.child, null, n), e = e4(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function n4(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), t_(e.return, t, n);
	}
	function r4(e, t, n, r, i) {
		var a = e.memoizedState;
		a === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i
		} : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = n, a.tailMode = i);
	}
	function i4(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		if (i2(e, t, r.children, n), (r = H.current) & 2) r = r & 1 | 2, t.flags |= 128;
		else {
			if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && n4(e, n, t);
				else if (e.tag === 19) n4(e, n, t);
				else if (e.child !== null) {
					e.child.return = e, e = e.child;
					continue;
				}
				if (e === t) break;
				for (; e.sibling === null;) {
					if (e.return === null || e.return === t) break e;
					e = e.return;
				}
				e.sibling.return = e.return, e = e.sibling;
			}
			r &= 1;
		}
		if (z(H, r), !(t.mode & 1)) t.memoizedState = null;
		else switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) (e = n.alternate) !== null && c1(e) === null && (i = n), n = n.sibling;
				(n = i) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), r4(t, !1, i, n, a);
				break;
			case "backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && c1(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				r4(t, !0, n, null, a);
				break;
			case "together":
				r4(t, !1, null, null, void 0);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function a4(e, t) {
		!(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
	}
	function o4(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), d6 |= t.lanes, (n & t.childLanes) === 0) return null;
		if (e !== null && t.child !== e.child) throw Error(r(153));
		if (t.child !== null) {
			for (e = t.child, n = ux(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ux(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	var s4 = function(e, t) {
		for (var n = t.child; n !== null;) {
			if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
			else if (n.tag !== 4 && n.child !== null) {
				n.child.return = n, n = n.child;
				continue;
			}
			if (n === t) break;
			for (; n.sibling === null;) {
				if (n.return === null || n.return === t) return;
				n = n.return;
			}
			n.sibling.return = n.return, n = n.sibling;
		}
	}, c4 = function(e, t, n, r) {
		var i = e.memoizedProps;
		if (i !== r) {
			e = t.stateNode, r1(e1.current);
			var a = null;
			switch (n) {
				case "input":
					i = he(e, i), r = he(e, r), a = [];
					break;
				case "select":
					i = M({}, i, { value: void 0 }), r = M({}, r, { value: void 0 }), a = [];
					break;
				case "textarea":
					i = at(e, i), r = at(e, r), a = [];
					break;
				default: typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ff);
			}
			en(n, r);
			var s;
			for (u in n = null, i) if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null) {
				if (u === "style") {
					var c = i[u];
					for (s in c) c.hasOwnProperty(s) && (n ||= {}, n[s] = "");
				} else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (o.hasOwnProperty(u) ? a ||= [] : (a ||= []).push(u, null));
			}
			for (u in r) {
				var l = r[u];
				if (c = i?.[u], r.hasOwnProperty(u) && l !== c && (l != null || c != null)) {
					if (u === "style") {
						if (c) {
							for (s in c) !c.hasOwnProperty(s) || l && l.hasOwnProperty(s) || (n ||= {}, n[s] = "");
							for (s in l) l.hasOwnProperty(s) && c[s] !== l[s] && (n ||= {}, n[s] = l[s]);
						} else n || (a ||= []).push(u, n), n = l;
					} else u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0, c = c ? c.__html : void 0, l != null && c !== l && (a ||= []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (a ||= []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (o.hasOwnProperty(u) ? (l != null && u === "onScroll" && L("scroll", e), a || c === l || (a = [])) : (a ||= []).push(u, l));
				}
			}
			n && (a ||= []).push("style", n);
			var u = a;
			(t.updateQueue = u) && (t.flags |= 4);
		}
	}, l4 = function(e, t, n, r) {
		n !== r && (t.flags |= 4);
	};
	function u4(e, t) {
		if (!V) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function d4(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0xe00000, r |= i.flags & 0xe00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function f4(e, t, n) {
		var i = t.pendingProps;
		switch (dh(t), t.tag) {
			case 2:
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return d4(t), null;
			case 1: return om(t.type) && sm(), d4(t), null;
			case 3: return i = t.stateNode, a1(), R(rm), R(B), u1(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (ng(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, mh !== null && (_b(mh), mh = null))), d4(t), null;
			case 5:
				s1(t);
				var a = r1(n1.current);
				if (n = t.type, e !== null && t.stateNode != null) c4(e, t, n, i, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
				else {
					if (!i) {
						if (t.stateNode === null) throw Error(r(166));
						return d4(t), null;
					}
					if (e = r1(e1.current), ng(t)) {
						i = t.stateNode, n = t.type;
						var s = t.memoizedProps;
						switch (i[sp] = t, i[cp] = s, e = !!(t.mode & 1), n) {
							case "dialog":
								L("cancel", i), L("close", i);
								break;
							case "iframe":
							case "object":
							case "embed":
								L("load", i);
								break;
							case "video":
							case "audio":
								for (a = 0; a < fd.length; a++) L(fd[a], i);
								break;
							case "source":
								L("error", i);
								break;
							case "img":
							case "image":
							case "link":
								L("error", i), L("load", i);
								break;
							case "details":
								L("toggle", i);
								break;
							case "input":
								ge(i, s), L("invalid", i);
								break;
							case "select":
								i._wrapperState = { wasMultiple: !!s.multiple }, L("invalid", i);
								break;
							case "textarea": ot(i, s), L("invalid", i);
						}
						for (var c in en(n, s), a = null, s) if (s.hasOwnProperty(c)) {
							var l = s[c];
							c === "children" ? typeof l == "string" ? i.textContent !== l && (!0 !== s.suppressHydrationWarning && df(i.textContent, l, e), a = ["children", l]) : typeof l == "number" && i.textContent !== "" + l && (!0 !== s.suppressHydrationWarning && df(i.textContent, l, e), a = ["children", "" + l]) : o.hasOwnProperty(c) && l != null && c === "onScroll" && L("scroll", i);
						}
						switch (n) {
							case "input":
								fe(i), tt(i, s, !0);
								break;
							case "textarea":
								fe(i), N(i);
								break;
							case "select":
							case "option": break;
							default: typeof s.onClick == "function" && (i.onclick = ff);
						}
						i = a, t.updateQueue = i, i !== null && (t.flags |= 4);
					} else {
						c = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = P(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = c.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = c.createElement(n, { is: i.is }) : (e = c.createElement(n), n === "select" && (c = e, i.multiple ? c.multiple = !0 : i.size && (c.size = i.size))) : e = c.createElementNS(e, n), e[sp] = t, e[cp] = i, s4(e, t, !1, !1), t.stateNode = e;
						e: {
							switch (c = tn(n, i), n) {
								case "dialog":
									L("cancel", e), L("close", e), a = i;
									break;
								case "iframe":
								case "object":
								case "embed":
									L("load", e), a = i;
									break;
								case "video":
								case "audio":
									for (a = 0; a < fd.length; a++) L(fd[a], e);
									a = i;
									break;
								case "source":
									L("error", e), a = i;
									break;
								case "img":
								case "image":
								case "link":
									L("error", e), L("load", e), a = i;
									break;
								case "details":
									L("toggle", e), a = i;
									break;
								case "input":
									ge(e, i), a = he(e, i), L("invalid", e);
									break;
								case "option":
									a = i;
									break;
								case "select":
									e._wrapperState = { wasMultiple: !!i.multiple }, a = M({}, i, { value: void 0 }), L("invalid", e);
									break;
								case "textarea":
									ot(e, i), a = at(e, i), L("invalid", e);
									break;
								default: a = i;
							}
							for (s in en(n, a), l = a) if (l.hasOwnProperty(s)) {
								var u = l[s];
								s === "style" ? gt(e, u) : s === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0) != null && dt(e, u) : s === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && ft(e, u) : typeof u == "number" && ft(e, "" + u) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (o.hasOwnProperty(s) ? u != null && s === "onScroll" && L("scroll", e) : u != null && v(e, s, u, c));
							}
							switch (n) {
								case "input":
									fe(e), tt(e, i, !1);
									break;
								case "textarea":
									fe(e), N(e);
									break;
								case "option":
									i.value != null && e.setAttribute("value", "" + ue(i.value));
									break;
								case "select":
									e.multiple = !!i.multiple, (s = i.value) == null ? i.defaultValue != null && it(e, !!i.multiple, i.defaultValue, !0) : it(e, !!i.multiple, s, !1);
									break;
								default: typeof a.onClick == "function" && (e.onclick = ff);
							}
							switch (n) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									i = !!i.autoFocus;
									break e;
								case "img":
									i = !0;
									break e;
								default: i = !1;
							}
						}
						i && (t.flags |= 4);
					}
					t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
				}
				return d4(t), null;
			case 6:
				if (e && t.stateNode != null) l4(e, t, e.memoizedProps, i);
				else {
					if (typeof i != "string" && t.stateNode === null) throw Error(r(166));
					if (n = r1(n1.current), r1(e1.current), ng(t)) {
						if (i = t.stateNode, n = t.memoizedProps, i[sp] = t, (s = i.nodeValue !== n) && (e = fh) !== null) switch (e.tag) {
							case 3:
								df(i.nodeValue, n, !!(e.mode & 1));
								break;
							case 5: !0 !== e.memoizedProps.suppressHydrationWarning && df(i.nodeValue, n, !!(e.mode & 1));
						}
						s && (t.flags |= 4);
					} else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[sp] = t, t.stateNode = i;
				}
				return d4(t), null;
			case 13:
				if (R(H), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (V && ph !== null && t.mode & 1 && !(t.flags & 128)) rg(), ig(), t.flags |= 98560, s = !1;
					else if (s = ng(t), i !== null && i.dehydrated !== null) {
						if (e === null) {
							if (!s) throw Error(r(318));
							if (s = t.memoizedState, !(s = s === null ? null : s.dehydrated)) throw Error(r(317));
							s[sp] = t;
						} else ig(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						d4(t), s = !1;
					} else mh !== null && (_b(mh), mh = null), s = !0;
					if (!s) return t.flags & 65536 ? t : null;
				}
				return t.flags & 128 ? (t.lanes = n, t) : ((i = i !== null) != (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, t.mode & 1 && (e === null || H.current & 1 ? Q === 0 && (Q = 3) : c8())), t.updateQueue !== null && (t.flags |= 4), d4(t), null);
			case 4: return a1(), e === null && ef(t.stateNode.containerInfo), d4(t), null;
			case 10: return e_(t.type._context), d4(t), null;
			case 17: return om(t.type) && sm(), d4(t), null;
			case 19:
				if (R(H), (s = t.memoizedState) === null) return d4(t), null;
				if (i = !!(t.flags & 128), (c = s.rendering) === null) {
					if (i) u4(s, !1);
					else {
						if (Q !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((c = c1(e)) !== null) {
								for (t.flags |= 128, u4(s, !1), (i = c.updateQueue) !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null;) s = n, e = i, s.flags &= 0xe00002, (c = s.alternate) === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = c.childLanes, s.lanes = c.lanes, s.child = c.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = c.memoizedProps, s.memoizedState = c.memoizedState, s.updateQueue = c.updateQueue, s.type = c.type, e = c.dependencies, s.dependencies = e === null ? null : {
									lanes: e.lanes,
									firstContext: e.firstContext
								}), n = n.sibling;
								return z(H, H.current & 1 | 2), t.child;
							}
							e = e.sibling;
						}
						s.tail !== null && F() > _6 && (t.flags |= 128, i = !0, u4(s, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if ((e = c1(c)) !== null) {
							if (t.flags |= 128, i = !0, (n = e.updateQueue) !== null && (t.updateQueue = n, t.flags |= 4), u4(s, !0), s.tail === null && s.tailMode === "hidden" && !c.alternate && !V) return d4(t), null;
						} else 2 * F() - s.renderingStartTime > _6 && n !== 0x40000000 && (t.flags |= 128, i = !0, u4(s, !1), t.lanes = 4194304);
					}
					s.isBackwards ? (c.sibling = t.child, t.child = c) : ((n = s.last) === null ? t.child = c : n.sibling = c, s.last = c);
				}
				return s.tail === null ? (d4(t), null) : (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = F(), t.sibling = null, n = H.current, z(H, i ? n & 1 | 2 : n & 1), t);
			case 22:
			case 23: return i8(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && t.mode & 1 ? c6 & 0x40000000 && (d4(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : d4(t), null;
			case 24:
			case 25: return null;
		}
		throw Error(r(156, t.tag));
	}
	function p4(e, t) {
		switch (dh(t), t.tag) {
			case 1: return om(t.type) && sm(), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return a1(), R(rm), R(B), u1(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 5: return s1(t), null;
			case 13:
				if (R(H), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(r(340));
					ig();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return R(H), null;
			case 4: return a1(), null;
			case 10: return e_(t.type._context), null;
			case 22:
			case 23: return i8(), null;
			default: return null;
		}
	}
	var m4 = !1, h4 = !1, g4 = typeof WeakSet == "function" ? WeakSet : Set, q = null;
	function _4(e, t) {
		var n = e.ref;
		if (n !== null) {
			if (typeof n == "function") try {
				n(null);
			} catch (n) {
				$(e, t, n);
			}
			else n.current = null;
		}
	}
	function e3(e, t, n) {
		try {
			n();
		} catch (n) {
			$(e, t, n);
		}
	}
	var t3 = !1;
	function n3(e, t, n) {
		var r = t.updateQueue;
		if ((r = r === null ? null : r.lastEffect) !== null) {
			var i = r = r.next;
			do {
				if ((i.tag & e) === e) {
					var a = i.destroy;
					i.destroy = void 0, a !== void 0 && e3(t, n, a);
				}
				i = i.next;
			} while (i !== r);
		}
	}
	function r3(e, t) {
		if (t = t.updateQueue, (t = t === null ? null : t.lastEffect) !== null) {
			var n = t = t.next;
			do {
				if ((n.tag & e) === e) {
					var r = n.create;
					n.destroy = r();
				}
				n = n.next;
			} while (n !== t);
		}
	}
	function i3(e) {
		var t = e.ref;
		if (t !== null) {
			var n = e.stateNode;
			e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
		}
	}
	function a3(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, a3(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && (delete t[sp], delete t[cp], delete t[up], delete t[dp], delete t[fp]), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	function o3(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 4;
	}
	function s3(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || o3(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function c3(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode).insertBefore(e, n) : (t = n).appendChild(e), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = ff));
		else if (r !== 4 && (e = e.child) !== null) for (c3(e, t, n), e = e.sibling; e !== null;) c3(e, t, n), e = e.sibling;
	}
	function l3(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (e = e.child) !== null) for (l3(e, t, n), e = e.sibling; e !== null;) l3(e, t, n), e = e.sibling;
	}
	var u3 = null, d3 = !1;
	function f3(e, t, n) {
		for (n = n.child; n !== null;) p3(e, t, n), n = n.sibling;
	}
	function p3(e, t, n) {
		if (ai && typeof ai.onCommitFiberUnmount == "function") try {
			ai.onCommitFiberUnmount(ii, n);
		} catch {}
		switch (n.tag) {
			case 5: h4 || _4(n, t);
			case 6:
				var r = u3, i = d3;
				u3 = null, f3(e, t, n), u3 = r, d3 = i, u3 !== null && (d3 ? (e = u3, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : u3.removeChild(n.stateNode));
				break;
			case 18:
				u3 !== null && (d3 ? (e = u3, n = n.stateNode, e.nodeType === 8 ? rp(e.parentNode, n) : e.nodeType === 1 && rp(e, n), ao(e)) : rp(u3, n.stateNode));
				break;
			case 4:
				r = u3, i = d3, u3 = n.stateNode.containerInfo, d3 = !0, f3(e, t, n), u3 = r, d3 = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				if (!h4 && (r = n.updateQueue) !== null && (r = r.lastEffect) !== null) {
					i = r = r.next;
					do {
						var a = i, o = a.destroy;
						a = a.tag, o !== void 0 && (a & 2 || a & 4) && e3(n, t, o), i = i.next;
					} while (i !== r);
				}
				f3(e, t, n);
				break;
			case 1:
				if (!h4 && (_4(n, t), typeof (r = n.stateNode).componentWillUnmount == "function")) try {
					r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
				} catch (e) {
					$(n, t, e);
				}
				f3(e, t, n);
				break;
			case 21:
				f3(e, t, n);
				break;
			case 22:
				n.mode & 1 ? (h4 = (r = h4) || n.memoizedState !== null, f3(e, t, n), h4 = r) : f3(e, t, n);
				break;
			default: f3(e, t, n);
		}
	}
	function m3(e) {
		var t = e.updateQueue;
		if (t !== null) {
			e.updateQueue = null;
			var n = e.stateNode;
			n === null && (n = e.stateNode = new g4()), t.forEach(function(t) {
				var r = rx.bind(null, e, t);
				n.has(t) || (n.add(t), t.then(r, r));
			});
		}
	}
	function h3(e, t) {
		var n = t.deletions;
		if (n !== null) for (var i = 0; i < n.length; i++) {
			var a = n[i];
			try {
				var o = e, s = t, c = s;
				e: for (; c !== null;) {
					switch (c.tag) {
						case 5:
							u3 = c.stateNode, d3 = !1;
							break e;
						case 3:
						case 4:
							u3 = c.stateNode.containerInfo, d3 = !0;
							break e;
					}
					c = c.return;
				}
				if (u3 === null) throw Error(r(160));
				p3(o, s, a), u3 = null, d3 = !1;
				var l = a.alternate;
				l !== null && (l.return = null), a.return = null;
			} catch (e) {
				$(a, t, e);
			}
		}
		if (t.subtreeFlags & 12854) for (t = t.child; t !== null;) g3(t, e), t = t.sibling;
	}
	function g3(e, t) {
		var n = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (h3(t, e), _3(e), i & 4) {
					try {
						n3(3, e, e.return), r3(3, e);
					} catch (t) {
						$(e, e.return, t);
					}
					try {
						n3(5, e, e.return);
					} catch (t) {
						$(e, e.return, t);
					}
				}
				break;
			case 1:
				h3(t, e), _3(e), i & 512 && n !== null && _4(n, n.return);
				break;
			case 5:
				if (h3(t, e), _3(e), i & 512 && n !== null && _4(n, n.return), e.flags & 32) {
					var a = e.stateNode;
					try {
						ft(a, "");
					} catch (t) {
						$(e, e.return, t);
					}
				}
				if (i & 4 && (a = e.stateNode) != null) {
					var o = e.memoizedProps, s = n === null ? o : n.memoizedProps, c = e.type, l = e.updateQueue;
					if (e.updateQueue = null, l !== null) try {
						c === "input" && o.type === "radio" && o.name != null && _e(a, o), tn(c, s);
						var u = tn(c, o);
						for (s = 0; s < l.length; s += 2) {
							var d = l[s], f = l[s + 1];
							d === "style" ? gt(a, f) : d === "dangerouslySetInnerHTML" ? dt(a, f) : d === "children" ? ft(a, f) : v(a, d, f, u);
						}
						switch (c) {
							case "input":
								et(a, o);
								break;
							case "textarea":
								ct(a, o);
								break;
							case "select":
								var p = a._wrapperState.wasMultiple;
								a._wrapperState.wasMultiple = !!o.multiple;
								var m = o.value;
								m == null ? p !== !!o.multiple && (o.defaultValue == null ? it(a, !!o.multiple, o.multiple ? [] : "", !1) : it(a, !!o.multiple, o.defaultValue, !0)) : it(a, !!o.multiple, m, !1);
						}
						a[cp] = o;
					} catch (t) {
						$(e, e.return, t);
					}
				}
				break;
			case 6:
				if (h3(t, e), _3(e), i & 4) {
					if (e.stateNode === null) throw Error(r(162));
					a = e.stateNode, o = e.memoizedProps;
					try {
						a.nodeValue = o;
					} catch (t) {
						$(e, e.return, t);
					}
				}
				break;
			case 3:
				if (h3(t, e), _3(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
					ao(t.containerInfo);
				} catch (t) {
					$(e, e.return, t);
				}
				break;
			case 4:
				h3(t, e), _3(e);
				break;
			case 13:
				h3(t, e), _3(e), (a = e.child).flags & 8192 && (o = a.memoizedState !== null, a.stateNode.isHidden = o, !o || a.alternate !== null && a.alternate.memoizedState !== null || (g6 = F())), i & 4 && m3(e);
				break;
			case 22:
				if (d = n !== null && n.memoizedState !== null, e.mode & 1 ? (h4 = (u = h4) || d, h3(t, e), h4 = u) : h3(t, e), _3(e), i & 8192) {
					if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !d && e.mode & 1) for (q = e, d = e.child; d !== null;) {
						for (f = q = d; q !== null;) {
							switch (p = q, m = p.child, p.tag) {
								case 0:
								case 11:
								case 14:
								case 15:
									n3(4, p, p.return);
									break;
								case 1:
									_4(p, p.return);
									var h = p.stateNode;
									if (typeof h.componentWillUnmount == "function") {
										i = p, n = p.return;
										try {
											t = i, h.props = t.memoizedProps, h.state = t.memoizedState, h.componentWillUnmount();
										} catch (e) {
											$(i, n, e);
										}
									}
									break;
								case 5:
									_4(p, p.return);
									break;
								case 22: if (p.memoizedState !== null) {
									n6(f);
									continue;
								}
							}
							m === null ? n6(f) : (m.return = p, q = m);
						}
						d = d.sibling;
					}
					e: for (d = null, f = e;;) {
						if (f.tag === 5) {
							if (d === null) {
								d = f;
								try {
									a = f.stateNode, u ? typeof (o = a.style).setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none" : (c = f.stateNode, l = f.memoizedProps.style, s = l != null && l.hasOwnProperty("display") ? l.display : null, c.style.display = ht("display", s));
								} catch (t) {
									$(e, e.return, t);
								}
							}
						} else if (f.tag === 6) {
							if (d === null) try {
								f.stateNode.nodeValue = u ? "" : f.memoizedProps;
							} catch (t) {
								$(e, e.return, t);
							}
						} else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
							f.child.return = f, f = f.child;
							continue;
						}
						if (f === e) break;
						for (; f.sibling === null;) {
							if (f.return === null || f.return === e) break e;
							d === f && (d = null), f = f.return;
						}
						d === f && (d = null), f.sibling.return = f.return, f = f.sibling;
					}
				}
				break;
			case 19:
				h3(t, e), _3(e), i & 4 && m3(e);
				break;
			case 21: break;
			default: h3(t, e), _3(e);
		}
	}
	function _3(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				e: {
					for (var n = e.return; n !== null;) {
						if (o3(n)) {
							var i = n;
							break e;
						}
						n = n.return;
					}
					throw Error(r(160));
				}
				switch (i.tag) {
					case 5:
						var a = i.stateNode;
						i.flags & 32 && (ft(a, ""), i.flags &= -33), l3(e, s3(e), a);
						break;
					case 3:
					case 4:
						var o = i.stateNode.containerInfo;
						c3(e, s3(e), o);
						break;
					default: throw Error(r(161));
				}
			} catch (t) {
				$(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function e6(e, t, n) {
		for (var r = !!(e.mode & 1); q !== null;) {
			var i = q, a = i.child;
			if (i.tag === 22 && r) {
				var o = i.memoizedState !== null || m4;
				if (!o) {
					var s = i.alternate, c = s !== null && s.memoizedState !== null || h4;
					s = m4;
					var l = h4;
					if (m4 = o, (h4 = c) && !l) for (q = i; q !== null;) o = q, c = o.child, o.tag === 22 && o.memoizedState !== null || c === null ? r6(i) : (c.return = o, q = c);
					for (; a !== null;) q = a, e6(a, t, n), a = a.sibling;
					q = i, m4 = s, h4 = l;
				}
				t6(e, t, n);
			} else i.subtreeFlags & 8772 && a !== null ? (a.return = i, q = a) : t6(e, t, n);
		}
	}
	function t6(e) {
		for (; q !== null;) {
			var t = q;
			if (t.flags & 8772) {
				var n = t.alternate;
				try {
					if (t.flags & 8772) switch (t.tag) {
						case 0:
						case 11:
						case 15:
							h4 || r3(5, t);
							break;
						case 1:
							var i = t.stateNode;
							if (t.flags & 4 && !h4) {
								if (n === null) i.componentDidMount();
								else {
									var a = t.elementType === t.type ? n.memoizedProps : ay(t.type, n.memoizedProps);
									i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
								}
							}
							var o = t.updateQueue;
							o !== null && g_(t, o, i);
							break;
						case 3:
							var s = t.updateQueue;
							if (s !== null) {
								if (n = null, t.child !== null) switch (t.child.tag) {
									case 5:
									case 1: n = t.child.stateNode;
								}
								g_(t, s, n);
							}
							break;
						case 5:
							var c = t.stateNode;
							if (n === null && t.flags & 4) {
								n = c;
								var l = t.memoizedProps;
								switch (t.type) {
									case "button":
									case "input":
									case "select":
									case "textarea":
										l.autoFocus && n.focus();
										break;
									case "img": l.src && (n.src = l.src);
								}
							}
							break;
						case 6:
						case 4:
						case 12: break;
						case 13:
							if (t.memoizedState === null) {
								var u = t.alternate;
								if (u !== null) {
									var d = u.memoizedState;
									if (d !== null) {
										var f = d.dehydrated;
										f !== null && ao(f);
									}
								}
							}
							break;
						case 19:
						case 17:
						case 21:
						case 22:
						case 23:
						case 25: break;
						default: throw Error(r(163));
					}
					h4 || t.flags & 512 && i3(t);
				} catch (e) {
					$(t, t.return, e);
				}
			}
			if (t === e) {
				q = null;
				break;
			}
			if ((n = t.sibling) !== null) {
				n.return = t.return, q = n;
				break;
			}
			q = t.return;
		}
	}
	function n6(e) {
		for (; q !== null;) {
			var t = q;
			if (t === e) {
				q = null;
				break;
			}
			var n = t.sibling;
			if (n !== null) {
				n.return = t.return, q = n;
				break;
			}
			q = t.return;
		}
	}
	function r6(e) {
		for (; q !== null;) {
			var t = q;
			try {
				switch (t.tag) {
					case 0:
					case 11:
					case 15:
						var n = t.return;
						try {
							r3(4, t);
						} catch (e) {
							$(t, n, e);
						}
						break;
					case 1:
						var r = t.stateNode;
						if (typeof r.componentDidMount == "function") {
							var i = t.return;
							try {
								r.componentDidMount();
							} catch (e) {
								$(t, i, e);
							}
						}
						var a = t.return;
						try {
							i3(t);
						} catch (e) {
							$(t, a, e);
						}
						break;
					case 5:
						var o = t.return;
						try {
							i3(t);
						} catch (e) {
							$(t, o, e);
						}
				}
			} catch (e) {
				$(t, t.return, e);
			}
			if (t === e) {
				q = null;
				break;
			}
			var s = t.sibling;
			if (s !== null) {
				s.return = t.return, q = s;
				break;
			}
			q = t.return;
		}
	}
	var i6 = Math.ceil, a6 = y.ReactCurrentDispatcher, o6 = y.ReactCurrentOwner, s6 = y.ReactCurrentBatchConfig, J = 0, Y = null, X = null, Z = 0, c6 = 0, l6 = tm(0), Q = 0, u6 = null, d6 = 0, f6 = 0, p6 = 0, m6 = null, h6 = null, g6 = 0, _6 = 1e400, eb = null, tb = !1, nb = null, rb = null, ib = !1, ab = null, ob = 0, sb = 0, cb = null, lb = -1, ub = 0;
	function db() {
		return J & 6 ? F() : lb === -1 ? lb = F() : lb;
	}
	function fb(e) {
		return e.mode & 1 ? J & 2 && Z !== 0 ? Z & -Z : og.transition === null ? (e = I) === 0 ? (e = window.event, e = e === void 0 ? 16 : mo(e.type)) : e : (ub === 0 && (ub = hi()), ub) : 1;
	}
	function pb(e, t, n, i) {
		if (50 < sb) throw sb = 0, cb = null, Error(r(185));
		_i(e, n, i), J & 2 && e === Y || (e === Y && (!(J & 2) && (f6 |= n), Q === 4 && e8(e, Z)), mb(e, i), n === 1 && J === 0 && !(t.mode & 1) && (_6 = F() + 500, pm && gm()));
	}
	function mb(e, t) {
		var n = e.callbackNode;
		(function(e, t) {
			for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes; 0 < a;) {
				var o = 31 - oi(a), s = 1 << o, c = i[o];
				c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = pi(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
			}
		})(e, t);
		var r = fi(e, e === Y ? Z : 0);
		if (r === 0) n !== null && pr(n), e.callbackNode = null, e.callbackPriority = 0;
		else if (t = r & -r, e.callbackPriority !== t) {
			if (n != null && pr(n), t === 1) e.tag === 0 ? function(e) {
				pm = !0, hm(e);
			}(t8.bind(null, e)) : hm(t8.bind(null, e)), tp(function() {
				!(J & 6) && gm();
			}), n = null;
			else {
				switch (ta(r)) {
					case 1:
						n = _r;
						break;
					case 4:
						n = ei;
						break;
					case 16:
						n = ti;
						break;
					case 536870912:
						n = ri;
						break;
					default: n = ti;
				}
				n = ax(n, hb.bind(null, e));
			}
			e.callbackPriority = t, e.callbackNode = n;
		}
	}
	function hb(e, t) {
		if (lb = -1, ub = 0, J & 6) throw Error(r(327));
		var n = e.callbackNode;
		if (g8() && e.callbackNode !== n) return null;
		var i = fi(e, e === Y ? Z : 0);
		if (i === 0) return null;
		if (i & 30 || (i & e.expiredLanes) !== 0 || t) t = l8(e, i);
		else {
			t = i;
			var a = J;
			J |= 2;
			var o = s8();
			(Y !== e || Z !== t) && (eb = null, _6 = F() + 500, a8(e, t));
			do
				try {
					d8();
					break;
				} catch (t) {
					o8(e, t);
				}
			while (1);
			_g(), a6.current = o, J = a, X === null ? (Y = null, Z = 0, t = Q) : t = 0;
		}
		if (t !== 0) {
			if (t === 2 && (a = mi(e)) !== 0 && (i = a, t = gb(e, a)), t === 1) throw n = u6, a8(e, 0), e8(e, i), mb(e, F()), n;
			if (t === 6) e8(e, i);
			else {
				if (a = e.current.alternate, !(i & 30) && !function(e) {
					for (var t = e;;) {
						if (t.flags & 16384) {
							var n = t.updateQueue;
							if (n !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
								var i = n[r], a = i.getSnapshot;
								i = i.value;
								try {
									if (!ru(a(), i)) return !1;
								} catch {
									return !1;
								}
							}
						}
						if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
						else {
							if (t === e) break;
							for (; t.sibling === null;) {
								if (t.return === null || t.return === e) return !0;
								t = t.return;
							}
							t.sibling.return = t.return, t = t.sibling;
						}
					}
					return !0;
				}(a) && ((t = l8(e, i)) === 2 && (o = mi(e)) !== 0 && (i = o, t = gb(e, o)), t === 1)) throw n = u6, a8(e, 0), e8(e, i), mb(e, F()), n;
				switch (e.finishedWork = a, e.finishedLanes = i, t) {
					case 0:
					case 1: throw Error(r(345));
					case 2:
						m8(e, h6, eb);
						break;
					case 3:
						if (e8(e, i), (i & 0x7c00000) === i && (t = g6 + 500 - F(), 10 < t)) {
							if (fi(e, 0) !== 0) break;
							if (((a = e.suspendedLanes) & i) !== i) {
								db(), e.pingedLanes |= e.suspendedLanes & a;
								break;
							}
							e.timeoutHandle = gf(m8.bind(null, e, h6, eb), t);
							break;
						}
						m8(e, h6, eb);
						break;
					case 4:
						if (e8(e, i), (i & 4194240) === i) break;
						for (t = e.eventTimes, a = -1; 0 < i;) {
							var s = 31 - oi(i);
							o = 1 << s, (s = t[s]) > a && (a = s), i &= ~o;
						}
						if (i = a, i = F() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * i6(i / 1960)) - i, 10 < i) {
							e.timeoutHandle = gf(m8.bind(null, e, h6, eb), i);
							break;
						}
						m8(e, h6, eb);
						break;
					case 5:
						m8(e, h6, eb);
						break;
					default: throw Error(r(329));
				}
			}
		}
		return mb(e, F()), e.callbackNode === n ? hb.bind(null, e) : null;
	}
	function gb(e, t) {
		var n = m6;
		return e.current.memoizedState.isDehydrated && (a8(e, t).flags |= 256), (e = l8(e, t)) !== 2 && (t = h6, h6 = n, t !== null && _b(t)), e;
	}
	function _b(e) {
		h6 === null ? h6 = e : h6.push.apply(h6, e);
	}
	function e8(e, t) {
		for (t &= ~p6, t &= ~f6, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
			var n = 31 - oi(t), r = 1 << n;
			e[n] = -1, t &= ~r;
		}
	}
	function t8(e) {
		if (J & 6) throw Error(r(327));
		g8();
		var t = fi(e, 0);
		if (!(t & 1)) return mb(e, F()), null;
		var n = l8(e, t);
		if (e.tag !== 0 && n === 2) {
			var i = mi(e);
			i !== 0 && (t = i, n = gb(e, i));
		}
		if (n === 1) throw n = u6, a8(e, 0), e8(e, t), mb(e, F()), n;
		if (n === 6) throw Error(r(345));
		return e.finishedWork = e.current.alternate, e.finishedLanes = t, m8(e, h6, eb), mb(e, F()), null;
	}
	function n8(e, t) {
		var n = J;
		J |= 1;
		try {
			return e(t);
		} finally {
			(J = n) === 0 && (_6 = F() + 500, pm && gm());
		}
	}
	function r8(e) {
		ab !== null && ab.tag === 0 && !(J & 6) && g8();
		var t = J;
		J |= 1;
		var n = s6.transition, r = I;
		try {
			if (s6.transition = null, I = 1, e) return e();
		} finally {
			I = r, s6.transition = n, !((J = t) & 6) && gm();
		}
	}
	function i8() {
		c6 = l6.current, R(l6);
	}
	function a8(e, t) {
		e.finishedWork = null, e.finishedLanes = 0;
		var n = e.timeoutHandle;
		if (n !== -1 && (e.timeoutHandle = -1, _f(n)), X !== null) for (n = X.return; n !== null;) {
			var r = n;
			switch (dh(r), r.tag) {
				case 1:
					(r = r.type.childContextTypes) != null && sm();
					break;
				case 3:
					a1(), R(rm), R(B), u1();
					break;
				case 5:
					s1(r);
					break;
				case 4:
					a1();
					break;
				case 13:
				case 19:
					R(H);
					break;
				case 10:
					e_(r.type._context);
					break;
				case 22:
				case 23: i8();
			}
			n = n.return;
		}
		if (Y = e, X = e = ux(e.current, null), Z = c6 = t, Q = 0, u6 = null, p6 = f6 = d6 = 0, h6 = m6 = null, i_ !== null) {
			for (t = 0; t < i_.length; t++) if (n = i_[t], (r = n.interleaved) !== null) {
				n.interleaved = null;
				var i = r.next, a = n.pending;
				if (a !== null) {
					var o = a.next;
					a.next = i, r.next = o;
				}
				n.pending = r;
			}
			i_ = null;
		}
		return e;
	}
	function o8(e, t) {
		do {
			var n = X;
			try {
				if (_g(), d1.current = ty, m1) {
					for (var i = U.memoizedState; i !== null;) {
						var a = i.queue;
						a !== null && (a.pending = null), i = i.next;
					}
					m1 = !1;
				}
				if (p1 = 0, G = W = U = null, h1 = !1, g1 = 0, o6.current = null, n === null || n.return === null) {
					Q = 1, u6 = t, X = null;
					break;
				}
				e: {
					var o = e, s = n.return, c = n, l = t;
					if (t = Z, c.flags |= 32768, typeof l == "object" && l && typeof l.then == "function") {
						var u = l, d = c, f = d.tag;
						if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
							var p = d.alternate;
							p ? (d.updateQueue = p.updateQueue, d.memoizedState = p.memoizedState, d.lanes = p.lanes) : (d.updateQueue = null, d.memoizedState = null);
						}
						var m = e2(s);
						if (m !== null) {
							m.flags &= -257, t2(m, s, c, o, t), m.mode & 1 && _y(o, u, t), t = m, l = u;
							var h = t.updateQueue;
							if (h === null) {
								var g = /* @__PURE__ */ new Set();
								g.add(l), t.updateQueue = g;
							} else h.add(l);
							break e;
						}
						if (!(t & 1)) {
							_y(o, u, t), c8();
							break e;
						}
						l = Error(r(426));
					} else if (V && c.mode & 1) {
						var _ = e2(s);
						if (_ !== null) {
							!(_.flags & 65536) && (_.flags |= 256), t2(_, s, c, o, t), ag(fy(l, c));
							break e;
						}
					}
					o = l = fy(l, c), Q !== 4 && (Q = 2), m6 === null ? m6 = [o] : m6.push(o), o = s;
					do {
						switch (o.tag) {
							case 3:
								o.flags |= 65536, t &= -t, o.lanes |= t;
								var v = hy(o, l, t);
								m_(o, v);
								break e;
							case 1:
								c = l;
								var y = o.type, b = o.stateNode;
								if (!(o.flags & 128) && (typeof y.getDerivedStateFromError == "function" || b !== null && typeof b.componentDidCatch == "function" && (rb === null || !rb.has(b)))) {
									o.flags |= 65536, t &= -t, o.lanes |= t;
									var x = gy(o, c, t);
									m_(o, x);
									break e;
								}
						}
						o = o.return;
					} while (o !== null);
				}
				p8(n);
			} catch (e) {
				t = e, X === n && n !== null && (X = n = n.return);
				continue;
			}
			break;
		} while (1);
	}
	function s8() {
		var e = a6.current;
		return a6.current = ty, e === null ? ty : e;
	}
	function c8() {
		(Q === 0 || Q === 3 || Q === 2) && (Q = 4), Y === null || !(d6 & 0xfffffff) && !(f6 & 0xfffffff) || e8(Y, Z);
	}
	function l8(e, t) {
		var n = J;
		J |= 2;
		var i = s8();
		(Y !== e || Z !== t) && (eb = null, a8(e, t));
		do
			try {
				u8();
				break;
			} catch (t) {
				o8(e, t);
			}
		while (1);
		if (_g(), J = n, a6.current = i, X !== null) throw Error(r(261));
		return Y = null, Z = 0, Q;
	}
	function u8() {
		for (; X !== null;) f8(X);
	}
	function d8() {
		for (; X !== null && !mr();) f8(X);
	}
	function f8(e) {
		var t = ix(e.alternate, e, c6);
		e.memoizedProps = e.pendingProps, t === null ? p8(e) : X = t, o6.current = null;
	}
	function p8(e) {
		var t = e;
		do {
			var n = t.alternate;
			if (e = t.return, t.flags & 32768) {
				if ((n = p4(n, t)) !== null) {
					n.flags &= 32767, X = n;
					return;
				}
				if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
				else {
					Q = 6, X = null;
					return;
				}
			} else if ((n = f4(n, t, c6)) !== null) {
				X = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				X = t;
				return;
			}
			X = t = e;
		} while (t !== null);
		Q === 0 && (Q = 5);
	}
	function m8(e, t, n) {
		var r = I, i = s6.transition;
		try {
			s6.transition = null, I = 1, h8(e, t, n, r);
		} finally {
			s6.transition = i, I = r;
		}
		return null;
	}
	function h8(e, t, n, i) {
		do
			g8();
		while (ab !== null);
		if (J & 6) throw Error(r(327));
		n = e.finishedWork;
		var a = e.finishedLanes;
		if (n === null) return null;
		if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(r(177));
		e.callbackNode = null, e.callbackPriority = 0;
		var o = n.lanes | n.childLanes;
		if (function(e, t) {
			var n = e.pendingLanes & ~t;
			e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
			var r = e.eventTimes;
			for (e = e.expirationTimes; 0 < n;) {
				var i = 31 - oi(n), a = 1 << i;
				t[i] = 0, r[i] = -1, e[i] = -1, n &= ~a;
			}
		}(e, o), e === Y && (X = Y = null, Z = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ib || (ib = !0, ax(ti, function() {
			return g8(), null;
		})), o = !!(n.flags & 15990), n.subtreeFlags & 15990 || o) {
			o = s6.transition, s6.transition = null;
			var s = I;
			I = 1;
			var c = J;
			J |= 4, o6.current = null, function(e, t) {
				if (pf = so, e = cu(), lu(e)) {
					if ("selectionStart" in e) var n = {
						start: e.selectionStart,
						end: e.selectionEnd
					};
					else e: {
						n = (n = e.ownerDocument) && n.defaultView || window;
						var i = n.getSelection && n.getSelection();
						if (i && i.rangeCount !== 0) {
							n = i.anchorNode;
							var a = i.anchorOffset, o = i.focusNode;
							i = i.focusOffset;
							try {
								n.nodeType, o.nodeType;
							} catch {
								n = null;
								break e;
							}
							var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
							t: for (;;) {
								for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
								for (;;) {
									if (f === e) break t;
									if (p === n && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
									f = p, p = f.parentNode;
								}
								f = m;
							}
							n = c === -1 || l === -1 ? null : {
								start: c,
								end: l
							};
						} else n = null;
					}
					n ||= {
						start: 0,
						end: 0
					};
				} else n = null;
				for (mf = {
					focusedElem: e,
					selectionRange: n
				}, so = !1, q = t; q !== null;) if (t = q, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, q = e;
				else for (; q !== null;) {
					t = q;
					try {
						var h = t.alternate;
						if (t.flags & 1024) switch (t.tag) {
							case 0:
							case 11:
							case 15: break;
							case 1:
								if (h !== null) {
									var g = h.memoizedProps, _ = h.memoizedState, v = t.stateNode;
									v.__reactInternalSnapshotBeforeUpdate = v.getSnapshotBeforeUpdate(t.elementType === t.type ? g : ay(t.type, g), _);
								}
								break;
							case 3:
								var y = t.stateNode.containerInfo;
								y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
								break;
							case 5:
							case 6:
							case 4:
							case 17: break;
							default: throw Error(r(163));
						}
					} catch (e) {
						$(t, t.return, e);
					}
					if ((e = t.sibling) !== null) {
						e.return = t.return, q = e;
						break;
					}
					q = t.return;
				}
				return h = t3, t3 = !1, h;
			}(e, n), g3(n, e), function(e) {
				var t = cu(), n = e.focusedElem, r = e.selectionRange;
				if (t !== n && n && n.ownerDocument && su(n.ownerDocument.documentElement, n)) {
					if (r !== null && lu(n)) {
						if (t = r.start, (e = r.end) === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
						else if ((e = (t = n.ownerDocument || document) && t.defaultView || window).getSelection) {
							e = e.getSelection();
							var i = n.textContent.length, a = Math.min(r.start, i);
							r = r.end === void 0 ? a : Math.min(r.end, i), !e.extend && a > r && (i = r, r = a, a = i), i = ou(n, a);
							var o = ou(n, r);
							i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && ((t = t.createRange()).setStart(i.node, i.offset), e.removeAllRanges(), a > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
						}
					}
					for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
						element: e,
						left: e.scrollLeft,
						top: e.scrollTop
					});
					for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
				}
			}(mf), so = !!pf, mf = pf = null, e.current = n, function(e, t, n) {
				q = e, e6(e, t, n);
			}(n, e, a), hr(), J = c, I = s, s6.transition = o;
		} else e.current = n;
		if (ib && (ib = !1, ab = e, ob = a), (o = e.pendingLanes) === 0 && (rb = null), function(e) {
			if (ai && typeof ai.onCommitFiberRoot == "function") try {
				ai.onCommitFiberRoot(ii, e, void 0, (e.current.flags & 128) == 128);
			} catch {}
		}(n.stateNode, i), mb(e, F()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], i(a.value, {
			componentStack: a.stack,
			digest: a.digest
		});
		if (tb) throw tb = !1, e = nb, nb = null, e;
		return ob & 1 && e.tag !== 0 && g8(), (o = e.pendingLanes) & 1 ? e === cb ? sb++ : (sb = 0, cb = e) : sb = 0, gm(), null;
	}
	function g8() {
		if (ab !== null) {
			var e = ta(ob), t = s6.transition, n = I;
			try {
				if (s6.transition = null, I = 16 > e ? 16 : e, ab === null) var i = !1;
				else {
					if (e = ab, ab = null, ob = 0, J & 6) throw Error(r(331));
					var a = J;
					for (J |= 4, q = e.current; q !== null;) {
						var o = q, s = o.child;
						if (q.flags & 16) {
							var c = o.deletions;
							if (c !== null) {
								for (var l = 0; l < c.length; l++) {
									var u = c[l];
									for (q = u; q !== null;) {
										var d = q;
										switch (d.tag) {
											case 0:
											case 11:
											case 15: n3(8, d, o);
										}
										var f = d.child;
										if (f !== null) f.return = d, q = f;
										else for (; q !== null;) {
											d = q;
											var p = d.sibling, m = d.return;
											if (a3(d), d === u) {
												q = null;
												break;
											}
											if (p !== null) {
												p.return = m, q = p;
												break;
											}
											q = m;
										}
									}
								}
								var h = o.alternate;
								if (h !== null) {
									var g = h.child;
									if (g !== null) {
										h.child = null;
										do {
											var _ = g.sibling;
											g.sibling = null, g = _;
										} while (g !== null);
									}
								}
								q = o;
							}
						}
						if (o.subtreeFlags & 2064 && s !== null) s.return = o, q = s;
						else for (; q !== null;) {
							if ((o = q).flags & 2048) switch (o.tag) {
								case 0:
								case 11:
								case 15: n3(9, o, o.return);
							}
							var v = o.sibling;
							if (v !== null) {
								v.return = o.return, q = v;
								break;
							}
							q = o.return;
						}
					}
					var y = e.current;
					for (q = y; q !== null;) {
						s = q;
						var b = s.child;
						if (s.subtreeFlags & 2064 && b !== null) b.return = s, q = b;
						else for (s = y; q !== null;) {
							if ((c = q).flags & 2048) try {
								switch (c.tag) {
									case 0:
									case 11:
									case 15: r3(9, c);
								}
							} catch (e) {
								$(c, c.return, e);
							}
							if (c === s) {
								q = null;
								break;
							}
							var x = c.sibling;
							if (x !== null) {
								x.return = c.return, q = x;
								break;
							}
							q = c.return;
						}
					}
					if (J = a, gm(), ai && typeof ai.onPostCommitFiberRoot == "function") try {
						ai.onPostCommitFiberRoot(ii, e);
					} catch {}
					i = !0;
				}
				return i;
			} finally {
				I = n, s6.transition = t;
			}
		}
		return !1;
	}
	function _8(e, t, n) {
		t = fy(n, t), t = hy(e, t, 1), e = f_(e, t, 1), t = db(), e !== null && (_i(e, 1, t), mb(e, t));
	}
	function $(e, t, n) {
		if (e.tag === 3) _8(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				_8(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (rb === null || !rb.has(r))) {
					e = fy(n, e), e = gy(t, e, 1), t = f_(t, e, 1), e = db(), t !== null && (_i(t, 1, e), mb(t, e));
					break;
				}
			}
			t = t.return;
		}
	}
	function ex(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), t = db(), e.pingedLanes |= e.suspendedLanes & n, Y === e && (Z & n) === n && (Q === 4 || Q === 3 && (Z & 0x7c00000) === Z && 500 > F() - g6 ? a8(e, 0) : p6 |= n), mb(e, t);
	}
	function tx(e, t) {
		t === 0 && (e.mode & 1 ? (t = ui, !((ui <<= 1) & 0x7c00000) && (ui = 4194304)) : t = 1);
		var n = db();
		(e = s_(e, t)) !== null && (_i(e, t, n), mb(e, n));
	}
	function nx(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), tx(e, n);
	}
	function rx(e, t) {
		var n = 0;
		switch (e.tag) {
			case 13:
				var i = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				i = e.stateNode;
				break;
			default: throw Error(r(314));
		}
		i !== null && i.delete(t), tx(e, n);
	}
	var ix = function(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps || rm.current) r2 = !0;
			else {
				if ((e.lanes & n) === 0 && !(t.flags & 128)) return r2 = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							p2(t), ig();
							break;
						case 5:
							o1(t);
							break;
						case 1:
							om(t.type) && um(t);
							break;
						case 4:
							i1(t, t.stateNode.containerInfo);
							break;
						case 10:
							var r = t.type._context, i = t.memoizedProps.value;
							z(pg, r._currentValue), r._currentValue = i;
							break;
						case 13:
							if ((r = t.memoizedState) !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (z(H, H.current & 1), (e = o4(e, t, n)) === null ? null : e.sibling) : _2(e, t, n) : (z(H, H.current & 1), t.flags |= 128, null);
							z(H, H.current & 1);
							break;
						case 19:
							if (r = (n & t.childLanes) !== 0, e.flags & 128) {
								if (r) return i4(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), z(H, H.current), r) break;
							return null;
						case 22:
						case 23: return t.lanes = 0, c2(e, t, n);
					}
					return o4(e, t, n);
				}(e, t, n);
				r2 = !!(e.flags & 131072);
			}
		} else r2 = !1, V && t.flags & 1048576 && lh(t, nh, t.index);
		switch (t.lanes = 0, t.tag) {
			case 2:
				var i = t.type;
				a4(e, t), e = t.pendingProps;
				var a = am(t, B.current);
				n_(t, n), a = t0(null, t, i, e, a, n);
				var o = n0();
				return t.flags |= 1, typeof a == "object" && a && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, om(i) ? (o = !0, um(t)) : o = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, l_(t), a.updater = sy, t.stateNode = a, a._reactInternals = t, dy(t, i, e, n), t = f2(null, t, i, !0, o, n)) : (t.tag = 0, V && o && uh(t), i2(null, t, a, n), t = t.child), t;
			case 16:
				i = t.elementType;
				e: {
					switch (a4(e, t), e = t.pendingProps, a = i._init, i = a(i._payload), t.type = i, a = t.tag = lx(i), e = ay(i, e), a) {
						case 0:
							t = u2(null, t, i, e, n);
							break e;
						case 1:
							t = d2(null, t, i, e, n);
							break e;
						case 11:
							t = a2(null, t, i, e, n);
							break e;
						case 14:
							t = o2(null, t, i, ay(i.type, e), n);
							break e;
					}
					throw Error(r(306, i, ""));
				}
				return t;
			case 0: return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : ay(i, a), u2(e, t, i, a, n);
			case 1: return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : ay(i, a), d2(e, t, i, a, n);
			case 3:
				e: {
					if (p2(t), e === null) throw Error(r(387));
					i = t.pendingProps, o = t.memoizedState, a = o.element, u_(e, t), h_(t, i, null, n);
					var s = t.memoizedState;
					if (i = s.element, o.isDehydrated) {
						if (o = {
							element: i,
							isDehydrated: !1,
							cache: s.cache,
							pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
							transitions: s.transitions
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							a = fy(Error(r(423)), t), t = m2(e, t, i, n, a);
							break e;
						}
						if (i !== a) {
							a = fy(Error(r(424)), t), t = m2(e, t, i, n, a);
							break e;
						}
						for (ph = ip(t.stateNode.containerInfo.firstChild), fh = t, V = !0, mh = null, n = fg(t, null, i, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (ig(), i === a) {
							t = o4(e, t, n);
							break e;
						}
						i2(e, t, i, n);
					}
					t = t.child;
				}
				return t;
			case 5: return o1(t), e === null && eg(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, s = a.children, hf(i, a) ? s = null : o !== null && hf(i, o) && (t.flags |= 32), l2(e, t), i2(e, t, s, n), t.child;
			case 6: return e === null && eg(t), null;
			case 13: return _2(e, t, n);
			case 4: return i1(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = dg(t, null, i, n) : i2(e, t, i, n), t.child;
			case 11: return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : ay(i, a), a2(e, t, i, a, n);
			case 7: return i2(e, t, t.pendingProps, n), t.child;
			case 8:
			case 12: return i2(e, t, t.pendingProps.children, n), t.child;
			case 10:
				e: {
					if (i = t.type._context, a = t.pendingProps, o = t.memoizedProps, s = a.value, z(pg, i._currentValue), i._currentValue = s, o !== null) {
						if (ru(o.value, s)) {
							if (o.children === a.children && !rm.current) {
								t = o4(e, t, n);
								break e;
							}
						} else for ((o = t.child) !== null && (o.return = t); o !== null;) {
							var c = o.dependencies;
							if (c !== null) {
								s = o.child;
								for (var l = c.firstContext; l !== null;) {
									if (l.context === i) {
										if (o.tag === 1) {
											l = d_(-1, n & -n), l.tag = 2;
											var u = o.updateQueue;
											if (u !== null) {
												u = u.shared;
												var d = u.pending;
												d === null ? l.next = l : (l.next = d.next, d.next = l), u.pending = l;
											}
										}
										o.lanes |= n, (l = o.alternate) !== null && (l.lanes |= n), t_(o.return, n, t), c.lanes |= n;
										break;
									}
									l = l.next;
								}
							} else if (o.tag === 10) s = o.type === t.type ? null : o.child;
							else if (o.tag === 18) {
								if ((s = o.return) === null) throw Error(r(341));
								s.lanes |= n, (c = s.alternate) !== null && (c.lanes |= n), t_(s, n, t), s = o.sibling;
							} else s = o.child;
							if (s !== null) s.return = o;
							else for (s = o; s !== null;) {
								if (s === t) {
									s = null;
									break;
								}
								if ((o = s.sibling) !== null) {
									o.return = s.return, s = o;
									break;
								}
								s = s.return;
							}
							o = s;
						}
					}
					i2(e, t, a.children, n), t = t.child;
				}
				return t;
			case 9: return a = t.type, i = t.pendingProps.children, n_(t, n), a = r_(a), i = i(a), t.flags |= 1, i2(e, t, i, n), t.child;
			case 14: return i = t.type, a = ay(i, t.pendingProps), a = ay(i.type, a), o2(e, t, i, a, n);
			case 15: return s2(e, t, t.type, t.pendingProps, n);
			case 17: return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : ay(i, a), a4(e, t), t.tag = 1, om(i) ? (e = !0, um(t)) : e = !1, n_(t, n), ly(t, i, a), dy(t, i, a, n), f2(null, t, i, !0, e, n);
			case 19: return i4(e, t, n);
			case 22: return c2(e, t, n);
		}
		throw Error(r(156, t.tag));
	};
	function ax(e, t) {
		return fr(e, t);
	}
	function ox(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function sx(e, t, n, r) {
		return new ox(e, t, n, r);
	}
	function cx(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function lx(e) {
		if (typeof e == "function") return +!!cx(e);
		if (e != null) {
			if ((e = e.$$typeof) === D) return 11;
			if (e === A) return 14;
		}
		return 2;
	}
	function ux(e, t) {
		var n = e.alternate;
		return n === null ? (n = sx(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0xe00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
	}
	function dx(e, t, n, i, a, o) {
		var s = 2;
		if (i = e, typeof e == "function") cx(e) && (s = 1);
		else if (typeof e == "string") s = 5;
		else e: switch (e) {
			case S: return fx(n.children, a, o, t);
			case C:
				s = 8, a |= 8;
				break;
			case w: return e = sx(12, n, t, a | 2), e.elementType = w, e.lanes = o, e;
			case O: return e = sx(13, n, t, a), e.elementType = O, e.lanes = o, e;
			case k: return e = sx(19, n, t, a), e.elementType = k, e.lanes = o, e;
			case ee: return px(n, a, o, t);
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case T:
						s = 10;
						break e;
					case E:
						s = 9;
						break e;
					case D:
						s = 11;
						break e;
					case A:
						s = 14;
						break e;
					case j:
						s = 16, i = null;
						break e;
				}
				throw Error(r(130, e == null ? e : typeof e, ""));
		}
		return t = sx(s, n, t, a), t.elementType = e, t.type = i, t.lanes = o, t;
	}
	function fx(e, t, n, r) {
		return e = sx(7, e, r, t), e.lanes = n, e;
	}
	function px(e, t, n, r) {
		return e = sx(22, e, r, t), e.elementType = ee, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
	}
	function mx(e, t, n) {
		return e = sx(6, e, null, t), e.lanes = n, e;
	}
	function hx(e, t, n) {
		return t = sx(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	function gx(e, t, n, r, i) {
		this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = gi(0), this.expirationTimes = gi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = gi(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
	}
	function _x(e, t, n, r, i, a, o, s, c) {
		return e = new gx(e, t, n, s, c), t === 1 ? (t = 1, !0 === a && (t |= 8)) : t = 0, a = sx(3, null, null, t), e.current = a, a.stateNode = e, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: null,
			transitions: null,
			pendingSuspenseBoundaries: null
		}, l_(a), e;
	}
	function e5(e) {
		if (!e) return nm;
		e = e._reactInternals;
		e: {
			if (sr(e) !== e || e.tag !== 1) throw Error(r(170));
			var t = e;
			do {
				switch (t.tag) {
					case 3:
						t = t.stateNode.context;
						break e;
					case 1: if (om(t.type)) {
						t = t.stateNode.__reactInternalMemoizedMergedChildContext;
						break e;
					}
				}
				t = t.return;
			} while (t !== null);
			throw Error(r(171));
		}
		if (e.tag === 1) {
			var n = e.type;
			if (om(n)) return lm(e, n, t);
		}
		return t;
	}
	function t5(e, t, n, r, i, a, o, s, c) {
		return e = _x(n, r, !0, e, i, a, o, s, c), e.context = e5(null), n = e.current, r = db(), i = fb(n), a = d_(r, i), a.callback = t ?? null, f_(n, a, i), e.current.lanes = i, _i(e, i, r), mb(e, r), e;
	}
	function n5(e, t, n, r) {
		var i = t.current, a = db(), o = fb(i);
		return n = e5(n), t.context === null ? t.context = n : t.pendingContext = n, t = d_(a, o), t.payload = { element: e }, (r = r === void 0 ? null : r) !== null && (t.callback = r), (e = f_(i, t, o)) !== null && (pb(e, i, o, a), p_(e, i, o)), o;
	}
	function r5(e) {
		return (e = e.current).child ? (e.child.tag, e.child.stateNode) : null;
	}
	function i5(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function a5(e, t) {
		i5(e, t), (e = e.alternate) && i5(e, t);
	}
	var o5 = typeof reportError == "function" ? reportError : function(e) {};
	function s5(e) {
		this._internalRoot = e;
	}
	function c5(e) {
		this._internalRoot = e;
	}
	function l5(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function u5(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
	}
	function d5() {}
	function f5(e, t, n, r, i) {
		var a = n._reactRootContainer;
		if (a) {
			var o = a;
			if (typeof i == "function") {
				var s = i;
				i = function() {
					var e = r5(o);
					s.call(e);
				};
			}
			n5(t, o, e, i);
		} else o = function(e, t, n, r, i) {
			if (i) {
				if (typeof r == "function") {
					var a = r;
					r = function() {
						var e = r5(o);
						a.call(e);
					};
				}
				var o = t5(t, r, e, 0, null, !1, !1, "", d5);
				return e._reactRootContainer = o, e[lp] = o.current, ef(e.nodeType === 8 ? e.parentNode : e), r8(), o;
			}
			for (; i = e.lastChild;) e.removeChild(i);
			if (typeof r == "function") {
				var s = r;
				r = function() {
					var e = r5(c);
					s.call(e);
				};
			}
			var c = _x(e, 0, !1, null, null, !1, !1, "", d5);
			return e._reactRootContainer = c, e[lp] = c.current, ef(e.nodeType === 8 ? e.parentNode : e), r8(function() {
				n5(t, c, n, r);
			}), c;
		}(n, t, e, i, r);
		return r5(o);
	}
	c5.prototype.render = s5.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(r(409));
		n5(e, t, null, null);
	}, c5.prototype.unmount = s5.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			r8(function() {
				n5(null, e, null, null);
			}), t[lp] = null;
		}
	}, c5.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = aa();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < ma.length && t !== 0 && t < ma[n].priority; n++);
			ma.splice(n, 0, e), n === 0 && eo(e);
		}
	}, na = function(e) {
		switch (e.tag) {
			case 3:
				var t = e.stateNode;
				if (t.current.memoizedState.isDehydrated) {
					var n = di(t.pendingLanes);
					n !== 0 && (ea(t, n | 1), mb(t, F()), !(J & 6) && (_6 = F() + 500, gm()));
				}
				break;
			case 13: r8(function() {
				var t = s_(e, 1);
				t !== null && pb(t, e, 1, db());
			}), a5(e, 1);
		}
	}, ra = function(e) {
		if (e.tag === 13) {
			var t = s_(e, 0x8000000);
			t !== null && pb(t, e, 0x8000000, db()), a5(e, 0x8000000);
		}
	}, ia = function(e) {
		if (e.tag === 13) {
			var t = fb(e), n = s_(e, t);
			n !== null && pb(n, e, t, db()), a5(e, t);
		}
	}, aa = function() {
		return I;
	}, oa = function(e, t) {
		var n = I;
		try {
			return I = e, t();
		} finally {
			I = n;
		}
	}, an = function(e, t, n) {
		switch (t) {
			case "input":
				if (et(e, n), t = n.name, n.type === "radio" && t != null) {
					for (n = e; n.parentNode;) n = n.parentNode;
					for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + "][type=\"radio\"]"), t = 0; t < n.length; t++) {
						var i = n[t];
						if (i !== e && i.form === e.form) {
							var a = gp(i);
							if (!a) throw Error(r(90));
							pe(i), et(i, a);
						}
					}
				}
				break;
			case "textarea":
				ct(e, n);
				break;
			case "select": (t = n.value) != null && it(e, !!n.multiple, t, !1);
		}
	}, dn = n8, fn = r8;
	var p5 = {
		usingClientEntryPoint: !1,
		Events: [
			mp,
			hp,
			gp,
			ln,
			un,
			n8
		]
	}, m5 = {
		findFiberByHostInstance: pp,
		bundleType: 0,
		version: "18.3.1",
		rendererPackageName: "react-dom"
	}, h5 = {
		bundleType: m5.bundleType,
		version: m5.version,
		rendererPackageName: m5.rendererPackageName,
		rendererConfig: m5.rendererConfig,
		overrideHookState: null,
		overrideHookStateDeletePath: null,
		overrideHookStateRenamePath: null,
		overrideProps: null,
		overridePropsDeletePath: null,
		overridePropsRenamePath: null,
		setErrorHandler: null,
		setSuspenseHandler: null,
		scheduleUpdate: null,
		currentDispatcherRef: y.ReactCurrentDispatcher,
		findHostInstanceByFiber: function(e) {
			return (e = ur(e)) === null ? null : e.stateNode;
		},
		findFiberByHostInstance: m5.findFiberByHostInstance || function() {
			return null;
		},
		findHostInstancesForRefresh: null,
		scheduleRefresh: null,
		scheduleRoot: null,
		setRefreshHandler: null,
		getCurrentFiber: null,
		reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var g5 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!g5.isDisabled && g5.supportsFiber) try {
			ii = g5.inject(h5), ai = g5;
		} catch {}
	}
	e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = p5, e.createPortal = function(e, t) {
		var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!l5(t)) throw Error(r(200));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: x,
				key: r == null ? null : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, n);
	}, e.createRoot = function(e, t) {
		if (!l5(e)) throw Error(r(299));
		var n = !1, i = "", a = o5;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = _x(e, 1, !1, null, null, n, !1, i, a), e[lp] = t.current, ef(e.nodeType === 8 ? e.parentNode : e), new s5(t);
	}, e.findDOMNode = function(e) {
		if (e == null) return null;
		if (e.nodeType === 1) return e;
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
		return e = ur(t), e = e === null ? null : e.stateNode;
	}, e.flushSync = function(e) {
		return r8(e);
	}, e.hydrate = function(e, t, n) {
		if (!u5(t)) throw Error(r(200));
		return f5(null, e, t, !0, n);
	}, e.hydrateRoot = function(e, t, n) {
		if (!l5(e)) throw Error(r(405));
		var i = n != null && n.hydratedSources || null, a = !1, o = "", s = o5;
		if (n != null && (!0 === n.unstable_strictMode && (a = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = t5(t, null, e, 1, n ?? null, a, !1, o, s), e[lp] = t.current, ef(e), i) for (e = 0; e < i.length; e++) n = i[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(n, a);
		return new c5(t);
	}, e.render = function(e, t, n) {
		if (!u5(t)) throw Error(r(200));
		return f5(null, e, t, !1, n);
	}, e.unmountComponentAtNode = function(e) {
		if (!u5(e)) throw Error(r(40));
		return e._reactRootContainer ? (r8(function() {
			f5(null, null, e, !1, function() {
				e._reactRootContainer = null, e[lp] = null;
			});
		}), !0) : !1;
	}, e.unstable_batchedUpdates = n8, e.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
		if (!u5(n)) throw Error(r(200));
		if (e == null || e._reactInternals === void 0) throw Error(r(38));
		return f5(e, t, n, !1, i);
	}, e.version = "18.3.1-next-f1338f8080-20240426";
})), 
// node_modules/react-dom/index.js
o = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch {}
	}
	n(), t.exports = a();
})), 
// node_modules/react-dom/client.js
t = /* @__PURE__ */ e(((e) => {
	var t = o();
	e.createRoot = t.createRoot, e.hydrateRoot = t.hydrateRoot;
}));
// node_modules/ogl/src/math/functions/Vec3Func.js
function c(e) {
	let t = e[0], n = e[1], r = e[2];
	return Math.sqrt(t * t + n * n + r * r);
}
function l(e, t) {
	return e[0] = t[0], e[1] = t[1], e[2] = t[2], e;
}
function u(e, t, n) {
	return e[0] = t[0] + n[0], e[1] = t[1] + n[1], e[2] = t[2] + n[2], e;
}
function d(e, t, n) {
	return e[0] = t[0] - n[0], e[1] = t[1] - n[1], e[2] = t[2] - n[2], e;
}
function f(e, t, n) {
	return e[0] = t[0] * n, e[1] = t[1] * n, e[2] = t[2] * n, e;
}
function p(e) {
	let t = e[0], n = e[1], r = e[2];
	return t * t + n * n + r * r;
}
function m(e, t) {
	let n = t[0], r = t[1], i = t[2], a = n * n + r * r + i * i;
	return a > 0 && (a = 1 / Math.sqrt(a)), e[0] = t[0] * a, e[1] = t[1] * a, e[2] = t[2] * a, e;
}
function h(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function g(e, t, n) {
	let r = t[0], i = t[1], a = t[2], o = n[0], s = n[1], c = n[2];
	return e[0] = i * c - a * s, e[1] = a * o - r * c, e[2] = r * s - i * o, e;
}
var _ = (function() {
	let e = [
		0,
		0,
		0
	], t = [
		0,
		0,
		0
	];
	return function(n, r) {
		l(e, n), l(t, r), m(e, e), m(t, t);
		let i = h(e, t);
		return i > 1 ? 0 : i < -1 ? Math.PI : Math.acos(i);
	};
})(), 
// node_modules/ogl/src/math/Vec3.js
v = class e extends Array {
	constructor(e = 0, t = e, n = e) {
		return super(e, t, n), this;
	}
	get x() {
		return this[0];
	}
	get y() {
		return this[1];
	}
	get z() {
		return this[2];
	}
	set x(e) {
		this[0] = e;
	}
	set y(e) {
		this[1] = e;
	}
	set z(e) {
		this[2] = e;
	}
	set(e, t = e, n = e) {
		return e.length ? this.copy(e) : (function(e, t, n, r) {
			return e[0] = t, e[1] = n, e[2] = r, e;
		}(this, e, t, n), this);
	}
	copy(e) {
		return l(this, e), this;
	}
	add(e, t) {
		return t ? u(this, e, t) : u(this, this, e), this;
	}
	sub(e, t) {
		return t ? d(this, e, t) : d(this, this, e), this;
	}
	multiply(e) {
		return e.length ? function(e, t, n) {
			return e[0] = t[0] * n[0], e[1] = t[1] * n[1], e[2] = t[2] * n[2], e;
		}(this, this, e) : f(this, this, e), this;
	}
	divide(e) {
		return e.length ? function(e, t, n) {
			return e[0] = t[0] / n[0], e[1] = t[1] / n[1], e[2] = t[2] / n[2], e;
		}(this, this, e) : f(this, this, 1 / e), this;
	}
	inverse(e = this) {
		return function(e, t) {
			return e[0] = 1 / t[0], e[1] = 1 / t[1], e[2] = 1 / t[2], e;
		}(this, e), this;
	}
	len() {
		return c(this);
	}
	distance(e) {
		return e ? function(e, t) {
			let n = t[0] - e[0], r = t[1] - e[1], i = t[2] - e[2];
			return Math.sqrt(n * n + r * r + i * i);
		}(this, e) : c(this);
	}
	squaredLen() {
		return p(this);
	}
	squaredDistance(e) {
		return e ? function(e, t) {
			let n = t[0] - e[0], r = t[1] - e[1], i = t[2] - e[2];
			return n * n + r * r + i * i;
		}(this, e) : p(this);
	}
	negate(e = this) {
		return function(e, t) {
			return e[0] = -t[0], e[1] = -t[1], e[2] = -t[2], e;
		}(this, e), this;
	}
	cross(e, t) {
		return t ? g(this, e, t) : g(this, this, e), this;
	}
	scale(e) {
		return f(this, this, e), this;
	}
	normalize() {
		return m(this, this), this;
	}
	dot(e) {
		return h(this, e);
	}
	equals(e) {
		return function(e, t) {
			return e[0] === t[0] && e[1] === t[1] && e[2] === t[2];
		}(this, e);
	}
	applyMatrix3(e) {
		return function(e, t, n) {
			let r = t[0], i = t[1], a = t[2];
			return e[0] = r * n[0] + i * n[3] + a * n[6], e[1] = r * n[1] + i * n[4] + a * n[7], e[2] = r * n[2] + i * n[5] + a * n[8], e;
		}(this, this, e), this;
	}
	applyMatrix4(e) {
		return function(e, t, n) {
			let r = t[0], i = t[1], a = t[2], o = n[3] * r + n[7] * i + n[11] * a + n[15];
			return o ||= 1, e[0] = (n[0] * r + n[4] * i + n[8] * a + n[12]) / o, e[1] = (n[1] * r + n[5] * i + n[9] * a + n[13]) / o, e[2] = (n[2] * r + n[6] * i + n[10] * a + n[14]) / o, e;
		}(this, this, e), this;
	}
	scaleRotateMatrix4(e) {
		return function(e, t, n) {
			let r = t[0], i = t[1], a = t[2], o = n[3] * r + n[7] * i + n[11] * a + n[15];
			return o ||= 1, e[0] = (n[0] * r + n[4] * i + n[8] * a) / o, e[1] = (n[1] * r + n[5] * i + n[9] * a) / o, e[2] = (n[2] * r + n[6] * i + n[10] * a) / o, e;
		}(this, this, e), this;
	}
	applyQuaternion(e) {
		return function(e, t, n) {
			let r = t[0], i = t[1], a = t[2], o = n[0], s = n[1], c = n[2], l = n[3], u = s * a - c * i, d = c * r - o * a, f = o * i - s * r, p = s * f - c * d, m = c * u - o * f, h = o * d - s * u, g = l * 2;
			return u *= g, d *= g, f *= g, p *= 2, m *= 2, h *= 2, e[0] = r + u + p, e[1] = i + d + m, e[2] = a + f + h, e;
		}(this, this, e), this;
	}
	angle(e) {
		return _(this, e);
	}
	lerp(e, t) {
		return function(e, t, n, r) {
			let i = t[0], a = t[1], o = t[2];
			return e[0] = i + r * (n[0] - i), e[1] = a + r * (n[1] - a), e[2] = o + r * (n[2] - o), e;
		}(this, this, e, t), this;
	}
	smoothLerp(e, t, n) {
		return function(e, t, n, r, i) {
			let a = Math.exp(-r * i), o = t[0], s = t[1], c = t[2];
			return e[0] = n[0] + (o - n[0]) * a, e[1] = n[1] + (s - n[1]) * a, e[2] = n[2] + (c - n[2]) * a, e;
		}(this, this, e, t, n), this;
	}
	clone() {
		return new e(this[0], this[1], this[2]);
	}
	fromArray(e, t = 0) {
		return this[0] = e[t], this[1] = e[t + 1], this[2] = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this[0], e[t + 1] = this[1], e[t + 2] = this[2], e;
	}
	transformDirection(e) {
		let t = this[0], n = this[1], r = this[2];
		return this[0] = e[0] * t + e[4] * n + e[8] * r, this[1] = e[1] * t + e[5] * n + e[9] * r, this[2] = e[2] * t + e[6] * n + e[10] * r, this.normalize();
	}
}, 
// node_modules/ogl/src/core/Geometry.js
y = /* @__PURE__ */ new v(), b = 1, x = 1, S = !1, C = class {
	constructor(e, t = {}) {
		e.canvas, this.gl = e, this.attributes = t, this.id = b++, this.VAOs = {}, this.drawRange = {
			start: 0,
			count: 0
		}, this.instancedCount = 0, this.gl.renderer.bindVertexArray(null), this.gl.renderer.currentGeometry = null, this.glState = this.gl.renderer.state;
		for (let e in t) this.addAttribute(e, t[e]);
	}
	addAttribute(e, t) {
		if (this.attributes[e] = t, t.id = x++, t.size = t.size || 1, t.type = t.type || (t.data.constructor === Float32Array ? this.gl.FLOAT : t.data.constructor === Uint16Array ? this.gl.UNSIGNED_SHORT : this.gl.UNSIGNED_INT), t.target = e === "index" ? this.gl.ELEMENT_ARRAY_BUFFER : this.gl.ARRAY_BUFFER, t.normalized = t.normalized || !1, t.stride = t.stride || 0, t.offset = t.offset || 0, t.count = t.count || (t.stride ? t.data.byteLength / t.stride : t.data.length / t.size), t.divisor = t.instanced || 0, t.needsUpdate = !1, t.usage = t.usage || this.gl.STATIC_DRAW, t.buffer || this.updateAttribute(t), t.divisor) {
			if (this.isInstanced = !0, this.instancedCount && this.instancedCount !== t.count * t.divisor) return this.instancedCount = Math.min(this.instancedCount, t.count * t.divisor);
			this.instancedCount = t.count * t.divisor;
		} else e === "index" ? this.drawRange.count = t.count : this.attributes.index || (this.drawRange.count = Math.max(this.drawRange.count, t.count));
	}
	updateAttribute(e) {
		let t = !e.buffer;
		t && (e.buffer = this.gl.createBuffer()), this.glState.boundBuffer !== e.buffer && (this.gl.bindBuffer(e.target, e.buffer), this.glState.boundBuffer = e.buffer), t ? this.gl.bufferData(e.target, e.data, e.usage) : this.gl.bufferSubData(e.target, 0, e.data), e.needsUpdate = !1;
	}
	setIndex(e) {
		this.addAttribute("index", e);
	}
	setDrawRange(e, t) {
		this.drawRange.start = e, this.drawRange.count = t;
	}
	setInstancedCount(e) {
		this.instancedCount = e;
	}
	createVAO(e) {
		this.VAOs[e.attributeOrder] = this.gl.renderer.createVertexArray(), this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]), this.bindAttributes(e);
	}
	bindAttributes(e) {
		e.attributeLocations.forEach((e, { name: t, type: n }) => {
			if (!this.attributes[t]) return;
			let r = this.attributes[t];
			this.gl.bindBuffer(r.target, r.buffer), this.glState.boundBuffer = r.buffer;
			let i = 1;
			n === 35674 && (i = 2), n === 35675 && (i = 3), n === 35676 && (i = 4);
			let a = r.size / i, o = i === 1 ? 0 : i * i * 4, s = i === 1 ? 0 : i * 4;
			for (let t = 0; t < i; t++) this.gl.vertexAttribPointer(e + t, a, r.type, r.normalized, r.stride + o, r.offset + t * s), this.gl.enableVertexAttribArray(e + t), this.gl.renderer.vertexAttribDivisor(e + t, r.divisor);
		}), this.attributes.index && this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, this.attributes.index.buffer);
	}
	draw({ program: e, mode: t = this.gl.TRIANGLES }) {
		this.gl.renderer.currentGeometry !== `${this.id}_${e.attributeOrder}` && (this.VAOs[e.attributeOrder] || this.createVAO(e), this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]), this.gl.renderer.currentGeometry = `${this.id}_${e.attributeOrder}`), e.attributeLocations.forEach((e, { name: t }) => {
			let n = this.attributes[t];
			n.needsUpdate && this.updateAttribute(n);
		});
		let n = 2;
		this.attributes.index?.type === this.gl.UNSIGNED_INT && (n = 4), this.isInstanced ? this.attributes.index ? this.gl.renderer.drawElementsInstanced(t, this.drawRange.count, this.attributes.index.type, this.attributes.index.offset + this.drawRange.start * n, this.instancedCount) : this.gl.renderer.drawArraysInstanced(t, this.drawRange.start, this.drawRange.count, this.instancedCount) : this.attributes.index ? this.gl.drawElements(t, this.drawRange.count, this.attributes.index.type, this.attributes.index.offset + this.drawRange.start * n) : this.gl.drawArrays(t, this.drawRange.start, this.drawRange.count);
	}
	getPosition() {
		let e = this.attributes.position;
		if (e.data) return e;
		if (!S) return S = !0;
	}
	computeBoundingBox(e) {
		e ||= this.getPosition();
		let t = e.data, n = e.size;
		this.bounds ||= {
			min: new v(),
			max: new v(),
			center: new v(),
			scale: new v(),
			radius: 1e400
		};
		let r = this.bounds.min, i = this.bounds.max, a = this.bounds.center, o = this.bounds.scale;
		r.set(1e400), i.set(-1e400);
		for (let e = 0, a = t.length; e < a; e += n) {
			let n = t[e], a = t[e + 1], o = t[e + 2];
			r.x = Math.min(n, r.x), r.y = Math.min(a, r.y), r.z = Math.min(o, r.z), i.x = Math.max(n, i.x), i.y = Math.max(a, i.y), i.z = Math.max(o, i.z);
		}
		o.sub(i, r), a.add(r, i).divide(2);
	}
	computeBoundingSphere(e) {
		e ||= this.getPosition();
		let t = e.data, n = e.size;
		this.bounds || this.computeBoundingBox(e);
		let r = 0;
		for (let e = 0, i = t.length; e < i; e += n) y.fromArray(t, e), r = Math.max(r, this.bounds.center.squaredDistance(y));
		this.bounds.radius = Math.sqrt(r);
	}
	remove() {
		for (let e in this.VAOs) this.gl.renderer.deleteVertexArray(this.VAOs[e]), delete this.VAOs[e];
		for (let e in this.attributes) this.gl.deleteBuffer(this.attributes[e].buffer), delete this.attributes[e];
	}
}, 
// node_modules/ogl/src/core/Program.js
w = 1, T = {}, E = class {
	constructor(e, { vertex: t, fragment: n, uniforms: r = {}, transparent: i = !1, cullFace: a = e.BACK, frontFace: o = e.CCW, depthTest: s = !0, depthWrite: c = !0, depthFunc: l = e.LEQUAL } = {}) {
		e.canvas, this.gl = e, this.uniforms = r, this.id = w++, this.transparent = i, this.cullFace = a, this.frontFace = o, this.depthTest = s, this.depthWrite = c, this.depthFunc = l, this.blendFunc = {}, this.blendEquation = {}, this.stencilFunc = {}, this.stencilOp = {}, this.transparent && !this.blendFunc.src && (this.gl.renderer.premultipliedAlpha ? this.setBlendFunc(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA) : this.setBlendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA)), this.vertexShader = e.createShader(e.VERTEX_SHADER), this.fragmentShader = e.createShader(e.FRAGMENT_SHADER), this.program = e.createProgram(), e.attachShader(this.program, this.vertexShader), e.attachShader(this.program, this.fragmentShader), this.setShaders({
			vertex: t,
			fragment: n
		});
	}
	setShaders({ vertex: e, fragment: t }) {
		if (e && (this.gl.shaderSource(this.vertexShader, e), this.gl.compileShader(this.vertexShader), this.gl.getShaderInfoLog(this.vertexShader)), t && (this.gl.shaderSource(this.fragmentShader, t), this.gl.compileShader(this.fragmentShader), this.gl.getShaderInfoLog(this.fragmentShader)), this.gl.linkProgram(this.program), !this.gl.getProgramParameter(this.program, this.gl.LINK_STATUS)) return;
		this.uniformLocations = /* @__PURE__ */ new Map();
		let n = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_UNIFORMS);
		for (let e = 0; e < n; e++) {
			let t = this.gl.getActiveUniform(this.program, e);
			this.uniformLocations.set(t, this.gl.getUniformLocation(this.program, t.name));
			let n = t.name.match(/(\w+)/g);
			t.uniformName = n[0], t.nameComponents = n.slice(1);
		}
		this.attributeLocations = /* @__PURE__ */ new Map();
		let r = [], i = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_ATTRIBUTES);
		for (let e = 0; e < i; e++) {
			let t = this.gl.getActiveAttrib(this.program, e), n = this.gl.getAttribLocation(this.program, t.name);
			n !== -1 && (r[n] = t.name, this.attributeLocations.set(t, n));
		}
		this.attributeOrder = r.join("");
	}
	setBlendFunc(e, t, n, r) {
		this.blendFunc.src = e, this.blendFunc.dst = t, this.blendFunc.srcAlpha = n, this.blendFunc.dstAlpha = r, e && (this.transparent = !0);
	}
	setBlendEquation(e, t) {
		this.blendEquation.modeRGB = e, this.blendEquation.modeAlpha = t;
	}
	setStencilFunc(e, t, n) {
		this.stencilRef = t, this.stencilFunc.func = e, this.stencilFunc.ref = t, this.stencilFunc.mask = n;
	}
	setStencilOp(e, t, n) {
		this.stencilOp.stencilFail = e, this.stencilOp.depthFail = t, this.stencilOp.depthPass = n;
	}
	applyState() {
		this.depthTest ? this.gl.renderer.enable(this.gl.DEPTH_TEST) : this.gl.renderer.disable(this.gl.DEPTH_TEST), this.cullFace ? this.gl.renderer.enable(this.gl.CULL_FACE) : this.gl.renderer.disable(this.gl.CULL_FACE), this.blendFunc.src ? this.gl.renderer.enable(this.gl.BLEND) : this.gl.renderer.disable(this.gl.BLEND), this.cullFace && this.gl.renderer.setCullFace(this.cullFace), this.gl.renderer.setFrontFace(this.frontFace), this.gl.renderer.setDepthMask(this.depthWrite), this.gl.renderer.setDepthFunc(this.depthFunc), this.blendFunc.src && this.gl.renderer.setBlendFunc(this.blendFunc.src, this.blendFunc.dst, this.blendFunc.srcAlpha, this.blendFunc.dstAlpha), this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB, this.blendEquation.modeAlpha), this.stencilFunc.func || this.stencilOp.stencilFail ? this.gl.renderer.enable(this.gl.STENCIL_TEST) : this.gl.renderer.disable(this.gl.STENCIL_TEST), this.gl.renderer.setStencilFunc(this.stencilFunc.func, this.stencilFunc.ref, this.stencilFunc.mask), this.gl.renderer.setStencilOp(this.stencilOp.stencilFail, this.stencilOp.depthFail, this.stencilOp.depthPass);
	}
	use({ flipFaces: e = !1 } = {}) {
		let t = -1;
		this.gl.renderer.state.currentProgram !== this.id && (this.gl.useProgram(this.program), this.gl.renderer.state.currentProgram = this.id), this.uniformLocations.forEach((e, n) => {
			let r = this.uniforms[n.uniformName];
			for (let e of n.nameComponents) {
				if (!r) break;
				if (e in r) r = r[e];
				else if (Array.isArray(r.value)) break;
				else {
					r = void 0;
					break;
				}
			}
			if (!r) return k(`Active uniform ${n.name} has not been supplied`);
			if (r && r.value === void 0) return k(`${n.name} uniform is missing a value parameter`);
			if (r.value.texture) return t += 1, r.value.update(t), D(this.gl, n.type, e, t);
			if (r.value.length && r.value[0].texture) {
				let i = [];
				return r.value.forEach((e) => {
					t += 1, e.update(t), i.push(t);
				}), D(this.gl, n.type, e, i);
			}
			D(this.gl, n.type, e, r.value);
		}), this.applyState(), e && this.gl.renderer.setFrontFace(this.frontFace === this.gl.CCW ? this.gl.CW : this.gl.CCW);
	}
	remove() {
		this.gl.deleteProgram(this.program);
	}
};
function D(e, t, n, r) {
	r = r.length ? function(e) {
		let t = e.length, n = e[0].length;
		if (n === void 0) return e;
		let r = t * n, i = T[r];
		i || (T[r] = i = new Float32Array(r));
		for (let r = 0; r < t; r++) i.set(e[r], r * n);
		return i;
	}(r) : r;
	let i = e.renderer.state.uniformLocations.get(n);
	if (r.length) {
		if (i === void 0 || i.length !== r.length) e.renderer.state.uniformLocations.set(n, r.slice(0));
		else {
			if (function(e, t) {
				if (e.length !== t.length) return !1;
				for (let n = 0, r = e.length; n < r; n++) if (e[n] !== t[n]) return !1;
				return !0;
			}(i, r)) return;
			i.set ? i.set(r) : function(e, t) {
				for (let n = 0, r = e.length; n < r; n++) e[n] = t[n];
			}(i, r), e.renderer.state.uniformLocations.set(n, i);
		}
	} else {
		if (i === r) return;
		e.renderer.state.uniformLocations.set(n, r);
	}
	switch (t) {
		case 5126: return r.length ? e.uniform1fv(n, r) : e.uniform1f(n, r);
		case 35664: return e.uniform2fv(n, r);
		case 35665: return e.uniform3fv(n, r);
		case 35666: return e.uniform4fv(n, r);
		case 35670:
		case 5124:
		case 35678:
		case 36306:
		case 35680:
		case 36289: return r.length ? e.uniform1iv(n, r) : e.uniform1i(n, r);
		case 35671:
		case 35667: return e.uniform2iv(n, r);
		case 35672:
		case 35668: return e.uniform3iv(n, r);
		case 35673:
		case 35669: return e.uniform4iv(n, r);
		case 35674: return e.uniformMatrix2fv(n, !1, r);
		case 35675: return e.uniformMatrix3fv(n, !1, r);
		case 35676: return e.uniformMatrix4fv(n, !1, r);
	}
}
var O = 0;
function k(e) {
	O > 100 || O++;
}
// node_modules/ogl/src/core/Renderer.js
var A = /* @__PURE__ */ new v(), j = 1, ee = class {
	constructor({ canvas: e = document.createElement("canvas"), width: t = 300, height: n = 150, dpr: r = 1, alpha: i = !1, depth: a = !0, stencil: o = !1, antialias: s = !1, premultipliedAlpha: c = !1, preserveDrawingBuffer: l = !1, powerPreference: u = "default", autoClear: d = !0, webgl: f = 2 } = {}) {
		let p = {
			alpha: i,
			depth: a,
			stencil: o,
			antialias: s,
			premultipliedAlpha: c,
			preserveDrawingBuffer: l,
			powerPreference: u
		};
		this.dpr = r, this.alpha = i, this.color = !0, this.depth = a, this.stencil = o, this.premultipliedAlpha = c, this.autoClear = d, this.id = j++, f === 2 && (this.gl = e.getContext("webgl2", p)), this.isWebgl2 = !!this.gl, this.gl ||= e.getContext("webgl", p), this.gl, this.gl.renderer = this, this.setSize(t, n), this.state = {}, this.state.blendFunc = {
			src: this.gl.ONE,
			dst: this.gl.ZERO
		}, this.state.blendEquation = { modeRGB: this.gl.FUNC_ADD }, this.state.cullFace = !1, this.state.frontFace = this.gl.CCW, this.state.depthMask = !0, this.state.depthFunc = this.gl.LEQUAL, this.state.premultiplyAlpha = !1, this.state.flipY = !1, this.state.unpackAlignment = 4, this.state.framebuffer = null, this.state.viewport = {
			x: 0,
			y: 0,
			width: null,
			height: null
		}, this.state.textureUnits = [], this.state.activeTextureUnit = 0, this.state.boundBuffer = null, this.state.uniformLocations = /* @__PURE__ */ new Map(), this.state.currentProgram = null, this.extensions = {}, this.isWebgl2 ? (this.getExtension("EXT_color_buffer_float"), this.getExtension("OES_texture_float_linear")) : (this.getExtension("OES_texture_float"), this.getExtension("OES_texture_float_linear"), this.getExtension("OES_texture_half_float"), this.getExtension("OES_texture_half_float_linear"), this.getExtension("OES_element_index_uint"), this.getExtension("OES_standard_derivatives"), this.getExtension("EXT_sRGB"), this.getExtension("WEBGL_depth_texture"), this.getExtension("WEBGL_draw_buffers")), this.getExtension("WEBGL_compressed_texture_astc"), this.getExtension("EXT_texture_compression_bptc"), this.getExtension("WEBGL_compressed_texture_s3tc"), this.getExtension("WEBGL_compressed_texture_etc1"), this.getExtension("WEBGL_compressed_texture_pvrtc"), this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"), this.vertexAttribDivisor = this.getExtension("ANGLE_instanced_arrays", "vertexAttribDivisor", "vertexAttribDivisorANGLE"), this.drawArraysInstanced = this.getExtension("ANGLE_instanced_arrays", "drawArraysInstanced", "drawArraysInstancedANGLE"), this.drawElementsInstanced = this.getExtension("ANGLE_instanced_arrays", "drawElementsInstanced", "drawElementsInstancedANGLE"), this.createVertexArray = this.getExtension("OES_vertex_array_object", "createVertexArray", "createVertexArrayOES"), this.bindVertexArray = this.getExtension("OES_vertex_array_object", "bindVertexArray", "bindVertexArrayOES"), this.deleteVertexArray = this.getExtension("OES_vertex_array_object", "deleteVertexArray", "deleteVertexArrayOES"), this.drawBuffers = this.getExtension("WEBGL_draw_buffers", "drawBuffers", "drawBuffersWEBGL"), this.parameters = {}, this.parameters.maxTextureUnits = this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS), this.parameters.maxAnisotropy = this.getExtension("EXT_texture_filter_anisotropic") ? this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0;
	}
	setSize(e, t) {
		this.width = e, this.height = t, this.gl.canvas.width = e * this.dpr, this.gl.canvas.height = t * this.dpr, this.gl.canvas.style && Object.assign(this.gl.canvas.style, {
			width: e + "px",
			height: t + "px"
		});
	}
	setViewport(e, t, n = 0, r = 0) {
		(this.state.viewport.width !== e || this.state.viewport.height !== t) && (this.state.viewport.width = e, this.state.viewport.height = t, this.state.viewport.x = n, this.state.viewport.y = r, this.gl.viewport(n, r, e, t));
	}
	setScissor(e, t, n = 0, r = 0) {
		this.gl.scissor(n, r, e, t);
	}
	enable(e) {
		this.state[e] !== !0 && (this.gl.enable(e), this.state[e] = !0);
	}
	disable(e) {
		this.state[e] !== !1 && (this.gl.disable(e), this.state[e] = !1);
	}
	setBlendFunc(e, t, n, r) {
		(this.state.blendFunc.src !== e || this.state.blendFunc.dst !== t || this.state.blendFunc.srcAlpha !== n || this.state.blendFunc.dstAlpha !== r) && (this.state.blendFunc.src = e, this.state.blendFunc.dst = t, this.state.blendFunc.srcAlpha = n, this.state.blendFunc.dstAlpha = r, n === void 0 ? this.gl.blendFunc(e, t) : this.gl.blendFuncSeparate(e, t, n, r));
	}
	setBlendEquation(e, t) {
		e ||= this.gl.FUNC_ADD, (this.state.blendEquation.modeRGB !== e || this.state.blendEquation.modeAlpha !== t) && (this.state.blendEquation.modeRGB = e, this.state.blendEquation.modeAlpha = t, t === void 0 ? this.gl.blendEquation(e) : this.gl.blendEquationSeparate(e, t));
	}
	setCullFace(e) {
		this.state.cullFace !== e && (this.state.cullFace = e, this.gl.cullFace(e));
	}
	setFrontFace(e) {
		this.state.frontFace !== e && (this.state.frontFace = e, this.gl.frontFace(e));
	}
	setDepthMask(e) {
		this.state.depthMask !== e && (this.state.depthMask = e, this.gl.depthMask(e));
	}
	setDepthFunc(e) {
		this.state.depthFunc !== e && (this.state.depthFunc = e, this.gl.depthFunc(e));
	}
	setStencilMask(e) {
		this.state.stencilMask !== e && (this.state.stencilMask = e, this.gl.stencilMask(e));
	}
	setStencilFunc(e, t, n) {
		(this.state.stencilFunc !== e || this.state.stencilRef !== t || this.state.stencilFuncMask !== n) && (this.state.stencilFunc = e || this.gl.ALWAYS, this.state.stencilRef = t || 0, this.state.stencilFuncMask = n || 0, this.gl.stencilFunc(e || this.gl.ALWAYS, t || 0, n || 0));
	}
	setStencilOp(e, t, n) {
		(this.state.stencilFail !== e || this.state.stencilDepthFail !== t || this.state.stencilDepthPass !== n) && (this.state.stencilFail = e, this.state.stencilDepthFail = t, this.state.stencilDepthPass = n, this.gl.stencilOp(e, t, n));
	}
	activeTexture(e) {
		this.state.activeTextureUnit !== e && (this.state.activeTextureUnit = e, this.gl.activeTexture(this.gl.TEXTURE0 + e));
	}
	bindFramebuffer({ target: e = this.gl.FRAMEBUFFER, buffer: t = null } = {}) {
		this.state.framebuffer !== t && (this.state.framebuffer = t, this.gl.bindFramebuffer(e, t));
	}
	getExtension(e, t, n) {
		return t && this.gl[t] ? this.gl[t].bind(this.gl) : (this.extensions[e] || (this.extensions[e] = this.gl.getExtension(e)), t ? this.extensions[e] ? this.extensions[e][n].bind(this.extensions[e]) : null : this.extensions[e]);
	}
	sortOpaque(e, t) {
		return e.renderOrder === t.renderOrder ? e.program.id === t.program.id ? e.zDepth === t.zDepth ? t.id - e.id : e.zDepth - t.zDepth : e.program.id - t.program.id : e.renderOrder - t.renderOrder;
	}
	sortTransparent(e, t) {
		return e.renderOrder === t.renderOrder ? e.zDepth === t.zDepth ? t.id - e.id : t.zDepth - e.zDepth : e.renderOrder - t.renderOrder;
	}
	sortUI(e, t) {
		return e.renderOrder === t.renderOrder ? e.program.id === t.program.id ? t.id - e.id : e.program.id - t.program.id : e.renderOrder - t.renderOrder;
	}
	getRenderList({ scene: e, camera: t, frustumCull: n, sort: r }) {
		let i = [];
		if (t && n && t.updateFrustum(), e.traverse((e) => {
			if (!e.visible) return !0;
			e.draw && (n && e.frustumCulled && t && !t.frustumIntersectsMesh(e) || i.push(e));
		}), r) {
			let e = [], n = [], r = [];
			i.forEach((i) => {
				i.program.transparent ? i.program.depthTest ? n.push(i) : r.push(i) : e.push(i), i.zDepth = 0, i.renderOrder === 0 && i.program.depthTest && t && (i.worldMatrix.getTranslation(A), A.applyMatrix4(t.projectionViewMatrix), i.zDepth = A.z);
			}), e.sort(this.sortOpaque), n.sort(this.sortTransparent), r.sort(this.sortUI), i = e.concat(n, r);
		}
		return i;
	}
	render({ scene: e, camera: t, target: n = null, update: r = !0, sort: i = !0, frustumCull: a = !0, clear: o }) {
		n === null ? (this.bindFramebuffer(), this.setViewport(this.width * this.dpr, this.height * this.dpr)) : (this.bindFramebuffer(n), this.setViewport(n.width, n.height)), (o || this.autoClear && o !== !1) && (this.depth && (!n || n.depth) && (this.enable(this.gl.DEPTH_TEST), this.setDepthMask(!0)), (this.stencil || !n || n.stencil) && (this.enable(this.gl.STENCIL_TEST), this.setStencilMask(255)), this.gl.clear((this.color ? this.gl.COLOR_BUFFER_BIT : 0) | (this.depth ? this.gl.DEPTH_BUFFER_BIT : 0) | (this.stencil ? this.gl.STENCIL_BUFFER_BIT : 0))), r && e.updateMatrixWorld(), t && t.updateMatrixWorld(), this.getRenderList({
			scene: e,
			camera: t,
			frustumCull: a,
			sort: i
		}).forEach((e) => {
			e.draw({ camera: t });
		});
	}
};
function te(e, t, n) {
	let r = t[0], i = t[1], a = t[2], o = t[3], s = n[0], c = n[1], l = n[2], u = n[3];
	return e[0] = r * u + o * s + i * l - a * c, e[1] = i * u + o * c + a * s - r * l, e[2] = a * u + o * l + r * c - i * s, e[3] = o * u - r * s - i * c - a * l, e;
}
function ne(e, t, n = "YXZ") {
	let r = Math.sin(t[0] * .5), i = Math.cos(t[0] * .5), a = Math.sin(t[1] * .5), o = Math.cos(t[1] * .5), s = Math.sin(t[2] * .5), c = Math.cos(t[2] * .5);
	return n === "XYZ" ? (e[0] = r * o * c + i * a * s, e[1] = i * a * c - r * o * s, e[2] = i * o * s + r * a * c, e[3] = i * o * c - r * a * s) : n === "YXZ" ? (e[0] = r * o * c + i * a * s, e[1] = i * a * c - r * o * s, e[2] = i * o * s - r * a * c, e[3] = i * o * c + r * a * s) : n === "ZXY" ? (e[0] = r * o * c - i * a * s, e[1] = i * a * c + r * o * s, e[2] = i * o * s + r * a * c, e[3] = i * o * c - r * a * s) : n === "ZYX" ? (e[0] = r * o * c - i * a * s, e[1] = i * a * c + r * o * s, e[2] = i * o * s - r * a * c, e[3] = i * o * c + r * a * s) : n === "YZX" ? (e[0] = r * o * c + i * a * s, e[1] = i * a * c + r * o * s, e[2] = i * o * s - r * a * c, e[3] = i * o * c - r * a * s) : n === "XZY" && (e[0] = r * o * c - i * a * s, e[1] = i * a * c - r * o * s, e[2] = i * o * s + r * a * c, e[3] = i * o * c + r * a * s), e;
}
var M = 
// node_modules/ogl/src/math/functions/Vec4Func.js
function(e, t) {
	return e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[3], e;
}, re = function(e, t, n, r, i) {
	return e[0] = t, e[1] = n, e[2] = r, e[3] = i, e;
}, ie = function(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2] + e[3] * t[3];
}, ae = function(e, t) {
	let n = t[0], r = t[1], i = t[2], a = t[3], o = n * n + r * r + i * i + a * a;
	return o > 0 && (o = 1 / Math.sqrt(o)), e[0] = n * o, e[1] = r * o, e[2] = i * o, e[3] = a * o, e;
}, 
// node_modules/ogl/src/math/Quat.js
oe = class extends Array {
	constructor(e = 0, t = 0, n = 0, r = 1) {
		super(e, t, n, r), this.onChange = () => {}, this._target = this;
		let i = [
			"0",
			"1",
			"2",
			"3"
		];
		return new Proxy(this, { set(e, t) {
			let n = Reflect.set(...arguments);
			return n && i.includes(t) && e.onChange(), n;
		} });
	}
	get x() {
		return this[0];
	}
	get y() {
		return this[1];
	}
	get z() {
		return this[2];
	}
	get w() {
		return this[3];
	}
	set x(e) {
		this._target[0] = e, this.onChange();
	}
	set y(e) {
		this._target[1] = e, this.onChange();
	}
	set z(e) {
		this._target[2] = e, this.onChange();
	}
	set w(e) {
		this._target[3] = e, this.onChange();
	}
	identity() {
		var e = this._target;
		return e[0] = 0, e[1] = 0, e[2] = 0, e[3] = 1, this.onChange(), this;
	}
	set(e, t, n, r) {
		return e.length ? this.copy(e) : (re(this._target, e, t, n, r), this.onChange(), this);
	}
	rotateX(e) {
		return function(e, t, n) {
			n *= .5;
			let r = t[0], i = t[1], a = t[2], o = t[3], s = Math.sin(n), c = Math.cos(n);
			return e[0] = r * c + o * s, e[1] = i * c + a * s, e[2] = a * c - i * s, e[3] = o * c - r * s, e;
		}(this._target, this._target, e), this.onChange(), this;
	}
	rotateY(e) {
		return function(e, t, n) {
			n *= .5;
			let r = t[0], i = t[1], a = t[2], o = t[3], s = Math.sin(n), c = Math.cos(n);
			return e[0] = r * c - a * s, e[1] = i * c + o * s, e[2] = a * c + r * s, e[3] = o * c - i * s, e;
		}(this._target, this._target, e), this.onChange(), this;
	}
	rotateZ(e) {
		return function(e, t, n) {
			n *= .5;
			let r = t[0], i = t[1], a = t[2], o = t[3], s = Math.sin(n), c = Math.cos(n);
			return e[0] = r * c + i * s, e[1] = i * c - r * s, e[2] = a * c + o * s, e[3] = o * c - a * s, e;
		}(this._target, this._target, e), this.onChange(), this;
	}
	inverse(e = this._target) {
		return function(e, t) {
			let n = t[0], r = t[1], i = t[2], a = t[3], o = n * n + r * r + i * i + a * a, s = o ? 1 / o : 0;
			return e[0] = -n * s, e[1] = -r * s, e[2] = -i * s, e[3] = a * s, e;
		}(this._target, e), this.onChange(), this;
	}
	conjugate(e = this._target) {
		return function(e, t) {
			return e[0] = -t[0], e[1] = -t[1], e[2] = -t[2], e[3] = t[3], e;
		}(this._target, e), this.onChange(), this;
	}
	copy(e) {
		return M(this._target, e), this.onChange(), this;
	}
	normalize(e = this._target) {
		return ae(this._target, e), this.onChange(), this;
	}
	multiply(e, t) {
		return t ? te(this._target, e, t) : te(this._target, this._target, e), this.onChange(), this;
	}
	dot(e) {
		return ie(this._target, e);
	}
	fromMatrix3(e) {
		return function(e, t) {
			let n = t[0] + t[4] + t[8], r;
			if (n > 0) r = Math.sqrt(n + 1), e[3] = .5 * r, r = .5 / r, e[0] = (t[5] - t[7]) * r, e[1] = (t[6] - t[2]) * r, e[2] = (t[1] - t[3]) * r;
			else {
				let n = 0;
				t[4] > t[0] && (n = 1), t[8] > t[n * 3 + n] && (n = 2);
				let i = (n + 1) % 3, a = (n + 2) % 3;
				r = Math.sqrt(t[n * 3 + n] - t[i * 3 + i] - t[a * 3 + a] + 1), e[n] = .5 * r, r = .5 / r, e[3] = (t[i * 3 + a] - t[a * 3 + i]) * r, e[i] = (t[i * 3 + n] + t[n * 3 + i]) * r, e[a] = (t[a * 3 + n] + t[n * 3 + a]) * r;
			}
			return e;
		}(this._target, e), this.onChange(), this;
	}
	fromEuler(e, t) {
		return ne(this._target, e, e.order), t || this.onChange(), this;
	}
	fromAxisAngle(e, t) {
		return function(e, t, n) {
			n *= .5;
			let r = Math.sin(n);
			return e[0] = r * t[0], e[1] = r * t[1], e[2] = r * t[2], e[3] = Math.cos(n), e;
		}(this._target, e, t), this.onChange(), this;
	}
	slerp(e, t) {
		return function(e, t, n, r) {
			let i = t[0], a = t[1], o = t[2], s = t[3], c = n[0], l = n[1], u = n[2], d = n[3], f, p, m, h, g;
			return (p = i * c + a * l + o * u + s * d) < 0 && (p = -p, c = -c, l = -l, u = -u, d = -d), 1 - p > 1e-6 ? (f = Math.acos(p), m = Math.sin(f), h = Math.sin((1 - r) * f) / m, g = Math.sin(r * f) / m) : (h = 1 - r, g = r), e[0] = h * i + g * c, e[1] = h * a + g * l, e[2] = h * o + g * u, e[3] = h * s + g * d, e;
		}(this._target, this._target, e, t), this.onChange(), this;
	}
	fromArray(e, t = 0) {
		return this._target[0] = e[t], this._target[1] = e[t + 1], this._target[2] = e[t + 2], this._target[3] = e[t + 3], this.onChange(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this[0], e[t + 1] = this[1], e[t + 2] = this[2], e[t + 3] = this[3], e;
	}
}, 
// node_modules/ogl/src/math/functions/Mat4Func.js
se = 1e-6;
function ce(e) {
	let t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = e[9], d = e[10], f = e[11], p = e[12], m = e[13], h = e[14], g = e[15], _ = t * o - n * a, v = t * s - r * a, y = t * c - i * a, b = n * s - r * o, x = n * c - i * o, S = r * c - i * s, C = l * m - u * p, w = l * h - d * p, T = l * g - f * p, E = u * h - d * m, D = u * g - f * m;
	return _ * (d * g - f * h) - v * D + y * E + b * T - x * w + S * C;
}
function le(e, t, n) {
	let r = t[0], i = t[1], a = t[2], o = t[3], s = t[4], c = t[5], l = t[6], u = t[7], d = t[8], f = t[9], p = t[10], m = t[11], h = t[12], g = t[13], _ = t[14], v = t[15], y = n[0], b = n[1], x = n[2], S = n[3];
	return e[0] = y * r + b * s + x * d + S * h, e[1] = y * i + b * c + x * f + S * g, e[2] = y * a + b * l + x * p + S * _, e[3] = y * o + b * u + x * m + S * v, y = n[4], b = n[5], x = n[6], S = n[7], e[4] = y * r + b * s + x * d + S * h, e[5] = y * i + b * c + x * f + S * g, e[6] = y * a + b * l + x * p + S * _, e[7] = y * o + b * u + x * m + S * v, y = n[8], b = n[9], x = n[10], S = n[11], e[8] = y * r + b * s + x * d + S * h, e[9] = y * i + b * c + x * f + S * g, e[10] = y * a + b * l + x * p + S * _, e[11] = y * o + b * u + x * m + S * v, y = n[12], b = n[13], x = n[14], S = n[15], e[12] = y * r + b * s + x * d + S * h, e[13] = y * i + b * c + x * f + S * g, e[14] = y * a + b * l + x * p + S * _, e[15] = y * o + b * u + x * m + S * v, e;
}
function ue(e, t) {
	let n = t[0], r = t[1], i = t[2], a = t[4], o = t[5], s = t[6], c = t[8], l = t[9], u = t[10];
	return e[0] = Math.hypot(n, r, i), e[1] = Math.hypot(a, o, s), e[2] = Math.hypot(c, l, u), e;
}
var de = (function() {
	let e = [
		1,
		1,
		1
	];
	return function(t, n) {
		let r = e;
		ue(r, n);
		let i = 1 / r[0], a = 1 / r[1], o = 1 / r[2], s = n[0] * i, c = n[1] * a, l = n[2] * o, u = n[4] * i, d = n[5] * a, f = n[6] * o, p = n[8] * i, m = n[9] * a, h = n[10] * o, g = s + d + h, _ = 0;
		return g > 0 ? (_ = Math.sqrt(g + 1) * 2, t[3] = .25 * _, t[0] = (f - m) / _, t[1] = (p - l) / _, t[2] = (c - u) / _) : s > d && s > h ? (_ = Math.sqrt(1 + s - d - h) * 2, t[3] = (f - m) / _, t[0] = .25 * _, t[1] = (c + u) / _, t[2] = (p + l) / _) : d > h ? (_ = Math.sqrt(1 + d - s - h) * 2, t[3] = (p - l) / _, t[0] = (c + u) / _, t[1] = .25 * _, t[2] = (f + m) / _) : (_ = Math.sqrt(1 + h - s - d) * 2, t[3] = (c - u) / _, t[0] = (p + l) / _, t[1] = (f + m) / _, t[2] = .25 * _), t;
	};
})();
function fe(e, t, n) {
	return e[0] = t[0] + n[0], e[1] = t[1] + n[1], e[2] = t[2] + n[2], e[3] = t[3] + n[3], e[4] = t[4] + n[4], e[5] = t[5] + n[5], e[6] = t[6] + n[6], e[7] = t[7] + n[7], e[8] = t[8] + n[8], e[9] = t[9] + n[9], e[10] = t[10] + n[10], e[11] = t[11] + n[11], e[12] = t[12] + n[12], e[13] = t[13] + n[13], e[14] = t[14] + n[14], e[15] = t[15] + n[15], e;
}
function pe(e, t, n) {
	return e[0] = t[0] - n[0], e[1] = t[1] - n[1], e[2] = t[2] - n[2], e[3] = t[3] - n[3], e[4] = t[4] - n[4], e[5] = t[5] - n[5], e[6] = t[6] - n[6], e[7] = t[7] - n[7], e[8] = t[8] - n[8], e[9] = t[9] - n[9], e[10] = t[10] - n[10], e[11] = t[11] - n[11], e[12] = t[12] - n[12], e[13] = t[13] - n[13], e[14] = t[14] - n[14], e[15] = t[15] - n[15], e;
}
// node_modules/ogl/src/math/Mat4.js
var me = class extends Array {
	constructor(e = 1, t = 0, n = 0, r = 0, i = 0, a = 1, o = 0, s = 0, c = 0, l = 0, u = 1, d = 0, f = 0, p = 0, m = 0, h = 1) {
		return super(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h), this;
	}
	get x() {
		return this[12];
	}
	get y() {
		return this[13];
	}
	get z() {
		return this[14];
	}
	get w() {
		return this[15];
	}
	set x(e) {
		this[12] = e;
	}
	set y(e) {
		this[13] = e;
	}
	set z(e) {
		this[14] = e;
	}
	set w(e) {
		this[15] = e;
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		return e.length ? this.copy(e) : (function(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g) {
			return e[0] = t, e[1] = n, e[2] = r, e[3] = i, e[4] = a, e[5] = o, e[6] = s, e[7] = c, e[8] = l, e[9] = u, e[10] = d, e[11] = f, e[12] = p, e[13] = m, e[14] = h, e[15] = g, e;
		}(this, e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h), this);
	}
	translate(e, t = this) {
		return function(e, t, n) {
			let r = n[0], i = n[1], a = n[2], o, s, c, l, u, d, f, p, m, h, g, _;
			return t === e ? (e[12] = t[0] * r + t[4] * i + t[8] * a + t[12], e[13] = t[1] * r + t[5] * i + t[9] * a + t[13], e[14] = t[2] * r + t[6] * i + t[10] * a + t[14], e[15] = t[3] * r + t[7] * i + t[11] * a + t[15]) : (o = t[0], s = t[1], c = t[2], l = t[3], u = t[4], d = t[5], f = t[6], p = t[7], m = t[8], h = t[9], g = t[10], _ = t[11], e[0] = o, e[1] = s, e[2] = c, e[3] = l, e[4] = u, e[5] = d, e[6] = f, e[7] = p, e[8] = m, e[9] = h, e[10] = g, e[11] = _, e[12] = o * r + u * i + m * a + t[12], e[13] = s * r + d * i + h * a + t[13], e[14] = c * r + f * i + g * a + t[14], e[15] = l * r + p * i + _ * a + t[15]), e;
		}(this, t, e), this;
	}
	rotate(e, t, n = this) {
		return function(e, t, n, r) {
			let i = r[0], a = r[1], o = r[2], s = Math.hypot(i, a, o), c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j;
			return Math.abs(s) < se ? null : (s = 1 / s, i *= s, a *= s, o *= s, c = Math.sin(n), l = Math.cos(n), u = 1 - l, d = t[0], f = t[1], p = t[2], m = t[3], h = t[4], g = t[5], _ = t[6], v = t[7], y = t[8], b = t[9], x = t[10], S = t[11], C = i * i * u + l, w = a * i * u + o * c, T = o * i * u - a * c, E = i * a * u - o * c, D = a * a * u + l, O = o * a * u + i * c, k = i * o * u + a * c, A = a * o * u - i * c, j = o * o * u + l, e[0] = d * C + h * w + y * T, e[1] = f * C + g * w + b * T, e[2] = p * C + _ * w + x * T, e[3] = m * C + v * w + S * T, e[4] = d * E + h * D + y * O, e[5] = f * E + g * D + b * O, e[6] = p * E + _ * D + x * O, e[7] = m * E + v * D + S * O, e[8] = d * k + h * A + y * j, e[9] = f * k + g * A + b * j, e[10] = p * k + _ * A + x * j, e[11] = m * k + v * A + S * j, t !== e && (e[12] = t[12], e[13] = t[13], e[14] = t[14], e[15] = t[15]), e);
		}(this, n, e, t), this;
	}
	scale(e, t = this) {
		return function(e, t, n) {
			let r = n[0], i = n[1], a = n[2];
			return e[0] = t[0] * r, e[1] = t[1] * r, e[2] = t[2] * r, e[3] = t[3] * r, e[4] = t[4] * i, e[5] = t[5] * i, e[6] = t[6] * i, e[7] = t[7] * i, e[8] = t[8] * a, e[9] = t[9] * a, e[10] = t[10] * a, e[11] = t[11] * a, e[12] = t[12], e[13] = t[13], e[14] = t[14], e[15] = t[15], e;
		}(this, t, typeof e == "number" ? [
			e,
			e,
			e
		] : e), this;
	}
	add(e, t) {
		return t ? fe(this, e, t) : fe(this, this, e), this;
	}
	sub(e, t) {
		return t ? pe(this, e, t) : pe(this, this, e), this;
	}
	multiply(e, t) {
		return e.length ? t ? le(this, e, t) : le(this, this, e) : function(e, t, n) {
			return e[0] = t[0] * n, e[1] = t[1] * n, e[2] = t[2] * n, e[3] = t[3] * n, e[4] = t[4] * n, e[5] = t[5] * n, e[6] = t[6] * n, e[7] = t[7] * n, e[8] = t[8] * n, e[9] = t[9] * n, e[10] = t[10] * n, e[11] = t[11] * n, e[12] = t[12] * n, e[13] = t[13] * n, e[14] = t[14] * n, e[15] = t[15] * n, e;
		}(this, this, e), this;
	}
	identity() {
		var e = this;
		return e[0] = 1, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, e[5] = 1, e[6] = 0, e[7] = 0, e[8] = 0, e[9] = 0, e[10] = 1, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
	}
	copy(e) {
		return function(e, t) {
			return e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[3], e[4] = t[4], e[5] = t[5], e[6] = t[6], e[7] = t[7], e[8] = t[8], e[9] = t[9], e[10] = t[10], e[11] = t[11], e[12] = t[12], e[13] = t[13], e[14] = t[14], e[15] = t[15], e;
		}(this, e), this;
	}
	fromPerspective({ fov: e, aspect: t, near: n, far: r } = {}) {
		return function(e, t, n, r, i) {
			let a = 1 / Math.tan(t / 2), o = 1 / (r - i);
			return e[0] = a / n, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, e[5] = a, e[6] = 0, e[7] = 0, e[8] = 0, e[9] = 0, e[10] = (i + r) * o, e[11] = -1, e[12] = 0, e[13] = 0, e[14] = 2 * i * r * o, e[15] = 0, e;
		}(this, e, t, n, r), this;
	}
	fromOrthogonal({ left: e, right: t, bottom: n, top: r, near: i, far: a }) {
		return function(e, t, n, r, i, a, o) {
			let s = 1 / (t - n), c = 1 / (r - i), l = 1 / (a - o);
			return e[0] = -2 * s, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, e[5] = -2 * c, e[6] = 0, e[7] = 0, e[8] = 0, e[9] = 0, e[10] = 2 * l, e[11] = 0, e[12] = (t + n) * s, e[13] = (i + r) * c, e[14] = (o + a) * l, e[15] = 1, e;
		}(this, e, t, n, r, i, a), this;
	}
	fromQuaternion(e) {
		return function(e, t) {
			let n = t[0], r = t[1], i = t[2], a = t[3], o = n + n, s = r + r, c = i + i, l = n * o, u = r * o, d = r * s, f = i * o, p = i * s, m = i * c, h = a * o, g = a * s, _ = a * c;
			return e[0] = 1 - d - m, e[1] = u + _, e[2] = f - g, e[3] = 0, e[4] = u - _, e[5] = 1 - l - m, e[6] = p + h, e[7] = 0, e[8] = f + g, e[9] = p - h, e[10] = 1 - l - d, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, e;
		}(this, e), this;
	}
	setPosition(e) {
		return this.x = e[0], this.y = e[1], this.z = e[2], this;
	}
	inverse(e = this) {
		return function(e, t) {
			let n = t[0], r = t[1], i = t[2], a = t[3], o = t[4], s = t[5], c = t[6], l = t[7], u = t[8], d = t[9], f = t[10], p = t[11], m = t[12], h = t[13], g = t[14], _ = t[15], v = n * s - r * o, y = n * c - i * o, b = n * l - a * o, x = r * c - i * s, S = r * l - a * s, C = i * l - a * c, w = u * h - d * m, T = u * g - f * m, E = u * _ - p * m, D = d * g - f * h, O = d * _ - p * h, k = f * _ - p * g, A = v * k - y * O + b * D + x * E - S * T + C * w;
			return A ? (A = 1 / A, e[0] = (s * k - c * O + l * D) * A, e[1] = (i * O - r * k - a * D) * A, e[2] = (h * C - g * S + _ * x) * A, e[3] = (f * S - d * C - p * x) * A, e[4] = (c * E - o * k - l * T) * A, e[5] = (n * k - i * E + a * T) * A, e[6] = (g * b - m * C - _ * y) * A, e[7] = (u * C - f * b + p * y) * A, e[8] = (o * O - s * E + l * w) * A, e[9] = (r * E - n * O - a * w) * A, e[10] = (m * S - h * b + _ * v) * A, e[11] = (d * b - u * S - p * v) * A, e[12] = (s * T - o * D - c * w) * A, e[13] = (n * D - r * T + i * w) * A, e[14] = (h * y - m * x - g * v) * A, e[15] = (u * x - d * y + f * v) * A, e) : null;
		}(this, e), this;
	}
	compose(e, t, n) {
		return function(e, t, n, r) {
			let i = t[0], a = t[1], o = t[2], s = t[3], c = i + i, l = a + a, u = o + o, d = i * c, f = i * l, p = i * u, m = a * l, h = a * u, g = o * u, _ = s * c, v = s * l, y = s * u, b = r[0], x = r[1], S = r[2];
			return e[0] = (1 - (m + g)) * b, e[1] = (f + y) * b, e[2] = (p - v) * b, e[3] = 0, e[4] = (f - y) * x, e[5] = (1 - (d + g)) * x, e[6] = (h + _) * x, e[7] = 0, e[8] = (p + v) * S, e[9] = (h - _) * S, e[10] = (1 - (d + m)) * S, e[11] = 0, e[12] = n[0], e[13] = n[1], e[14] = n[2], e[15] = 1, e;
		}(this, e, t, n), this;
	}
	decompose(e, t, n) {
		return function(e, t, n, r) {
			let i = c([
				e[0],
				e[1],
				e[2]
			]), a = c([
				e[4],
				e[5],
				e[6]
			]), o = c([
				e[8],
				e[9],
				e[10]
			]);
			ce(e) < 0 && (i = -i), n[0] = e[12], n[1] = e[13], n[2] = e[14];
			let s = e.slice(), l = 1 / i, u = 1 / a, d = 1 / o;
			s[0] *= l, s[1] *= l, s[2] *= l, s[4] *= u, s[5] *= u, s[6] *= u, s[8] *= d, s[9] *= d, s[10] *= d, de(t, s), r[0] = i, r[1] = a, r[2] = o;
		}(this, e, t, n), this;
	}
	getRotation(e) {
		return de(e, this), this;
	}
	getTranslation(e) {
		return function(e, t) {
			return e[0] = t[12], e[1] = t[13], e[2] = t[14], e;
		}(e, this), this;
	}
	getScaling(e) {
		return ue(e, this), this;
	}
	getMaxScaleOnAxis() {
		return function(e) {
			let t = e[0], n = e[1], r = e[2], i = e[4], a = e[5], o = e[6], s = e[8], c = e[9], l = e[10], u = t * t + n * n + r * r, d = i * i + a * a + o * o, f = s * s + c * c + l * l;
			return Math.sqrt(Math.max(u, d, f));
		}(this);
	}
	lookAt(e, t, n) {
		return function(e, t, n, r) {
			let i = t[0], a = t[1], o = t[2], s = r[0], c = r[1], l = r[2], u = i - n[0], d = a - n[1], f = o - n[2], p = u * u + d * d + f * f;
			p === 0 ? f = 1 : (p = 1 / Math.sqrt(p), u *= p, d *= p, f *= p);
			let m = c * f - l * d, h = l * u - s * f, g = s * d - c * u;
			return (p = m * m + h * h + g * g) === 0 && (l ? s += 1e-6 : c ? l += 1e-6 : c += 1e-6, m = c * f - l * d, h = l * u - s * f, g = s * d - c * u, p = m * m + h * h + g * g), p = 1 / Math.sqrt(p), m *= p, h *= p, g *= p, e[0] = m, e[1] = h, e[2] = g, e[3] = 0, e[4] = d * g - f * h, e[5] = f * m - u * g, e[6] = u * h - d * m, e[7] = 0, e[8] = u, e[9] = d, e[10] = f, e[11] = 0, e[12] = i, e[13] = a, e[14] = o, e[15] = 1, e;
		}(this, e, t, n), this;
	}
	determinant() {
		return ce(this);
	}
	fromArray(e, t = 0) {
		return this[0] = e[t], this[1] = e[t + 1], this[2] = e[t + 2], this[3] = e[t + 3], this[4] = e[t + 4], this[5] = e[t + 5], this[6] = e[t + 6], this[7] = e[t + 7], this[8] = e[t + 8], this[9] = e[t + 9], this[10] = e[t + 10], this[11] = e[t + 11], this[12] = e[t + 12], this[13] = e[t + 13], this[14] = e[t + 14], this[15] = e[t + 15], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this[0], e[t + 1] = this[1], e[t + 2] = this[2], e[t + 3] = this[3], e[t + 4] = this[4], e[t + 5] = this[5], e[t + 6] = this[6], e[t + 7] = this[7], e[t + 8] = this[8], e[t + 9] = this[9], e[t + 10] = this[10], e[t + 11] = this[11], e[t + 12] = this[12], e[t + 13] = this[13], e[t + 14] = this[14], e[t + 15] = this[15], e;
	}
};
// node_modules/ogl/src/math/functions/EulerFunc.js
function he(e, t, n = "YXZ") {
	return n === "XYZ" ? (e[1] = Math.asin(Math.min(Math.max(t[8], -1), 1)), Math.abs(t[8]) < .99999 ? (e[0] = Math.atan2(-t[9], t[10]), e[2] = Math.atan2(-t[4], t[0])) : (e[0] = Math.atan2(t[6], t[5]), e[2] = 0)) : n === "YXZ" ? (e[0] = Math.asin(-Math.min(Math.max(t[9], -1), 1)), Math.abs(t[9]) < .99999 ? (e[1] = Math.atan2(t[8], t[10]), e[2] = Math.atan2(t[1], t[5])) : (e[1] = Math.atan2(-t[2], t[0]), e[2] = 0)) : n === "ZXY" ? (e[0] = Math.asin(Math.min(Math.max(t[6], -1), 1)), Math.abs(t[6]) < .99999 ? (e[1] = Math.atan2(-t[2], t[10]), e[2] = Math.atan2(-t[4], t[5])) : (e[1] = 0, e[2] = Math.atan2(t[1], t[0]))) : n === "ZYX" ? (e[1] = Math.asin(-Math.min(Math.max(t[2], -1), 1)), Math.abs(t[2]) < .99999 ? (e[0] = Math.atan2(t[6], t[10]), e[2] = Math.atan2(t[1], t[0])) : (e[0] = 0, e[2] = Math.atan2(-t[4], t[5]))) : n === "YZX" ? (e[2] = Math.asin(Math.min(Math.max(t[1], -1), 1)), Math.abs(t[1]) < .99999 ? (e[0] = Math.atan2(-t[9], t[5]), e[1] = Math.atan2(-t[2], t[0])) : (e[0] = 0, e[1] = Math.atan2(t[8], t[10]))) : n === "XZY" && (e[2] = Math.asin(-Math.min(Math.max(t[4], -1), 1)), Math.abs(t[4]) < .99999 ? (e[0] = Math.atan2(t[6], t[5]), e[1] = Math.atan2(t[8], t[0])) : (e[0] = Math.atan2(-t[9], t[10]), e[1] = 0)), e;
}
// node_modules/ogl/src/math/Euler.js
var ge = /* @__PURE__ */ new me(), _e = class extends Array {
	constructor(e = 0, t = e, n = e, r = "YXZ") {
		super(e, t, n), this.order = r, this.onChange = () => {}, this._target = this;
		let i = [
			"0",
			"1",
			"2"
		];
		return new Proxy(this, { set(e, t) {
			let n = Reflect.set(...arguments);
			return n && i.includes(t) && e.onChange(), n;
		} });
	}
	get x() {
		return this[0];
	}
	get y() {
		return this[1];
	}
	get z() {
		return this[2];
	}
	set x(e) {
		this._target[0] = e, this.onChange();
	}
	set y(e) {
		this._target[1] = e, this.onChange();
	}
	set z(e) {
		this._target[2] = e, this.onChange();
	}
	set(e, t = e, n = e) {
		return e.length ? this.copy(e) : (this._target[0] = e, this._target[1] = t, this._target[2] = n, this.onChange(), this);
	}
	copy(e) {
		return this._target[0] = e[0], this._target[1] = e[1], this._target[2] = e[2], this.onChange(), this;
	}
	reorder(e) {
		return this._target.order = e, this.onChange(), this;
	}
	fromRotationMatrix(e, t = this.order) {
		return he(this._target, e, t), this.onChange(), this;
	}
	fromQuaternion(e, t = this.order, n) {
		return ge.fromQuaternion(e), this._target.fromRotationMatrix(ge, t), n || this.onChange(), this;
	}
	fromArray(e, t = 0) {
		return this._target[0] = e[t], this._target[1] = e[t + 1], this._target[2] = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this[0], e[t + 1] = this[1], e[t + 2] = this[2], e;
	}
}, 
// node_modules/ogl/src/core/Transform.js
et = class {
	constructor() {
		this.parent = null, this.children = [], this.visible = !0, this.matrix = new me(), this.worldMatrix = new me(), this.matrixAutoUpdate = !0, this.worldMatrixNeedsUpdate = !1, this.position = new v(), this.quaternion = new oe(), this.scale = new v(1), this.rotation = new _e(), this.up = new v(0, 1, 0), this.rotation._target.onChange = () => this.quaternion.fromEuler(this.rotation, !0), this.quaternion._target.onChange = () => this.rotation.fromQuaternion(this.quaternion, void 0, !0);
	}
	setParent(e, t = !0) {
		this.parent && e !== this.parent && this.parent.removeChild(this, !1), this.parent = e, t && e && e.addChild(this, !1);
	}
	addChild(e, t = !0) {
		~this.children.indexOf(e) || this.children.push(e), t && e.setParent(this, !1);
	}
	removeChild(e, t = !0) {
		~this.children.indexOf(e) && this.children.splice(this.children.indexOf(e), 1), t && e.setParent(null, !1);
	}
	updateMatrixWorld(e) {
		this.matrixAutoUpdate && this.updateMatrix(), (this.worldMatrixNeedsUpdate || e) && (this.parent === null ? this.worldMatrix.copy(this.matrix) : this.worldMatrix.multiply(this.parent.worldMatrix, this.matrix), this.worldMatrixNeedsUpdate = !1, e = !0);
		for (let t = 0, n = this.children.length; t < n; t++) this.children[t].updateMatrixWorld(e);
	}
	updateMatrix() {
		this.matrix.compose(this.quaternion, this.position, this.scale), this.worldMatrixNeedsUpdate = !0;
	}
	traverse(e) {
		if (!e(this)) for (let t = 0, n = this.children.length; t < n; t++) this.children[t].traverse(e);
	}
	decompose() {
		this.matrix.decompose(this.quaternion._target, this.position, this.scale), this.rotation.fromQuaternion(this.quaternion);
	}
	lookAt(e, t = !1) {
		t ? this.matrix.lookAt(this.position, e, this.up) : this.matrix.lookAt(e, this.position, this.up), this.matrix.getRotation(this.quaternion._target), this.rotation.fromQuaternion(this.quaternion);
	}
};
function tt(e, t, n) {
	let r = t[0], i = t[1], a = t[2], o = t[3], s = t[4], c = t[5], l = t[6], u = t[7], d = t[8], f = n[0], p = n[1], m = n[2], h = n[3], g = n[4], _ = n[5], v = n[6], y = n[7], b = n[8];
	return e[0] = f * r + p * o + m * l, e[1] = f * i + p * s + m * u, e[2] = f * a + p * c + m * d, e[3] = h * r + g * o + _ * l, e[4] = h * i + g * s + _ * u, e[5] = h * a + g * c + _ * d, e[6] = v * r + y * o + b * l, e[7] = v * i + y * s + b * u, e[8] = v * a + y * c + b * d, e;
}
// node_modules/ogl/src/math/Mat3.js
var nt = class extends Array {
	constructor(e = 1, t = 0, n = 0, r = 0, i = 1, a = 0, o = 0, s = 0, c = 1) {
		return super(e, t, n, r, i, a, o, s, c), this;
	}
	set(e, t, n, r, i, a, o, s, c) {
		return e.length ? this.copy(e) : (function(e, t, n, r, i, a, o, s, c, l) {
			return e[0] = t, e[1] = n, e[2] = r, e[3] = i, e[4] = a, e[5] = o, e[6] = s, e[7] = c, e[8] = l, e;
		}(this, e, t, n, r, i, a, o, s, c), this);
	}
	translate(e, t = this) {
		return function(e, t, n) {
			let r = t[0], i = t[1], a = t[2], o = t[3], s = t[4], c = t[5], l = t[6], u = t[7], d = t[8], f = n[0], p = n[1];
			return e[0] = r, e[1] = i, e[2] = a, e[3] = o, e[4] = s, e[5] = c, e[6] = f * r + p * o + l, e[7] = f * i + p * s + u, e[8] = f * a + p * c + d, e;
		}(this, t, e), this;
	}
	rotate(e, t = this) {
		return function(e, t, n) {
			let r = t[0], i = t[1], a = t[2], o = t[3], s = t[4], c = t[5], l = t[6], u = t[7], d = t[8], f = Math.sin(n), p = Math.cos(n);
			return e[0] = p * r + f * o, e[1] = p * i + f * s, e[2] = p * a + f * c, e[3] = p * o - f * r, e[4] = p * s - f * i, e[5] = p * c - f * a, e[6] = l, e[7] = u, e[8] = d, e;
		}(this, t, e), this;
	}
	scale(e, t = this) {
		return function(e, t, n) {
			let r = n[0], i = n[1];
			return e[0] = r * t[0], e[1] = r * t[1], e[2] = r * t[2], e[3] = i * t[3], e[4] = i * t[4], e[5] = i * t[5], e[6] = t[6], e[7] = t[7], e[8] = t[8], e;
		}(this, t, e), this;
	}
	multiply(e, t) {
		return t ? tt(this, e, t) : tt(this, this, e), this;
	}
	identity() {
		var e = this;
		return e[0] = 1, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 1, e[5] = 0, e[6] = 0, e[7] = 0, e[8] = 1, this;
	}
	copy(e) {
		return function(e, t) {
			return e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[3], e[4] = t[4], e[5] = t[5], e[6] = t[6], e[7] = t[7], e[8] = t[8], e;
		}(this, e), this;
	}
	fromMatrix4(e) {
		return (
		// node_modules/ogl/src/math/functions/Mat3Func.js
		function(e, t) {
			return e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[4], e[4] = t[5], e[5] = t[6], e[6] = t[8], e[7] = t[9], e[8] = t[10], e;
		})(this, e), this;
	}
	fromQuaternion(e) {
		return function(e, t) {
			let n = t[0], r = t[1], i = t[2], a = t[3], o = n + n, s = r + r, c = i + i, l = n * o, u = r * o, d = r * s, f = i * o, p = i * s, m = i * c, h = a * o, g = a * s, _ = a * c;
			return e[0] = 1 - d - m, e[3] = u - _, e[6] = f + g, e[1] = u + _, e[4] = 1 - l - m, e[7] = p - h, e[2] = f - g, e[5] = p + h, e[8] = 1 - l - d, e;
		}(this, e), this;
	}
	fromBasis(e, t, n) {
		return this.set(e[0], e[1], e[2], t[0], t[1], t[2], n[0], n[1], n[2]), this;
	}
	inverse(e = this) {
		return function(e, t) {
			let n = t[0], r = t[1], i = t[2], a = t[3], o = t[4], s = t[5], c = t[6], l = t[7], u = t[8], d = u * o - s * l, f = -u * a + s * c, p = l * a - o * c, m = n * d + r * f + i * p;
			return m ? (m = 1 / m, e[0] = d * m, e[1] = (-u * r + i * l) * m, e[2] = (s * r - i * o) * m, e[3] = f * m, e[4] = (u * n - i * c) * m, e[5] = (-s * n + i * a) * m, e[6] = p * m, e[7] = (-l * n + r * c) * m, e[8] = (o * n - r * a) * m, e) : null;
		}(this, e), this;
	}
	getNormalMatrix(e) {
		return function(e, t) {
			let n = t[0], r = t[1], i = t[2], a = t[3], o = t[4], s = t[5], c = t[6], l = t[7], u = t[8], d = t[9], f = t[10], p = t[11], m = t[12], h = t[13], g = t[14], _ = t[15], v = n * s - r * o, y = n * c - i * o, b = n * l - a * o, x = r * c - i * s, S = r * l - a * s, C = i * l - a * c, w = u * h - d * m, T = u * g - f * m, E = u * _ - p * m, D = d * g - f * h, O = d * _ - p * h, k = f * _ - p * g, A = v * k - y * O + b * D + x * E - S * T + C * w;
			return A ? (A = 1 / A, e[0] = (s * k - c * O + l * D) * A, e[1] = (c * E - o * k - l * T) * A, e[2] = (o * O - s * E + l * w) * A, e[3] = (i * O - r * k - a * D) * A, e[4] = (n * k - i * E + a * T) * A, e[5] = (r * E - n * O - a * w) * A, e[6] = (h * C - g * S + _ * x) * A, e[7] = (g * b - m * C - _ * y) * A, e[8] = (m * S - h * b + _ * v) * A, e) : null;
		}(this, e), this;
	}
}, 
// node_modules/ogl/src/core/Mesh.js
rt = 0, it = class extends et {
	constructor(e, { geometry: t, program: n, mode: r = e.TRIANGLES, frustumCulled: i = !0, renderOrder: a = 0 } = {}) {
		super(), e.canvas, this.gl = e, this.id = rt++, this.geometry = t, this.program = n, this.mode = r, this.frustumCulled = i, this.renderOrder = a, this.modelViewMatrix = new me(), this.normalMatrix = new nt(), this.beforeRenderCallbacks = [], this.afterRenderCallbacks = [];
	}
	onBeforeRender(e) {
		return this.beforeRenderCallbacks.push(e), this;
	}
	onAfterRender(e) {
		return this.afterRenderCallbacks.push(e), this;
	}
	draw({ camera: e } = {}) {
		e && (this.program.uniforms.modelMatrix || Object.assign(this.program.uniforms, {
			modelMatrix: { value: null },
			viewMatrix: { value: null },
			modelViewMatrix: { value: null },
			normalMatrix: { value: null },
			projectionMatrix: { value: null },
			cameraPosition: { value: null }
		}), this.program.uniforms.projectionMatrix.value = e.projectionMatrix, this.program.uniforms.cameraPosition.value = e.worldPosition, this.program.uniforms.viewMatrix.value = e.viewMatrix, this.modelViewMatrix.multiply(e.viewMatrix, this.worldMatrix), this.normalMatrix.getNormalMatrix(this.modelViewMatrix), this.program.uniforms.modelMatrix.value = this.worldMatrix, this.program.uniforms.modelViewMatrix.value = this.modelViewMatrix, this.program.uniforms.normalMatrix.value = this.normalMatrix), this.beforeRenderCallbacks.forEach((t) => t && t({
			mesh: this,
			camera: e
		}));
		let t = this.program.cullFace && this.worldMatrix.determinant() < 0;
		this.program.use({ flipFaces: t }), this.geometry.draw({
			mode: this.mode,
			program: this.program
		}), this.afterRenderCallbacks.forEach((t) => t && t({
			mesh: this,
			camera: e
		}));
	}
}, 
// node_modules/ogl/src/extras/Triangle.js
at = class extends C {
	constructor(e, { attributes: t = {} } = {}) {
		Object.assign(t, {
			position: {
				size: 2,
				data: new Float32Array([
					-1,
					-1,
					3,
					-1,
					-1,
					3
				])
			},
			uv: {
				size: 2,
				data: new Float32Array([
					0,
					0,
					2,
					0,
					0,
					2
				])
			}
		}), super(e, t);
	}
}, 
// node_modules/react/cjs/react-jsx-runtime.production.min.js
ot = /* @__PURE__ */ e(((e) => {
	var t = st(), n = Symbol.for("react.element"), r = Object.prototype.hasOwnProperty, i = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = {
		key: !0,
		ref: !0,
		__self: !0,
		__source: !0
	};
	function o(e, t, o) {
		var s, c = {}, l = null, u = null;
		for (s in o !== void 0 && (l = "" + o), t.key !== void 0 && (l = "" + t.key), t.ref !== void 0 && (u = t.ref), t) r.call(t, s) && !a.hasOwnProperty(s) && (c[s] = t[s]);
		if (e && e.defaultProps) for (s in t = e.defaultProps) c[s] === void 0 && (c[s] = t[s]);
		return {
			$$typeof: n,
			type: e,
			key: l,
			ref: u,
			props: c,
			_owner: i.current
		};
	}
	e.jsx = o, e.jsxs = o;
})), 
// node_modules/react/jsx-runtime.js
n = /* @__PURE__ */ e(((e, t) => {
	t.exports = ot();
})), 
// src/LightRays.tsx
ct = t(), N = st(), P = n(), lt = "#ffffff", ut = (e) => {
	let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
	return t ? [
		Number.parseInt(t[1], 16) / 255,
		Number.parseInt(t[2], 16) / 255,
		Number.parseInt(t[3], 16) / 255
	] : [
		1,
		1,
		1
	];
}, dt = (e, t, n) => {
	switch (e) {
		case "top-left": return {
			anchor: [0, -.2 * n],
			dir: [.7, .7]
		};
		case "top-right": return {
			anchor: [t, -.2 * n],
			dir: [-.7, .7]
		};
		case "left": return {
			anchor: [-.2 * t, .5 * n],
			dir: [1, 0]
		};
		case "right": return {
			anchor: [1.2 * t, .5 * n],
			dir: [-1, 0]
		};
		case "bottom-left": return {
			anchor: [0, 1.2 * n],
			dir: [.7, -.7]
		};
		case "bottom-center": return {
			anchor: [.5 * t, 1.2 * n],
			dir: [0, -1]
		};
		case "bottom-right": return {
			anchor: [t, 1.2 * n],
			dir: [-.7, -.7]
		};
		default: return {
			anchor: [.5 * t, -.2 * n],
			dir: [0, 1]
		};
	}
};
function ft({ raysOrigin: e = "top-center", raysColor: t = lt, raysSpeed: n = .55, lightSpread: r = .9, rayLength: i = 1.5, pulsating: a = !0, fadeDistance: o = 1.1, saturation: s = 1, followMouse: c = !0, mouseInfluence: l = .16, noiseAmount: u = .012, distortion: d = .035, className: f = "" }) {
	let p = N.useRef(null), m = N.useRef(null), h = N.useRef(null), g = N.useRef({
		x: .5,
		y: .5
	}), _ = N.useRef({
		x: .5,
		y: .5
	}), v = N.useRef(null), y = N.useRef(null), b = N.useRef(null), x = N.useRef(null), [S, C] = N.useState(!1);
	return N.useEffect(() => {
		let e = p.current;
		if (e) return x.current = new IntersectionObserver(([e]) => C(e.isIntersecting), { threshold: .1 }), x.current.observe(e), () => {
			x.current?.disconnect(), x.current = null;
		};
	}, []), N.useEffect(() => {
		if (!S || !p.current) return;
		let f = !1;
		return b.current?.(), b.current = null, (async () => {
			if (await new Promise((e) => window.setTimeout(e, 10)), f || !p.current) return;
			let x;
			try {
				x = new ee({
					dpr: Math.min(window.devicePixelRatio || 1, 2),
					alpha: !0
				});
			} catch {
				return;
			}
			h.current = x;
			let S = x.gl;
			for (S.canvas.style.width = "100%", S.canvas.style.height = "100%", S.canvas.style.display = "block", S.canvas.style.position = "absolute", S.canvas.style.inset = "0"; p.current.firstChild;) p.current.removeChild(p.current.firstChild);
			p.current.appendChild(S.canvas);
			let C = {
				iTime: { value: 0 },
				iResolution: { value: [1, 1] },
				rayPos: { value: [0, 0] },
				rayDir: { value: [0, 1] },
				raysColor: { value: ut(t) },
				raysSpeed: { value: n },
				lightSpread: { value: r },
				rayLength: { value: i },
				pulsating: { value: +!!a },
				fadeDistance: { value: o },
				saturation: { value: s },
				mousePos: { value: [.5, .5] },
				mouseInfluence: { value: l },
				noiseAmount: { value: u },
				distortion: { value: d }
			};
			m.current = C;
			let w = new it(S, {
				geometry: new at(S),
				program: new E(S, {
					vertex: "\n        attribute vec2 position;\n        varying vec2 vUv;\n        void main() {\n          vUv = position * 0.5 + 0.5;\n          gl_Position = vec4(position, 0.0, 1.0);\n        }\n      ",
					fragment: "\n        precision highp float;\n        uniform float iTime;\n        uniform vec2 iResolution;\n        uniform vec2 rayPos;\n        uniform vec2 rayDir;\n        uniform vec3 raysColor;\n        uniform float raysSpeed;\n        uniform float lightSpread;\n        uniform float rayLength;\n        uniform float pulsating;\n        uniform float fadeDistance;\n        uniform float saturation;\n        uniform vec2 mousePos;\n        uniform float mouseInfluence;\n        uniform float noiseAmount;\n        uniform float distortion;\n        varying vec2 vUv;\n\n        float noise(vec2 st) {\n          return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);\n        }\n\n        float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord,\n                          float seedA, float seedB, float speed) {\n          vec2 sourceToCoord = coord - raySource;\n          vec2 dirNorm = normalize(sourceToCoord);\n          float cosAngle = dot(dirNorm, rayRefDirection);\n          float wave = distortion * sin(iTime * 1.5 + length(sourceToCoord) * 0.005);\n          float distortedAngle = cosAngle + wave;\n          float spreadFactor = pow(max(distortedAngle, 0.0), 1.0 / max(lightSpread, 0.001));\n          float distance = length(sourceToCoord);\n          float maxDistance = max(iResolution.x, iResolution.y) * rayLength;\n          float lengthFalloff = clamp((maxDistance - distance) / maxDistance, 0.0, 1.0);\n          float fadeFactor = max(fadeDistance * max(iResolution.x, iResolution.y), 1.0);\n          float fadeFalloff = clamp((fadeFactor - distance) / fadeFactor, 0.0, 1.0);\n          float pulse = pulsating > 0.5 ? (0.85 + 0.15 * sin(iTime * speed * 4.0)) : 1.0;\n          float baseStrength = clamp(\n            (0.5 + 0.2 * sin(distortedAngle * seedA + iTime * speed)) +\n            (0.3 + 0.2 * cos(-distortedAngle * seedB + iTime * speed * 0.8)),\n            0.0, 1.0\n          );\n          return baseStrength * lengthFalloff * fadeFalloff * spreadFactor * pulse;\n        }\n\n        void main() {\n          vec2 coord = gl_FragCoord.xy;\n          vec2 finalRayDir = normalize(rayDir);\n          if (mouseInfluence > 0.0) {\n            vec2 mouseScreenPos = mousePos * iResolution.xy;\n            vec2 mouseDirection = normalize(mouseScreenPos - rayPos);\n            finalRayDir = normalize(mix(finalRayDir, mouseDirection, mouseInfluence));\n          }\n\n          float r1 = rayStrength(rayPos, finalRayDir, coord, 45.2, 31.4, 0.8 * raysSpeed);\n          float r2 = rayStrength(rayPos, finalRayDir, coord, 28.5, 19.8, 1.2 * raysSpeed);\n          float r3 = rayStrength(rayPos, finalRayDir, coord, 12.1, 56.2, 0.5 * raysSpeed);\n          float combined = (r1 * 0.4 + r2 * 0.4 + r3 * 0.2);\n          combined = pow(combined, 0.7) * 1.5;\n          vec3 finalColor = raysColor * combined;\n\n          if (noiseAmount > 0.0) {\n            float grain = noise(coord * 0.01 + iTime * 0.05);\n            finalColor *= (1.0 - noiseAmount + noiseAmount * grain);\n          }\n          if (saturation != 1.0) {\n            float gray = dot(finalColor, vec3(0.299, 0.587, 0.114));\n            finalColor = mix(vec3(gray), finalColor, saturation);\n          }\n          gl_FragColor = vec4(finalColor, combined);\n        }\n      ",
					uniforms: C,
					transparent: !0
				})
			});
			y.current = w;
			let T = () => {
				if (!p.current || !h.current) return;
				let { clientWidth: t, clientHeight: n } = p.current;
				if (t === 0 || n === 0) return;
				x.setSize(t, n);
				let r = t * x.dpr, i = n * x.dpr;
				C.iResolution.value = [r, i];
				let a = dt(e, r, i);
				C.rayPos.value = a.anchor, C.rayDir.value = a.dir;
			}, D = (e) => {
				!f && h.current && m.current && y.current && (C.iTime.value = e * .001, c && l > 0 && (_.current.x = _.current.x * .95 + g.current.x * .050000000000000044, _.current.y = _.current.y * .95 + g.current.y * .050000000000000044, C.mousePos.value = [_.current.x, 1 - _.current.y]), x.render({ scene: w }), v.current = requestAnimationFrame(D));
			};
			window.addEventListener("resize", T), T(), v.current = requestAnimationFrame(D), b.current = () => {
				v.current !== null && cancelAnimationFrame(v.current), v.current = null, window.removeEventListener("resize", T), x.gl.canvas.parentNode && x.gl.canvas.parentNode.removeChild(x.gl.canvas), h.current = null, m.current = null, y.current = null;
			};
		})(), () => {
			f = !0, b.current?.(), b.current = null;
		};
	}, [
		S,
		e,
		t,
		n,
		r,
		i,
		a,
		o,
		s,
		c,
		l,
		u,
		d
	]), N.useEffect(() => {
		if (!c) return;
		let e = (e) => {
			let t = p.current;
			if (!t) return;
			let n = t.getBoundingClientRect();
			n.width !== 0 && n.height !== 0 && (g.current = {
				x: (e.clientX - n.left) / n.width,
				y: (e.clientY - n.top) / n.height
			});
		};
		return window.addEventListener("mousemove", e), () => window.removeEventListener("mousemove", e);
	}, [c]), /* @__PURE__ */ P.jsx("div", {
		ref: p,
		className: `light-rays-root ${f}`.trim(),
		"aria-hidden": "true"
	});
}
// src/MyComponent.tsx
var pt = ({ totalScans: e, averageConfidence: t, illustrationUrl: n }) => /* @__PURE__ */ P.jsxs("section", {
	className: "ray-hero",
	"aria-label": "SmartShelf freshness intelligence",
	children: [
		/* @__PURE__ */ P.jsx(ft, {
			className: "ray-background",
			raysOrigin: "top-center",
			raysColor: "#8be7b5",
			raysSpeed: .55,
			lightSpread: .9,
			rayLength: 1.5,
			pulsating: !0,
			fadeDistance: 1.1,
			followMouse: !0,
			mouseInfluence: .16,
			noiseAmount: .012,
			distortion: .035
		}),
		/* @__PURE__ */ P.jsx("div", {
			className: "ray-hero-glow",
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ P.jsxs("div", {
			className: "ray-hero-copy",
			children: [
				/* @__PURE__ */ P.jsxs("div", {
					className: "ray-hero-topline",
					children: [/* @__PURE__ */ P.jsxs("span", {
						className: "ray-live-label",
						children: [/* @__PURE__ */ P.jsx("i", {}), "SmartShelf workspace"]
					}), /* @__PURE__ */ P.jsx("span", {
						className: "ray-context-label",
						children: "AI · Produce intelligence"
					})]
				}),
				/* @__PURE__ */ P.jsxs("h2", { children: [
					"See what’s fresh.",
					/* @__PURE__ */ P.jsx("br", {}),
					"Know what to do next."
				] }),
				/* @__PURE__ */ P.jsx("p", { children: "Assess fruit with the trained vision models, review saved scans, and explore your shelf data from one workspace." }),
				/* @__PURE__ */ P.jsxs("div", {
					className: "ray-hero-metrics",
					children: [/* @__PURE__ */ P.jsxs("div", {
						className: "ray-hero-metric",
						children: [/* @__PURE__ */ P.jsx("small", { children: "Saved scans" }), /* @__PURE__ */ P.jsx("strong", { children: e ?? "—" })]
					}), /* @__PURE__ */ P.jsxs("div", {
						className: "ray-hero-metric",
						children: [/* @__PURE__ */ P.jsx("small", { children: "Avg. freshness confidence" }), /* @__PURE__ */ P.jsx("strong", { children: t })]
					})]
				})
			]
		}),
		/* @__PURE__ */ P.jsxs("div", {
			className: "ray-hero-art",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ P.jsx("div", { className: "ray-hero-orbit" }),
				n && /* @__PURE__ */ P.jsx("img", {
					className: "ray-hero-illustration",
					src: n,
					alt: ""
				}),
				/* @__PURE__ */ P.jsxs("div", {
					className: "ray-hero-sticker",
					children: [/* @__PURE__ */ P.jsx("small", { children: "VISION SYSTEM" }), /* @__PURE__ */ P.jsxs("strong", { children: [
						"Freshness",
						/* @__PURE__ */ P.jsx("br", {}),
						"insights"
					] })]
				})
			]
		})
	]
}), 
// src/index.tsx
mt = /* @__PURE__ */ new WeakMap(), r = ({ data: e, parentElement: t }) => {
	let n = t.querySelector(".react-root");
	if (!n) throw Error("SmartShelf LightRays root element was not found.");
	let r = mt.get(t);
	return r || (r = ct.createRoot(n), mt.set(t, r)), r.render(/* @__PURE__ */ P.jsx(N.StrictMode, { children: /* @__PURE__ */ P.jsx(pt, {
		totalScans: e.totalScans,
		averageConfidence: e.averageConfidence,
		illustrationUrl: e.illustrationUrl
	}) })), () => {
		let e = mt.get(t);
		e && (e.unmount(), mt.delete(t));
	};
};
export { r as default };
