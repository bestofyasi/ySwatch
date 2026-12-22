// Runs inside the page. Must stay self-contained, because Playwright serialises it.
export function audit({ touch }) {
  const findings = [];
  const add = (level, rule, where, detail) => findings.push({ level, rule, where, detail });

  const describe = (el) => {
    const id = el.id ? `#${el.id}` : "";
    const classes = [...el.classList].slice(0, 2).map((name) => `.${name}`).join("");
    const text = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ");
    return `${el.tagName.toLowerCase()}${id}${classes}${text ? ` "${text.slice(0, 40)}"` : ""}`;
  };

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const paint = canvas.getContext("2d", { willReadFrequently: true });
  const cache = new Map();
  const rgba = (color) => {
    if (!cache.has(color)) {
      paint.clearRect(0, 0, 1, 1);
      paint.fillStyle = "#000";
      paint.fillStyle = color;
      paint.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = paint.getImageData(0, 0, 1, 1).data;
      cache.set(color, [r, g, b, a / 255]);
    }
    return cache.get(color);
  };
  const over = (top, bottom) => {
    const a = top[3] + bottom[3] * (1 - top[3]);
    if (!a) return [0, 0, 0, 0];
    return [0, 1, 2]
      .map((i) => (top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / a)
      .concat(a);
  };
  const luminance = ([r, g, b]) => {
    const [x, y, z] = [r, g, b].map((v) => {
      const c = v / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };
  const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };

  const visible = (el) => {
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const box = el.getBoundingClientRect();
    if (box.width <= 1 || box.height <= 1) return false;
    const style = getComputedStyle(el);
    return !(style.clipPath === "inset(50%)" || style.clip === "rect(0px, 0px, 0px, 0px)");
  };
  const opacityOf = (el) => {
    let value = 1;
    for (let node = el; node; node = node.parentElement) value *= Number(getComputedStyle(node).opacity);
    return value;
  };

  // The colours behind a text element, or null when an image or gradient is involved.
  const backdrop = (el, box) => {
    const x = Math.min(Math.max(box.left + box.width / 2, 0), innerWidth - 1);
    const y = Math.min(Math.max(box.top + box.height / 2, 0), innerHeight - 1);
    let stack = document.elementsFromPoint(x, y);
    const index = stack.indexOf(el);
    if (index >= 0) stack = stack.slice(index);
    else {
      stack = [];
      for (let node = el; node; node = node.parentElement) stack.push(node);
    }
    let color = [0, 0, 0, 0];
    for (const node of stack) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== "none") return null;
      if (node !== el && /^(img|video|canvas|picture|svg|path|rect|circle)$/i.test(node.tagName)) return null;
      const layer = [...rgba(style.backgroundColor)];
      layer[3] *= opacityOf(node);
      color = over(color, layer);
      if (color[3] > 0.995) return color;
    }
    const root = getComputedStyle(document.documentElement).colorScheme.includes("dark") &&
      matchMedia("(prefers-color-scheme: dark)").matches
      ? [18, 18, 18, 1]
      : [255, 255, 255, 1];
    return over(color, root);
  };

  const texts = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (walker.currentNode.data.trim() && !el.closest("script,style,noscript,svg,option,[inert]")) texts.add(el);
  }
  const TEXTLESS = "[type=checkbox],[type=radio],[type=range],[type=color],[type=hidden],[type=file],[type=image]";
  for (const el of document.querySelectorAll("input,textarea,select")) {
    if (!el.matches(TEXTLESS) && (el.value || el.placeholder)) texts.add(el);
  }
  const overImages = [];
  for (const el of texts) {
    if (!visible(el) || el.closest(":disabled,[aria-disabled=true]")) continue;
    if (el.closest("[aria-hidden=true]")) continue;
    el.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
    const style = getComputedStyle(el);
    const range = document.createRange();
    range.selectNodeContents(el);
    const box = el.matches("input,textarea,select") ? el.getBoundingClientRect() : range.getBoundingClientRect();
    const behind = backdrop(el, box);
    if (!behind) {
      overImages.push(describe(el));
      continue;
    }
    const showsPlaceholder = el.matches("input,textarea") && !el.value;
    const ink = [...rgba(showsPlaceholder ? getComputedStyle(el, "::placeholder").color : style.color)];
    ink[3] *= opacityOf(el);
    const value = ratio(over(ink, behind), behind);
    const size = parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    const needed = large ? 3 : 4.5;
    if (value < needed - 0.005) {
      add("fail", "contrast", describe(el), `${value.toFixed(2)}:1, needs ${needed}:1`);
    }
  }
  if (overImages.length) {
    const more = overImages.length > 6 ? ` and ${overImages.length - 6} more` : "";
    add("note", "contrast", overImages.slice(0, 6).join(", ") + more, "on an image or gradient. Check by eye");
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });

  // Text that runs into other text. Line boxes are trimmed to roughly the height of the letters.
  const blockOf = (el) => {
    let node = el;
    while (node.parentElement && getComputedStyle(node).display.startsWith("inline")) node = node.parentElement;
    return node;
  };
  const layerOf = (el, other) => {
    for (let node = el; node && !node.contains(other); node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.position !== "static" && rgba(style.backgroundColor)[3] > 0.9) return node;
      if (style.position === "fixed" || style.position === "sticky") return node;
    }
    return null;
  };
  const lines = [];
  for (const el of texts) {
    if (!visible(el) || el.matches("input,textarea,select") || el.closest("[aria-hidden=true]")) continue;
    for (const node of el.childNodes) {
      if (node.nodeType !== 3 || !node.data.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const box of range.getClientRects()) {
        if (box.width < 2) continue;
        lines.push({ el, left: box.left, right: box.right, top: box.top + box.height * 0.24, bottom: box.bottom - box.height * 0.24 });
      }
    }
  }
  const reported = new Set();
  for (let i = 0; i < Math.min(lines.length, 1200); i += 1) {
    for (let j = i + 1; j < Math.min(lines.length, 1200); j += 1) {
      const [a, b] = [lines[i], lines[j]];
      if (a.el === b.el) continue;
      const tall = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      const wide = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      if (tall <= 2 || wide <= -2) continue;
      if (blockOf(a.el) === blockOf(b.el) || layerOf(a.el, b.el) || layerOf(b.el, a.el)) continue;
      const where = `${describe(a.el)} and ${describe(b.el)}`;
      if (reported.has(where)) continue;
      reported.add(where);
      if (wide > 2) add("fail", "collision", where, "text overlaps");
      else add("warn", "collision", where, "text touches with no gap");
    }
  }

  const pageWidth = document.documentElement.clientWidth;
  const scrollable = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
  if (scrollable > pageWidth + 1) {
    const clipped = (el) => {
      for (let node = el.parentElement; node && node !== document.body; node = node.parentElement) {
        if (getComputedStyle(node).overflowX !== "visible") return true;
      }
      return false;
    };
    const wide = [...document.body.querySelectorAll("*")].filter(
      (el) => visible(el) && el.getBoundingClientRect().right > pageWidth + 1 && !clipped(el),
    );
    const cause = wide.filter((el) => ![...el.children].some((child) => wide.includes(child)));
    add(
      "fail",
      "overflow",
      cause.slice(0, 3).map(describe).join(", ") || "page",
      `page is ${scrollable}px wide in a ${pageWidth}px window`,
    );
  }

  const INTERACTIVE =
    "a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=switch],[role=checkbox],[role=radio],[role=link],[role=menuitem],[role=slider]";
  const inline = (el) => {
    if (el.tagName !== "A" || getComputedStyle(el).display !== "inline") return false;
    return [...el.parentElement.childNodes].some((node) => node.nodeType === 3 && node.data.trim().length > 1);
  };
  for (const el of document.querySelectorAll(INTERACTIVE)) {
    if (el.closest("[inert]") || inline(el)) continue;
    const label = el.labels?.[0];
    const isToggle = el.matches("[type=checkbox],[type=radio]");
    const boxes = [el, isToggle ? label : null].filter((node) => node && visible(node));
    if (!boxes.length) continue;
    const width = Math.max(...boxes.map((node) => node.getBoundingClientRect().width));
    const height = Math.max(...boxes.map((node) => node.getBoundingClientRect().height));
    const size = `${Math.round(width)}x${Math.round(height)}px`;
    if (width < 23.5 || height < 23.5) add("fail", "target", describe(el), `${size}, the minimum is 24x24px`);
    else if (touch && (width < 43.5 || height < 43.5)) {
      add("warn", "target", describe(el), `${size}, aim for 44x44px on touch`);
    }
  }

  for (const el of document.querySelectorAll("a[href],button,[role=button],[role=tab],[role=switch]")) {
    if (!visible(el) || el.closest("[aria-hidden=true],[inert]")) continue;
    const named =
      el.getAttribute("aria-label")?.trim() ||
      el.getAttribute("aria-labelledby") ||
      el.getAttribute("title")?.trim() ||
      el.textContent.trim() ||
      el.querySelector("img[alt]:not([alt='']),svg title,svg[aria-label]");
    if (!named) add("fail", "name", describe(el), "has no accessible name");
  }
  for (const el of document.querySelectorAll("input:not([type=hidden],[type=submit],[type=button]),select,textarea")) {
    if (!visible(el)) continue;
    if (!el.labels?.length && !el.getAttribute("aria-label") && !el.getAttribute("aria-labelledby")) {
      add("fail", "name", describe(el), "has no label. A placeholder is not a label");
    }
  }
  for (const el of document.querySelectorAll("img:not([alt])")) {
    if (visible(el)) add("fail", "name", `img ${el.currentSrc.split("/").pop().slice(0, 40)}`, "has no alt attribute");
  }
  if (!document.documentElement.lang) add("fail", "name", "html", "has no lang attribute");
  const meta = document.querySelector("meta[name=viewport]")?.content ?? "";
  if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0*)?\b/.test(meta)) {
    add("fail", "zoom", "meta viewport", "blocks zooming");
  }
  return findings;
}

// Focuses each control and reports those whose appearance does not change.
export function auditFocus() {
  const findings = [];
  const properties = [
    "outlineStyle", "outlineWidth", "outlineColor", "boxShadow", "backgroundColor", "backgroundImage",
    "color", "borderTopColor", "borderBottomColor", "borderTopWidth", "borderBottomWidth",
    "textDecorationLine", "textDecorationColor", "textDecorationThickness", "transform", "opacity", "filter",
  ];
  const signature = (el) => {
    const nodes = [el, ...(el.labels ?? []), el.nextElementSibling];
    for (let node = el.parentElement, depth = 0; node && depth < 3; node = node.parentElement, depth += 1) {
      nodes.push(node);
    }
    return nodes
      .filter(Boolean)
      .flatMap((node) =>
        [null, "::before", "::after"].map((pseudo) => {
          const style = getComputedStyle(node, pseudo);
          const hasOutline = style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
          return properties
            .filter((name) => hasOutline || !name.startsWith("outline"))
            .map((name) => style[name])
            .join("|");
        }),
      )
      .join("~");
  };
  const controls = [
    ...document.querySelectorAll("a[href],button,input:not([type=hidden]),select,textarea,summary,[tabindex='0']"),
  ].filter((el) => !el.disabled && !el.closest("[inert]") && el.checkVisibility({ visibilityProperty: true }));
  document.activeElement?.blur();
  const seen = new Set();
  for (const el of controls.slice(0, 200)) {
    const before = signature(el);
    el.focus({ preventScroll: true, focusVisible: true });
    if (document.activeElement !== el) continue;
    const after = signature(el);
    el.blur();
    if (before !== after) continue;
    const key = `${el.tagName}.${[...el.classList].join(".")}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const text = (el.getAttribute("aria-label") || el.textContent || el.name || "").trim().replace(/\s+/g, " ");
    findings.push({
      level: "fail",
      rule: "focus",
      where: `${key.toLowerCase()}${text ? ` "${text.slice(0, 40)}"` : ""}`,
      detail: "looks the same with keyboard focus",
    });
  }
  return findings;
}

// Finds raw colours and spacing in stylesheets that do not come from a token.
export function auditTokens({ tokenNames }) {
  const findings = [];
  const style = getComputedStyle(document.documentElement);
  const declared = new Set(tokenNames ?? []);
  const rules = [];
  let blocked = 0;
  const collect = (list) => {
    for (const rule of list) {
      if (rule instanceof CSSStyleRule) rules.push(rule);
      if (rule.cssRules && !(rule instanceof CSSKeyframesRule)) collect(rule.cssRules);
    }
  };
  for (const sheet of [...document.styleSheets, ...document.adoptedStyleSheets]) {
    try {
      collect(sheet.cssRules);
    } catch {
      if (!/fonts\.(googleapis|bunny)\./.test(sheet.href ?? "")) blocked += 1;
    }
  }
  if (!tokenNames) {
    for (const rule of rules) {
      if (!/:root|^html\b|\[data-theme/.test(rule.selectorText)) continue;
      for (const name of rule.style) if (name.startsWith("--")) declared.add(name);
    }
  }
  if (blocked) {
    findings.push({
      level: "note", rule: "token", where: `${blocked} stylesheets`, detail: "come from another origin and could not be read",
    });
  }
  if (!declared.size) {
    findings.push({
      level: "warn", rule: "token", where: "page", detail: "no custom properties on :root, so there is no token system to check",
    });
    return findings;
  }

  const probe = document.createElement("div");
  probe.style.position = "absolute";
  document.body.append(probe);
  const toPx = (value) => {
    probe.style.width = "";
    probe.style.width = value;
    return probe.style.width ? parseFloat(getComputedStyle(probe).width) : NaN;
  };
  const lengths = new Set();
  for (const name of declared) {
    const value = style.getPropertyValue(name).trim();
    if (/^(-?[\d.]+(px|rem|em)|clamp\(|min\(|max\(|calc\()/.test(value)) lengths.add(Math.round(toPx(value) * 10) / 10);
  }

  const COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color)\(/i;
  const COLOR_PROPERTY = /^(color|background-color|background-image|border-(top|right|bottom|left)-color|outline-color|fill|stroke|box-shadow)$/;
  const SPACE_PROPERTY = /^(padding|margin)-(top|right|bottom|left)$|^(row|column)-gap$/;
  const colors = new Map();
  const spaces = new Map();
  const note = (map, value, selector) => {
    if (!map.has(value)) map.set(value, new Set());
    map.get(value).add(selector);
  };
  const inspect = (declaration, selector) => {
    for (const name of declaration) {
      const value = declaration.getPropertyValue(name);
      if (!value || value.includes("var(")) continue;
      if (COLOR_PROPERTY.test(name) && COLOR.test(value)) note(colors, value.slice(0, 60), selector);
      if (SPACE_PROPERTY.test(name) && /^-?[\d.]+(px|rem)$/.test(value)) {
        const px = Math.abs(toPx(value.replace("-", "")));
        if (px > 2 && !lengths.has(Math.round(px * 10) / 10)) note(spaces, value, selector);
      }
    }
  };
  for (const rule of rules) inspect(rule.style, rule.selectorText.slice(0, 50));
  for (const el of document.querySelectorAll("[style]")) {
    if (el !== probe) inspect(el.style, `inline style on ${el.tagName.toLowerCase()}`);
  }
  probe.remove();
  const where = (selectors) => {
    const list = [...selectors];
    return list.slice(0, 2).join(", ") + (list.length > 2 ? ` and ${list.length - 2} more` : "");
  };
  for (const [value, selectors] of colors) {
    findings.push({ level: "fail", rule: "token", where: where(selectors), detail: `raw colour ${value}` });
  }
  if (lengths.size) {
    for (const [value, selectors] of spaces) {
      findings.push({ level: "warn", rule: "token", where: where(selectors), detail: `off-scale space ${value}` });
    }
  }
  return findings;
}
