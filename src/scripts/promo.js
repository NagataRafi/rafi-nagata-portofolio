import { SITE_CONFIG, getPackageState, isPromoActive } from '../config/site.js';

export function initPromoPricing(now = new Date()) {
  const promoOn = isPromoActive(now);

  // Tampilkan atau sembunyikan seluruh elemen khusus promo
  document.querySelectorAll('[data-promo-only]').forEach((el) => {
    el.hidden = !promoOn;
    el.classList.toggle('hidden', !promoOn);
  });

  // Isi teks label promo dari satu sumber konfigurasi (site.js)
  document.querySelectorAll('[data-promo-badge-text]').forEach((el) => {
    el.textContent = SITE_CONFIG.promo.badgeLabel;
  });
  document.querySelectorAll('[data-promo-validity-text]').forEach((el) => {
    el.textContent = SITE_CONFIG.promo.validityLabel;
  });
  document.querySelectorAll('[data-promo-note-text]').forEach((el) => {
    el.textContent = SITE_CONFIG.promo.normalPriceNote;
  });

  // Efek cahaya lembut ekstra pada kartu Siap Online selama masa promo
  const recCard = document.querySelector('.card-recommended');
  recCard?.classList.toggle('promo-glow-active', promoOn);

  // Sinkronkan harga tiap kartu paket (Basic, Siap Online, Max) dari site.js
  ['basic', 'siapOnline', 'max'].forEach((key) => {
    const pkg = getPackageState(key, now);
    const activePriceEl = document.querySelector(`[data-pkg-price="${key}"]`);
    const strikeWrapEl = document.querySelector(`[data-pkg-strike-wrap="${key}"]`);
    const strikeValEl = document.querySelector(`[data-pkg-strike="${key}"]`);

    if (activePriceEl) {
      activePriceEl.textContent = pkg.priceFormatted;
      activePriceEl.classList.toggle('promo-price-pulse', pkg.hasPromo);
    }

    if (strikeWrapEl && strikeValEl) {
      if (pkg.hasPromo) {
        strikeValEl.textContent = pkg.normalPriceFormatted;
        strikeWrapEl.classList.remove('hidden');
      } else {
        strikeWrapEl.classList.add('hidden');
      }
    }
  });

  // Sinkronkan juga harga mulai di headline Hero dari harga paket Basic
  const heroStartEl = document.querySelector('[data-hero-starting-price]');
  if (heroStartEl) {
    heroStartEl.textContent = getPackageState('basic', now).priceFormatted;
  }
}
