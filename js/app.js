/* =========================================================
   RAPID: app logic
   - Renders the menu from data/menu.js (window.RAPID)
   - Item builder (size / sauce / add-ons / meal / qty)
   - Cart (saved in localStorage) -> pre-written WhatsApp order
   - Open / closed badge in Pakistan time
   ========================================================= */
(() => {
  "use strict";

  const D = window.RAPID;
  const S = D.settings;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const fmt = (n) => "Rs " + n.toLocaleString("en-PK");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isPlaceholderNumber = /^920+$/.test(S.whatsapp);

  /* ---------------- links + static info ---------------- */
  const waUrl = (text) => `https://wa.me/${S.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  $$("[data-wa-link]").forEach((a) => (a.href = waUrl(a.dataset.waText || "Hi Rapid! Order karna hai 🍔")));
  $$("[data-call-link]").forEach((a) => (a.href = "tel:+" + S.whatsapp));
  $$("[data-maps-link]").forEach((a) => (a.href = S.mapsLink));
  $$("[data-insta-link]").forEach((a) => (a.href = S.instagram));
  $$("[data-insta-handle]").forEach((el) => (el.textContent = S.instagramHandle));
  $$("[data-address]").forEach((el) => (el.textContent = S.address));
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  $$("[data-meal-price]").forEach((el) => (el.textContent = fmt(D.meal.price)));
  if (!D.meal.enabled) $$("[data-meal-banner]").forEach((el) => el.remove());

  /* ---------------- open / closed (Pakistan time, UTC+5, no DST) ---------------- */
  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const fmt12 = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    const h12 = ((h + 11) % 12) + 1;
    return `${h12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`;
  };
  function isOpenNow() {
    const pk = new Date(Date.now() + 5 * 3600 * 1000);
    const t = pk.getUTCHours() * 60 + pk.getUTCMinutes();
    const o = toMin(S.open), c = toMin(S.close);
    return o <= c ? t >= o && t < c : t >= o || t < c;
  }
  function updateStatus() {
    const open = isOpenNow();
    $$("[data-status]").forEach((el) => {
      el.classList.toggle("is-open", open);
      el.classList.toggle("is-closed", !open);
    });
    $$("[data-status-text]").forEach((el) => {
      el.textContent = open ? `Open · ${fmt12(S.close)} tak` : `Closed · ${fmt12(S.open)} pe khulega`;
    });
    $$("[data-closed-note]").forEach((el) => (el.hidden = open));
  }
  updateStatus();
  setInterval(updateStatus, 60 * 1000);

  /* ---------------- announcement marquee ---------------- */
  (function marquee() {
    const box = $("[data-announce]");
    const track = $("[data-announce-track]");
    const lines = S.announcements || [];
    if (!box || !lines.length) { box?.remove(); return; }
    const sep = '<svg class="announce__sep" aria-hidden="true"><use href="#d-star"/></svg>';
    const item = (t) => `<span class="announce__item">${esc(t).replace(/Faisalabad/g, "<b>Faisalabad</b>")}</span>${sep}`;

    function build() {
      // One group = all lines. Repeat the lines inside a group until it is wider
      // than the screen, then put two identical groups side by side: sliding the
      // track left by exactly one group (-50%) loops with no visible jump.
      let reps = 1, html;
      track.innerHTML = `<div class="announce__group">${lines.map(item).join("")}</div>`;
      const one = track.firstElementChild.scrollWidth || 1;
      reps = Math.max(1, Math.ceil(box.clientWidth / one));
      html = lines.map(item).join("").repeat(reps);
      track.innerHTML = `<div class="announce__group">${html}</div><div class="announce__group" aria-hidden="true">${html}</div>`;
      const w = track.firstElementChild.scrollWidth;
      track.style.setProperty("--marquee-dur", (w / (S.announceSpeed || 70)).toFixed(1) + "s");
    }
    build();
    // Re-measure once the handwritten font has loaded, and when the screen size changes
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
    let rT, lastW = innerWidth;
    addEventListener("resize", () => {
      if (innerWidth === lastW) return; // ignore mobile address-bar height changes
      lastW = innerWidth;
      clearTimeout(rT); rT = setTimeout(build, 200);
    });
  })();

  /* ---------------- render menu ---------------- */
  const nukeIcon = '<svg aria-hidden="true"><use href="#d-nuke"/></svg>';
  // Each page only has some of these blocks (Home and Menu show the menu, Locations doesn't)
  const saucesEl = $(".sauces");
  if (saucesEl) saucesEl.innerHTML = D.sauces
    .map((s) => `<li class="sauce"><span class="sauce__dip" style="--c:${s.color}">${s.hot ? nukeIcon : ""}</span>${esc(s.name)}</li>`)
    .join("");

  const priceLine = (m) =>
    m.sizes
      ? m.sizes.map((s) => `<span class="price-pill"><small>${esc(s.name)}</small>${s.price}</span>`).join("")
      : `<span class="price-pill">${fmt(m.price)}</span>`;

  const mainsEl = $("[data-mains]");
  if (mainsEl) mainsEl.innerHTML = D.mains
    .map(
      (m) => `
    <article class="card">
      <div class="card__img"><img src="${esc(m.image)}" alt="${esc(m.name)}" loading="lazy"></div>
      <div class="card__body">
        <h3 class="card__name">${esc(m.name)}</h3>
        <p class="card__desc">${esc(m.description)}</p>
        <div class="card__prices">${priceLine(m)}</div>
        <div class="card__add"><button class="btn" type="button" data-build="${esc(m.id)}">+ Add &amp; customise</button></div>
      </div>
    </article>`
    )
    .join("");

  const simpleItems = [...D.sides, ...D.drinks, ...D.dips];
  const boardRow = (i) => `
    <li class="board__row">
      <span class="board__name">${esc(i.name)}${i.note ? `<small>${esc(i.note)}</small>` : ""}</span>
      <span class="board__price">${fmt(i.price)}</span>
      <button class="add-mini" type="button" data-quick="${esc(i.id)}" aria-label="Add ${esc(i.name)}${i.note ? " " + esc(i.note) : ""}">+</button>
    </li>`;
  $$("[data-list]").forEach((el) => (el.innerHTML = (D[el.dataset.list] || []).map(boardRow).join("")));

  /* ---------------- toast ---------------- */
  const toastEl = $("[data-toast]");
  let toastTimer;
  function toast(msg, ms = 2200) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), ms);
  }

  /* ---------------- dialogs: close on backdrop click ---------------- */
  $$("dialog").forEach((dlg) =>
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); })
  );

  /* ---------------- cart state ---------------- */
  const KEY = "rapid-cart-v1";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch { cart = []; }

  const findMain = (id) => D.mains.find((m) => m.id === id);
  const findSimple = (id) => simpleItems.find((i) => i.id === id);
  const findSauce = (id) => D.sauces.find((s) => s.id === id);
  const findAddon = (id) => D.addons.find((a) => a.id === id);

  // Drop anything that no longer exists in the menu (e.g. after an edit)
  cart = cart.filter((l) => (l.type === "main" ? findMain(l.id) : findSimple(l.id)));

  function unitPrice(l) {
    if (l.type === "simple") return findSimple(l.id).price;
    const m = findMain(l.id);
    const base = m.sizes ? (m.sizes.find((s) => s.id === l.size) || m.sizes[0]).price : m.price;
    const extras = (l.addons || []).reduce((sum, a) => sum + (findAddon(a)?.price || 0), 0);
    return base + extras + (l.meal ? D.meal.price : 0);
  }
  function lineTitle(l) {
    if (l.type === "simple") { const i = findSimple(l.id); return i.name + (i.note ? ` (${i.note})` : ""); }
    const m = findMain(l.id);
    const size = m.sizes ? (m.sizes.find((s) => s.id === l.size) || m.sizes[0]).name : "";
    return m.name + (size ? ` ${size}` : "");
  }
  function lineOptions(l) {
    if (l.type === "simple") return [];
    const out = [];
    const sauce = findSauce(l.sauce);
    if (sauce) out.push(`${sauce.name} sauce`);
    (l.addons || []).forEach((a) => { const ad = findAddon(a); if (ad) out.push("+ " + ad.name); });
    if (l.meal) out.push(D.meal.label.replace(/^Make it a /i, "").replace(/^./, (c) => c.toUpperCase()) + (D.meal.description ? ` (${D.meal.description})` : ""));
    return out;
  }
  const keyOf = (l) => JSON.stringify([l.type, l.id, l.size || "", l.sauce || "", [...(l.addons || [])].sort(), !!l.meal]);
  const total = () => cart.reduce((s, l) => s + unitPrice(l) * l.qty, 0);
  const count = () => cart.reduce((s, l) => s + l.qty, 0);

  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} }

  function addToCart(line) {
    const k = keyOf(line);
    const existing = cart.find((l) => keyOf(l) === k);
    if (existing) existing.qty += line.qty;
    else cart.push(line);
    save();
    renderCart();
    const btn = $("[data-open-cart]");
    btn.classList.remove("is-bump"); void btn.offsetWidth; btn.classList.add("is-bump");
  }

  /* ---------------- dock + cart rendering ---------------- */
  const dock = $("[data-dock]");
  function renderCart() {
    const n = count(), sum = total();
    $("[data-open-cart]").hidden = n === 0;
    dock.classList.toggle("has-cart", n > 0);
    $("[data-cart-count]").textContent = n;
    $("[data-cart-total]").textContent = fmt(sum);
    $("[data-cart-sum]").textContent = fmt(sum);

    $("[data-cart-empty]").hidden = n > 0;
    $$("[data-checkout]").forEach((el) => (el.hidden = n === 0));

    $("[data-cart-lines]").innerHTML = cart
      .map((l, idx) => {
        const opts = lineOptions(l);
        return `
        <li class="line">
          <span class="line__name">${l.qty}× ${esc(lineTitle(l))}</span>
          <span class="line__price">${fmt(unitPrice(l) * l.qty)}</span>
          ${opts.length ? `<span class="line__opts">${esc(opts.join(" · "))}</span>` : ""}
          <span class="line__ctrl qty qty--sm">
            <button type="button" data-line-dec="${idx}" aria-label="One less">−</button>
            <output>${l.qty}</output>
            <button type="button" data-line-inc="${idx}" aria-label="One more">+</button>
          </span>
        </li>`;
      })
      .join("");
  }

  const cartDlg = $("#cart");
  $("[data-open-cart]").addEventListener("click", () => { updateStatus(); cartDlg.showModal(); });

  $("[data-cart-lines]").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-line-inc]");
    const dec = e.target.closest("[data-line-dec]");
    if (!inc && !dec) return;
    const idx = Number((inc || dec).dataset[inc ? "lineInc" : "lineDec"]);
    cart[idx].qty += inc ? 1 : -1;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    save();
    renderCart();
  });

  /* ---------------- quick add (sides, drinks, dips) ---------------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-quick]");
    if (!b) return;
    const item = findSimple(b.dataset.quick);
    addToCart({ type: "simple", id: item.id, qty: 1 });
    b.classList.remove("is-bump"); void b.offsetWidth; b.classList.add("is-bump");
    toast(`${item.name}${item.note ? " (" + item.note + ")" : ""} added ✓`);
  });

  /* ---------------- builder ---------------- */
  const bDlg = $("#builder");
  const bForm = $("[data-builder-form]");
  let bItem = null;

  function openBuilder(id) {
    bItem = findMain(id);
    const m = bItem;
    const sizes = m.sizes
      ? `<fieldset class="opt"><legend>Size <span class="req">Required</span></legend><div class="opt__grid">
          ${m.sizes.map((s, i) => `<label class="choice"><input type="radio" name="size" value="${s.id}" ${i === 0 ? "checked" : ""}><span>${esc(s.name)}<em>${fmt(s.price)}</em></span></label>`).join("")}
        </div></fieldset>`
      : "";
    const sauces = `<fieldset class="opt" data-sauce-group><legend>Sauce <small>Pick one</small><span class="req">Required</span></legend><div class="opt__grid">
        ${D.sauces.map((s) => `<label class="choice"><input type="radio" name="sauce" value="${s.id}"><span><i class="dot" style="--c:${s.color}"></i>${esc(s.name)}${s.hot ? " ☢️" : ""}</span></label>`).join("")}
      </div></fieldset>`;
    const addons = `<fieldset class="opt"><legend>Add-ons <small>Optional</small></legend><div class="opt__grid">
        ${D.addons.map((a) => `<label class="choice"><input type="checkbox" name="addon" value="${a.id}"><span>${esc(a.name)}<em>+${a.price}</em></span></label>`).join("")}
      </div></fieldset>`;
    const meal = D.meal.enabled
      ? `<fieldset class="opt"><legend>Meal <small>Optional</small></legend>
          <label class="choice choice--meal"><input type="checkbox" name="meal" value="1"><span>${esc(D.meal.label)}${D.meal.description ? ` <small>(${esc(D.meal.description)})</small>` : ""}<em>+${fmt(D.meal.price)}</em></span></label>
        </fieldset>`
      : "";

    bForm.innerHTML = `
      <div class="bh">
        <img src="${esc(m.image)}" alt="">
        <button class="sheet__close" value="cancel" formnovalidate aria-label="Close">×</button>
        <div class="bh__text">
          <h2 id="builder-title" class="bh__name">${esc(m.name)}</h2>
          <p class="bh__desc">${esc(m.description)}</p>
        </div>
      </div>
      <div class="sheet__body">${sizes}${sauces}${addons}${meal}</div>
      <footer class="sheet__foot builder-foot">
        <span class="qty">
          <button type="button" data-q="-1" aria-label="One less">−</button>
          <output name="qty">1</output>
          <button type="button" data-q="1" aria-label="One more">+</button>
        </span>
        <button class="btn btn--ink" type="submit" value="add" data-add-btn>Add · ${fmt(0)}</button>
      </footer>`;
    updateBuilderPrice();
    bDlg.showModal();
    bForm.querySelector(".sheet__body").scrollTop = 0;
  }

  function readBuilder() {
    const fd = new FormData(bForm);
    return {
      type: "main",
      id: bItem.id,
      size: fd.get("size") || null,
      sauce: fd.get("sauce") || null,
      addons: fd.getAll("addon"),
      meal: fd.get("meal") === "1",
      qty: Number(bForm.querySelector('output[name="qty"]').textContent) || 1,
    };
  }
  function updateBuilderPrice() {
    const l = readBuilder();
    $("[data-add-btn]", bForm).textContent = `Add · ${fmt(unitPrice(l) * l.qty)}`;
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-build]");
    if (b) openBuilder(b.dataset.build);
  });

  bForm.addEventListener("change", () => {
    if (bForm.querySelector('input[name="sauce"]:checked')) $("[data-sauce-group]", bForm)?.classList.remove("is-error");
    updateBuilderPrice();
  });
  bForm.addEventListener("click", (e) => {
    const q = e.target.closest("[data-q]");
    if (!q) return;
    const out = bForm.querySelector('output[name="qty"]');
    out.textContent = Math.max(1, Math.min(20, Number(out.textContent) + Number(q.dataset.q)));
    updateBuilderPrice();
  });
  bForm.addEventListener("submit", (e) => {
    if (e.submitter && e.submitter.value === "cancel") return; // close button
    e.preventDefault();
    const l = readBuilder();
    if (!l.sauce) {
      const g = $("[data-sauce-group]", bForm);
      g.classList.add("is-error");
      g.scrollIntoView({ behavior: "smooth", block: "center" });
      toast("Sauce choose karo pehle! 🥫");
      return;
    }
    addToCart(l);
    bDlg.close();
    toast(`${l.qty}× ${lineTitle(l)} added ✓`);
  });

  /* ---------------- checkout -> WhatsApp ---------------- */
  const cForm = $("[data-cart-form]");
  const F = (n) => cForm.elements.namedItem(n);
  const addrField = $("[data-address-field]");
  const syncMode = () => {
    const delivery = F("mode").value === "Delivery";
    addrField.hidden = !delivery;
    $("[data-delivery-note]").hidden = !delivery;
  };
  cForm.addEventListener("change", (e) => {
    if (e.target.name === "mode") syncMode();
    e.target.closest(".field")?.classList.remove("is-error");
  });
  cForm.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("is-error"));

  // Remember name/address for next time
  const PKEY = "rapid-customer-v1";
  try {
    const p = JSON.parse(localStorage.getItem(PKEY)) || {};
    if (p.name) F("name").value = p.name;
    if (p.address) F("address").value = p.address;
    if (p.mode) F("mode").value = p.mode;
  } catch {}
  syncMode();

  function buildMessage(f) {
    const lines = cart.map((l, i) => {
      const opts = lineOptions(l);
      return `${i + 1}. ${l.qty}× ${lineTitle(l)}: ${fmt(unitPrice(l) * l.qty)}` + (opts.length ? `\n    ${opts.join(" | ")}` : "");
    });
    const parts = [
      "*New order: Rapid website* 🍔",
      "",
      ...lines,
      "",
      `*Total: ${fmt(total())}*` + (f.mode === "Delivery" ? " + delivery" : ""),
      "",
      `*${f.mode}*`,
      `Name: ${f.name}`,
    ];
    if (f.mode === "Delivery") parts.push(`Address: ${f.address}`);
    if (f.note) parts.push(`Note: ${f.note}`);
    return parts.join("\n");
  }

  cForm.addEventListener("submit", (e) => {
    if (e.submitter && e.submitter.value === "cancel") return;
    e.preventDefault();
    if (!cart.length) return;

    const f = {
      mode: F("mode").value,
      name: F("name").value.trim(),
      address: F("address").value.trim(),
      note: F("note").value.trim(),
    };
    let bad = null;
    if (!f.name) bad = F("name");
    else if (f.mode === "Delivery" && !f.address) bad = F("address");
    if (bad) {
      bad.closest(".field").classList.add("is-error");
      bad.focus();
      toast(bad === F("name") ? "Apna naam likh do 🙂" : "Address chahiye delivery ke liye 📍");
      return;
    }
    try { localStorage.setItem(PKEY, JSON.stringify({ name: f.name, address: f.address, mode: f.mode })); } catch {}

    const url = waUrl(buildMessage(f));
    if (isPlaceholderNumber) {
      console.info("[Rapid] Placeholder WhatsApp number in data/menu.js. Message preview:\n\n" + buildMessage(f));
      toast("Demo: WhatsApp number abhi placeholder hai", 3200);
    }
    const w = window.open(url, "_blank", "noopener");
    if (!w) location.href = url;
  });

  renderCart();
})();
