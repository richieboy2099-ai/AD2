/* @ds-bundle: {"format":4,"namespace":"DesignSystem_fcf515","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"SectionHeading","sourcePath":"components/core/SectionHeading.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"CaseCard","sourcePath":"components/data/CaseCard.jsx"},{"name":"Metric","sourcePath":"components/data/Metric.jsx"}],"sourceHashes":{"components/core/Button.jsx":"4dc956cf21eb","components/core/Eyebrow.jsx":"dbecb30535f8","components/core/IconButton.jsx":"0ab8b7aee330","components/core/SectionHeading.jsx":"388e20072d94","components/core/Tag.jsx":"e084e6cb0605","components/data/CaseCard.jsx":"d471de9de5db","components/data/Metric.jsx":"71750ee6afc4","v11.js":"1cf9611ea4ec"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_fcf515 = window.DesignSystem_fcf515 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = "primary",
  size = "M",
  arrow = true,
  disabled = false,
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const L = size === "L";
  const pad = L ? "8px 8px 8px 28px" : "6px 6px 6px 22px";
  const fs = L ? 16 : 15;
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: L ? 16 : 12,
    padding: variant === "tertiary" ? "4px 0" : pad,
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-body)",
    fontWeight: 600,
    fontSize: fs,
    cursor: disabled ? "not-allowed" : "pointer",
    border: "1px solid transparent",
    transition: "background var(--duration-base) var(--ease-standard),box-shadow var(--duration-base) var(--ease-standard)",
    opacity: disabled ? .45 : 1
  };
  const v = {
    primary: {
      background: h && !disabled ? "var(--color-primary-700)" : "var(--color-primary-600)",
      color: "#fff"
    },
    secondary: {
      background: h && !disabled ? "var(--color-primary-50)" : "transparent",
      color: "var(--color-primary-600)",
      borderColor: "var(--color-primary-600)"
    },
    tertiary: {
      background: "transparent",
      color: "var(--color-primary-600)",
      padding: "4px 0"
    }
  }[variant];
  const d = L ? 40 : 32;
  const circ = variant === "tertiary" ? null : /*#__PURE__*/React.createElement("span", {
    style: {
      width: d,
      height: d,
      borderRadius: "50%",
      background: "var(--color-accent)",
      color: "#fff",
      display: "grid",
      placeItems: "center",
      transform: h && !disabled ? "translateX(4px)" : "none",
      transition: "transform var(--duration-base) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M12 5l7 7-7 7"
  })));
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      ...base,
      ...v,
      ...style
    }
  }, rest), children, variant === "tertiary" ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      transform: h && !disabled ? "translateX(4px)" : "none",
      transition: "transform var(--duration-base) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M12 5l7 7-7 7"
  }))) : arrow && circ);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  onDark = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: "16px",
      letterSpacing: "var(--tracking-eyebrow)",
      textTransform: "uppercase",
      color: onDark ? "#fff" : "var(--color-primary-600)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 1.5,
      background: "currentColor"
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  dir = "right",
  disabled = false,
  label,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label || (dir === "right" ? "Siguiente" : "Anterior"),
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: 48,
      height: 48,
      borderRadius: "50%",
      border: "1px solid var(--color-border)",
      background: h && !disabled ? "var(--color-primary-600)" : "#fff",
      color: h && !disabled ? "#fff" : "var(--color-primary-600)",
      display: "grid",
      placeItems: "center",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? .4 : 1,
      transition: "all var(--duration-base) var(--ease-standard)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      transform: dir === "left" ? "scaleX(-1)" : "none"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M12 5l7 7-7 7"
  })));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeading.jsx
try { (() => {
function SectionHeading({
  eyebrow,
  lead,
  tail,
  intro,
  onDark = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16,
      maxWidth: 760
    }
  }, eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    onDark: onDark
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "var(--text-h2)",
      lineHeight: "var(--lh-h2)",
      letterSpacing: "-0.01em",
      color: onDark ? "#fff" : "var(--color-primary-600)"
    }
  }, lead, " ", tail && /*#__PURE__*/React.createElement("span", {
    style: {
      color: onDark ? "var(--color-primary-300)" : "var(--color-primary-300)"
    }
  }, tail)), intro && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-body-l)",
      lineHeight: "var(--lh-body-l)",
      maxWidth: "var(--measure)",
      color: onDark ? "var(--color-primary-200)" : "var(--color-text-2)"
    }
  }, intro));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  tone = "neutral",
  children
}) {
  const t = {
    neutral: ["var(--color-surface-alt)", "var(--color-text-2)"],
    brand: ["var(--color-primary-100)", "var(--color-primary-700)"],
    success: ["#E3F4EA", "#176E3D"]
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      padding: "4px 12px",
      borderRadius: "var(--radius-sm)",
      background: t[0],
      color: t[1],
      fontFamily: "var(--font-body)",
      fontSize: 12,
      lineHeight: "16px",
      fontWeight: 600
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/CaseCard.jsx
try { (() => {
function CaseCard({
  industry,
  metric,
  challenge,
  cta = "Ver caso"
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: 340,
      padding: 32,
      display: "flex",
      flexDirection: "column",
      gap: 20,
      background: "#fff",
      border: "var(--border-card)",
      borderRadius: "var(--radius-md)",
      boxShadow: h ? "var(--shadow-2)" : "var(--shadow-1)",
      transform: h ? "translateY(-4px)" : "none",
      transition: "all var(--duration-base) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    tone: "brand"
  }, industry), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 56,
      lineHeight: 1,
      letterSpacing: "-0.02em",
      color: "var(--color-primary-600)"
    }
  }, metric), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: "22px",
      color: "var(--color-text-2)"
    }
  }, challenge), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontWeight: 600,
      fontSize: 15
    }
  }, cta, " \u2192"));
}
Object.assign(__ds_scope, { CaseCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/CaseCard.jsx", error: String((e && e.message) || e) }); }

// components/data/Metric.jsx
try { (() => {
function Metric({
  value,
  label,
  positive = false,
  onDark = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      minWidth: 160
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "var(--text-h1)",
      lineHeight: 1.05,
      letterSpacing: "-0.02em",
      color: positive ? "var(--color-accent)" : onDark ? "#fff" : "var(--color-primary-600)"
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: onDark ? "rgba(255,255,255,.25)" : "var(--color-border)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-small)",
      lineHeight: "var(--lh-small)",
      color: onDark ? "var(--color-primary-200)" : "var(--color-text-2)"
    }
  }, label));
}
Object.assign(__ds_scope, { Metric });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Metric.jsx", error: String((e && e.message) || e) }); }

// v11.js
try { (() => {
(() => {
  const $ = id => document.getElementById(id);
  const IP = {
    arrow: 'M5 12h14M12 5l7 7-7 7',
    left: 'M19 12H5M12 19l-7-7 7-7',
    menu: 'M4 6h16M4 12h16M4 18h16',
    x: 'M18 6L6 18M6 6l12 12',
    chev: 'M6 9l6 6 6-6',
    play: 'M7 4l13 8-13 8z',
    store: 'M3 9l1-5h16l1 5M4 9v11h16V9M9 20v-6h6v6',
    truck: 'M1 6h13v10H1zM14 10h5l3 3v3h-8M6 20a2 2 0 100-4 2 2 0 000 4zM18 20a2 2 0 100-4 2 2 0 000 4z',
    city: 'M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6',
    users: 'M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 11a4 4 0 100-8 4 4 0 000 8zM21 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8',
    inn: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z',
    clip: 'M21 12.5V7a2 2 0 00-2-2h-3M12 22a5 5 0 005-5V8a3 3 0 00-6 0v8',
    award: 'M12 15a6 6 0 100-12 6 6 0 000 12zM8.2 13.9L7 23l5-3 5 3-1.2-9.1',
    check: 'M20 6L9 17l-5-5',
    mail: 'M4 4h16v16H4zM22 6l-10 7L2 6',
    pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0116 0zM12 13a3 3 0 100-6 3 3 0 000 6z',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z'
  };
  const ic = (k, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${IP[k]}"/></svg>`;
  const btn = (t, c = '') => `<span class="btn ${c}">${t} <u>${ic('arrow', 14)}</u></span>`;
  const lgo = w => `<span role="img" aria-label="Artificial Dynamics" style="display:inline-block;flex:none;width:143px;height:32px;background:${w ? '#fff' : 'var(--color-primary-600)'};-webkit-mask:url(uploads/ad-76537457.png) left center/contain no-repeat;mask:url(uploads/ad-76537457.png) left center/contain no-repeat"></span>`;
  const prov = '<span class="tag" style="font-size:11px;padding:2px 8px">Provisional</span>';
  const PR = [['GoSharp', 'AI — Trade', 'Toda tu operación de ventas en una vista, con decisiones guiadas por IA.', 'Centraliza la operación de ventas en una sola herramienta y apoya la toma de decisiones con un motor de inteligencia artificial.'], ['Kvanto', 'AI — Sales', 'Tu fuerza de campo y el punto de venta, monitoreados en tiempo real.', 'Ejecución y monitoreo en tiempo real del desempeño de tu fuerza de campo y del punto de venta, con cumplimiento de visitas y comunicación.'], ['Radyus', 'AI — Logistics', 'Rutas y entregas bajo control, de la base al punto final.', 'Asigna rutas al personal, supervisa y controla el estado de las entregas, y garantiza la ejecución desde la base de operaciones hasta el punto final.'], ['VIZ', 'AI Vision', 'El comportamiento del shopper en tienda, analizado en tiempo real.', 'Captura y enriquece los datos del shopper y su experiencia en la tienda, y los analiza en tiempo real con redes neuronales para generar insights.'], ['CTRL+', 'RH', 'Gestión de personal de promotoría, rápida y verificada.', 'Integra las mejores prácticas de gestión de personal de promotoría, con expedientes digitales verificados y contrataciones en tiempo récord.']];
  const IN = [['store', 'Retail y Trade', 'Ejecución en tienda y anaquel.'], ['truck', 'Logística y distribución', 'Rutas, andenes y última milla.'], ['city', 'Ciudades y espacios públicos', 'Flujo y operación urbana.'], ['users', 'Talento y promotoría', 'Equipos de campo medibles.']];
  const LG = {
    'GoSharp': ['gosharp', 40],
    'Kvanto': ['kvanto', 44],
    'Radyus': ['radius', 44],
    'VIZ': ['viz', 52],
    'CTRL+': ['ctrl', 40]
  };
  const pimg = (n, w, k = 1) => `<img src="uploads/${LG[n][0]}.png" alt="${n}" style="height:${Math.round(32 * k)}px;max-width:132px;object-fit:contain;object-position:left center;width:auto;display:block;${w ? 'filter:brightness(0) invert(1)' : ''}">`;
  const D = (l, h) => `<div class="frl">${l}</div><div class="dkw"><div class="dk">${h}</div></div>`;
  const M = (l, h) => `<div><div class="frl">${l}</div><div class="mb">${h}</div></div>`;
  const hero = (inner, h = 520) => `<div class="photo" style="display:block;height:${h}px;position:relative;padding:0;text-align:left">${inner}</div>`;
  const dots = (n = 5, on = 0) => `<div class="dots">${Array.from({
    length: n
  }, (_, i) => `<i class="${i == on ? 'on' : ''}"></i>`).join('')}</div>`;
  const cb = (d, c = '') => `<span class="cb ${c}">${ic(d || 'arrow', 18)}</span>`;
  // ---- MESH 3D ----
  function meshInner(id, o) {
    const {
      w = 800,
      h = 300,
      nu = 34,
      nv = 22,
      ph = 0,
      dark = false,
      seed = 0,
      yaw = .45,
      sc = 1.5
    } = o;
    const col = dark ? ['#9AA6D8', '#6474BC', '#8FC3C4'] : ['#9AA6D8', '#3B4A99', '#6FB7B8'];
    const P = (i, j) => {
      let u = i / nu,
        v = j / nv;
      u += .055 * Math.sin(6.283 * (u * 1.4) + seed);
      v += .07 * Math.sin(6.283 * (v * 1.1) + seed * 1.7);
      const x = u - .5,
        y = v - .5;
      const z = .2 * Math.sin(5.2 * x + 3.1 * y + ph + seed) + .14 * Math.sin(8 * y - 4.4 * x - ph * .7) + .08 * Math.cos(11 * x * y * 2 + ph * .5);
      const c = Math.cos(yaw),
        s = Math.sin(yaw),
        X = x * c - y * s,
        Y = x * s + y * c,
        f = 1 / (1 + .55 * Y);
      return [(w / 2 + X * w * sc * f).toFixed(1), (h * .55 + Y * h * .9 * f - z * h * 1.2 * f).toFixed(1)];
    };
    let d = '';
    for (let i = 0; i <= nu; i++) {
      d += 'M' + Array.from({
        length: nv + 1
      }, (_, j) => P(i, j).join(' ')).join('L');
    }
    for (let j = 0; j <= nv; j++) {
      d += 'M' + Array.from({
        length: nu + 1
      }, (_, i) => P(i, j).join(' ')).join('L');
    }
    return `<defs><linearGradient id="mg${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${w}" y2="0"><stop offset="0" stop-color="${col[2]}"/><stop offset=".3" stop-color="${col[0]}"/><stop offset=".65" stop-color="${col[1]}"/><stop offset="1" stop-color="${col[2]}"/></linearGradient></defs><path d="${d}" fill="none" stroke="url(#mg${id})" stroke-width=".9" stroke-linejoin="round"/>`;
  }
  const MS = [];
  let mid = 0;
  function mesh(o = {}) {
    const id = 'm' + mid++;
    const dark = o.dark,
      op = o.op ?? (dark ? .4 : .5);
    const w = o.w || 800,
      h = o.h || 300;
    MS.push({
      id,
      o
    });
    return `<svg data-mesh="${id}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" style="opacity:${op}">${meshInner(id, o)}</svg>`;
  }
  function animate() {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    let last = 0;
    const t0 = performance.now();
    const els = MS.map(m => ({
      m,
      el: document.querySelector(`[data-mesh="${m.id}"]`)
    }));
    (function f(t) {
      if (t - last > 66) {
        last = t;
        const ph = (t - t0) / 25000 * 6.283;
        els.forEach(({
          m,
          el
        }) => {
          if (el && m.o.anim) {
            const r = el.getBoundingClientRect();
            if (r.bottom > 0 && r.top < innerHeight) el.innerHTML = meshInner(m.id, {
              ...m.o,
              ph: ph + (m.o.ph || 0)
            });
          }
        });
      }
      requestAnimationFrame(f);
    })(0);
  }
  // ---- sections ----
  let H = '';
  // 1.1 nav
  const links = s => ['Soluciones', 'Industrias', 'Casos', 'Nosotros', 'Insights'].map((l, i) => `<span class="nl ${i == 0 && s == 'a' ? 'a' : ''}">${l}${i < 2 ? ic('chev', 14) : ''}</span>`).join('');
  const nav = (c, open) => `<div class="nav ${c}">${lgo(c == 't')}<div class="ls">${links(open ? 'a' : '')}</div><div style="display:flex;gap:20px;align-items:center"><span class="lang"><span class="on"><b>ES</b></span><span>PT</span></span>${btn('Contacto', '')}</div></div>`;
  const ddS = `<div class="dd" style="width:560px;padding-bottom:24px;position:absolute;left:380px;top:72px;z-index:3">${PR.map((p, i) => `<div class="it ${i == 1 ? 'h' : ''}"><span style="width:132px;flex:none;display:flex;align-items:center;min-height:40px">${pimg(p[0], 0)}</span><small style="flex:1;align-self:center">${p[2]}</small></div>`).join('')}<div style="padding:12px 14px 4px"><a href="#s9b" style="font-weight:600;font-size:14px">Ver todas las soluciones →</a></div></div>`;
  const ddI = `<div class="dd" style="width:460px;position:absolute;left:500px;top:72px;z-index:3">${IN.map((p, i) => `<div class="it ${i == 0 ? 'h' : ''}"><span class="ico">${ic(p[0])}</span><div><b>${p[1]}</b><small>${p[2]}</small></div></div>`).join('')}</div>`;
  H += `<h3>1.1 Navegación principal</h3>` + D('Transparente sobre imagen · desplegable Soluciones', hero(`<div style="position:absolute;inset:0 0 auto 0">${nav('t', 1)}</div>${ddS}<div style="position:absolute;left:80px;bottom:60px;font:500 13px var(--font-body);color:#fff9">Imagen de hero (marcador)</div>`, 520)) + D('Sólida con scroll (sombra nivel 1) · desplegable Industrias', `<div style="height:340px;position:relative;background:var(--color-surface-alt)">${nav('s', 0).replace('nl ', 'nl ')}${ddI}</div>`) + `<div class="frl">Estados de enlace</div><div class="card st" style="gap:40px">${['', 'h', 'a', 'f', 'd'].map((c, i) => `<div><span class="nl ${c}">Casos</span><div class="lab">${['default', 'hover', 'activo', 'focus', 'disabled'][i]}</div></div>`).join('')}</div>` + `<div class="row"><div>${M('Móvil · barra', `<div class="nav s" style="padding:0 20px;height:var(--nav-height-mobile)">${lgo()}<div style="display:flex;gap:12px;align-items:center"><span class="btn" style="padding:4px 4px 4px 16px;font-size:14px;gap:8px">Contacto <u style="width:28px;height:28px">${ic('arrow', 12)}</u></span><span style="width:44px;height:44px;display:grid;place-items:center">${ic('menu', 24)}</span></div></div><div class="photo" style="height:120px;border-radius:0">Hero</div>`)}</div>
<div>${M('Móvil · menú a pantalla completa', `<div style="background:var(--color-primary-600);color:#fff;height:760px;padding:0 20px 24px;display:flex;flex-direction:column"><div style="height:64px;display:flex;justify-content:space-between;align-items:center">${lgo(1)}<span style="width:44px;height:44px;display:grid;place-items:center">${ic('x', 24)}</span></div>
<div style="font:600 32px/40px var(--font-display);display:grid;flex:1;align-content:start"><div style="padding:14px 0;border-bottom:1px solid #fff3"><div style="display:flex;justify-content:space-between">Soluciones ${ic('chev', 24)}</div><div style="font:500 16px/24px var(--font-body);display:grid;gap:14px;padding:16px 0 4px;color:var(--color-primary-100)">${PR.map(p => `<span><b>${p[0]}</b> · ${p[1]}</span>`).join('')}</div></div><div style="padding:14px 0;border-bottom:1px solid #fff3;display:flex;justify-content:space-between">Industrias ${ic('chev', 24)}</div><div style="padding:14px 0;border-bottom:1px solid #fff3">Casos</div><div style="padding:14px 0;border-bottom:1px solid #fff3">Nosotros</div><div style="padding:14px 0">Insights</div></div>
<div style="display:flex;justify-content:space-between;align-items:center"><span class="lang" style="color:#fff"><span class="on"><b style="color:var(--color-primary-600)">ES</b></span><span>PT</span></span><span class="btn" style="background:#fff;color:var(--color-primary-600)">Contacto <u>${ic('arrow', 14)}</u></span></div></div>`)}</div></div>`;
  // 1.2 floating
  const fc = (i, w) => `<div class="fc" ${w ? `style="width:100%"` : ''}><div class="tn photo" style="padding:0">Miniatura 16:9</div><div style="margin-bottom:8px">${pimg(PR[i][0], 1, .875)}</div><p>${PR[i][2]}</p>${dots(5, i)}</div>`;
  H += `<h3>1.2 Tarjeta flotante de producto</h3>` + D('Desktop · sobre hero', hero(`<div style="position:absolute;left:80px;top:140px;font:600 72px/80px var(--font-display);color:#fff;max-width:14ch">IA que opera contigo.</div><div style="position:absolute;right:80px;bottom:60px">${fc(0)}</div>`, 520)) + `<div class="row">${M('Móvil · debajo del titular', `<div class="photo" style="display:block;height:300px;border-radius:0;text-align:left;padding:24px"><div style="font:600 44px/50px var(--font-display);margin-top:80px">IA que opera contigo.</div></div><div style="padding:20px">${fc(2, 1)}</div>`)}</div>`;
  // 1.3 industry
  const ind = (i, h, w) => `<div class="ic4 ${h ? 'h' : ''}" ${w ? `style="width:${w}px"` : ''}><div class="photo">4:5 · ${IN[i][1]} (marcador)</div><div class="tx"><div><b>${IN[i][1]}</b><small>${IN[i][2]}</small></div>${cb('arrow', 'g')}</div></div>`;
  H += `<h3>1.3 Tarjeta de industria</h3>` + D('Desktop · default / hover (+4 px, sombra 2, imagen 103%) / focus', `<div class="row" style="padding:64px 80px">${ind(0)}${ind(1, 1)}<div style="outline:2px solid var(--color-primary-400);outline-offset:4px;border-radius:16px">${ind(2)}</div>${ind(3)}</div>`) + `<div class="row">${M('Móvil', `<div style="padding:20px">${ind(0, 0, 350)}</div>`)}</div>`;
  // 1.4 solution stack
  const stk = (i, bl) => `<div class="stk ${bl ? 'bl' : ''}"><div class="b2"></div><div class="b1"></div><div class="top" style="display:grid;gap:14px">${pimg(PR[i][0], bl)}<p style="margin:0;color:var(--color-ink);font-size:16px;line-height:24px">${PR[i][3]}</p><a href="#s9b" style="font-weight:600;color:var(--color-primary-600)">Conoce ${PR[i][0]} →</a></div></div>`;
  const ctl = on => `<div style="display:flex;gap:16px;align-items:center;width:420px;margin-top:8px"><b style="font:600 14px var(--font-body);${on ? 'color:#fff' : ''}">1 / 5</b><div class="prog" style="${on ? 'background:#fff4' : ''}"><i style="width:20%"></i></div>${cb('left', on ? 'dk2' : '')}${cb('arrow', on ? 'dk2' : '')}</div>`;
  H += `<h3>1.4 Tarjeta de solución · carrusel apilado</h3>` + D('Desktop · sobre blanco y sobre #27357B', `<div class="row" style="padding:64px 80px;gap:64px"><div>${stk(0)}${ctl()}</div><div class="band" style="padding:48px;border-radius:24px"><div>${stk(1, 1)}${ctl(1)}</div></div></div>`);
  // 1.5 case horizontal
  const csH = (m, t, c) => `<div style="display:flex;gap:40px;align-items:center;background:#fff;color:var(--color-ink);border-radius:24px;padding:40px;width:720px"><div style="font:600 72px/80px var(--font-display);color:var(--color-primary-600);letter-spacing:-.02em;min-width:260px">${m}</div><div style="display:grid;gap:12px"><span class="tag" style="justify-self:start">${t}</span><span style="font-size:16px">${c}</span><a href="#s9b" style="font-weight:600">Ver caso →</a></div></div>`;
  H += `<h3>1.5 Tarjeta de caso · variante horizontal</h3>` + D('Desktop · carrusel sobre banda azul', `<div class="band" style="border-radius:0;padding:64px 80px"><div class="row">${csH('-42%', 'Retail', 'Quiebres de inventario en anaquel (provisional).')}${csH('+18%', 'Logística', 'Entregas a tiempo en última milla (provisional).')}</div><div style="display:flex;gap:24px;align-items:center;margin-top:32px">${dots(4, 0)}<span style="flex:1"></span>${cb('left', 'dk2')}${cb('arrow', 'dk2')}</div></div>`) + `<div class="row">${M('Móvil', `<div class="band" style="border-radius:0;padding:24px 20px"><div style="background:#fff;color:var(--color-ink);border-radius:24px;padding:24px;display:grid;gap:12px"><span class="tag" style="justify-self:start">Retail</span><b style="font:600 44px/50px var(--font-display);color:var(--color-primary-600)">-42%</b><span style="font-size:15px">Quiebres de inventario en anaquel (provisional).</span><a href="#s9b" style="font-weight:600">Ver caso →</a></div></div>`)}</div>`;
  // 1.6 news
  const tabs = a => `<div class="st" style="gap:32px;border-bottom:1px solid var(--color-border);font-weight:500;overflow-x:auto;white-space:nowrap;flex-wrap:nowrap">${['Todo', 'Blog', 'Noticias', 'Eventos'].map((t, i) => `<span style="padding:12px 0;${i == a ? 'color:var(--color-primary-600);border-bottom:2px solid var(--color-primary-600)' : 'color:var(--color-text-2)'}">${t}</span>`).join('')}</div>`;
  const nc = (t, tt, d) => `<div class="nc"><div class="ph2 ph">3:2 imagen</div><span class="tag" style="justify-self:start">${tt}</span><div style="font:600 20px/28px var(--font-display)">${t}</div><div class="dt"><b>${d[0]}</b><small>${d[1]}<br>${d[2]}</small></div></div>`;
  H += `<h3>1.6 Noticias e Insights</h3>` + D('Desktop · pestañas, destacada y compactas', `<div style="padding:64px 80px;display:grid;gap:32px">${tabs(0)}<div class="row"><div class="nw big"><div class="photo">3:2 imagen destacada</div><div class="tx"><span class="tag">Noticia</span><div style="font:600 28px/36px var(--font-display)">Titular de noticia destacada provisional sobre IA en operación</div></div></div>${nc('Titular de blog provisional', 'Blog', ['12', 'Mar', '2026'])}${nc('Evento provisional de industria', 'Evento', ['03', 'Abr', '2026'])}</div></div>`) + `<div class="row">${M('Móvil', `<div style="padding:20px;display:grid;gap:20px">${tabs(1)}<div class="nw" style="aspect-ratio:3/2"><div class="photo">3:2</div><div class="tx" style="left:20px;right:20px;bottom:20px"><span class="tag">Noticia</span><div style="font:600 22px/28px var(--font-display)">Titular destacado provisional</div></div></div>${nc('Titular de blog provisional', 'Blog', ['12', 'Mar', '2026']).replace('class="nc"', 'class="nc" style="width:100%"')}</div>`)}</div>`;
  // 1.7 linkedin
  const lk = p => `<div class="lk"><div class="th photo" style="padding:0">1:1${p ? `<span class="pl2">${ic('play', 22)}</span>` : ''}</div><div class="au"><i>AD</i><div><b>Artificial Dynamics</b><br><span style="color:var(--color-text-3)">hace 3 días</span></div><span style="margin-left:auto;color:var(--color-primary-600)">${ic('inn', 20)}</span></div><p>Extracto provisional de la publicación: cómo la visión por computadora convierte imágenes de anaquel en decisiones de reposición para equipos de campo en toda la región.</p><a href="#s9b" style="font-weight:600;font-size:14px">Leer más →</a></div>`;
  H += `<h3>1.7 Publicación de LinkedIn</h3>` + D('Desktop · fila de 4', `<div class="row" style="padding:64px 80px;flex-wrap:nowrap">${lk(1)}${lk()}${lk(1)}${lk()}</div>`) + `<div class="row">${M('Móvil · carrusel deslizable', `<div class="sc" style="padding:20px;gap:12px">${lk(1).replace('class="lk"', 'class="lk" style="width:290px"')}${lk().replace('class="lk"', 'class="lk" style="width:290px"')}</div>`)}</div>`;
  // 1.8 carousel controls
  H += `<h3>1.8 Controles de carrusel</h3><div class="card" style="display:grid;gap:24px"><div class="st">${[['', 'default'], ['h', 'hover'], ['f', 'focus'], ['d', 'disabled']].map(c => `<div>${cb('arrow', c[0])}<div class="lab">${c[1]}</div></div>`).join('')}</div><div class="st" style="gap:48px"><div>${dots(5, 0)}<div class="lab">Puntos · activo alargado verde #1F9D55</div></div><div style="width:240px"><div class="prog"><i style="width:40%"></i></div><div class="lab">Barra de progreso</div></div></div></div>`;
  // 1.9 form
  const fl = (l, ph, c = '', help = '') => `<div class="fld"><label>${l}</label><input class="inp ${c}" ${c == 'd' ? 'disabled' : ''} placeholder="${ph}">${help}</div>`;
  const formDemo = `<div class="row" style="gap:16px">${['Quiero una demo', 'Prensa', 'Alianzas', 'Trabaja con nosotros'].map((t, i) => `<span class="pill2 ${i == 0 ? 'on' : ''}">${t}</span>`).join('')}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:24px">${fl('Nombre', 'Ana Torres')}${fl('Correo corporativo', 'ana@empresa.com')}${fl('Empresa', 'Empresa S.A.')}${fl('Cargo', 'Directora comercial')}<div class="fld"><label>País</label><select class="inp"><option>México</option><option>Brasil</option><option>Otro</option></select></div><div class="fld"><label>Producto de interés</label><select class="inp"><option>No estoy seguro</option>${PR.map(p => `<option>${p[0]}</option>`).join('')}</select></div></div><div class="fld" style="margin-top:20px"><label>Mensaje</label><textarea class="inp" rows="4" style="resize:vertical;min-height:112px" placeholder="Cuéntanos tu reto"></textarea></div><div class="chk" style="margin:20px 0"><i class="on">${ic('check', 14)}</i>Acepto el aviso de privacidad.</div>${btn('Enviar solicitud', '')}`;
  const formJob = `<div class="row" style="gap:16px">${['Quiero una demo', 'Prensa', 'Alianzas', 'Trabaja con nosotros'].map((t, i) => `<span class="pill2 ${i == 3 ? 'on' : ''}">${t}</span>`).join('')}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:24px">${fl('Nombre', '')}${fl('Correo', '')}<div class="fld"><label>Área de interés</label><select class="inp"><option>Ingeniería de IA</option></select></div>${fl('Enlace a LinkedIn', 'linkedin.com/in/…')}</div><div class="fld" style="margin-top:20px"><label>CV adjunto</label><div class="inp" style="display:flex;gap:10px;align-items:center;color:var(--color-text-2);border-style:dashed">${ic('clip')} Adjuntar archivo (PDF, máx. 5 MB)</div></div>`;
  const side = `<div class="band" style="padding:32px;display:grid;gap:24px;align-self:start">${[['México', 'Av. Ejemplo 123, CDMX', '+52 55 0000 0000'], ['Brasil', 'Av. Exemplo 456, São Paulo', '+55 11 0000 0000']].map(o => `<div><b style="font:600 20px var(--font-display)">${o[0]}</b><div style="color:var(--color-primary-200);font-size:14px;line-height:22px">${o[1]}<br>${o[2]}<br>contacto@ejemplo.com</div></div>`).join('')}${prov}</div>`;
  H += `<h3>1.9 Formulario de contacto</h3>` + D('Desktop · “Quiero una demo”', `<div style="padding:64px 80px;display:grid;grid-template-columns:1fr 340px;gap:48px"><div>${formDemo}</div>${side}</div>`) + D('Desktop · “Trabaja con nosotros” (cambian los campos) y envío exitoso', `<div style="padding:64px 80px;display:grid;grid-template-columns:1fr 1fr;gap:48px"><div>${formJob}</div><div style="border:1px solid var(--color-success);background:#F0FAF4;border-radius:24px;padding:48px;display:grid;gap:12px;align-content:center;justify-items:start"><span style="width:56px;height:56px;border-radius:50%;background:var(--color-success);color:#fff;display:grid;place-items:center">${ic('check', 28)}</span><b style="font:600 28px/36px var(--font-display)">Solicitud enviada</b><span style="color:var(--color-text-2)">Gracias, te responderemos en 1–2 días hábiles. (Provisional)</span></div></div>`) + `<div class="frl">Estados de campo</div><div class="card" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px">${fl('Vacío', 'Placeholder')}${fl('Enfocado', '', 'f')}${fl('Completo', '', 'ok2').replace('placeholder=""', 'value="Ana Torres"')}${fl('Error', '', 'e', '<small style="color:var(--color-error)">Ingresa un correo válido.</small>').replace('placeholder=""', 'value="ana@"')}${fl('Deshabilitado', 'No disponible', 'd')}</div><div class="row">${M('Móvil', `<div style="padding:20px;display:grid;gap:16px"><div class="sc" style="gap:8px;flex-wrap:nowrap">${['Quiero una demo', 'Prensa', 'Alianzas', 'Trabaja con nosotros'].map((t, i) => `<span class="pill2 ${i == 0 ? 'on' : ''}">${t}</span>`).join('')}</div>${fl('Nombre', 'Ana Torres')}${fl('Correo corporativo', 'ana@empresa.com')}<div class="chk"><i class="on">${ic('check', 14)}</i>Acepto el aviso de privacidad.</div>${btn('Enviar solicitud', 'L')}</div>`)}</div>`;
  // 1.10 about
  const ex = (n, c, ini) => `<div class="ex"><div class="pt ${ini ? 'ini' : ''}">${ini ? ini : 'Foto 4:5 · fondo y encuadre uniformes'}</div><div><b style="font:600 18px var(--font-display)">${n}</b><div style="font-size:14px;color:var(--color-text-2)">${c}</div></div><span style="color:var(--color-primary-600)">${ic('inn')}</span></div>`;
  const rc = `<div class="card" style="width:300px;padding:0;overflow:hidden"><div class="ph" style="aspect-ratio:3/2;border-radius:0">Imagen</div><div style="padding:20px"><b style="font:600 18px/26px var(--font-display)">Global AI Solution Innovation Award</b><div style="font-size:14px;color:var(--color-text-2)">Huawei Connect, Shanghái · 2023</div></div></div>`;
  const tl = [['2011', 'Nace GoSharp', 'Los fundadores identifican la necesidad de transformar la forma de hacer negocios.'], ['2017', 'Startup más innovadora de LATAM', 'Reconocimiento de la revista Mundo Ejecutivo.'], ['2021', 'Nace Artificial Dynamics', 'El laboratorio se constituye como marca madre.'], ['2024', 'Alianza y CTRL+', 'Alianza con Grupo Somos Uno y llegada de CTRL+.']];
  H += `<h3>1.10 Nosotros</h3>` + D('Desktop', `<div style="padding:64px 80px;display:grid;gap:48px"><div class="row">${ex('Nombre Apellido', 'Cargo (provisional)')}${ex('Nombre Apellido', 'Cargo (provisional)', 'NA')}${rc}</div><div class="tl">${tl.map(t => `<div><b>${t[0]}</b><h4>${t[1]}</h4><p>${t[2]}</p></div>`).join('')}</div></div>`) + `<div class="row">${M('Móvil', `<div style="padding:20px;display:grid;gap:24px"><div class="tlv">${tl.map(t => `<div><b>${t[0]}</b><h4 style="margin:6px 0;font:600 18px var(--font-display)">${t[1]}</h4><div style="font-size:14px;color:var(--color-text-2)">${t[2]}</div></div>`).join('')}</div>${ex('Nombre Apellido', 'Cargo', 'NA').replace('class="ex"', 'class="ex" style="width:100%"')}</div>`)}</div>`;
  // 1.11 logos
  H += `<h3>1.11 Franja de logos de producto</h3><div class="card st" style="justify-content:space-between;padding:32px 48px">${PR.map(p => pimg(p[0], 0)).join('')}</div><div class="band st" style="justify-content:space-between;margin-top:16px;padding:32px 48px;border-radius:24px">${PR.map(p => pimg(p[0], 1)).join('')}</div><div class="lab">Logos de producto adjuntos; versión blanca = el mismo archivo en blanco plano. Alturas ópticas equilibradas por logo, espaciado uniforme.</div>`;
  // 1.12 footer
  const cols = [['Soluciones', PR.map(p => p[0])], ['Industrias', IN.map(i => i[1])], ['Compañía', ['Nosotros', 'Casos', 'Insights', 'Trabaja con nosotros']]];
  const footD = `<div class="ft"><div style="display:flex;justify-content:space-between;align-items:center;gap:48px"><h2 style="margin:0;font:600 40px/48px var(--font-display);max-width:18ch">Hablemos de tu operación.</h2>${btn('Contacto', 'i')}</div><hr><div style="display:grid;grid-template-columns:repeat(3,1fr) 1.4fr;gap:32px">${cols.map(c => `<div><h5>${c[0]}</h5>${c[1].map(l => `<a href="#">${l}</a>`).join('')}</div>`).join('')}<div><h5>Contacto</h5><a>México · Av. Ejemplo 123, CDMX</a><a>Brasil · Av. Exemplo 456, São Paulo</a><a>contacto@ejemplo.com</a><a>+52 55 0000 0000 · +55 11 0000 0000</a>${prov}</div></div><hr><div style="display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap">${lgo(1)}<span style="display:flex;gap:16px">${ic('inn', 22)}${ic('mail', 22)}</span><span style="display:flex;gap:24px;font-size:13px;color:var(--color-primary-200)"><span>Términos y condiciones</span><span>Aviso de privacidad</span><span>Código de ética</span></span><span class="lang" style="color:#fff"><span class="on"><b style="color:var(--color-primary-600)">ES</b></span><span>PT</span></span><span style="font-size:13px;color:var(--color-primary-200)">© 2026 Artificial Dynamics</span></div></div>`;
  const footM = `<div class="ft" style="padding:40px 20px"><h2 style="font:600 28px/34px var(--font-display);margin:0 0 24px">Hablemos de tu operación.</h2>${btn('Contacto', 'i')}<div style="margin-top:32px">${cols.map((c, i) => `<details ${i == 0 ? 'open' : ''}><summary>${c[0]}${ic('chev', 18)}</summary>${c[1].map(l => `<a href="#">${l}</a>`).join('')}</details>`).join('')}<details><summary>Contacto${ic('chev', 18)}</summary><a>México · Av. Ejemplo 123</a><a>Brasil · Av. Exemplo 456</a><a>contacto@ejemplo.com</a></details></div><div style="display:grid;gap:16px;margin-top:24px">${lgo(1)}<span style="display:flex;gap:16px">${ic('inn', 22)}${ic('mail', 22)}</span><span style="font-size:13px;color:var(--color-primary-200)">Términos y condiciones · Aviso de privacidad · Código de ética</span><span class="lang" style="color:#fff;justify-self:start"><span class="on"><b style="color:var(--color-primary-600)">ES</b></span><span>PT</span></span><span style="font-size:13px;color:var(--color-primary-200)">© 2026 Artificial Dynamics</span></div></div>`;
  H += `<h3>1.12 Footer</h3>` + D('Desktop', footD) + `<div class="row">${M('Móvil · columnas en acordeón', footM)}</div>`;
  // 1.13 cta
  H += `<h3>1.13 Sección de cierre</h3>` + D('Desktop', `<div class="cta">${mesh({
    w: 1440,
    h: 560,
    dark: 1,
    anim: 1,
    seed: 2
  })}<h2>Llevemos la IA a tu operación.</h2><p>Cuéntanos tu reto y construimos juntos resultados medibles.</p>${btn('Contacto', 'i L')}</div>`) + `<div class="row">${M('Móvil', `<div class="cta" style="padding:80px 20px">${mesh({
    w: 390,
    h: 520,
    dark: 1,
    seed: 3,
    nu: 22,
    nv: 16
  })}<h2 style="font-size:44px;line-height:50px">Llevemos la IA a tu operación.</h2><p style="font-size:16px">Cuéntanos tu reto.</p>${btn('Contacto', 'i L')}</div>`)}</div>`;
  $('v11').innerHTML = H;
  // mesh doc
  const mp = (t, dark, kind, seed) => `<div><div class="msh" style="background:${dark ? 'var(--color-primary-900)' : '#fff'};color:${dark ? '#fff' : 'var(--color-ink)'}"><span>${t}</span>${kind == 'hero' ? mesh({
    w: 800,
    h: 300,
    dark,
    seed,
    anim: 1
  }).replace('<svg', '<svg style="top:auto;height:60%;bottom:0;opacity:' + (dark ? .4 : .5) + '"').replace('style="opacity', 'data-x="') : kind == 'trans' ? `<div style="position:absolute;inset:0;background:${dark ? 'var(--color-primary-800)' : 'var(--color-surface-alt)'};top:50%"></div>` + mesh({
    w: 800,
    h: 300,
    dark,
    seed: seed + 1,
    anim: 1,
    yaw: .2
  }) : mesh({
    w: 800,
    h: 300,
    dark,
    seed: seed + 2,
    anim: 1,
    sc: 1.8
  })}</div></div>`;
  $('meshdoc').innerHTML = `<div class="g g3" style="margin-top:24px">${[['Borde del hero', 'hero'], ['Transición entre secciones', 'trans'], ['Fondo de cierre', 'bg']].map((a, i) => mp(a[0] + ' · claro', 0, a[1], i * 3)).join('')}${[['Borde del hero', 'hero'], ['Transición entre secciones', 'trans'], ['Fondo de cierre', 'bg']].map((a, i) => mp(a[0] + ' · primary-900', 1, a[1], i * 3 + 1)).join('')}</div>
<h3>Incorrecto</h3><div class="g g2"><div class="no"><div class="msh" style="height:160px;padding:24px;background:#fff">${mesh({
    w: 800,
    h: 300,
    op: .5
  })}<p style="position:relative;margin:0;color:var(--color-ink)">Texto largo sobre la malla: pierde legibilidad y distrae del mensaje.</p></div>Detrás de texto largo</div><div class="no"><div class="msh" style="height:160px">${mesh({
    w: 800,
    h: 300,
    op: .9,
    seed: 5
  })}${mesh({
    w: 800,
    h: 300,
    op: .9,
    seed: 6,
    yaw: -.5
  })}</div>Más de una por pantalla, opacidad &gt; 60% o colores fuera de paleta</div></div>
<h3>Especificación</h3><div class="card"><table><tr><th>Propiedad<th>Valor</tr><tr><td>Geometría<td>Retícula 34×22 deformada por suma de senoidales; rotación 26°, perspectiva y densidad variable donde se curva</tr><tr><td>Color<td>Degradado primary-300 → primary-500 → azul verdoso #6FB7B8 en extremos (#8FC3C4 sobre oscuro)</tr><tr><td>Trazo<td><code>--mesh-stroke</code> 0.9px</tr><tr><td>Opacidad<td>Fondo claro 35–60% (<code>--mesh-opacity-light-*</code>) · fondo azul 25–45% (<code>--mesh-opacity-dark-*</code>)</tr><tr><td>Animación<td>Deriva lenta de fase de la superficie, ciclo <code>--mesh-cycle</code> 25 s (rango 20–30 s), lineal y continua, sin cambios bruscos; solo se actualiza en viewport; desactivada con <code>prefers-reduced-motion</code></tr></table><p style="margin:12px 0 0">En código: calcular la superficie con <code>z = Σ sin(k·x + φ·t)</code> en canvas/SVG y avanzar φ con requestAnimationFrame a ≤ 20 fps. Las muestras de este documento están animadas.</p></div>`;
  // mobile v1.0
  const mm = `<div class="row"><div>${M('Botones', `<div style="padding:20px;display:grid;gap:12px;justify-items:stretch">${btn('Solicitar demo', 'L').replace('class="btn L"', 'class="btn" style="justify-content:space-between;min-height:56px"')}${btn('Ver más', 's').replace('class="btn s"', 'class="btn s" style="justify-content:space-between;min-height:48px"')}<span style="font-weight:600;color:var(--color-primary-600);min-height:44px;display:flex;align-items:center">Explorar →</span><div class="st">${cb('left')}${cb('arrow')}</div></div>`)}</div>
<div>${M('Cifras · cuadrícula de 2', `<div class="band" style="border-radius:0;padding:32px 20px;display:grid;grid-template-columns:1fr 1fr;gap:24px">${[['+18%', 'Ventas en tienda'], ['3.2 M', 'Visitas analizadas'], ['-42%', 'Quiebres'], ['98%', 'Disponibilidad']].map(c => `<div><div style="font:600 36px/42px var(--font-display)">${c[0]}</div><hr style="border:0;border-top:1px solid #fff4;margin:8px 0"><small style="color:var(--color-primary-200)">${c[1]}</small></div>`).join('')}</div><div style="padding:20px;display:grid;gap:16px">${[['+18%', 'Ventas en tienda']].map(c => `<div><div style="font:600 36px/42px var(--font-display);color:var(--color-accent)">${c[0]}</div><hr style="border:0;border-top:1px solid var(--color-border);margin:8px 0"><small>${c[1]} · columna</small></div>`)}</div>`)}</div>
<div>${M('Eyebrow, titular, tag y caso', `<div style="padding:24px 20px;display:grid;gap:16px"><div class="eb" style="margin:0">Soluciones</div><div style="font:600 28px/34px var(--font-display);color:var(--color-primary-600)">IA aplicada a la operación, <span style="color:var(--color-primary-300)">con resultados medibles.</span></div><p style="margin:0;font-size:16px;line-height:24px">Párrafo introductorio provisional.</p><div class="st"><span class="tag">Retail</span><span class="tag">Blog</span></div><div class="card" style="display:grid;gap:12px"><span class="tag" style="justify-self:start">Logística</span><b style="font:600 44px/50px var(--font-display);color:var(--color-primary-600)">-23%</b><span style="font-size:15px">Tiempo de ruta (provisional).</span><a href="#s9c" style="font-weight:600">Ver caso →</a></div></div>`)}</div>
<div>${M('Campos y pestañas (scroll horizontal)', `<div style="padding:20px;display:grid;gap:16px">${tabs(0)}${fl('Nombre', 'Ana Torres')}${fl('Correo', '', 'f')}${fl('Teléfono', '', 'e', '<small style="color:var(--color-error)">Ingresa un teléfono válido.</small>').replace('placeholder=""', 'value="123"')}</div>`)}</div></div>`;
  $('v11m').innerHTML = mm;
  // accent check
  const chk = document.createElement('div');
  chk.className = 'card';
  chk.style.marginTop = '32px';
  const t1 = document.querySelector('.btn u'),
    t2 = document.querySelector('.prog i'),
    t3 = document.querySelector('.dots i.on');
  const rgb = e => {
    const c = getComputedStyle(e).backgroundColor.match(/\d+/g).map(Number);
    return '#' + c.slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join('').toUpperCase();
  };
  chk.innerHTML = `<b>Verificación del acento (esperado #1F9D55)</b><table><tr><td>Muestrario<td>#1F9D55 ✓<tr><td>Círculo de flecha del botón<td>${rgb(t1)} ${rgb(t1) == '#1F9D55' ? '✓' : '✕'}<tr><td>Barra de progreso<td>${rgb(t2)} ${rgb(t2) == '#1F9D55' ? '✓' : '✕'}<tr><td>Punto activo de paginación<td>${rgb(t3)} ${rgb(t3) == '#1F9D55' ? '✓' : '✕'}</table>`;
  $('s12').appendChild(chk);
  // tokens
  const tk = $('tk');
  const add = [['--mesh-opacity-light-min', '0.35', 'Malla sobre claro (mín.)'], ['--mesh-opacity-light-max', '0.6', 'Malla sobre claro (máx.)'], ['--mesh-opacity-dark-min', '0.25', 'Malla sobre azul (mín.)'], ['--mesh-opacity-dark-max', '0.45', 'Malla sobre azul (máx.)'], ['--mesh-stroke', '0.9px', 'Trazo de la malla'], ['--mesh-cycle', '25s', 'Ciclo de animación de la malla (20–30 s)'], ['--blur-card', '16px', 'Desenfoque de tarjeta flotante'], ['--card-floating-bg', 'rgba(18,24,56,.7)', 'Fondo tarjeta flotante (primary-900 al 70%)'], ['--card-floating-width', '280px', 'Ancho tarjeta flotante'], ['--nav-height-desktop', '80px', 'Altura navegación desktop'], ['--nav-height-mobile', '64px', 'Altura navegación móvil'], ['--card-industry-width', '300px', 'Tarjeta de industria'], ['--card-solution-width', '420px', 'Tarjeta de solución'], ['--card-case-width', '340px', 'Tarjeta de caso'], ['--card-news-featured-width', '640px', 'Noticia destacada'], ['--card-linkedin-width', '300px', 'Tarjeta LinkedIn'], ['--card-exec-width', '280px', 'Tarjeta de directivo'], ['--tap-target-min', '44px', 'Área táctil mínima']];
  tk.insertAdjacentHTML('beforeend', '<tr><th colspan="3" style="color:var(--color-primary-600)">Nuevos en v1.1 / v1.2</tr>' + add.map(t => `<tr><td><code>${t[0]}</code><td>${t[1]}<td>${t[2]}</tr>`).join(''));
  animate();
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "v11.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.CaseCard = __ds_scope.CaseCard;

__ds_ns.Metric = __ds_scope.Metric;

})();
