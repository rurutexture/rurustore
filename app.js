(function () {
  "use strict";

  var S = window.SITE || { name: "RURUSTORE", orderNumber: "", links: {} };
  var packDataValid = Array.isArray(window.PACKS);
  var P = packDataValid ? window.PACKS.filter(function (item) { return item && typeof item === "object"; }) : [];
  var I18N = {
    id: {
      tab_shop: "Toko", tab_about: "Tentang",
      filter_premium: "Premium", filter_free: "Free",
      badge_premium: "PREMIUM", badge_free: "GRATIS",
      btn_buy: "Pesan", btn_download: "Unduh", btn_share: "Bagikan",
      download_bedrock: "Unduh untuk Bedrock", download_java: "Unduh untuk Java",
      share_copied: "Link pack berhasil disalin.", share_ready: "Siap dibagikan.", share_failed: "Link gagal disalin.",
      price_free: "Gratis", back: "Kembali",
      label_version: "Versi", label_file_size: "Ukuran file", label_platform: "Platform", label_features: "Daftar fitur",
      search_placeholder: "Cari nama pack...", search_label: "Cari pack",
      result_one: "pack", result_many: "pack",
      buyers_one: "pembeli", buyers_many: "pembeli",
      order_msg: "Halo {site}, saya mau pesan {name} ({price})."
    },
    en: {
      tab_shop: "Shop", tab_about: "About",
      filter_premium: "Premium", filter_free: "Free",
      badge_premium: "PREMIUM", badge_free: "FREE",
      btn_buy: "Order", btn_download: "Download", btn_share: "Share",
      download_bedrock: "Download for Bedrock", download_java: "Download for Java",
      share_copied: "Pack link copied.", share_ready: "Ready to share.", share_failed: "Could not copy the link.",
      price_free: "Free", back: "Back",
      label_version: "Version", label_file_size: "File size", label_platform: "Platform", label_features: "Features",
      search_placeholder: "Search packs...", search_label: "Search packs",
      result_one: "pack", result_many: "packs",
      buyers_one: "buyer", buyers_many: "buyers",
      order_msg: "Hello {site}, I would like to order {name} ({price})."
    }
  };

  var lang = loadLang();
  var filter = "premium";
  var searchTerm = "";
  var lastFocusedElement = null;
  var lastDownloadFocus = null;
  var toastTimer = null;

  function loadLang() {
    try { return localStorage.getItem("lang") === "en" ? "en" : "id"; }
    catch (e) { return "id"; }
  }
  function saveLang(value) {
    try { localStorage.setItem("lang", value); } catch (e) {}
  }
  function tr(key) { return (I18N[lang] && I18N[lang][key]) || key; }
  function pick(value) {
    return value && typeof value === "object" ? (value[lang] || value.id || "") : (value || "");
  }
  function rupiah(value) {
    return "Rp" + Number(value || 0).toLocaleString("id-ID");
  }
  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); }
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function buyerCount(pack) { return Math.max(0, Number(pack.buyers || 0)); }
  function packType(pack) { return String(pack && pack.type || "").trim().toLowerCase(); }
  function detailHref(pack) { return "pack.html?id=" + encodeURIComponent(pack.id); }
  function makeImage(src, alt, className) {
    var img = el("img", className || "");
    img.src = src || "";
    img.alt = alt || "";
    img.loading = "lazy";
    img.addEventListener("error", function () { img.style.display = "none"; });
    return img;
  }
  function discountPercent(pack) {
    var original = Number(pack.originalPrice || 0);
    var current = Number(pack.price || 0);
    if (!(original > current && current >= 0)) return 0;
    return Math.max(1, Math.round((1 - current / original) * 100));
  }
  function buildPriceDisplay(pack, className) {
    var wrap = el("div", "price-stack" + (className ? " " + className : ""));
    if (packType(pack) !== "premium") {
      wrap.appendChild(el("span", "current-price", tr("price_free")));
      return wrap;
    }

    var percent = discountPercent(pack);
    if (percent) {
      var compare = el("div", "price-compare");
      compare.appendChild(el("span", "old-price", rupiah(pack.originalPrice)));
      compare.appendChild(el("span", "discount-chip", "-" + percent + "%"));
      wrap.appendChild(compare);
    }
    wrap.appendChild(el("span", "current-price", rupiah(pack.price)));
    return wrap;
  }
  function orderWhatsAppUrl(pack) {
    var phone = String(S.orderNumber || "").replace(/\D/g, "");
    var msg = tr("order_msg")
      .replace("{site}", S.name || "RURUSTORE")
      .replace("{name}", pack.name || "")
      .replace("{price}", rupiah(pack.price));
    var base = phone ? "https://wa.me/" + phone : (S.links && S.links.contact) || "https://wa.me/";
    return base + (base.indexOf("?") === -1 ? "?" : "&") + "text=" + encodeURIComponent(msg);
  }
  function safeExternalUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      var url = new URL(value, window.location.href);
      if (url.protocol !== "https:") return "";
      return url.href;
    } catch (e) { return ""; }
  }
  function openExternal(value) {
    var url = safeExternalUrl(value);
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  }

  /* ---------- bahasa, tautan sosial, dan identitas ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(function (node) {
      node.textContent = tr(node.dataset.i18n);
    });
    $$('[data-site-name]').forEach(function (node) {
      node.textContent = String(S.name || "RURUSTORE").toUpperCase();
    });
    $$('[data-link]').forEach(function (node) {
      var value = S.links && S.links[node.dataset.link];
      if (value) {
        node.href = value;
        node.target = "_blank";
        node.rel = "noopener noreferrer";
        node.removeAttribute("aria-disabled");
      } else if (node.dataset.link === "discord") {
        node.removeAttribute("href");
        node.setAttribute("aria-disabled", "true");
      }
    });
    $$('[data-lang]').forEach(function (button) {
      var active = button.dataset.lang === lang;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("is-active", active);
    });
    var search = $("#pack-search");
    if (search) {
      search.placeholder = tr("search_placeholder");
      search.setAttribute("aria-label", tr("search_label"));
    }
  }

  /* ---------- daftar produk dan pencarian ---------- */
  function matchesSearch(pack, term) {
    if (!term) return true;
    var haystack = [pack.name, pack.kind, pack.platform, pack.version, pack.fileSize, pick(pack.desc)].concat((Array.isArray(pack.features) ? pack.features : []).map(pick))
      .join(" ").toLocaleLowerCase();
    return haystack.indexOf(term.toLocaleLowerCase()) !== -1;
  }
  function renderImageLabels(container, pack) {
    if (!container) return;
    container.textContent = "";
    if (pack.platform) {
      container.appendChild(el("span", "image-label image-label-platform", String(pack.platform).toUpperCase()));
    }
    if (pack.isNew === true) {
      container.appendChild(el("span", "image-label image-label-new", "NEW"));
    }
    if (pack.isPopular === true) {
      container.appendChild(el("span", "image-label image-label-popular", "POPULAR"));
    }
    container.hidden = container.childElementCount === 0;
  }

  function createImageLabels(pack) {
    var labels = el("span", "image-labels");
    renderImageLabels(labels, pack);
    return labels;
  }

  function renderList() {
    var box = $("#pack-list");
    if (!box) return;
    box.textContent = "";

    var visible = P.filter(function (pack) {
      return packType(pack) === filter && matchesSearch(pack, searchTerm);
    });

    visible.forEach(function (pack) {
      var type = packType(pack);
      var card = el("article", "pack-card is-" + type);
      var imageLink = el("a", "pack-image-link");
      imageLink.href = detailHref(pack);
      imageLink.setAttribute("aria-label", (pack.name || "Pack") + " preview");
      imageLink.appendChild(makeImage((pack.previews && pack.previews[0]) || "", pack.name, "pack-thumb"));
      imageLink.appendChild(createImageLabels(pack));

      var name = el("h3", "pack-name", pack.name || "");
      var price = buildPriceDisplay(pack, "pack-price");
      var button = el("a", "pack-btn " + (type === "premium" ? "buy-btn" : "free-btn"), tr(type === "premium" ? "btn_buy" : "btn_download"));
      // Both premium and free cards open the detail page first.
      button.href = detailHref(pack);
      button.setAttribute("aria-label", tr(type === "premium" ? "btn_buy" : "btn_download") + " " + (pack.name || ""));

      [imageLink, name, price, button].forEach(function (child) { card.appendChild(child); });
      box.appendChild(card);
    });

    var status = $("#pack-data-status");
    if (status) {
      if (!packDataValid) {
        status.textContent = lang === "id"
          ? "Data pack belum berhasil dimuat. Pastikan packs.js berada satu folder dengan index.html dan unggah ulang file tersebut."
          : "Pack data could not be loaded. Make sure packs.js is in the same folder as index.html and upload it again.";
        status.hidden = false;
      } else if (!P.length) {
        status.textContent = lang === "id" ? "Belum ada pack di packs.js." : "There are no packs in packs.js yet.";
        status.hidden = false;
      } else {
        status.hidden = true;
        status.textContent = "";
      }
    }
    var noResults = $("#no-results");
    if (noResults) noResults.hidden = visible.length !== 0 || !P.length;
  }

  /* ---------- Pack Terpopuler: premium saja, angka pembeli terbesar di kiri ---------- */
  function renderPopular() {
    var track = $("#popular-list");
    var section = $("#popular-section");
    if (!track || !section) return;
    track.textContent = "";
    if (searchTerm) { section.hidden = true; return; }

    var sorted = P.filter(function (pack) { return packType(pack) === "premium"; });
    sorted.sort(function (a, b) { return buyerCount(b) - buyerCount(a); });
    var topThree = sorted.slice(0, 3);
    section.hidden = topThree.length === 0;

    topThree.forEach(function (pack, index) {
      var rank = index + 1;
      var card = el("a", "popular-card is-premium rank-" + rank);
      card.href = detailHref(pack);
      card.setAttribute("aria-label", "Top " + rank + ": " + (pack.name || "Pack"));
      var imageWrap = el("span", "popular-image-wrap");
      imageWrap.appendChild(makeImage((pack.previews && pack.previews[0]) || "", pack.name, "popular-thumb"));
      imageWrap.appendChild(createImageLabels(pack));
      card.appendChild(imageWrap);
      var body = el("span", "popular-copy");
      body.appendChild(el("span", "popular-rank", String(rank).padStart(2, "0")));
      body.appendChild(el("strong", "popular-name", pack.name || ""));
      card.appendChild(body);
      track.appendChild(card);
    });
  }

  function setFilter(nextFilter) {
    filter = nextFilter;
    $$('[data-filter]').forEach(function (button) {
      var active = button.dataset.filter === nextFilter;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("is-active", active);
    });
    renderList();
  }
  function setTab(name) {
    $$('[data-panel]').forEach(function (panel) { panel.hidden = panel.dataset.panel !== name; });
    $$('[data-tab]').forEach(function (button) {
      var active = button.dataset.tab === name;
      button.setAttribute("aria-selected", String(active));
      button.classList.toggle("is-active", active);
    });
  }

  /* ---------- menu titik tiga ---------- */
  function setupMenu() {
    var button = $("#more-btn");
    var menu = $("#more-menu");
    if (!button || !menu) return;
    function close() {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }
    button.addEventListener("click", function (event) {
      event.stopPropagation();
      var shouldOpen = menu.hidden;
      if (shouldOpen) {
        var rect = button.getBoundingClientRect();
        var opensLeft = rect.right + 190 > document.documentElement.clientWidth - 8;
        menu.classList.toggle("opens-left", opensLeft);
      }
      menu.hidden = !shouldOpen;
      button.setAttribute("aria-expanded", String(shouldOpen));
    });
    document.addEventListener("click", function (event) {
      if (!menu.contains(event.target) && event.target !== button) close();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  }

  /* ---------- dialog pilihan WhatsApp atau Discord ---------- */
  function openOrderModal(pack) {
    var modal = $("#order-modal");
    if (!modal || !pack) return;
    var wa = $("#order-whatsapp");
    var discord = $("#order-discord");
    var name = $("#order-modal-pack");
    if (name) name.textContent = pack.name + " — " + (packType(pack) === "free" ? tr("price_free") : rupiah(pack.price));
    if (wa) wa.href = orderWhatsAppUrl(pack);
    if (discord) {
      // links.discordOrder is the personal Discord account used for orders.
      // Older packs.js files did not have discordOrder, so preserve their behavior.
      var discordOrderValue = S.links && Object.prototype.hasOwnProperty.call(S.links, "discordOrder")
        ? S.links.discordOrder
        : (S.links && S.links.discord);
      var discordUrl = safeExternalUrl(discordOrderValue);
      if (discordUrl) {
        discord.href = discordUrl;
        discord.removeAttribute("aria-disabled");
      } else {
        discord.removeAttribute("href");
        discord.setAttribute("aria-disabled", "true");
      }
    }
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var closeButton = $(".modal-close", modal);
    if (closeButton) closeButton.focus();
  }
  function closeOrderModal() {
    var modal = $("#order-modal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  }
  function platformSupports(pack, platform) {
    var value = String(pack && pack.platform || "").toLowerCase();
    return value.indexOf(platform) !== -1;
  }
  function platformDownloadUrl(pack, platform) {
    var urls = pack && pack.downloadUrls && typeof pack.downloadUrls === "object" ? pack.downloadUrls : {};
    var value = urls[platform];
    var supportsBedrock = platformSupports(pack, "bedrock");
    var supportsJava = platformSupports(pack, "java");
    // Legacy downloadUrl stays compatible for packs targeting exactly one platform.
    if (!value && pack.downloadUrl && (supportsBedrock !== supportsJava)) value = pack.downloadUrl;
    return safeExternalUrl(value);
  }
  function openDownloadModal(pack) {
    var modal = $("#download-modal");
    if (!modal || !pack) return;
    var name = $("#download-modal-pack");
    if (name) name.textContent = pack.name || "";
    var bedrock = $("#download-bedrock");
    var java = $("#download-java");
    configureDownloadChoice(bedrock, platformSupports(pack, "bedrock"), platformDownloadUrl(pack, "bedrock"));
    configureDownloadChoice(java, platformSupports(pack, "java"), platformDownloadUrl(pack, "java"));
    lastDownloadFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var closeButton = $(".modal-close", modal);
    if (closeButton) closeButton.focus();
  }
  function configureDownloadChoice(link, supported, url) {
    if (!link) return;
    link.hidden = !supported;
    link.href = url || "#";
    link.setAttribute("aria-disabled", String(!url));
    link.setAttribute("title", url ? "" : (lang === "id" ? "Link unduhan belum diisi di packs.js" : "Download link is not set in packs.js"));
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  function closeDownloadModal() {
    var modal = $("#download-modal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastDownloadFocus && typeof lastDownloadFocus.focus === "function") lastDownloadFocus.focus();
  }
  function setupDownloadModal() {
    var modal = $("#download-modal");
    if (!modal) return;
    $$('[data-close-download]').forEach(function (button) {
      button.addEventListener("click", closeDownloadModal);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modal.hidden) closeDownloadModal();
    });
    ["#download-bedrock", "#download-java"].forEach(function (selector) {
      var link = $(selector);
      if (link) link.addEventListener("click", function (event) {
        if (link.getAttribute("aria-disabled") === "true") event.preventDefault();
      });
    });
  }

  function showActionToast(message) {
    var toast = $("#action-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.hidden = true; }, 2600);
  }
  function copyPackLink(url) {
    if (navigator.clipboard && window.isSecureContext && navigator.clipboard.writeText) {
      try { return navigator.clipboard.writeText(url); } catch (error) { /* use the fallback below */ }
    }
    return new Promise(function (resolve, reject) {
      var field = el("textarea", "copy-fallback");
      field.value = url;
      field.setAttribute("readonly", "readonly");
      field.style.position = "fixed";
      field.style.opacity = "0";
      field.style.pointerEvents = "none";
      document.body.appendChild(field);
      field.select();
      var copied = false;
      try { copied = document.execCommand("copy"); } catch (e) { copied = false; }
      field.remove();
      if (copied) resolve(); else reject(new Error("copy-failed"));
    });
  }
  function sharePack(pack) {
    if (!pack) return;
    var url = new URL(detailHref(pack), window.location.href).href;
    var shareData = {
      title: (pack.name || "RURUSTORE") + " — RURUSTORE",
      text: (lang === "id" ? "Lihat pack ini di RURUSTORE: " : "Check out this pack on RURUSTORE: ") + (pack.name || ""),
      url: url
    };
    if (navigator.share) {
      try {
        navigator.share(shareData).then(function () {
          showActionToast(tr("share_ready"));
        }).catch(function (error) {
          if (error && error.name === "AbortError") return;
          copyPackLink(url).then(function () { showActionToast(tr("share_copied")); })
            .catch(function () { showActionToast(tr("share_failed")); });
        });
      } catch (error) {
        copyPackLink(url).then(function () { showActionToast(tr("share_copied")); })
          .catch(function () { showActionToast(tr("share_failed")); });
      }
      return;
    }
    copyPackLink(url).then(function () { showActionToast(tr("share_copied")); })
      .catch(function () { showActionToast(tr("share_failed")); });
  }

  function setupOrderModal() {
    var modal = $("#order-modal");
    if (!modal) return;
    $$('[data-close-order]').forEach(function (button) {
      button.addEventListener("click", closeOrderModal);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modal.hidden) closeOrderModal();
    });
    var discord = $("#order-discord");
    if (discord) discord.addEventListener("click", function (event) {
      if (discord.getAttribute("aria-disabled") === "true") event.preventDefault();
    });
  }

  /* ---------- galeri foto + video YouTube ---------- */
  function youtubeId(value) {
    if (!value || typeof value !== "string") return "";
    try {
      var url = new URL(value);
      if (url.protocol !== "https:") return "";
      var host = url.hostname.toLowerCase().replace(/^www\./, "").replace(/^m\./, "");
      var id = "";
      if (host === "youtu.be") {
        id = url.pathname.split("/").filter(Boolean)[0] || "";
      } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
        if (url.pathname === "/watch") id = url.searchParams.get("v") || "";
        else {
          var parts = url.pathname.split("/").filter(Boolean);
          if (parts.length >= 2 && ["embed", "shorts", "live", "v"].indexOf(parts[0]) !== -1) id = parts[1];
        }
      }
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
    } catch (e) { return ""; }
  }
  function galleryItems(pack) {
    var items = [];
    (Array.isArray(pack.previews) ? pack.previews : []).forEach(function (item) {
      if (typeof item === "string") {
        var id = youtubeId(item);
        items.push(id ? { type: "youtube", id: id } : { type: "image", src: item });
      } else if (item && typeof item === "object") {
        if (item.type === "youtube" || item.type === "video") {
          var videoId = youtubeId(item.url || item.src || "");
          if (videoId) items.push({ type: "youtube", id: videoId });
        } else if (item.src) {
          items.push({ type: "image", src: item.src });
        }
      }
    });
    (Array.isArray(pack.videos) ? pack.videos : []).forEach(function (url) {
      var videoId = youtubeId(url);
      if (videoId) items.push({ type: "youtube", id: videoId });
    });
    return items;
  }
  function showGalleryItem(item, packName) {
    var main = $("#d-main-wrap");
    if (!main) return;
    main.textContent = "";
    if (item.type === "youtube") {
      var frame = el("iframe", "detail-video");
      frame.src = "https://www.youtube-nocookie.com/embed/" + item.id + "?rel=0&autoplay=1";
      frame.title = packName + " YouTube preview";
      frame.loading = "lazy";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.allowFullscreen = true;
      main.appendChild(frame);
    } else {
      var image = makeImage(item.src, packName + " preview", "detail-main-image");
      image.loading = "eager";
      main.appendChild(image);
    }
  }
  function renderGallery(pack) {
    var main = $("#d-main-wrap");
    var thumbs = $("#d-thumbs");
    if (!main || !thumbs) return;
    var items = galleryItems(pack);
    thumbs.textContent = "";
    thumbs.hidden = items.length < 2;

    if (!items.length) {
      main.textContent = "";
      main.appendChild(el("div", "gallery-placeholder", lang === "id" ? "Preview belum tersedia" : "No preview available"));
      return;
    }

    showGalleryItem(items[0], pack.name);
    items.forEach(function (item, index) {
      var button = el("button", "d-thumb" + (index === 0 ? " is-active" : ""));
      button.type = "button";
      button.setAttribute("aria-label", item.type === "youtube" ? "Play video preview " + (index + 1) : "Show image preview " + (index + 1));
      var imageSrc = item.type === "youtube" ? "https://img.youtube.com/vi/" + item.id + "/hqdefault.jpg" : item.src;
      button.appendChild(makeImage(imageSrc, pack.name + " preview " + (index + 1), ""));
      if (item.type === "youtube") button.appendChild(el("span", "thumb-play", "▶"));
      button.addEventListener("click", function () {
        showGalleryItem(item, pack.name);
        $$(".d-thumb").forEach(function (thumb) { thumb.classList.remove("is-active"); });
        button.classList.add("is-active");
      });
      thumbs.appendChild(button);
    });
  }

  /* ---------- halaman detail ---------- */
  function renderDetail() {
    var content = $("#d-content");
    if (!content) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var pack = P.filter(function (item) { return item.id === id; })[0];
    var notFound = $("#d-notfound");
    if (!pack) {
      content.hidden = true;
      if (notFound) notFound.hidden = false;
      return;
    }
    content.hidden = false;
    if (notFound) notFound.hidden = true;

    document.title = pack.name + " — " + (S.name || "RURUSTORE");
    function setText(selector, value) {
      var node = $(selector);
      if (node) node.textContent = value;
    }
    setText("#d-name", pack.name || "");
    setText("#d-desc", pick(pack.desc));
    var featureSection = $("#d-features");
    var featureList = $("#d-features-list");
    if (featureSection && featureList) {
      featureList.textContent = "";
      (Array.isArray(pack.features) ? pack.features : []).forEach(function (feature) {
        var value = String(pick(feature) || "").trim();
        if (!value) return;
        featureList.appendChild(el("li", "", value));
      });
      featureSection.hidden = featureList.children.length === 0;
    }
    setText("#d-version", pack.version || "-");
    setText("#d-file-size", pack.fileSize || "-");
    setText("#d-platform", pack.platform || "-");
    renderImageLabels($("#d-image-labels"), pack);

    var price = $("#d-price");
    if (price) {
      price.textContent = "";
      var priceContent = buildPriceDisplay(pack, "");
      while (priceContent.firstChild) price.appendChild(priceContent.firstChild);
    }
    var badge = $("#d-badge");
    if (badge) {
      var type = packType(pack);
      badge.className = "pack-badge is-" + type;
      badge.textContent = "";
      badge.appendChild(makeImage(type === "premium" ? "img/icons/premium.png" : "img/icons/free.png", "", "badge-icon"));
      badge.appendChild(document.createTextNode(tr(type === "premium" ? "badge_premium" : "badge_free")));
    }

    var action = $("#d-action");
    if (action) {
      action.textContent = tr(packType(pack) === "premium" ? "btn_buy" : "btn_download");
      action.className = "detail-action " + (packType(pack) === "premium" ? "is-premium" : "is-free");
      action.onclick = function () {
        if (packType(pack) === "premium") openOrderModal(pack);
        else openDownloadModal(pack);
      };
      action.setAttribute("aria-label", action.textContent + " " + pack.name);
    }
    var share = $("#d-share");
    if (share) {
      share.onclick = function () { sharePack(pack); };
      share.setAttribute("aria-label", tr("btn_share") + " " + pack.name);
    }
    renderGallery(pack);
  }

  function applyAll() {
    applyStatic();
    renderPopular();
    renderList();
    renderDetail();
  }

  /* ---------- audio UI: hanya pada klik/tap yang benar-benar terdaftar ---------- */
  function setupUiFeedback() {
    var audio = $("#ui-click-audio");
    if (audio) {
      var pitches = [0.92, 1.04, 0.97, 1.11];
      var pitchIndex = 0;
      var lastSoundAt = 0;
      var selector = "button, a[href], [role='button']";

      function playClick() {
        try {
          // Clone membuat dua klik cepat tidak memotong bunyi sebelumnya.
          var voice = audio.cloneNode(true);
          voice.volume = 0.34;
          voice.playbackRate = pitches[pitchIndex % pitches.length];
          pitchIndex += 1;
          // Matikan pitch preservation agar perubahan playbackRate juga mengubah nada.
          if ("preservesPitch" in voice) voice.preservesPitch = false;
          if ("mozPreservesPitch" in voice) voice.mozPreservesPitch = false;
          if ("webkitPreservesPitch" in voice) voice.webkitPreservesPitch = false;
          voice.currentTime = 0;
          voice.addEventListener("ended", function () {
            voice.removeAttribute("src");
            voice.load();
          }, { once: true });
          var playback = voice.play();
          if (playback && typeof playback.catch === "function") playback.catch(function () {});
        } catch (error) { /* Audio tidak boleh mengganggu navigasi atau fungsi tombol. */ }
      }

      // Jangan memakai pointerdown: sentuhan untuk mulai menggeser halaman bukan klik.
      document.addEventListener("click", function (event) {
        var target = event.target && event.target.closest ? event.target.closest(selector) : null;
        if (!target || target.disabled || target.getAttribute("aria-disabled") === "true" || target.hidden) return;
        if (target.closest("[hidden]")) return;
        var now = Date.now();
        if (now - lastSoundAt < 55) return;
        lastSoundAt = now;
        playClick();
      }, true);
    }

    var bannerVideo = $(".banner-video");
    if (bannerVideo) {
      var hideBrokenVideo = function () { bannerVideo.style.display = "none"; };
      bannerVideo.addEventListener("error", hideBrokenVideo);
      var videoSource = $("source", bannerVideo);
      if (videoSource) videoSource.addEventListener("error", hideBrokenVideo);
      var attempt = bannerVideo.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(function () {});
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (Array.isArray(window.PACKS)) {
      P = window.PACKS.filter(function (item) { return item && typeof item === "object"; });
      packDataValid = true;
    }
    setupMenu();
    setupUiFeedback();
    $$('[data-lang]').forEach(function (button) {
      button.addEventListener("click", function () {
        lang = button.dataset.lang;
        saveLang(lang);
        applyAll();
      });
    });
    $$('[data-filter]').forEach(function (button) {
      button.addEventListener("click", function () { setFilter(button.dataset.filter); });
    });
    $$('[data-tab]').forEach(function (button) {
      button.addEventListener("click", function () { setTab(button.dataset.tab); });
    });
    var search = $("#pack-search");
    if (search) {
      search.addEventListener("input", function () {
        searchTerm = search.value.trim();
        renderPopular();
        renderList();
      });
    }
    setupOrderModal();
    setupDownloadModal();
    applyAll();
    if ($("[data-tab]")) setTab("shop");
    if ($("[data-filter]")) setFilter("premium");
  });
})();
