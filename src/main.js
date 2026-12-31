import './styles/main.css';
import { initPromoPricing } from './scripts/promo.js';
import { initMotion } from './scripts/motion.js';
import { initConsentAndTracking } from './scripts/tracking.js';
import { initPortfolioAndFaq } from './scripts/portfolio.js';
import { initWhatsAppForm } from './scripts/form-wa.js';

const boot = () => {
  initPromoPricing();
  initMotion();
  initConsentAndTracking();
  initPortfolioAndFaq();
  initWhatsAppForm();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
