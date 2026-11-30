(function () {
  var S = window.SITE, P = window.PACKS;

  var I18N = {
    id: {
      tab_shop: "Shop", tab_about: "Tentang",
      filter_premium: "Premium", filter_free: "Free",
      badge_premium: "PREMIUM", badge_free: "GRATIS",
      btn_buy: "Beli / Order", btn_download: "Download / Unduh",
      price_free: "Gratis", back: "Kembali",
      label_version: "Versi", label_resolution: "Resolusi", label_platform: "Platform",
      notfound: "Pack tidak ditemukan.",
      order_msg: "Halo {site}, saya mau order {name} ({price})."
    },
    en: {
      tab_shop: "Shop", tab_about: "About",
      filter_premium: "Premium", filter_free: "Free",
      badge_premium: "PREMIUM", badge_free: "FREE",
      btn_buy: "Buy / Order", btn_download: "Download",
      price_free: "Free", back: "Back",
      label_version: "Version", label_resolution: "Resolution", label_platform: "Platform",
      notfound: "Pack not found.",
      order_msg: "Hello {site}, I want to order {name} ({price})."
    }
  };

  var lang = loadLang();
  var filter = "premium";

  function loadLang() { try { return localStorage.getItem("lang") === "en" ? "en" : "id"; } catch (e) { return "id"; } }
  function saveLang(l) { try { localStorage.setItem("lang", l); } catch (e) {} }
  function tr(k) { return I18N[lang][k] || k; }
  function pick(v) { return v && typeof v === "object" ? (v[lang] || v.id || "") : (v || ""); }
  function rupiah(n) { return "Rp" + Number(n).toLocaleString("id-ID"); }
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function orderUrl(p) {
    var msg = tr("order_msg").replace("{site}", S.name).replace("{name}", p.name).replace("{price}", rupiah(p.price));
    return "https://wa.me/" + S.orderNumber + "?text=" + encodeURIComponent(msg);
  }

  /* ---------- umum: teks bahasa, link sosial, nama toko ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (e) { e.textContent = tr(e.dataset.i18n); });
    $$("[data-site-name]").forEach(function (e) { e.textContent = S.name; });
    $$("[data-link]").forEach(function (e) {
      var url = S.links[e.dataset.link];
      if (url) { e.href = url; e.target = "_blank"; e.rel = "noopener"; }
    });
    $$("[data-lang]").forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.setAttribute("aria-pressed", on);
      b.classList.toggle("is-active", on);
    });
  }

  /* ---------- halaman utama ---------- */
  function renderList() {
    var box = $("#pack-list");
    if (!box) return;
    box.textContent = "";
    P.filter(function (p) { return p.type === filter; }).forEach(function (p) {
      var card = el("article", "pack-card is-" + p.type);
      var img = el("img", "pack-thumb");
      img.src = (p.previews && p.previews[0]) || "";
      img.alt = p.name; img.loading = "lazy";
      var badge = el("span", "pack-badge is-" + p.type, tr(p.type === "premium" ? "badge_premium" : "badge_free"));
      var kind = el("span", "pack-kind", p.kind || "Texture Pack");
      var name = el("h3", "pack-name", p.name);
      var price = el("div", "pack-price", p.type === "premium" ? rupiah(p.price) : tr("price_free"));
      var btn = el("a", "pack-btn", tr(p.type === "premium" ? "btn_buy" : "btn_download"));
      btn.href = "pack.html?id=" + encodeURIComponent(p.id);
      [img, badge, kind, name, price, btn].forEach(function (c) { card.appendChild(c); });
      box.appendChild(card);
    });
  }

  function setFilter(f) {
    filter = f;
    $$("[data-filter]").forEach(function (b) {
      var on = b.dataset.filter === f;
      b.setAttribute("aria-pressed", on);
      b.classList.toggle("is-active", on);
    });
    renderList();
  }

  function setTab(name) {
    $$("[data-panel]").forEach(function (p) { p.hidden = p.dataset.panel !== name; });
    $$("[data-tab]").forEach(function (b) {
      var on = b.dataset.tab === name;
      b.setAttribute("aria-selected", on);
      b.classList.toggle("is-active", on);
    });
  }

  function setupMenu() {
    var btn = $("#more-btn"), menu = $("#more-menu");
    if (!btn || !menu) return;
    function close() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (e) { if (!menu.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- halaman detail (pack.html?id=...) ---------- */
  function renderDetail() {
    var content = $("#d-content");
    if (!content) return;
    var id = new URLSearchParams(location.search).get("id");
    var p = P.filter(function (x) { return x.id === id; })[0];
    var nf = $("#d-notfound");
    if (!p) { content.hidden = true; if (nf) nf.hidden = false; return; }
    content.hidden = false; if (nf) nf.hidden = true;

    document.title = p.name + " – " + S.name;
    function set(sel, v) { var e = $(sel); if (e) e.textContent = v; }
    set("#d-name", p.name);
    set("#d-kind", p.kind || "Texture Pack");
    set("#d-desc", pick(p.desc));
    set("#d-version", p.version || "-");
    set("#d-resolution", p.resolution || "-");
    set("#d-platform", p.platform || "-");
    set("#d-price", p.type === "premium" ? rupiah(p.price) : tr("price_free"));
    set("#d-badge", tr(p.type === "premium" ? "badge_premium" : "badge_free"));
    var badge = $("#d-badge");
    if (badge) badge.className = "pack-badge is-" + p.type;

    var act = $("#d-action");
    if (act) {
      act.textContent = tr(p.type === "premium" ? "btn_buy" : "btn_download");
      act.href = p.type === "premium" ? orderUrl(p) : (p.downloadUrl || "#");
      act.target = "_blank"; act.rel = "noopener";
    }

    var main = $("#d-main"), thumbs = $("#d-thumbs"), shots = p.previews || [];
    if (main) { main.src = shots[0] || ""; main.alt = p.name; }
    if (thumbs) {
      thumbs.textContent = "";
      thumbs.hidden = shots.length < 2;
      shots.forEach(function (src, i) {
        var b = el("button", "d-thumb" + (i === 0 ? " is-active" : ""));
        b.type = "button";
        var im = el("img"); im.src = src; im.alt = p.name + " " + (i + 1);
        b.appendChild(im);
        b.addEventListener("click", function () {
          if (main) main.src = src;
          $$(".d-thumb").forEach(function (t) { t.classList.remove("is-active"); });
          b.classList.add("is-active");
        });
        thumbs.appendChild(b);
      });
    }
  }

  /* ---------- jalankan ---------- */
  function applyAll() { applyStatic(); renderList(); renderDetail(); }

  document.addEventListener("DOMContentLoaded", function () {
    $$("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { lang = b.dataset.lang; saveLang(lang); applyAll(); });
    });
    $$("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () { setFilter(b.dataset.filter); });
    });
    $$("[data-tab]").forEach(function (b) {
      b.addEventListener("click", function () { setTab(b.dataset.tab); });
    });
    setupMenu();
    applyAll();
    if ($("[data-tab]")) setTab("shop");
    if ($("[data-filter]")) setFilter("premium");
  });
})();
