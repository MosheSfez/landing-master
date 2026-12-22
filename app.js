/**
 * ============================================================================
 * MASTER TEMPLATE ENGINE (app.js)
 * ============================================================================
 * קורא את כל נתוני העסק והעיצוב מ-config.js ומזריק אותם לדף ללא צורך בבנייה.
 */

(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) {
    console.error("SITE_CONFIG is missing. Make sure config.js is loaded first.");
    return;
  }

  // 1. הזרקת פלטת הצבעים מתוך config.js למשתני ה-CSS
  function applyTheme(theme) {
    if (!theme) return;
    const root = document.documentElement;
    const map = {
      primary: "--color-primary",
      primaryDark: "--color-primary-dark",
      primaryLight: "--color-primary-light",
      accent: "--color-accent",
      accentLight: "--color-accent-light",
      background: "--color-bg",
      surface: "--color-surface",
      textMain: "--color-text",
      textMuted: "--color-text-muted",
      whatsapp: "--color-whatsapp",
      whatsappDark: "--color-whatsapp-dark"
    };

    Object.keys(map).forEach(function (key) {
      if (theme[key]) {
        root.style.setProperty(map[key], theme[key]);
      }
    });

    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme && theme.primary) {
      metaTheme.setAttribute("content", theme.primary);
    }
  }

  // 2. בניית קישור וואטסאפ תקני עם הודעה מוכנה מראש
  function buildWhatsappUrl(number, message) {
    const cleanNumber = String(number || "").replace(/[^\d]/g, "");
    const encodedMsg = encodeURIComponent(message || "");
    return "https://wa.me/" + cleanNumber + (encodedMsg ? "?text=" + encodedMsg : "");
  }

  // עזר להצבת טקסט בטוחה
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined) {
      el.textContent = value;
    }
  }

  // 3. עדכון כותרת הדף, מטא, סרגל עליון ו-Hero
  function renderHero() {
    const b = cfg.business || {};
    const c = cfg.contact || {};

    document.title = [b.name, b.subtitle].filter(Boolean).join(" – ") + (b.city ? " | " + b.city : "");
    const metaDesc = document.getElementById("meta-description");
    if (metaDesc && b.description) {
      metaDesc.setAttribute("content", b.description);
    }

    const waUrl = buildWhatsappUrl(c.whatsappNumber, c.whatsappMessage);
    const telUrl = "tel:" + String(c.phoneHref || c.phoneDisplay || "").replace(/[^\d+]/g, "");

    // Topbar
    setText("topbar-name", b.name);
    setText("topbar-phone-text", c.phoneDisplay);
    const topbarPhone = document.getElementById("topbar-phone");
    if (topbarPhone) topbarPhone.href = telUrl;

    // Hero content
    setText("hero-badge", b.badge);
    setText("hero-city", "📍 " + (b.city || ""));
    setText("hero-name", b.name);
    setText("hero-subtitle", b.subtitle);
    setText("hero-description", b.description);

    // Hero CTAs
    const heroWaBtn = document.getElementById("hero-whatsapp-btn");
    if (heroWaBtn) heroWaBtn.href = waUrl;
    setText("hero-whatsapp-text", c.heroWhatsappText || "שליחת הודעה בוואטסאפ");

    const heroCallBtn = document.getElementById("hero-call-btn");
    if (heroCallBtn) heroCallBtn.href = telUrl;
    setText("hero-call-text", c.heroCallText || "חיוג מהיר");
    setText("hero-call-phone", c.phoneDisplay || "");
    const heroCallSep = document.getElementById("hero-call-sep");
    if (heroCallSep) heroCallSep.style.display = c.phoneDisplay ? "" : "none";

    // Highlights
    const highlightsList = document.getElementById("hero-highlights");
    if (highlightsList && Array.isArray(b.highlights)) {
      highlightsList.innerHTML = "";
      b.highlights.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        highlightsList.appendChild(li);
      });
    }

    // Sticky Bottom Bar
    setText("sticky-note", c.stickyNote || "");
    setText("sticky-whatsapp-text", c.stickyButtonText || "שלחו הודעה בוואטסאפ");
    const stickyWaBtn = document.getElementById("sticky-whatsapp-btn");
    if (stickyWaBtn) stickyWaBtn.href = waUrl;
  }

  // 4. רינדור שירותים ומחירון
  function renderServices() {
    const sec = cfg.servicesSection || {};
    setText("services-title", sec.title || "שירותים ומחירון");
    setText("services-subtitle", sec.subtitle || "");

    const container = document.getElementById("services-list");
    if (!container || !Array.isArray(cfg.services)) return;
    container.innerHTML = "";

    cfg.services.forEach(function (srv) {
      const card = document.createElement("article");
      card.className = "service-card" + (srv.featured ? " is-featured" : "");

      const info = document.createElement("div");
      info.className = "service-info";

      const titleRow = document.createElement("div");
      titleRow.className = "service-title-row";

      const nameEl = document.createElement("h3");
      nameEl.className = "service-name";
      nameEl.textContent = srv.name;
      titleRow.appendChild(nameEl);

      if (srv.badge) {
        const badgeEl = document.createElement("span");
        badgeEl.className = "service-badge";
        badgeEl.textContent = srv.badge;
        titleRow.appendChild(badgeEl);
      }

      info.appendChild(titleRow);

      if (srv.description) {
        const descEl = document.createElement("p");
        descEl.className = "service-desc";
        descEl.textContent = srv.description;
        info.appendChild(descEl);
      }

      if (srv.duration) {
        const durEl = document.createElement("span");
        durEl.className = "service-duration";
        durEl.textContent = "⏱ " + srv.duration;
        info.appendChild(durEl);
      }

      const priceBox = document.createElement("div");
      priceBox.className = "service-price-box";
      const priceEl = document.createElement("span");
      priceEl.className = "service-price";
      priceEl.textContent = srv.price;
      priceBox.appendChild(priceEl);

      card.appendChild(info);
      card.appendChild(priceBox);
      container.appendChild(card);
    });
  }

  // 5. רינדור גלריית עבודות (עם גיבוי אלגנטי אם תמונה לא נטענת)
  function renderGallery() {
    const sec = cfg.gallerySection || {};
    setText("gallery-title", sec.title || "גלריה");
    setText("gallery-subtitle", sec.subtitle || "");

    const grid = document.getElementById("gallery-grid");
    if (!grid || !Array.isArray(cfg.gallery)) return;
    grid.innerHTML = "";

    cfg.gallery.forEach(function (item, idx) {
      const fig = document.createElement("figure");
      fig.className = "gallery-item";

      const img = document.createElement("img");
      img.src = item.url;
      img.alt = item.caption || "תמונת גלריה " + (idx + 1);
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = function () {
        this.style.display = "none";
        fig.style.background =
          "linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent-light) 100%)";
      };

      const cap = document.createElement("figcaption");
      cap.className = "gallery-caption";
      cap.textContent = item.caption || "";

      fig.appendChild(img);
      if (item.caption) fig.appendChild(cap);
      grid.appendChild(fig);
    });
  }

  // 6. רינדור ביקורות לקוחות
  function renderReviews() {
    const sec = cfg.reviewsSection || {};
    setText("reviews-title", sec.title || "ביקורות לקוחות");
    setText("reviews-subtitle", sec.subtitle || "");

    const grid = document.getElementById("reviews-grid");
    if (!grid || !Array.isArray(cfg.reviews)) return;
    grid.innerHTML = "";

    cfg.reviews.forEach(function (rev) {
      const card = document.createElement("article");
      card.className = "review-card";

      const top = document.createElement("div");
      top.className = "review-top";

      const meta = document.createElement("div");
      meta.className = "reviewer-meta";

      const avatar = document.createElement("div");
      avatar.className = "reviewer-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = (rev.name || "★").trim().charAt(0);

      const info = document.createElement("div");
      const nameEl = document.createElement("div");
      nameEl.className = "reviewer-name";
      nameEl.textContent = rev.name;

      const subEl = document.createElement("div");
      subEl.className = "reviewer-sub";
      subEl.textContent = [rev.area, rev.date].filter(Boolean).join(" • ");

      info.appendChild(nameEl);
      info.appendChild(subEl);
      meta.appendChild(avatar);
      meta.appendChild(info);

      const stars = document.createElement("div");
      stars.className = "review-stars";
      const count = Math.max(1, Math.min(5, Number(rev.rating) || 5));
      stars.setAttribute("aria-label", count + " מתוך 5 כוכבים");
      stars.textContent = "★★★★★".slice(0, count);

      top.appendChild(meta);
      top.appendChild(stars);

      const textEl = document.createElement("p");
      textEl.className = "review-text";
      textEl.textContent = "״" + rev.text + "״";

      card.appendChild(top);
      card.appendChild(textEl);
      grid.appendChild(card);
    });
  }

  // 7. רינדור שעות פעילות ומיקום (מדגיש אוטומטית את היום הנוכחי בשבוע)
  function renderLocation() {
    const loc = cfg.location || {};
    setText("location-title", loc.sectionTitle || "שעות פעילות והגעה");
    setText("location-address", loc.address || "");
    setText("location-note", loc.directionsNote || "");

    const wazeBtn = document.getElementById("waze-btn");
    if (wazeBtn && loc.wazeUrl) wazeBtn.href = loc.wazeUrl;

    const gmapsBtn = document.getElementById("gmaps-btn");
    if (gmapsBtn && loc.googleMapsUrl) gmapsBtn.href = loc.googleMapsUrl;

    const table = document.getElementById("hours-table");
    if (!table || !Array.isArray(loc.hours)) return;
    table.innerHTML = "";

    const todayIndex = new Date().getDay(); // 0 = ראשון ... 6 = שבת

    loc.hours.forEach(function (row) {
      const isToday = row.dayIndex === todayIndex;
      const rowEl = document.createElement("div");
      rowEl.className =
        "hours-row" +
        (isToday ? " is-today" : "") +
        (row.closed ? " is-closed" : "");
      rowEl.setAttribute("role", "row");

      const dayEl = document.createElement("div");
      dayEl.className = "hours-day";
      dayEl.setAttribute("role", "cell");
      dayEl.textContent = row.day;

      if (isToday) {
        const pill = document.createElement("span");
        pill.className = "today-pill";
        pill.textContent = "היום";
        dayEl.appendChild(pill);
      }

      const timeEl = document.createElement("div");
      timeEl.className = "hours-time";
      timeEl.setAttribute("role", "cell");
      timeEl.textContent = row.hours;

      rowEl.appendChild(dayEl);
      rowEl.appendChild(timeEl);
      table.appendChild(rowEl);
    });
  }

  // 8. פוטר
  function renderFooter() {
    const b = cfg.business || {};
    const year = new Date().getFullYear();
    setText(
      "footer-copy",
      "© " + year + " " + (b.name || "") + " — כל הזכויות שמורות."
    );
  }

  // הפעלה
  applyTheme(cfg.theme);
  renderHero();
  renderServices();
  renderGallery();
  renderReviews();
  renderLocation();
  renderFooter();
})();
