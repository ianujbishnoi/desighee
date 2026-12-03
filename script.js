(function () {
  'use strict';

  var WHATSAPP_NUMBER = '919729874484';

  // 1. Mobile Navigation Toggle
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // 2. Cow / Buffalo Desi Ghee Variant Switcher -> Updates WhatsApp Booking Links
  var variantButtons = document.querySelectorAll('.variant-btn');
  var packButtons = document.querySelectorAll('.pack-wa-btn');
  var variantNote = document.getElementById('variant-note');
  var selectedVariant = 'Cow Desi Ghee';

  function buildWhatsAppUrl(packName, variantName) {
    var message =
      'Namaste Anuj & Ravi, I would like to book the ' +
      packName +
      ' of Pure ' +
      variantName +
      ' from Bishnoi Natural Ghee (Fatehabad, Haryana).';
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function updatePackLinks() {
    packButtons.forEach(function (btn) {
      var packName = btn.getAttribute('data-pack') || 'Desi Ghee Jar';
      btn.setAttribute('href', buildWhatsAppUrl(packName, selectedVariant));
    });

    if (variantNote) {
      variantNote.innerHTML =
        'Selected for WhatsApp booking: <strong>Pure ' +
        selectedVariant +
        '</strong> (you can switch or mix anytime on chat).';
    }
  }

  variantButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      selectedVariant = button.getAttribute('data-variant') || 'Cow Desi Ghee';
      variantButtons.forEach(function (btn) {
        var active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      updatePackLinks();
    });
  });

  updatePackLinks();

  // 3. Accessible FAQ Accordion
  var faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      var panelId = trigger.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });

  // 4. Footer Year
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
