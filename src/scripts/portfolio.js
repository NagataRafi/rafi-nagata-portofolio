export function initPortfolioAndFaq() {
  // Filter tab Karya & Contoh Demo
  const tabButtons = document.querySelectorAll('[data-portfolio-tab]');
  const cards = document.querySelectorAll('[data-portfolio-type]');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.portfolioTab;

      tabButtons.forEach((b) => {
        const isActive = b === btn;
        b.setAttribute('aria-pressed', String(isActive));
        b.classList.toggle('bg-[#0F172A]', isActive);
        b.classList.toggle('text-white', isActive);
        b.classList.toggle('border-[#0F172A]', isActive);
        b.classList.toggle('bg-white', !isActive);
        b.classList.toggle('text-[#475569]', !isActive);
        b.classList.toggle('border-[#E2E8F0]', !isActive);
      });

      cards.forEach((card) => {
        const show = target === 'all' || card.dataset.portfolioType === target;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // Accordion FAQ (1 terbuka, lainnya tertutup agar ringkas di HP)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger?.addEventListener('click', () => {
      const isOpen = item.dataset.open === 'true';
      faqItems.forEach((other) => {
        other.dataset.open = 'false';
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.dataset.open = 'true';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Modal Kebijakan Privasi
  const privacyModal = document.getElementById('privacy-modal');
  const openPrivacyBtns = document.querySelectorAll('[data-open-privacy]');
  const closePrivacyBtns = document.querySelectorAll('[data-close-privacy]');

  const closePrivacy = () => {
    privacyModal?.classList.add('hidden');
    document.body.style.overflow = '';
  };

  openPrivacyBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      privacyModal?.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      privacyModal?.querySelector('[data-close-privacy]')?.focus();
    });
  });

  closePrivacyBtns.forEach((btn) => {
    btn.addEventListener('click', closePrivacy);
  });

  privacyModal?.addEventListener('click', (e) => {
    if (e.target === privacyModal) closePrivacy();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && privacyModal && !privacyModal.classList.contains('hidden')) {
      closePrivacy();
    }
  });
}
