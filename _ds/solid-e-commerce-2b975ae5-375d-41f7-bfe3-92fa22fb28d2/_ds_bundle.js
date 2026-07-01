/* @ds-bundle: {"format":3,"namespace":"SolidStoreDesignSystem_2b975a","components":[{"name":"BundleCard","sourcePath":"components/commerce/BundleCard.jsx"},{"name":"ProductCard","sourcePath":"components/commerce/ProductCard.jsx"},{"name":"TestimonialCard","sourcePath":"components/commerce/TestimonialCard.jsx"},{"name":"TrustBar","sourcePath":"components/commerce/TrustBar.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Nav","sourcePath":"components/navigation/Nav.jsx"},{"name":"SectionHeader","sourcePath":"components/navigation/SectionHeader.jsx"}],"sourceHashes":{"components/commerce/BundleCard.jsx":"41b406210695","components/commerce/ProductCard.jsx":"8e74ced04442","components/commerce/TestimonialCard.jsx":"fc208501bfbd","components/commerce/TrustBar.jsx":"f7996c0ffab4","components/core/Avatar.jsx":"e67b307d3e04","components/core/Badge.jsx":"9b0bc02a180a","components/core/Button.jsx":"94a88c1ab160","components/core/Icon.jsx":"e226fca80bd5","components/core/Tag.jsx":"8a1088926f98","components/forms/Input.jsx":"407b3be0b6d7","components/navigation/Nav.jsx":"83163693c5ca","components/navigation/SectionHeader.jsx":"072f330c3556","ui_kits/store/CartDrawer.jsx":"e4bbf272fdd7","ui_kits/store/Catalog.jsx":"6c0454e43732","ui_kits/store/Footer.jsx":"19bf0bbe4c08","ui_kits/store/Hero.jsx":"a5f506723754","ui_kits/store/catalog.js":"c723d8e6c4e2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SolidStoreDesignSystem_2b975a = window.SolidStoreDesignSystem_2b975a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — initials chip. Used in testimonials and the bundle's stacked
 * social-proof row. No photos in the source build, so this renders initials
 * on a warm ink surface with a hairline ring.
 */

const SIZES = {
  sm: 28,
  md: 36,
  lg: 44
};
function Avatar({
  name = "",
  size = "md",
  style,
  ...rest
}) {
  const px = SIZES[size] || (typeof size === "number" ? size : SIZES.md);
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: px,
      height: px,
      borderRadius: "var(--radius-pill)",
      background: "var(--ink-3)",
      border: "1px solid var(--line)",
      color: "var(--paper-dim)",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: Math.round(px * 0.36),
      letterSpacing: "-0.3px",
      flex: "none",
      ...style
    },
    "aria-label": name
  }, rest), initials || "·");
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Icon — line icons in the Solid set.
 * Geometry matches Lucide (24×24 viewBox, 2px stroke, round caps/joins) so any
 * Lucide name can be added later without restyling. `size` sets px, `color`
 * inherits `currentColor` by default (so gold trust icons = wrap in gold text).
 */

const PATHS = {
  search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  cart: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "21",
    r: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "21",
    r: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"
  })),
  check: /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  }),
  plus: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14"
  })),
  flame: /*#__PURE__*/React.createElement("path", {
    d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"
  }),
  star: /*#__PURE__*/React.createElement("path", {
    d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
  }),
  zap: /*#__PURE__*/React.createElement("path", {
    d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
  }),
  refresh: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 3v5h-5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 21v-5h5"
  })),
  shield: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 12 2 2 4-4"
  })),
  message: /*#__PURE__*/React.createElement("path", {
    d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z"
  }),
  arrowRight: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 5 7 7-7 7"
  })),
  arrowUpRight: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M7 7h10v10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  })),
  menu: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M4 6h16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 12h16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 18h16"
  })),
  x: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m6 6 12 12"
  })),
  // category marks
  deck: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    width: "18",
    height: "14",
    x: "3",
    y: "3",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 17h18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 17v4"
  })),
  kit: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M2 3h20v14H2z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 21h8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 17v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 8h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 8h7"
  })),
  element: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    width: "7",
    height: "7",
    x: "3",
    y: "3",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    width: "7",
    height: "7",
    x: "14",
    y: "3",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    width: "7",
    height: "7",
    x: "14",
    y: "14",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    width: "7",
    height: "7",
    x: "3",
    y: "14",
    rx: "1"
  }))
};
function Icon({
  name,
  size = 18,
  strokeWidth = 2,
  color,
  filled = false,
  style,
  ...rest
}) {
  const glyph = PATHS[name];
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: filled ? color || "currentColor" : "none",
    stroke: filled ? "none" : color || "currentColor",
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: {
      display: "block",
      flex: "none",
      ...style
    }
  }, rest), glyph || null);
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/commerce/TestimonialCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TestimonialCard — warm social proof. The display-face quote carries the
 * weight, not the name. Gold star row → blockquote → author row.
 */

function TestimonialCard({
  quote,
  name,
  role,
  stars = 5,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      background: "var(--ink-1)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-card)",
      padding: "24px 24px 22px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 3,
      color: "var(--gold)"
    },
    "aria-label": `${stars} out of 5`
  }, Array.from({
    length: 5
  }).map((_, i) => /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    key: i,
    name: "star",
    size: 15,
    filled: i < stars,
    color: i < stars ? "var(--gold)" : "var(--paper-ghost)"
  }))), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 18,
      lineHeight: 1.4,
      letterSpacing: "-0.3px",
      color: "var(--paper)"
    }
  }, quote), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    name: name,
    size: "md"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      fontWeight: 600,
      color: "var(--paper)"
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 12.5,
      color: "var(--paper-faint)"
    }
  }, role))));
}
Object.assign(__ds_scope, { TestimonialCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/TestimonialCard.jsx", error: String((e && e.message) || e) }); }

// components/commerce/TrustBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TrustBar — four columns on Ink-1 divided by hairlines, removing a digital
 * buyer's objections. Each cell: gold icon, bold title, one calm sentence.
 * Collapses 4 → 2×2 → 1 by container width.
 */

const DEFAULT_ITEMS = [{
  icon: "zap",
  title: "Instant delivery",
  body: "Files land in your inbox the moment you pay."
}, {
  icon: "refresh",
  title: "Free updates, forever",
  body: "New versions appear in your downloads automatically."
}, {
  icon: "shield",
  title: "Use it on client work",
  body: "A commercial licence comes standard. No extras to buy."
}, {
  icon: "message",
  title: "We're right here",
  body: "Questions get answered by the team, never a bot."
}];
function TrustBar({
  items = DEFAULT_ITEMS,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "grid",
      gridTemplateColumns: `repeat(${items.length}, 1fr)`,
      background: "var(--ink-1)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-card)",
      overflow: "hidden",
      ...style
    }
  }, rest), items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: "22px 24px",
      borderLeft: i ? "1px solid var(--line-soft)" : "none",
      display: "flex",
      flexDirection: "column",
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: it.icon,
    size: 20
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 15,
      letterSpacing: "-0.2px",
      color: "var(--paper)"
    }
  }, it.title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      lineHeight: 1.5,
      color: "var(--paper-dim)"
    }
  }, it.body))));
}
Object.assign(__ds_scope, { TrustBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/TrustBar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small labels that drive urgency and teach the catalogue.
 * Variants: "new" (solid red), "value" (gold wash + flame), "discount" (red wash + %).
 */

const baseStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  fontFamily: "var(--font-mono)",
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.8px",
  textTransform: "uppercase",
  lineHeight: 1,
  padding: "4px 10px",
  borderRadius: "var(--radius-badge)",
  whiteSpace: "nowrap"
};
const VARIANTS = {
  new: {
    background: "var(--red)",
    color: "#fff"
  },
  value: {
    background: "var(--gold-wash)",
    color: "var(--gold)"
  },
  discount: {
    background: "var(--red-wash)",
    color: "var(--red)"
  }
};
function Badge({
  children,
  variant = "new",
  style,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.new;
  const showFlame = variant === "value";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...baseStyle,
      ...v,
      ...style
    }
  }, rest), showFlame ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "flame",
    size: 11,
    filled: true
  }) : null, children || (variant === "new" ? "New" : variant === "value" ? "Best value" : null));
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the action vocabulary. One red (primary) action per view, max.
 * Variants: primary (red), gold (invite), soft, ghost, add (compact per-card).
 * The "add" variant manages its own added-to-cart state (fills red, swaps to a
 * check + "Added", reverts after 1.4s).
 */

const SIZES = {
  sm: {
    padding: "8px 16px",
    fontSize: 13,
    gap: 6,
    iconSize: 15
  },
  md: {
    padding: "12px 22px",
    fontSize: 14,
    gap: 8,
    iconSize: 17
  },
  lg: {
    padding: "15px 28px",
    fontSize: 15,
    gap: 9,
    iconSize: 18
  }
};
function baseStyle(size) {
  const s = SIZES[size] || SIZES.md;
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    padding: s.padding,
    fontFamily: "var(--font-body)",
    fontSize: s.fontSize,
    fontWeight: 500,
    lineHeight: 1,
    letterSpacing: "-0.1px",
    borderRadius: "var(--radius-button)",
    border: "1px solid transparent",
    cursor: "pointer",
    whiteSpace: "nowrap",
    textDecoration: "none",
    transition: "transform var(--dur-button) var(--ease-signature), background var(--dur-button) var(--ease-signature), border-color var(--dur-button) var(--ease-signature), color var(--dur-button) var(--ease-signature)",
    userSelect: "none"
  };
}
const VARIANTS = {
  primary: {
    background: "var(--red)",
    color: "var(--action-on)",
    borderColor: "var(--red)"
  },
  gold: {
    background: "var(--gold)",
    color: "var(--invite-on)",
    borderColor: "var(--gold)",
    fontWeight: 600
  },
  soft: {
    background: "var(--ink-2)",
    color: "var(--paper)",
    borderColor: "var(--line)"
  },
  ghost: {
    background: "transparent",
    color: "var(--paper)",
    borderColor: "var(--line)"
  },
  add: {
    background: "transparent",
    color: "var(--paper)",
    borderColor: "var(--line)"
  }
};
const HOVER = {
  primary: {
    background: "var(--red-deep)",
    borderColor: "var(--red-deep)"
  },
  gold: {
    background: "#D8B774",
    borderColor: "#D8B774"
  },
  soft: {
    background: "var(--ink-3)",
    borderColor: "var(--paper-faint)"
  },
  ghost: {
    background: "var(--ink-2)",
    borderColor: "var(--paper-faint)"
  },
  add: {
    background: "var(--red)",
    borderColor: "var(--red)",
    color: "var(--action-on)"
  }
};
function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  href,
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [added, setAdded] = React.useState(false);
  const timer = React.useRef(null);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const isAdd = variant === "add";
  const s = SIZES[size] || SIZES.md;
  const handleClick = e => {
    if (disabled) return;
    if (isAdd) {
      setAdded(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setAdded(false), 1400);
    }
    onClick && onClick(e);
  };
  const showAdded = isAdd && added;
  const merged = {
    ...baseStyle(size),
    ...VARIANTS[variant],
    ...(hover && !disabled ? HOVER[variant] : null),
    ...(showAdded ? {
      background: "var(--red)",
      borderColor: "var(--red)",
      color: "var(--action-on)"
    } : null),
    ...(hover && !disabled && !showAdded ? {
      transform: "var(--lift-button)"
    } : null),
    ...(disabled ? {
      opacity: 0.45,
      cursor: "not-allowed",
      transform: "none"
    } : null),
    ...style
  };
  const label = showAdded ? "Added" : children;
  const leftIcon = showAdded ? "check" : icon;
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, leftIcon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leftIcon,
    size: s.iconSize
  }) : null, label != null && label !== "" ? /*#__PURE__*/React.createElement("span", null, label) : null, iconRight && !showAdded ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.iconSize
  }) : null);
  const handlers = {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: handleClick,
    style: merged,
    ...rest
  };
  if (href && !disabled) {
    return /*#__PURE__*/React.createElement("a", _extends({
      href: href
    }, handlers), inner);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    "aria-disabled": disabled
  }, handlers), inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/commerce/BundleCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BundleCard — the hero offer. Two-panel block on a warm gradient (24px radius).
 * Left: gold "Best value" badge, title, lead, chip list of everything included.
 * Right (darker): struck `was`, large `now`, green savings pill, stacked avatars
 * + social proof, gold primary CTA + ghost preview link.
 */

function BundleCard({
  title = "The Founder Kit",
  lead,
  includes = [],
  was,
  price,
  savings,
  social,
  avatars = [],
  ctaLabel,
  onGet,
  onPreview,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      display: "grid",
      gridTemplateColumns: "1.45fr 1fr",
      background: "linear-gradient(135deg, #221A12 0%, var(--ink-1) 55%, #1A1610 100%)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-block)",
      overflow: "hidden",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "32px 34px",
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "value"
  })), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: "-1px",
      lineHeight: 1.08,
      color: "var(--paper)"
    }
  }, title), lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 460,
      fontFamily: "var(--font-body)",
      fontSize: 15,
      lineHeight: 1.6,
      color: "var(--paper-dim)"
    }
  }, lead) : null, /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: "6px 0 0",
      padding: 0,
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    }
  }, includes.map((item, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      background: "var(--ink-2)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-pill)",
      padding: "7px 13px 7px 10px",
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "var(--paper)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14
  })), item)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "32px 34px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 14,
      background: "rgba(0,0,0,0.28)",
      borderLeft: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 12,
      flexWrap: "wrap"
    }
  }, was ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 18,
      color: "var(--paper-ghost)",
      textDecoration: "line-through"
    }
  }, was) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 44,
      letterSpacing: "-1.8px",
      lineHeight: 1,
      color: "var(--paper)"
    }
  }, price)), savings ? /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: "flex-start",
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      background: "var(--sage-wash)",
      color: "var(--sage)",
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.4px",
      padding: "5px 11px",
      borderRadius: "var(--radius-pill)"
    }
  }, savings) : null, avatars.length || social ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex"
    }
  }, avatars.slice(0, 4).map((n, i) => /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    key: i,
    name: n,
    size: "sm",
    style: {
      marginLeft: i ? -10 : 0
    }
  }))), social ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "var(--paper-dim)"
    }
  }, social) : null) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "gold",
    size: "lg",
    onClick: onGet,
    style: {
      width: "100%"
    }
  }, ctaLabel || `Get the kit — ${price}`), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    onClick: onPreview,
    style: {
      width: "100%"
    }
  }, "Preview what's inside"))));
}
Object.assign(__ds_scope, { BundleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/BundleCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — category label. Each category owns its colour:
 * clay (pitch decks), sky (website kits), sage (ui elements). "neutral" for misc.
 */

const COLORS = {
  deck: {
    color: "var(--clay)",
    bg: "var(--clay-wash)"
  },
  kit: {
    color: "var(--sky)",
    bg: "var(--sky-wash)"
  },
  element: {
    color: "var(--sage)",
    bg: "var(--sage-wash)"
  },
  neutral: {
    color: "var(--paper-dim)",
    bg: "rgba(163,154,139,0.10)"
  }
};
function Tag({
  children,
  category = "neutral",
  style,
  ...rest
}) {
  const c = COLORS[category] || COLORS.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      fontFamily: "var(--font-mono)",
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: "0.8px",
      textTransform: "uppercase",
      lineHeight: 1,
      padding: "4px 10px",
      borderRadius: "var(--radius-badge)",
      color: c.color,
      background: c.bg,
      whiteSpace: "nowrap",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/commerce/ProductCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProductCard — the signature element. A tactile "solid object on a shelf".
 * Media: 3:2, category-tinted with dot-grain + category icon (replace via `image`).
 * Body: title + 2-line clamped description + price row.
 * Hover: lifts 4px, border warms.
 */

const CAT = {
  deck: {
    color: "var(--clay)",
    label: "Pitch deck",
    icon: "deck"
  },
  kit: {
    color: "var(--sky)",
    label: "Website kit",
    icon: "kit"
  },
  element: {
    color: "var(--sage)",
    label: "UI elements",
    icon: "element"
  }
};
function ProductCard({
  category = "deck",
  title,
  description,
  price,
  was,
  isNew = false,
  image,
  tagLabel,
  onAdd,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const c = CAT[category] || CAT.deck;
  return /*#__PURE__*/React.createElement("article", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      flexDirection: "column",
      background: "var(--ink-1)",
      border: "1px solid",
      borderColor: hover ? "var(--paper-ghost)" : "var(--line)",
      borderRadius: "var(--radius-card)",
      overflow: "hidden",
      boxShadow: hover ? "var(--shadow-card-hover)" : "var(--shadow-card)",
      transform: hover ? "translateY(-4px)" : "none",
      transition: "transform var(--dur-card) var(--ease-signature), border-color var(--dur-card) var(--ease-signature), box-shadow var(--dur-card) var(--ease-signature)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "3 / 2",
      flexShrink: 0,
      background: image ? undefined : `radial-gradient(ellipse 140% 100% at 50% 0%, ${c.color}30, transparent 68%), var(--ink-2)`,
      backgroundImage: image ? `url(${image})` : undefined,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderBottom: "1px solid var(--line-soft)"
    }
  }, !image && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "radial-gradient(rgba(246,241,232,0.045) 1px, transparent 1px)",
      backgroundSize: "10px 10px"
    }
  }), !image && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      color: c.color,
      opacity: 0.75
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: c.icon,
    size: 48,
    strokeWidth: 1.25
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 12,
      left: 12
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    category: category
  }, tagLabel || c.label)), isNew && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 12,
      right: 12
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "new"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      padding: "18px 18px 20px",
      gap: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 16,
      letterSpacing: "-0.3px",
      lineHeight: 1.3,
      color: "var(--paper)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "8px 0 0",
      fontFamily: "var(--font-body)",
      fontSize: 13,
      lineHeight: 1.55,
      color: "var(--paper-dim)",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden"
    }
  }, description), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 16
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
      paddingTop: 14,
      borderTop: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 1,
      minWidth: 0
    }
  }, was && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 12,
      color: "var(--paper-ghost)",
      textDecoration: "line-through",
      lineHeight: 1
    }
  }, was), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 20,
      letterSpacing: "-0.6px",
      lineHeight: 1,
      color: "var(--paper)"
    }
  }, price)), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "add",
    icon: "plus",
    size: "sm",
    onClick: onAdd,
    style: {
      flexShrink: 0
    }
  }, "Add"))));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — recessed Ink-2 field with a hairline border that warms on focus.
 * Covers the store's three field shapes via props:
 *  - default: labelled checkout field (label above, error state)
 *  - icon: leading icon (search field in nav)
 *  - inlineAction: trailing button slot (newsletter field)
 * Built accessible: real <label>, visible focus ring, never colour-only errors.
 */

function Input({
  label,
  icon,
  type = "text",
  placeholder,
  value,
  defaultValue,
  onChange,
  error,
  inlineAction,
  id,
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const reactId = React.useId();
  const inputId = id || reactId;
  const errId = inputId + "-err";
  const fieldStyle = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "var(--ink-2)",
    border: "1px solid",
    borderColor: error ? "var(--red)" : focus ? "var(--paper-faint)" : "var(--line)",
    borderRadius: "var(--radius-input)",
    padding: inlineAction ? "5px 5px 5px 14px" : "0 14px",
    height: 44,
    boxShadow: focus ? "0 0 0 3px var(--focus-ring)" : "none",
    transition: "border-color var(--dur-fast) var(--ease-signature), box-shadow var(--dur-fast) var(--ease-signature)",
    opacity: disabled ? 0.5 : 1
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 7,
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      fontWeight: 500,
      color: "var(--paper-dim)"
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: fieldStyle
  }, icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--paper-faint)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 17
  })) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    placeholder: placeholder,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    disabled: disabled,
    "aria-invalid": !!error,
    "aria-describedby": error ? errId : undefined,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      background: "transparent",
      border: "none",
      outline: "none",
      fontFamily: "var(--font-body)",
      fontSize: 15,
      color: "var(--paper)",
      padding: inlineAction ? "0" : "0",
      height: "100%"
    }
  }, rest)), inlineAction || null), error ? /*#__PURE__*/React.createElement("span", {
    id: errId,
    role: "alert",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 5,
      fontFamily: "var(--font-body)",
      fontSize: 12,
      color: "var(--red)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 13
  }), " ", error) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Nav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Nav — sticky, translucent, blurred, hairline bottom border. Brand lockup
 * (red "s." square + "solid / store") · centre links · right cluster (search +
 * red cart pill with count badge). Active link = paper text + 2px red underline.
 */

function Nav({
  links = ["All products", "Pitch decks", "Website kits", "UI elements", "Design system"],
  active = "All products",
  cartCount = 0,
  onCart,
  onLink,
  showSearch = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      position: "sticky",
      top: 0,
      zIndex: 50,
      background: "rgba(14,13,11,0.72)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      borderBottom: "1px solid var(--line)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--container-pad)",
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/solid-logo.svg",
    alt: "Solid",
    height: "22",
    style: {
      display: "block",
      filter: "brightness(0) invert(1)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      color: "var(--paper-faint)"
    }
  }, "/"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 15,
      letterSpacing: "-0.3px",
      color: "var(--paper-dim)"
    }
  }, "store")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 26
    },
    className: "solid-nav-links"
  }, links.map(l => {
    const on = l === active;
    return /*#__PURE__*/React.createElement("a", {
      key: l,
      href: "#",
      onClick: e => {
        e.preventDefault();
        onLink && onLink(l);
      },
      style: {
        position: "relative",
        textDecoration: "none",
        fontFamily: "var(--font-body)",
        fontSize: 14,
        color: on ? "var(--paper)" : "var(--paper-dim)",
        paddingBottom: 4,
        fontWeight: on ? 500 : 400
      }
    }, l, on ? /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: -21,
        height: 2,
        background: "var(--red)"
      }
    }) : null);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, showSearch ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 200
    },
    className: "solid-nav-search"
  }, /*#__PURE__*/React.createElement(__ds_scope.Input, {
    icon: "search",
    placeholder: "Search"
  })) : null, /*#__PURE__*/React.createElement("button", {
    onClick: onCart,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: "var(--red)",
      color: "#fff",
      border: "none",
      borderRadius: "var(--radius-pill)",
      padding: "9px 15px",
      cursor: "pointer",
      fontFamily: "var(--font-body)",
      fontSize: 14,
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "cart",
    size: 16
  }), "Cart", /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 18,
      height: 18,
      padding: "0 5px",
      borderRadius: 9,
      background: "rgba(0,0,0,0.28)",
      color: "#fff",
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      fontWeight: 700,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, cartCount)))));
}
Object.assign(__ds_scope, { Nav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Nav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SectionHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SectionHeader — the repeating rhythm device. Left: display heading + one-line
 * subtitle. Right: filter pills (single-select, fill red when active) or a mono
 * meta label. Pass `filters` + `active` + `onFilter`, or `meta`.
 */

function SectionHeader({
  title,
  subtitle,
  filters,
  active,
  onFilter,
  meta,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 16,
      marginBottom: 24,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 32,
      letterSpacing: "-1px",
      lineHeight: 1.1,
      color: "var(--paper)"
    }
  }, title), subtitle ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: 15,
      color: "var(--paper-dim)"
    }
  }, subtitle) : null), filters && filters.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    }
  }, filters.map(f => {
    const on = f === active;
    return /*#__PURE__*/React.createElement("button", {
      key: f,
      onClick: () => onFilter && onFilter(f),
      style: {
        fontFamily: "var(--font-body)",
        fontSize: 13,
        fontWeight: 500,
        padding: "7px 14px",
        borderRadius: "var(--radius-pill)",
        cursor: "pointer",
        background: on ? "var(--red)" : "transparent",
        color: on ? "#fff" : "var(--paper-dim)",
        border: "1px solid",
        borderColor: on ? "var(--red)" : "var(--line)",
        transition: "all var(--dur-button) var(--ease-signature)"
      }
    }, f);
  })) : meta ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: "var(--paper-faint)"
    }
  }, meta) : null);
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/store/CartDrawer.jsx
try { (() => {
// Solid Store — cart drawer (slides from right) + toast.
function CartDrawer({
  open,
  items,
  onClose,
  onRemove
}) {
  const subtotal = items.reduce((sum, it) => {
    const n = Number(String(it.price).replace(/[^\d]/g, "")) * (it.qty || 1);
    return sum + n;
  }, 0);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.5)",
      opacity: open ? 1 : 0,
      pointerEvents: open ? "auto" : "none",
      transition: "opacity var(--dur-card) var(--ease-signature)",
      zIndex: 80
    }
  }), /*#__PURE__*/React.createElement("aside", {
    style: {
      position: "fixed",
      top: 0,
      right: 0,
      bottom: 0,
      width: 400,
      maxWidth: "90vw",
      background: "var(--ink-1)",
      borderLeft: "1px solid var(--line)",
      zIndex: 90,
      transform: open ? "translateX(0)" : "translateX(100%)",
      transition: "transform var(--dur-card) var(--ease-signature)",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 22px",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 18,
      letterSpacing: "-0.4px",
      color: "var(--paper)"
    }
  }, "Your cart"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close cart",
    style: {
      background: "transparent",
      border: "none",
      color: "var(--paper-dim)",
      cursor: "pointer",
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: "auto",
      padding: "8px 22px"
    }
  }, items.length === 0 ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--paper-faint)",
      marginTop: 24
    }
  }, "Your cart is empty \u2014 go pick something up.") : items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.id,
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 12,
      padding: "16px 0",
      borderBottom: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 15,
      letterSpacing: "-0.2px",
      color: "var(--paper)"
    }
  }, it.title), /*#__PURE__*/React.createElement("button", {
    onClick: () => onRemove(it.id),
    style: {
      marginTop: 6,
      background: "transparent",
      border: "none",
      padding: 0,
      fontFamily: "var(--font-body)",
      fontSize: 12.5,
      color: "var(--paper-faint)",
      cursor: "pointer",
      textDecoration: "underline"
    }
  }, "Remove")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 15,
      color: "var(--paper)"
    }
  }, it.price)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 22px 22px",
      borderTop: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--paper-dim)"
    }
  }, "Subtotal"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 18,
      color: "var(--paper)"
    }
  }, "\u20B9", subtotal.toLocaleString("en-IN"))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    iconRight: "arrowRight",
    disabled: items.length === 0,
    style: {
      width: "100%"
    }
  }, "Checkout"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "12px 0 0",
      textAlign: "center",
      fontFamily: "var(--font-body)",
      fontSize: 12,
      color: "var(--paper-faint)"
    }
  }, "Instant download \xB7 Commercial licence included"))));
}
function Toast({
  show,
  message
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      bottom: 28,
      left: "50%",
      transform: `translateX(-50%) translateY(${show ? 0 : 20}px)`,
      opacity: show ? 1 : 0,
      pointerEvents: "none",
      transition: "opacity var(--dur-button) var(--ease-signature), transform var(--dur-button) var(--ease-signature)",
      background: "var(--ink-3)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-button)",
      padding: "12px 18px",
      display: "flex",
      alignItems: "center",
      gap: 9,
      zIndex: 100,
      boxShadow: "var(--shadow-pop)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--paper)"
    }
  }, message));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/store/CartDrawer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/store/Catalog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Solid Store — a filterable catalogue section (SectionHeader + ProductCard grid).
function CatalogSection({
  id,
  title,
  subtitle,
  filters,
  products,
  onAdd
}) {
  const [active, setActive] = React.useState("All");
  const shown = active === "All" ? products : products.filter(p => p.filter === active);
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      padding: "0 var(--container-pad)",
      marginBottom: 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    title: title,
    subtitle: subtitle,
    filters: filters,
    active: active,
    onFilter: setActive
  }), /*#__PURE__*/React.createElement("div", {
    className: "solid-grid"
  }, shown.map(p => /*#__PURE__*/React.createElement(ProductCard, _extends({
    key: p.id
  }, p, {
    onAdd: () => onAdd(p)
  }))))));
}

// Soft centred-label divider ("What people are saying").
function DividerLabel({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto 28px",
      padding: "0 var(--container-pad)",
      display: "flex",
      alignItems: "center",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: "var(--line)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: "var(--paper-faint)"
    }
  }, children), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: "var(--line)"
    }
  }));
}

// Custom-work CTA band — bridges the store back to the studio.
function CustomWorkBand() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "0 var(--container-pad)",
      marginBottom: 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      background: "var(--ink-1)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-block)",
      padding: "40px 44px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 28,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 540
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 28,
      letterSpacing: "-0.8px",
      color: "var(--paper)"
    }
  }, "Need something custom? Let's talk."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "12px 0 0",
      fontFamily: "var(--font-body)",
      fontSize: 15,
      lineHeight: 1.6,
      color: "var(--paper-dim)"
    }
  }, "The same studio behind these templates takes on full-project work \u2014 websites, branding, and AI automation.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "lg",
    iconRight: "arrowUpRight"
  }, "See our work"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg"
  }, "Get in touch"))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/store/Catalog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/store/Footer.jsx
try { (() => {
// Solid Store — footer + newsletter promise.
function Footer() {
  const cols = [["Store", ["All products", "Pitch decks", "Website kits", "UI elements", "Bundles"]], ["Studio", ["Our work", "About", "Careers", "Contact"]], ["Help", ["Licence", "Downloads", "Refunds", "Support"]]];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: "1px solid var(--line)",
      padding: "56px var(--container-pad) 36px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
      gap: 40
    },
    className: "solid-footer-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 8,
      background: "var(--red)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 17,
      letterSpacing: "-1px",
      color: "#fff"
    }
  }, "s."), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 16,
      letterSpacing: "-0.4px",
      color: "var(--paper)"
    }
  }, "solid ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--paper-faint)"
    }
  }, "/"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--paper-dim)"
    }
  }, "store"))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 16px",
      maxWidth: 280,
      fontFamily: "var(--font-body)",
      fontSize: 14,
      lineHeight: 1.6,
      color: "var(--paper-dim)"
    }
  }, "One quiet email a quarter \u2014 new packs, no noise."), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement(Input, {
    type: "email",
    placeholder: "you@studio.com",
    inlineAction: /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "sm"
    }, "Subscribe")
  }))), cols.map(([head, items]) => /*#__PURE__*/React.createElement("div", {
    key: head
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      color: "var(--paper-faint)",
      marginBottom: 16
    }
  }, head), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 11
    }
  }, items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--paper-dim)",
      textDecoration: "none"
    }
  }, i))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 14,
      marginTop: 44,
      paddingTop: 24,
      borderTop: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "var(--paper-faint)"
    }
  }, "\xA9 2026 The Solid Co \u2014 built in Bangalore, built to last."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 22
    }
  }, ["Twitter", "Instagram", "Privacy", "Terms"].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "var(--paper-faint)",
      textDecoration: "none"
    }
  }, l))))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/store/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/store/Hero.jsx
try { (() => {
// Solid Store — Hero section. Uses brand tokens directly.
function Hero({
  onExplore,
  onBundle
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "72px var(--container-pad) 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 9,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "solid-pulse",
    style: {
      width: 8,
      height: 8,
      borderRadius: 999,
      background: "var(--red)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: "var(--paper-dim)"
    }
  }, "Built in Bangalore \u2014 shipped worldwide")), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      maxWidth: 880,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "var(--type-hero-size)",
      letterSpacing: "-2.5px",
      lineHeight: 1.02,
      color: "var(--paper)"
    }
  }, "Design resources from a studio that ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--red)"
    }
  }, "actually ships.")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "24px 0 0",
      maxWidth: 600,
      fontFamily: "var(--font-body)",
      fontSize: 18,
      lineHeight: 1.55,
      color: "var(--paper-dim)"
    }
  }, "Every file in the store was made for a real, paying project \u2014 not a template gathering dust. Pick it up, plug it in, ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "and make something you're proud of.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    iconRight: "arrowRight",
    onClick: onExplore
  }, "Explore products"), /*#__PURE__*/React.createElement(Button, {
    variant: "soft",
    size: "lg",
    onClick: onBundle
  }, "See what's in a bundle")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 22,
      marginTop: 28
    }
  }, [["zap", "Instant download"], ["shield", "Commercial licence included"], ["message", "Made by humans, for humans"]].map(([icon, label]) => /*#__PURE__*/React.createElement("span", {
    key: label,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "var(--paper-faint)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 16
  })), label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 40,
      marginTop: 40,
      paddingTop: 28,
      borderTop: "1px solid var(--line)"
    }
  }, [["40+", "brands launched"], ["120+", "happy customers"], ["5.0", "average rating"]].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 26,
      letterSpacing: "-1px",
      color: "var(--paper)"
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--paper-dim)"
    }
  }, l))))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/store/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/store/catalog.js
try { (() => {
// Solid Store — product catalogue data (real names & prices from the brief).
window.SolidCatalog = {
  decks: [{
    id: "d1",
    category: "deck",
    title: "Startup Pitch — dark",
    description: "12 slides built to close rounds.",
    price: "₹1,499",
    was: "₹2,500",
    isNew: true,
    filter: "Startup"
  }, {
    id: "d2",
    category: "deck",
    title: "SaaS metrics deck",
    description: "15 slides with pre-built MRR, churn and growth chart layouts.",
    price: "₹1,999",
    filter: "SaaS"
  }, {
    id: "d3",
    category: "deck",
    title: "D2C brand pitch",
    description: "Commerce-first storytelling. 10 slides, warm editorial palette.",
    price: "₹1,299",
    was: "₹2,000",
    filter: "D2C"
  }],
  kits: [{
    id: "k1",
    category: "kit",
    title: "Agency OS — Framer",
    description: "8 pages: Home, About, Work, Blog, Services, Contact + CMS.",
    price: "₹3,499",
    was: "₹5,000",
    isNew: true,
    filter: "Framer"
  }, {
    id: "k2",
    category: "kit",
    title: "SaaS Launch — Webflow",
    description: "Hero, features, pricing, testimonials, CTA. Conversion-tuned.",
    price: "₹2,999",
    filter: "Webflow"
  }, {
    id: "k3",
    category: "kit",
    title: "Portfolio — Figma",
    description: "A photographer-grade portfolio. 6 layouts, ready to hand off.",
    price: "₹2,499",
    was: "₹3,800",
    filter: "Figma"
  }],
  elements: [{
    id: "e1",
    category: "element",
    title: "Element library v1",
    description: "60+ buttons, cards, forms and navbars.",
    price: "₹1,999",
    was: "₹3,000",
    filter: "Cards"
  }, {
    id: "e2",
    category: "element",
    title: "Form & checkout pack",
    description: "Inputs, validation states, multi-step checkout. Accessible by default.",
    price: "₹1,299",
    filter: "Forms"
  }, {
    id: "e3",
    category: "element",
    title: "Navigation set",
    description: "12 navbars, mega-menus and mobile drawers. Animated, responsive.",
    price: "₹999",
    was: "₹1,600",
    filter: "Buttons"
  }],
  testimonials: [{
    quote: "We raised our pre-seed with their pitch deck. Investors thought we'd hired an agency.",
    name: "Anaya Rao",
    role: "Founder · Hyderabad"
  }, {
    quote: "Plugged the Framer kit in on a Friday, shipped the site Monday. Nothing felt like a template.",
    name: "Karan Mehta",
    role: "Indie founder · Pune"
  }, {
    quote: "The element library paid for itself on the first project. It's the first tab I open now.",
    name: "Devika Pillai",
    role: "Product designer · Bengaluru"
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/store/catalog.js", error: String((e && e.message) || e) }); }

__ds_ns.BundleCard = __ds_scope.BundleCard;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.TestimonialCard = __ds_scope.TestimonialCard;

__ds_ns.TrustBar = __ds_scope.TrustBar;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Nav = __ds_scope.Nav;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

})();
