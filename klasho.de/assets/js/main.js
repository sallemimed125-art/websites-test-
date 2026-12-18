/* ==========================================================================
   KLASHO — vanilla JavaScript
   Smooth scrolling, mobile navigation, demo tab switching, DE/EN language
   switching with localStorage persistence, reveal-on-scroll and form validation.
   No libraries, no build step.
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("has-js");

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var STORAGE_KEY = "klasho-language";
  var currentLanguage = "de";
  var pairs = [["KLASHO — Online-Shops für Bio-Unternehmen","KLASHO — Online Shops for Organic Businesses"],["KLASHO baut hochkonvertierende Online-Shops ausschließlich für Bio-Supermärkte, Biomärkte, Hofläden und umweltfreundliche Marken. Individuelles Design, lokale Lieferzeitfenster und schneller Checkout.","KLASHO builds high-converting online shops exclusively for organic supermarkets, bio stores, farm shops and eco-friendly brands. Custom design, local delivery slots and fast checkout."],["Zum Inhalt springen","Skip to content"],["KLASHO – Startseite","KLASHO – Home"],["Hauptnavigation","Primary navigation"],["Leistungen","Services"],["Demo-Shop","Demo Store"],["Ablauf","Process"],["Warum Bio-E-Commerce","Why Organic E-Commerce"],["Kontakt","Contact"],["Sprache wählen","Select language"],["Jetzt Online-Shop starten","Get Your Online Shop"],["Menü öffnen","Open navigation menu"],["E-Commerce-Lösungen für Bio-Unternehmen","E-Commerce Solutions for Organic Businesses"],["Wir bauen hochkonvertierende Online-Shops für Bio-Supermärkte & Bio-Marken.","We Build High-Converting Online Shops for Organic Supermarkets & Bio Brands."],["Bringen Sie Ihren Bio-Laden online. Von frischen Produktkatalogen und lokalen Lieferzeitfenstern bis zu B2B- & B2C-Checkout – wir starten Ihren kompletten digitalen Shop.","Take your organic store online. From fresh produce catalogs and local delivery slots to B2B & B2C checkout—we launch your complete digital storefront."],["Kostenlose Demo anfordern","Request a Free Demo"],["So funktioniert’s","See How It Works"],["Nur für Bio-Unternehmen · Start in Wochen, nicht Monaten","Built only for organic businesses · Launch in weeks, not months"],["Unsere Leistungen","Our services"],["Alles, was Ihr Bio-Shop braucht","Everything Your Organic Shop Needs"],["Zweckgebundene Funktionen, die die Details abdecken, die generische Shop-Builder übersehen.","Purpose-built features that handle the details generic store builders miss."],["Verwaltung frischer & leicht verderblicher Produkte","Fresh & Perishable Catalog Management"],["Gewichtsbasierte Preise, Chargenverfolgung und Echtzeit-Lagerabgleich mit Ihren Regalen.","Weight-based pricing, batch tracking and real-time stock sync with your shelves."],["Lokale Lieferung & Click-and-Collect-Zeitfenster","Local Delivery & Click-and-Collect Slots"],["Kapazitätsbewusste Zeitfenster, Postleitzahlenzonen und Abholung direkt an Ihrem Laden.","Capacity-aware time slots, postcode zones and pickup at your store door."],["Bio-Zertifizierung & Herkunfts-Badges","Bio-Certification & Origin Badges"],["Zeigen Sie EU-Bio-, Demeter- und Vegan-Labels – und lassen Sie Kunden danach filtern.","Show EU Organic, Demeter and Vegan labels — and let customers filter by them."],["Schneller Mobile-First-Checkout","Mobile-First Fast Checkout"],["Apple Pay, SEPA, Karte und PayPal in einem reibungslosen Checkout mit wenigen Klicks.","Apple Pay, SEPA, Card and PayPal in a frictionless, few-tap checkout flow."],["Abo-Boxen & wiederkehrende Bestellungen","Subscription Boxes & Recurring Orders"],["Wöchentliche Gemüse- oder Obstkörbe mit einfachem Pausieren, Überspringen und Tauschen.","Weekly veggie or fruit baskets with easy pause, skip and swap controls."],["SEO & lokale Sichtbarkeit","SEO & Local Store Visibility"],["Ranken Sie für „Bio-Supermarkt in meiner Nähe“ mit lokalem Schema und schnellen Seiten.","Rank for “organic supermarket near me” with local schema and fast pages."],["INTERAKTIVE DEMO","INTERACTIVE DEMO"],["Testen Sie einen Bio-Shop, der für echte Regale gebaut ist.","Test-drive an organic shop built for real shelves."],["Probieren Sie die Filter, legen Sie Produkte in den Warenkorb und prüfen Sie Liefer- oder Click-&-Collect-Zeitfenster – genau der Ablauf, den Ihre Kunden sehen.","Try the filters, add items to the basket, and check delivery or Click & Collect slots — the same flow your customers will see."],["Kategorie-Filter.","Category filters."],["Stöbern Sie mit einem Tap durch Obst & Gemüse, Vorrat und Vegan.","Browse Produce, Pantry and Vegan in one tap."],["Live-Warenkorb.","Live basket."],["Fügen Sie Produkte hinzu und sehen Sie Mengen und Summen live aktualisieren.","Add products and watch quantities and totals update."],["Flexible Zeitfenster.","Flexible slots."],["Vergleichen Sie Hauslieferung und Click & Collect.","Compare home delivery and Click & Collect times."],["Solchen Shop anfordern","Get a shop like this"],["Interaktive Vorschau des Bio Market Online-Shops","Interactive Bio Market online shop preview"],["Warenkorb mit 3 Artikeln","Shopping basket with 3 items"],["Shop-Vorschauansichten","Shop preview views"],["Shopansicht","Storefront"],["Warenkorb","Basket"],["Lieferung","Delivery"],["Lokal · Bio · Frisch","Local · Organic · Fresh"],["Bio Market Online-Shop","Bio Market Online Shop"],["EU-Bio","EU Organic"],["Produktkategorien","Product categories"],["Frische Gemüsebox","Fresh Produce Box"],["Obst & Gemüse","Produce"],["Vorrat","Pantry"],["Flasche Bio-Olivenöl","Bottle of organic olive oil"],["Bio-Olivenöl","Organic Olive Oil"],["500 ml · Kaltgepresst","500 ml · Cold pressed"],["Frische Bio-Tomaten in einer Gemüsebox","Fresh organic tomatoes in a produce box"],["Kostenlose lokale Lieferung ab 60 € · Live-Lagerbestand","Free local delivery over €60 · Live stock"],["Ihr Warenkorb","Your basket"],["3 Artikel","3 items"],["500 ml · 12,90 €","500 ml · €12.90"],["Saisonal · 5 kg","Seasonal · 5 kg"],["Saisonal · 24,90 €","Seasonal · €24.90"],["Menge 1","Quantity 1"],["Menge 2","Quantity 2"],["Zwischensumme","Subtotal"],["SEPA · Karte · PayPal · Apple Pay","SEPA · Card · PayPal · Apple Pay"],["Weiter zur Kasse","Continue to checkout"],["Lieferzeitfenster wählen","Choose a delivery slot"],["Morgen, 08:00–12:00","Tomorrow, 08:00–12:00"],["Hauslieferung · 2,90 €","Home delivery · €2.90"],["Beliebt","Popular"],["Freitag, 14:00–18:00","Friday, 14:00–18:00"],["Samstag, 09:00–13:00","Saturday, 09:00–13:00"],["Click & Collect · Kostenlos","Click & Collect · Free"],["Zeitfenster aktualisieren sich live nach der Kapazität Ihres Shops.","Slots update live with your store capacity."],["So arbeiten wir","How we work"],["Vom ersten Gespräch zur ersten Bestellung in vier klaren Schritten.","From first call to first order in four clear steps."],["Keine vagen Zeitpläne. Keine technischen Hausaufgaben für Ihr Team.","No vague timelines. No technical homework for your team."],["Analyse & Katalog-Audit","Discovery & Catalog Audit"],["Wir erfassen Ihre Produkte, Lieferanten, Lieferzonen und Ziele, bevor wir gestalten.","We map your products, suppliers, delivery zones and goals before we design a thing."],["Individuelles Shop-Design & Branding","Custom Store Design & Branding"],["Ein mobiles Design, das so durchdacht ist wie die Produkte, die Sie verkaufen.","A mobile-first design that feels as thoughtful as the products you sell."],["Produktupload, Zahlungen & Lieferaufbau","Product Upload, Payment & Delivery Setup"],["Wir importieren Ihren Katalog, verbinden Zahlungsarten und richten Abhol- oder Lieferzeitfenster ein.","We import your catalog, connect payments and configure pickup or delivery slots."],["Launch, Schulung & laufender Support","Launch, Training & Ongoing Support"],["Gehen Sie sicher live – plus praxisnahe Schulung und ein Partner, der bleibt.","Go live with confidence — plus hands-on training and a partner who stays."],["Für wen wir bauen","Who we build for"],["Gemacht für die Bio-Welt – nicht für generischen Handel.","Made for the organic world — not generic retail."],["Wir kennen, wie sensibel, lokal und vertrauensbasiert Bio-Geschäft ist. Jeder Shop beginnt bei dieser Realität.","We know how delicate, local and trust-driven organic business is. Every shop we build starts from that reality."],["Bio-Supermärkte & Bio-Märkte","Organic Supermarkets & Bio-Märkte"],["Vollsortiment-Onlineshops mit Frischetheke, gewichtsbasierten Preisen und lokaler Abholung.","Full-range online stores with fresh counters, weight-based pricing and local pickup."],["Hofläden & lokale Erzeuger","Farm Shops & Local Producers"],["Erzählen Sie Ihre Geschichte, verkaufen Sie Erntekisten und bieten Sie Liefertouren in der Nachbarschaft an.","Tell your story, sell harvest boxes and offer neighborhood delivery rounds."],["Naturkosmetik & Wellness-Shops","Natural Cosmetics & Wellness Stores"],["Transparente Inhaltsstoffe, Vegan-Filter und ansprechendes Product-Storytelling.","Ingredient transparency, vegan filters and beautiful product storytelling."],["Bio-Großhandel & Händler","Organic Wholesale & Distributors"],["B2B-Konten, gestaffelte Preise und Wiederbestellungen für Ihre Geschäftskunden.","B2B accounts, tiered pricing and repeat ordering for your trade customers."],["Projektanfrage","Project inquiry"],["Ihr Online-Shop ist früher live, als Sie denken.","Your online shop, live sooner than you think."],["Erzählen Sie uns, was Sie verkaufen und wohin Sie liefern. Wir melden uns mit klarem Umfang, festem Angebot und einem Launchtermin, auf den Sie sich verlassen können.","Tell us what you sell and where you deliver. We'll come back with a clear scope, a fixed quote and a launch date you can plan around."],["Inhaberin eines Bio-Ladens in einem frischen Biomarkt","Organic store owner in a fresh bio market"],["Schnelle Umsetzung.","Fast turnaround."],["Die meisten Bio-Shops gehen in wenigen Wochen live, nicht in Monaten.","Most organic shops go live in a few weeks, not months."],["Transparente Preise.","Transparent pricing."],["Ein klares Angebot. Keine überraschenden Rechnungen, keine versteckten Plugin-Gebühren.","One clear quote. No surprise invoices, no hidden plugin fees."],["Keine technischen Sorgen.","Zero technical headaches."],["Hosting, Zahlungen, Lagerabgleich und Schulung übernehmen wir.","We handle hosting, payments, stock sync and training."],["Kostenlose Demo · Unverbindlich · Nur für Bio-Unternehmen","Free demo · No obligation · Built for organic businesses only"],["Vollständiger Name","Full Name"],["Ihr Name","Your name"],["Firmen- / Ladenname","Business / Store Name"],["Name Ihres Ladens","Your store name"],["Unternehmensart","Business Type"],["Bitte Unternehmensart wählen","Select your business type"],["Bio-Supermarkt","Organic Supermarket"],["Bio-Fachgeschäft","Bio Specialty Shop"],["Hof / Erzeuger","Farm/Producer"],["Bio-Großhandel","Organic Wholesale"],["Sonstiges","Other"],["Aktuelle Produktanzahl","Current Product Count"],["Bitte Produktanzahl wählen","Select product count"],["Unter 100","Under 100"],["500–2.000","500–2,000"],["2.000+","2,000+"],["E-Mail-Adresse","Email Address"],["name@ihrshop.de","you@yourstore.de"],["Telefonnummer","Phone Number"],["Nachricht / Ziele","Message / Goals"],["Was möchten Sie online verkaufen? Gibt es Lieferzonen oder Termine?","What would you like to sell online? Any delivery zones or deadlines?"],["Kostenlose Beratung anfordern","Request Free Consultation"],["Wir verwenden Ihre Daten nur, um auf diese Anfrage zu antworten.","We'll only use your details to reply to this request."],["KLASHO baut individuelle Online-Shops ausschließlich für Bio-Unternehmen – von Biomärkten und Hofläden bis zu umweltfreundlichen Marken. Echte Produkte, lokale Lieferung, durchdachtes Design.","KLASHO builds custom online shops exclusively for organic businesses — from bio markets and farm shops to eco-friendly brands. Real products, local delivery, thoughtful design."],["Mit Liebe gewachsen. Gebaut, um zu überzeugen.","Grown with care. Built to convert."],["Schnellnavigation","Quick Navigation"],["Deutschland · Remote & vor Ort","Germany · Remote & on-site"],["Demo kostenlos anfordern","Request a free demo"],["Alle Rechte vorbehalten.","All rights reserved."],["Impressum","Imprint"],["AGB","Terms & Conditions"],["Datenschutz","Privacy Policy"],["Bilder von","Images by"],["Alle","All"]];
  var deToEn = {};
  pairs.forEach(function (pair) {
    deToEn[pair[0]] = pair[1];
  });

  var deKeys = [];

  function rebuildTranslationKeys() {
    deKeys = Object.keys(deToEn).sort(function (a, b) {
      return b.length - a.length;
    });
  }

  function loadPageDictionary() {
    var dictionaryScript = document.getElementById("klasho-i18n");
    if (!dictionaryScript) return;

    try {
      var extra = JSON.parse(dictionaryScript.textContent || "{}");
      Object.keys(extra).forEach(function (german) {
        if (typeof extra[german] === "string") {
          deToEn[german] = extra[german];
        }
      });
    } catch (error) {
      /* A malformed page dictionary must not break the shared translations. */
    }
  }

  rebuildTranslationKeys();

  function hasTranslation(value) {
    return deKeys.some(function (key) {
      return value.indexOf(key) !== -1;
    });
  }

  function translateValue(value) {
    var result = value;
    deKeys.forEach(function (key) {
      result = result.split(key).join(deToEn[key]);
    });
    return result;
  }

  var messages = {"menuOpen":{"de":"Menü öffnen","en":"Open navigation menu"},"menuClose":{"de":"Menü schließen","en":"Close navigation menu"},"formRequired":{"de":"Bitte geben Sie {label} an.","en":"Please enter your {label}."},"formEmail":{"de":"Bitte geben Sie eine gültige E-Mail-Adresse ein.","en":"Please enter a valid email address."},"formPhone":{"de":"Bitte geben Sie eine gültige Telefonnummer ein.","en":"Please enter a valid phone number."},"formInvalid":{"de":"Bitte prüfen Sie die markierten Felder und versuchen Sie es erneut.","en":"Please check the highlighted fields and try again."},"formSuccess":{"de":"Danke, {name}! Ihre Anfrage sieht gut aus. Verbinden Sie #klasho-inquiry-form mit Ihrem PHP-Endpoint, um sie zu senden.","en":"Thanks, {name}! Your request looks good. Connect #klasho-inquiry-form to your PHP endpoint to send it."}};

  function t(key, lang) {
    var entry = messages[key] || {};
    var selected = lang || currentLanguage;
    return entry[selected] || entry.de || key;
  }

  function readStoredLanguage() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "de";
    } catch (error) {
      return "de";
    }
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Storage may be unavailable; switching still works for this visit. */
    }
  }

  function headerOffset() {
    var header = document.getElementById("site-header");
    return header ? header.offsetHeight + 18 : 0;
  }

  function initSmoothScroll() {
    var links = document.querySelectorAll('a[href^="#"]');

    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener("click", function (event) {
        var hash = link.getAttribute("href");
        if (!hash || hash === "#") return;

        var target = document.getElementById(hash.slice(1));
        if (!target) return;

        event.preventDefault();

        var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset();

        window.scrollTo({
          top: Math.max(top, 0),
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });

        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", hash);
        }

        closeMenu();
      });
    });
  }

  var menuToggle = document.querySelector(".menu-toggle");
  var siteNav = document.getElementById("site-nav");
  var siteHeader = document.getElementById("site-header");

  function setMenu(open) {
    if (!menuToggle || !siteNav) return;

    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
    siteNav.classList.toggle("is-open", open);
  }

  function closeMenu() {
    setMenu(false);
  }

  function initMobileMenu() {
    if (!menuToggle || !siteNav) return;

    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen && siteHeader && !siteHeader.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  function initDemoTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".mockup-tab"));
    if (!tabs.length) return;

    function activateTab(tab, moveFocus) {
      tabs.forEach(function (item) {
        var isCurrent = item === tab;
        item.classList.toggle("is-active", isCurrent);
        item.setAttribute("aria-selected", String(isCurrent));
        item.tabIndex = isCurrent ? 0 : -1;

        var panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) {
          panel.hidden = !isCurrent;
          panel.classList.toggle("is-active", isCurrent);
        }
      });

      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activateTab(tab, false);
      });

      tab.addEventListener("keydown", function (event) {
        var nextIndex = null;

        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });

    var slots = document.querySelectorAll(".slot");
    Array.prototype.forEach.call(slots, function (slot) {
      var input = slot.querySelector("input");
      if (!input) return;

      slot.classList.toggle("is-checked", input.checked);
      input.addEventListener("change", function () {
        Array.prototype.forEach.call(slots, function (other) {
          var otherInput = other.querySelector("input");
          if (otherInput) other.classList.toggle("is-checked", otherInput.checked);
        });
      });
    });
  }

  var langButtons = document.querySelectorAll(".lang-btn");
  var formStatus = document.getElementById("form-status");
  var textRecords = [];
  var attrRecords = [];
  var statusState = null;

  function isInCode(node) {
    var parent = node.parentNode;
    while (parent) {
      if (parent.nodeName === "SCRIPT" || parent.nodeName === "STYLE") return true;
      parent = parent.parentNode;
    }
    return false;
  }

  function captureTranslations() {
    var walker = document.createTreeWalker(
      document.documentElement,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );
    var node;

    while ((node = walker.nextNode())) {
      if (isInCode(node)) continue;
      var value = node.nodeValue;
      if (!hasTranslation(value)) continue;
      textRecords.push({
        node: node,
        original: value
      });
    }

    var attributes = ["placeholder", "aria-label", "alt", "content"];
    var elements = document.querySelectorAll("*");

    Array.prototype.forEach.call(elements, function (element) {
      if (isInCode(element)) return;
      attributes.forEach(function (attribute) {
        var value = element.getAttribute(attribute);
        if (!value || !hasTranslation(value)) return;
        attrRecords.push({
          element: element,
          attribute: attribute,
          original: value
        });
      });
    });
  }

  function renderStatus() {
    if (!formStatus) return;

    if (!statusState || statusState.kind === "clear") {
      formStatus.className = "";
      formStatus.textContent = "";
      return;
    }

    if (statusState.kind === "error") {
      formStatus.className = "is-error";
      formStatus.textContent = t("formInvalid");
      return;
    }

    formStatus.className = "is-success";
    var fallback = currentLanguage === "de" ? "da" : "there";
    formStatus.textContent = t("formSuccess").replace("{name}", statusState.name || fallback);
  }

  function setStatus(kind, name) {
    statusState = { kind: kind, name: name };
    renderStatus();
  }

  function applyLanguage(lang, persist) {
    currentLanguage = lang === "en" ? "en" : "de";
    document.documentElement.lang = currentLanguage;

    var toEnglish = currentLanguage === "en";

    textRecords.forEach(function (record) {
      record.node.nodeValue = toEnglish ? translateValue(record.original) : record.original;
    });

    attrRecords.forEach(function (record) {
      record.element.setAttribute(
        record.attribute,
        toEnglish ? translateValue(record.original) : record.original
      );
    });

    Array.prototype.forEach.call(langButtons, function (button) {
      var isActive = button.getAttribute("data-lang") === currentLanguage;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    renderStatus();
    if (persist) saveLanguage(currentLanguage);
  }

  function initLanguageSwitcher() {
    loadPageDictionary();
    rebuildTranslationKeys();
    captureTranslations();

    Array.prototype.forEach.call(langButtons, function (button) {
      button.addEventListener("click", function () {
        applyLanguage(button.getAttribute("data-lang"), true);
      });
    });

    applyLanguage(readStoredLanguage(), false);
  }

  function initInquiryForm() {
    var form = document.getElementById("klasho-inquiry-form");
    if (!form) return;

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function fieldLabel(field) {
      var label = form.querySelector('label[for="' + field.id + '"]');
      return label ? label.textContent.replace("*", "").trim() : "";
    }

    function clearFieldError(field) {
      var wrapper = field.closest(".form-field");
      var existing = wrapper ? wrapper.querySelector(".field-error") : null;
      if (existing) existing.remove();

      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }

    function setFieldError(field, message) {
      var wrapper = field.closest(".form-field");
      if (!wrapper) return;

      var error = document.createElement("p");
      error.className = "field-error";
      error.setAttribute("role", "alert");
      error.textContent = message;

      var errorId = "error-" + (field.id || field.name);
      error.id = errorId;

      wrapper.appendChild(error);
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", errorId);
    }

    function validateField(field) {
      var value = field.value.trim();
      var label = fieldLabel(field);
      var isRequired = field.hasAttribute("required");

      if (isRequired && !value) {
        setFieldError(field, t("formRequired").replace("{label}", label.toLowerCase()));
        return false;
      }

      if (!value) return true;

      if (field.type === "email" && !emailPattern.test(value)) {
        setFieldError(field, t("formEmail"));
        return false;
      }

      if (field.type === "tel" && value.replace(/\D/g, "").length < 6) {
        setFieldError(field, t("formPhone"));
        return false;
      }

      return true;
    }

    var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea"));

    fields.forEach(function (field) {
      var eventName = field.tagName === "SELECT" ? "change" : "input";
      field.addEventListener(eventName, function () {
        clearFieldError(field);
        setStatus("clear");
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      fields.forEach(clearFieldError);

      var firstInvalid = null;
      var isValid = true;

      fields.forEach(function (field) {
        if (!validateField(field)) {
          isValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!isValid) {
        setStatus("error");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var nameField = form.querySelector("#full-name");
      var name = nameField ? nameField.value.trim().split(/\s+/)[0] : "";
      setStatus("success", name);
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    Array.prototype.forEach.call(items, function (item) {
      observer.observe(item);
    });
  }

  function initFooterYear() {
    var year = document.getElementById("footer-year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initLanguageSwitcher();
  initSmoothScroll();
  initMobileMenu();
  initDemoTabs();
  initInquiryForm();
  initReveal();
  initFooterYear();
})();
