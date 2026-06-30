"use client";
import { r as __toESM } from "./chunk-CYJPkc-J.js";
import { t as require_react } from "./react.js";
import { C as classNames, S as ZIndexUtils, _ as DomHandler, b as ObjectUtils, d as ariaLabel, o as PrimeReact, s as PrimeReactContext, y as IconUtils } from "./api.esm-BBuHXoxA.js";
import { _ as useUpdateEffect, c as useMergeProps, g as useUnmountEffect, h as useTimeout, n as useHandleStyle, t as ComponentBase } from "./componentbase.esm-DVPoRFzG.js";
import { t as Ripple } from "./ripple.esm-DbyH6CW9.js";
import { t as Portal } from "./portal.esm-CPIe9xAD.js";
import { t as TimesIcon } from "./index.esm-B6NiQqXC.js";
import { a as _objectWithoutPropertiesLoose, i as _inheritsLoose, n as TransitionGroupContext_default, o as _extends$1, r as require_prop_types, t as CSSTransition } from "./csstransition.esm-Byd9iOdc.js";
import { t as CheckIcon } from "./index.esm-5yxNvf5v.js";
import { n as InfoCircleIcon, r as ExclamationTriangleIcon, t as TimesCircleIcon } from "./index.esm-oF_DYIn1.js";
//#region node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js
function _assertThisInitialized(e) {
	if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
//#endregion
//#region node_modules/react-transition-group/esm/utils/ChildMapping.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* Given `this.props.children`, return an object mapping key to child.
*
* @param {*} children `this.props.children`
* @return {object} Mapping of key to child
*/
function getChildMapping(children, mapFn) {
	var mapper = function mapper(child) {
		return mapFn && (0, import_react.isValidElement)(child) ? mapFn(child) : child;
	};
	var result = Object.create(null);
	if (children) import_react.Children.map(children, function(c) {
		return c;
	}).forEach(function(child) {
		result[child.key] = mapper(child);
	});
	return result;
}
/**
* When you're adding or removing children some may be added or removed in the
* same render pass. We want to show *both* since we want to simultaneously
* animate elements in and out. This function takes a previous set of keys
* and a new set of keys and merges them with its best guess of the correct
* ordering. In the future we may expose some of the utilities in
* ReactMultiChild to make this easy, but for now React itself does not
* directly have this concept of the union of prevChildren and nextChildren
* so we implement it here.
*
* @param {object} prev prev children as returned from
* `ReactTransitionChildMapping.getChildMapping()`.
* @param {object} next next children as returned from
* `ReactTransitionChildMapping.getChildMapping()`.
* @return {object} a key set that contains all keys in `prev` and all keys
* in `next` in a reasonable order.
*/
function mergeChildMappings(prev, next) {
	prev = prev || {};
	next = next || {};
	function getValueForKey(key) {
		return key in next ? next[key] : prev[key];
	}
	var nextKeysPending = Object.create(null);
	var pendingKeys = [];
	for (var prevKey in prev) if (prevKey in next) {
		if (pendingKeys.length) {
			nextKeysPending[prevKey] = pendingKeys;
			pendingKeys = [];
		}
	} else pendingKeys.push(prevKey);
	var i;
	var childMapping = {};
	for (var nextKey in next) {
		if (nextKeysPending[nextKey]) for (i = 0; i < nextKeysPending[nextKey].length; i++) {
			var pendingNextKey = nextKeysPending[nextKey][i];
			childMapping[nextKeysPending[nextKey][i]] = getValueForKey(pendingNextKey);
		}
		childMapping[nextKey] = getValueForKey(nextKey);
	}
	for (i = 0; i < pendingKeys.length; i++) childMapping[pendingKeys[i]] = getValueForKey(pendingKeys[i]);
	return childMapping;
}
function getProp(child, prop, props) {
	return props[prop] != null ? props[prop] : child.props[prop];
}
function getInitialChildMapping(props, onExited) {
	return getChildMapping(props.children, function(child) {
		return (0, import_react.cloneElement)(child, {
			onExited: onExited.bind(null, child),
			in: true,
			appear: getProp(child, "appear", props),
			enter: getProp(child, "enter", props),
			exit: getProp(child, "exit", props)
		});
	});
}
function getNextChildMapping(nextProps, prevChildMapping, onExited) {
	var nextChildMapping = getChildMapping(nextProps.children);
	var children = mergeChildMappings(prevChildMapping, nextChildMapping);
	Object.keys(children).forEach(function(key) {
		var child = children[key];
		if (!(0, import_react.isValidElement)(child)) return;
		var hasPrev = key in prevChildMapping;
		var hasNext = key in nextChildMapping;
		var prevChild = prevChildMapping[key];
		var isLeaving = (0, import_react.isValidElement)(prevChild) && !prevChild.props.in;
		if (hasNext && (!hasPrev || isLeaving)) children[key] = (0, import_react.cloneElement)(child, {
			onExited: onExited.bind(null, child),
			in: true,
			exit: getProp(child, "exit", nextProps),
			enter: getProp(child, "enter", nextProps)
		});
		else if (!hasNext && hasPrev && !isLeaving) children[key] = (0, import_react.cloneElement)(child, { in: false });
		else if (hasNext && hasPrev && (0, import_react.isValidElement)(prevChild)) children[key] = (0, import_react.cloneElement)(child, {
			onExited: onExited.bind(null, child),
			in: prevChild.props.in,
			exit: getProp(child, "exit", nextProps),
			enter: getProp(child, "enter", nextProps)
		});
	});
	return children;
}
//#endregion
//#region node_modules/react-transition-group/esm/TransitionGroup.js
var import_prop_types = /* @__PURE__ */ __toESM(require_prop_types());
var values = Object.values || function(obj) {
	return Object.keys(obj).map(function(k) {
		return obj[k];
	});
};
var defaultProps = {
	component: "div",
	childFactory: function childFactory(child) {
		return child;
	}
};
/**
* The `<TransitionGroup>` component manages a set of transition components
* (`<Transition>` and `<CSSTransition>`) in a list. Like with the transition
* components, `<TransitionGroup>` is a state machine for managing the mounting
* and unmounting of components over time.
*
* Consider the example below. As items are removed or added to the TodoList the
* `in` prop is toggled automatically by the `<TransitionGroup>`.
*
* Note that `<TransitionGroup>`  does not define any animation behavior!
* Exactly _how_ a list item animates is up to the individual transition
* component. This means you can mix and match animations across different list
* items.
*/
var TransitionGroup = /* @__PURE__ */ function(_React$Component) {
	_inheritsLoose(TransitionGroup, _React$Component);
	function TransitionGroup(props, context) {
		var _this = _React$Component.call(this, props, context) || this;
		_this.state = {
			contextValue: { isMounting: true },
			handleExited: _this.handleExited.bind(_assertThisInitialized(_this)),
			firstRender: true
		};
		return _this;
	}
	var _proto = TransitionGroup.prototype;
	_proto.componentDidMount = function componentDidMount() {
		this.mounted = true;
		this.setState({ contextValue: { isMounting: false } });
	};
	_proto.componentWillUnmount = function componentWillUnmount() {
		this.mounted = false;
	};
	TransitionGroup.getDerivedStateFromProps = function getDerivedStateFromProps(nextProps, _ref) {
		var prevChildMapping = _ref.children, handleExited = _ref.handleExited;
		return {
			children: _ref.firstRender ? getInitialChildMapping(nextProps, handleExited) : getNextChildMapping(nextProps, prevChildMapping, handleExited),
			firstRender: false
		};
	};
	_proto.handleExited = function handleExited(child, node) {
		var currentChildMapping = getChildMapping(this.props.children);
		if (child.key in currentChildMapping) return;
		if (child.props.onExited) child.props.onExited(node);
		if (this.mounted) this.setState(function(state) {
			var children = _extends$1({}, state.children);
			delete children[child.key];
			return { children };
		});
	};
	_proto.render = function render() {
		var _this$props = this.props, Component = _this$props.component, childFactory = _this$props.childFactory, props = _objectWithoutPropertiesLoose(_this$props, ["component", "childFactory"]);
		var contextValue = this.state.contextValue;
		var children = values(this.state.children).map(childFactory);
		delete props.appear;
		delete props.enter;
		delete props.exit;
		if (Component === null) return /* @__PURE__ */ import_react.createElement(TransitionGroupContext_default.Provider, { value: contextValue }, children);
		return /* @__PURE__ */ import_react.createElement(TransitionGroupContext_default.Provider, { value: contextValue }, /* @__PURE__ */ import_react.createElement(Component, props, children));
	};
	return TransitionGroup;
}(import_react.Component);
TransitionGroup.propTypes = {
	/**
	* `<TransitionGroup>` renders a `<div>` by default. You can change this
	* behavior by providing a `component` prop.
	* If you use React v16+ and would like to avoid a wrapping `<div>` element
	* you can pass in `component={null}`. This is useful if the wrapping div
	* borks your css styles.
	*/
	component: import_prop_types.default.any,
	/**
	* A set of `<Transition>` components, that are toggled `in` and out as they
	* leave. the `<TransitionGroup>` will inject specific transition props, so
	* remember to spread them through if you are wrapping the `<Transition>` as
	* with our `<Fade>` example.
	*
	* While this component is meant for multiple `Transition` or `CSSTransition`
	* children, sometimes you may want to have a single transition child with
	* content that you want to be transitioned out and in when you change it
	* (e.g. routes, images etc.) In that case you can change the `key` prop of
	* the transition child as you change its content, this will cause
	* `TransitionGroup` to transition the child out and back in.
	*/
	children: import_prop_types.default.node,
	/**
	* A convenience prop that enables or disables appear animations
	* for all children. Note that specifying this will override any defaults set
	* on individual children Transitions.
	*/
	appear: import_prop_types.default.bool,
	/**
	* A convenience prop that enables or disables enter animations
	* for all children. Note that specifying this will override any defaults set
	* on individual children Transitions.
	*/
	enter: import_prop_types.default.bool,
	/**
	* A convenience prop that enables or disables exit animations
	* for all children. Note that specifying this will override any defaults set
	* on individual children Transitions.
	*/
	exit: import_prop_types.default.bool,
	/**
	* You may need to apply reactive updates to a child as it is exiting.
	* This is generally done by using `cloneElement` however in the case of an exiting
	* child the element has already been removed and not accessible to the consumer.
	*
	* If you do need to update a child as it leaves you can provide a `childFactory`
	* to wrap every child, even the ones that are leaving.
	*
	* @type Function(child: ReactElement) -> ReactElement
	*/
	childFactory: import_prop_types.default.func
};
TransitionGroup.defaultProps = defaultProps;
//#endregion
//#region node_modules/primereact/toast/toast.esm.js
function _extends() {
	return _extends = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends.apply(null, arguments);
}
function _arrayLikeToArray(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _arrayWithoutHoles(r) {
	if (Array.isArray(r)) return _arrayLikeToArray(r);
}
function _iterableToArray(r) {
	if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _unsupportedIterableToArray(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
	}
}
function _nonIterableSpread() {
	throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _toConsumableArray(r) {
	return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _arrayWithHoles(r) {
	if (Array.isArray(r)) return r;
}
function _iterableToArrayLimit(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (null != t) {
		var e, n, i, u, a = [], f = !0, o = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				f = !1;
			} else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
		} catch (r) {
			o = !0, n = r;
		} finally {
			try {
				if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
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
function _slicedToArray(r, e) {
	return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}
function toPrimitive(t, r) {
	if ("object" != _typeof(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function toPropertyKey(t) {
	var i = toPrimitive(t, "string");
	return "symbol" == _typeof(i) ? i : i + "";
}
function _defineProperty(e, r, t) {
	return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
var ToastBase = ComponentBase.extend({
	defaultProps: {
		__TYPE: "Toast",
		id: null,
		className: null,
		content: null,
		style: null,
		baseZIndex: 0,
		position: "top-right",
		transitionOptions: null,
		appendTo: "self",
		onClick: null,
		onRemove: null,
		onShow: null,
		onHide: null,
		onMouseEnter: null,
		onMouseLeave: null,
		children: void 0
	},
	css: {
		classes: {
			root: function root(_ref) {
				var props = _ref.props, context = _ref.context;
				return classNames("p-toast p-component p-toast-" + props.position, props.className, {
					"p-input-filled": context && context.inputStyle === "filled" || PrimeReact.inputStyle === "filled",
					"p-ripple-disabled": context && context.ripple === false || PrimeReact.ripple === false
				});
			},
			message: {
				message: function message(_ref2) {
					var severity = _ref2.severity;
					return classNames("p-toast-message", _defineProperty({}, "p-toast-message-".concat(severity), severity));
				},
				content: "p-toast-message-content",
				buttonicon: "p-toast-icon-close-icon",
				closeButton: "p-toast-icon-close p-link",
				icon: "p-toast-message-icon",
				text: "p-toast-message-text",
				summary: "p-toast-summary",
				detail: "p-toast-detail"
			},
			transition: "p-toast-message"
		},
		styles: "\n@layer primereact {\n    .p-toast {\n        width: calc(100% - var(--toast-indent, 0px));\n        max-width: 25rem;\n    }\n    \n    .p-toast-message-icon {\n        flex-shrink: 0;\n    }\n    \n    .p-toast-message-content {\n        display: flex;\n        align-items: flex-start;\n    }\n    \n    .p-toast-message-text {\n        flex: 1 1 auto;\n    }\n    \n    .p-toast-summary {\n        overflow-wrap: anywhere;\n    }\n    \n    .p-toast-detail {\n        overflow-wrap: anywhere;\n    }\n    \n    .p-toast-top-center {\n        transform: translateX(-50%);\n    }\n    \n    .p-toast-bottom-center {\n        transform: translateX(-50%);\n    }\n    \n    .p-toast-center {\n        min-width: 20vw;\n        transform: translate(-50%, -50%);\n    }\n    \n    .p-toast-icon-close {\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        overflow: hidden;\n        position: relative;\n    }\n    \n    .p-toast-icon-close.p-link {\n        cursor: pointer;\n    }\n    \n    /* Animations */\n    .p-toast-message-enter {\n        opacity: 0;\n        transform: translateY(50%);\n    }\n    \n    .p-toast-message-enter-active {\n        opacity: 1;\n        transform: translateY(0);\n        transition: transform 0.3s, opacity 0.3s;\n    }\n    \n    .p-toast-message-enter-done {\n        transform: none;\n    }\n    \n    .p-toast-message-exit {\n        opacity: 1;\n        max-height: 1000px;\n    }\n    \n    .p-toast .p-toast-message.p-toast-message-exit-active {\n        opacity: 0;\n        max-height: 0;\n        margin-bottom: 0;\n        overflow: hidden;\n        transition: max-height 0.45s cubic-bezier(0, 1, 0, 1), opacity 0.3s, margin-bottom 0.3s;\n    }\n}\n",
		inlineStyles: { root: function root(_ref3) {
			var props = _ref3.props;
			return {
				position: "fixed",
				top: props.position === "top-right" || props.position === "top-left" || props.position === "top-center" ? "20px" : props.position === "center" ? "50%" : null,
				right: (props.position === "top-right" || props.position === "bottom-right") && "20px",
				bottom: (props.position === "bottom-left" || props.position === "bottom-right" || props.position === "bottom-center") && "20px",
				left: props.position === "top-left" || props.position === "bottom-left" ? "20px" : props.position === "center" || props.position === "top-center" || props.position === "bottom-center" ? "50%" : null
			};
		} }
	}
});
function ownKeys(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
			_defineProperty(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
var ToastMessage = /* @__PURE__ */ import_react.memo(/* @__PURE__ */ import_react.forwardRef(function(props, ref) {
	var mergeProps = useMergeProps();
	var messageInfo = props.messageInfo, parentMetaData = props.metaData, _props$ptCallbacks = props.ptCallbacks, ptm = _props$ptCallbacks.ptm, ptmo = _props$ptCallbacks.ptmo, cx = _props$ptCallbacks.cx, index = props.index;
	var _messageInfo$message = messageInfo.message, severity = _messageInfo$message.severity, content = _messageInfo$message.content, summary = _messageInfo$message.summary, detail = _messageInfo$message.detail, closable = _messageInfo$message.closable, life = _messageInfo$message.life, sticky = _messageInfo$message.sticky, _className = _messageInfo$message.className, style = _messageInfo$message.style, _contentClassName = _messageInfo$message.contentClassName, contentStyle = _messageInfo$message.contentStyle, _icon = _messageInfo$message.icon, _closeIcon = _messageInfo$message.closeIcon, pt = _messageInfo$message.pt;
	var params = { index };
	var parentParams = _objectSpread(_objectSpread({}, parentMetaData), params);
	var _React$useState2 = _slicedToArray(import_react.useState(false), 2), focused = _React$useState2[0], setFocused = _React$useState2[1];
	var clearTimer = _slicedToArray(useTimeout(function() {
		onClose();
	}, life || 3e3, !sticky && !focused), 1)[0];
	var getPTOptions = function getPTOptions(key, options) {
		return ptm(key, _objectSpread({ hostName: props.hostName }, options));
	};
	var onClose = function onClose() {
		clearTimer();
		props.onClose && props.onClose(messageInfo);
	};
	var onClick = function onClick(event) {
		if (props.onClick && !(DomHandler.hasClass(event.target, "p-toast-icon-close") || DomHandler.hasClass(event.target, "p-toast-icon-close-icon"))) props.onClick(messageInfo.message);
	};
	var onMouseEnter = function onMouseEnter(event) {
		props.onMouseEnter && props.onMouseEnter(event);
		if (event.defaultPrevented) return;
		if (!sticky) {
			clearTimer();
			setFocused(true);
		}
	};
	var onMouseLeave = function onMouseLeave(event) {
		props.onMouseLeave && props.onMouseLeave(event);
		if (event.defaultPrevented) return;
		if (!sticky) setFocused(false);
	};
	var createCloseIcon = function createCloseIcon() {
		var buttonIconProps = mergeProps({ className: cx("message.buttonicon") }, getPTOptions("buttonicon", parentParams), ptmo(pt, "buttonicon", _objectSpread(_objectSpread({}, params), {}, { hostName: props.hostName })));
		var icon = _closeIcon || /* @__PURE__ */ import_react.createElement(TimesIcon, buttonIconProps);
		var closeIcon = IconUtils.getJSXIcon(icon, _objectSpread({}, buttonIconProps), { props });
		var closeButtonProps = mergeProps({
			type: "button",
			className: cx("message.closeButton"),
			onClick: onClose,
			"aria-label": props.ariaCloseLabel || ariaLabel("close")
		}, getPTOptions("closeButton", parentParams), ptmo(pt, "closeButton", _objectSpread(_objectSpread({}, params), {}, { hostName: props.hostName })));
		if (closable !== false) return /* @__PURE__ */ import_react.createElement("div", null, /* @__PURE__ */ import_react.createElement("button", closeButtonProps, closeIcon, /* @__PURE__ */ import_react.createElement(Ripple, null)));
		return null;
	};
	var message = function createMessage() {
		if (messageInfo) {
			var contentEl = ObjectUtils.getJSXElement(content, {
				message: messageInfo.message,
				onClick,
				onClose
			});
			var iconProps = mergeProps({ className: cx("message.icon") }, getPTOptions("icon", parentParams), ptmo(pt, "icon", _objectSpread(_objectSpread({}, params), {}, { hostName: props.hostName })));
			var icon = _icon;
			if (!_icon) switch (severity) {
				case "info":
					icon = /* @__PURE__ */ import_react.createElement(InfoCircleIcon, iconProps);
					break;
				case "warn":
					icon = /* @__PURE__ */ import_react.createElement(ExclamationTriangleIcon, iconProps);
					break;
				case "error":
					icon = /* @__PURE__ */ import_react.createElement(TimesCircleIcon, iconProps);
					break;
				case "success":
					icon = /* @__PURE__ */ import_react.createElement(CheckIcon, iconProps);
					break;
			}
			var messageIcon = IconUtils.getJSXIcon(icon, _objectSpread({}, iconProps), { props });
			var textProps = mergeProps({ className: cx("message.text") }, getPTOptions("text", parentParams), ptmo(pt, "text", _objectSpread(_objectSpread({}, params), {}, { hostName: props.hostName })));
			var summaryProps = mergeProps({ className: cx("message.summary") }, getPTOptions("summary", parentParams), ptmo(pt, "summary", _objectSpread(_objectSpread({}, params), {}, { hostName: props.hostName })));
			var detailProps = mergeProps({ className: cx("message.detail") }, getPTOptions("detail", parentParams), ptmo(pt, "detail", _objectSpread(_objectSpread({}, params), {}, { hostName: props.hostName })));
			return contentEl || /* @__PURE__ */ import_react.createElement(import_react.Fragment, null, messageIcon, /* @__PURE__ */ import_react.createElement("div", textProps, /* @__PURE__ */ import_react.createElement("span", summaryProps, summary), detail && /* @__PURE__ */ import_react.createElement("div", detailProps, detail)));
		}
		return null;
	}();
	var closeIcon = createCloseIcon();
	var messageProps = mergeProps({
		ref,
		className: classNames(_className, cx("message.message", { severity })),
		style,
		role: "alert",
		"aria-live": "assertive",
		"aria-atomic": "true",
		onClick,
		onMouseEnter,
		onMouseLeave
	}, getPTOptions("message", parentParams), ptmo(pt, "root", _objectSpread(_objectSpread({}, params), {}, { hostName: props.hostName })));
	var contentProps = mergeProps({
		className: classNames(_contentClassName, cx("message.content")),
		style: contentStyle
	}, getPTOptions("content", parentParams), ptmo(pt, "content", _objectSpread(_objectSpread({}, params), {}, { hostName: props.hostName })));
	return /* @__PURE__ */ import_react.createElement("div", messageProps, /* @__PURE__ */ import_react.createElement("div", contentProps, message, closeIcon));
}));
ToastMessage.displayName = "ToastMessage";
var messageIdx = 0;
var Toast = /* @__PURE__ */ import_react.memo(/* @__PURE__ */ import_react.forwardRef(function(inProps, ref) {
	var mergeProps = useMergeProps();
	var context = import_react.useContext(PrimeReactContext);
	var props = ToastBase.getProps(inProps, context);
	var _React$useState2 = _slicedToArray(import_react.useState([]), 2), messagesState = _React$useState2[0], setMessagesState = _React$useState2[1];
	var containerRef = import_react.useRef(null);
	var metaData = {
		props,
		state: { messages: messagesState }
	};
	var ptCallbacks = ToastBase.setMetaData(metaData);
	useHandleStyle(ToastBase.css.styles, ptCallbacks.isUnstyled, { name: "toast" });
	var show = function show(messageInfo) {
		if (messageInfo) setMessagesState(function(prev) {
			return assignIdentifiers(prev, messageInfo, true);
		});
	};
	var assignIdentifiers = function assignIdentifiers(currentState, messageInfo, copy) {
		var messages;
		if (Array.isArray(messageInfo)) {
			var multipleMessages = messageInfo.reduce(function(acc, message) {
				acc.push({
					_pId: messageIdx++,
					message
				});
				return acc;
			}, []);
			if (copy) messages = currentState ? [].concat(_toConsumableArray(currentState), _toConsumableArray(multipleMessages)) : multipleMessages;
			else messages = multipleMessages;
		} else {
			var message = {
				_pId: messageIdx++,
				message: messageInfo
			};
			if (copy) messages = currentState ? [].concat(_toConsumableArray(currentState), [message]) : [message];
			else messages = [message];
		}
		return messages;
	};
	var clear = function clear() {
		ZIndexUtils.clear(containerRef.current);
		setMessagesState([]);
	};
	var replace = function replace(messageInfo) {
		setMessagesState(function(previousMessagesState) {
			return assignIdentifiers(previousMessagesState, messageInfo, false);
		});
	};
	var remove = function remove(messageInfo) {
		var removeMessage = ObjectUtils.isNotEmpty(messageInfo._pId) ? messageInfo._pId : messageInfo.message || messageInfo;
		setMessagesState(function(prev) {
			return prev.filter(function(msg) {
				return msg._pId !== messageInfo._pId && !ObjectUtils.deepEquals(msg.message, removeMessage);
			});
		});
		props.onRemove && props.onRemove(messageInfo.message || removeMessage);
	};
	var onClose = function onClose(messageInfo) {
		remove(messageInfo);
	};
	var onEntered = function onEntered() {
		props.onShow && props.onShow();
	};
	var onExited = function onExited() {
		messagesState.length === 1 && ZIndexUtils.clear(containerRef.current);
		props.onHide && props.onHide();
	};
	useUpdateEffect(function() {
		ZIndexUtils.set("toast", containerRef.current, context && context.autoZIndex || PrimeReact.autoZIndex, props.baseZIndex || context && context.zIndex.toast || PrimeReact.zIndex.toast);
	}, [messagesState, props.baseZIndex]);
	useUnmountEffect(function() {
		ZIndexUtils.clear(containerRef.current);
	});
	import_react.useImperativeHandle(ref, function() {
		return {
			props,
			show,
			replace,
			remove,
			clear,
			getElement: function getElement() {
				return containerRef.current;
			}
		};
	});
	var element = function createElement() {
		var rootProps = mergeProps({
			ref: containerRef,
			id: props.id,
			className: ptCallbacks.cx("root", { context }),
			style: ptCallbacks.sx("root")
		}, ToastBase.getOtherProps(props), ptCallbacks.ptm("root"));
		var transitionProps = mergeProps({
			classNames: ptCallbacks.cx("transition"),
			timeout: {
				enter: 300,
				exit: 300
			},
			options: props.transitionOptions,
			unmountOnExit: true,
			onEntered,
			onExited
		}, ptCallbacks.ptm("transition"));
		return /* @__PURE__ */ import_react.createElement("div", rootProps, /* @__PURE__ */ import_react.createElement(TransitionGroup, null, messagesState && messagesState.map(function(messageInfo, index) {
			var messageRef = /* @__PURE__ */ import_react.createRef();
			return /* @__PURE__ */ import_react.createElement(CSSTransition, _extends({
				nodeRef: messageRef,
				key: messageInfo._pId
			}, transitionProps), inProps.content ? ObjectUtils.getJSXElement(inProps.content, { message: messageInfo.message }) : /* @__PURE__ */ import_react.createElement(ToastMessage, {
				hostName: "Toast",
				ref: messageRef,
				messageInfo,
				index,
				onClick: props.onClick,
				onClose,
				onMouseEnter: props.onMouseEnter,
				onMouseLeave: props.onMouseLeave,
				closeIcon: props.closeIcon,
				ptCallbacks,
				metaData
			}));
		})));
	}();
	return /* @__PURE__ */ import_react.createElement(Portal, {
		element,
		appendTo: props.appendTo
	});
}));
Toast.displayName = "Toast";
//#endregion
export { Toast };

//# sourceMappingURL=primereact_toast.js.map