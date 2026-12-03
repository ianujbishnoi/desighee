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

  function buildWhatsAppUrl(packKey, variantName) {
    var messages = {
      '250g':
        'Namaste Bishnoi Natural Ghee! I would like to order the 250g Trial Jar of pure ' +
        variantName +
        '. Please share delivery details for my location.',
      '500g':
        'Namaste Bishnoi Natural Ghee! I would like to order the 500g Family Jar of pure ' +
        variantName +
        '. Please share price and delivery details for my address.',
      '1kg':
        'Namaste Bishnoi Natural Ghee! I would like to order the 1kg Value Glass Jar of pure ' +
        variantName +
        '. Please confirm delivery and payment options for my area.'
    };
    var message =
      messages[packKey] ||
      'Namaste Bishnoi Natural Ghee! I would like to order pure ' +
        variantName +
        '. Please share availability, price, and delivery details for my address.';
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function updatePackLinks() {
    packButtons.forEach(function (btn) {
      var packKey = btn.getAttribute('data-pack-key') || '';
      btn.setAttribute('href', buildWhatsAppUrl(packKey, selectedVariant));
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
