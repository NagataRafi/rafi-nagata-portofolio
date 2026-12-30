import './styles/main.css';
import { initMotion } from './scripts/motion.js';
import { initConsentAndTracking } from './scripts/tracking.js';
import { initPortfolioAndFaq } from './scripts/portfolio.js';
import { initWhatsAppForm } from './scripts/form-wa.js';

document.addEventListener('DOMContentLoaded', () => {
  initMotion();
  initConsentAndTracking();
  initPortfolioAndFaq();
  initWhatsAppForm();
});
