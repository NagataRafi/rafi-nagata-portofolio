import { SITE_CONFIG, getPackageState } from '../config/site.js';
import { getUtmRefCode, trackEvent } from './tracking.js';

function buildSteps() {
  const basic = getPackageState('basic');
  const siapOnline = getPackageState('siapOnline');
  const max = getPackageState('max');
  const consult = getPackageState('consult');

  return [
    {
      id: 'websiteType',
      question: 'Website seperti apa yang ingin Anda buat?',
      helper: 'Pilih yang paling dekat dengan tujuan usaha Anda saat ini.',
      options: [
        { key: 'A', value: 'Landing page promosi / iklan (fokus konversi WA)' },
        { key: 'B', value: 'Company profile usaha / jasa' },
        { key: 'C', value: 'Katalog produk / daftar menu' },
        { key: 'D', value: 'Portofolio pribadi / link bio profesional' },
      ],
    },
    {
      id: 'packageKey',
      question: 'Paket mana yang paling sesuai saat ini?',
      helper: 'Semua paket sekali bayar pembuatan, dengan DP 50% di awal.',
      options: [
        { key: 'A', id: 'basic', value: basic.formOptionLabel },
        {
          key: 'B',
          id: 'siapOnline',
          value: siapOnline.formOptionLabel,
          recommended: true,
        },
        { key: 'C', id: 'max', value: max.formOptionLabel },
        { key: 'D', id: 'consult', value: consult.formOptionLabel },
      ],
    },
    {
      id: 'materials',
      question: 'Bagaimana kondisi materi website Anda (logo, foto, teks)?',
      helper: 'Belum lengkap tetap bisa mulai, nanti saya bantu arahkan.',
      options: [
        { key: 'A', value: 'Sudah lengkap semua, tinggal kirim' },
        { key: 'B', value: 'Baru ada sebagian (misal foto saja / teks seadanya)' },
        { key: 'C', value: 'Belum ada sama sekali, butuh dibantu arahkan' },
        { key: 'D', value: 'Sudah punya website lama, ingin dibuat ulang' },
      ],
    },
    {
      id: 'timeline',
      question: 'Kapan target website ini ingin mulai online?',
      helper: 'Untuk membantu menyesuaikan jadwal pengerjaan.',
      options: [
        { key: 'A', value: 'Secepatnya (minggu ini)' },
        { key: 'B', value: 'Dalam 1–2 minggu ke depan' },
        { key: 'C', value: 'Bulan ini, masih santai' },
        { key: 'D', value: 'Baru tanya-tanya & cek jadwal dulu' },
      ],
    },
  ];
}

export function initWhatsAppForm() {
  const container = document.getElementById('wa-form-body');
  const indicator = document.getElementById('wa-step-indicator');
  const progressBar = document.getElementById('wa-progress-bar');
  const backBtn = document.getElementById('wa-btn-back');
  const nextBtn = document.getElementById('wa-btn-next');
  const navBar = document.getElementById('wa-form-nav');
  const preselectNotice = document.getElementById('wa-preselect-notice');

  if (!container || !indicator || !progressBar || !backBtn || !nextBtn) return;

  const state = {
    step: 0, // 0..3 = pilihan A-D, 4 = identitas, 5 = fallback/konfirmasi WA
    websiteType: '',
    packageKey: '',
    packagePreselected: false,
    materials: '',
    timeline: '',
    name: '',
    business: '',
    note: '',
    error: '',
    lastMessage: '',
    lastUrl: '',
  };

  function getSelectedPackageMeta() {
    return getPackageState(state.packageKey || 'consult');
  }

  function buildWhatsAppMessage() {
    const pkg = getSelectedPackageMeta();
    const lines = [
      'Halo Mas Rafi, saya tertarik bikin website. Ini ringkasan kebutuhan saya:',
      '',
      `• Nama: ${state.name.trim()}`,
      `• Usaha/Bidang: ${state.business.trim()}`,
      `• Jenis Website: ${state.websiteType}`,
      `• Paket Diminati: ${pkg.label}`,
      `• Kondisi Materi: ${state.materials}`,
      `• Target Waktu: ${state.timeline}`,
    ];

    if (state.note.trim()) {
      lines.push(`• Catatan: ${state.note.trim()}`);
    }

    lines.push('', 'Boleh dibantu info langkah selanjutnya? Terima kasih!');

    const refCode = getUtmRefCode();
    if (refCode) {
      lines.push(`Ref: ${refCode}`);
    }

    return lines.join('\n');
  }

  function render() {
    const steps = buildSteps();
    const totalSteps = 5;
    const displayStep = Math.min(state.step + 1, totalSteps);
    indicator.textContent = `0${displayStep} / 0${totalSteps}`;
    progressBar.style.width = `${(displayStep / totalSteps) * 100}%`;

    // Tampilkan badge paket terpilih di atas form jika sudah dipilih dari kartu harga
    if (preselectNotice) {
      if (state.packagePreselected && state.packageKey && state.step < 5) {
        const pkg = getSelectedPackageMeta();
        preselectNotice.textContent = `Paket terpilih: ${pkg.label}`;
        preselectNotice.classList.remove('hidden');
      } else {
        preselectNotice.classList.add('hidden');
      }
    }

    // Langkah 1–4: Pilihan A–D (pola interaksi Format Bureau)
    if (state.step < 4) {
      navBar.classList.remove('hidden');
      backBtn.classList.toggle('invisible', state.step === 0);
      nextBtn.textContent = 'Lanjut →';
      nextBtn.className =
        'inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base px-6 min-h-[48px] transition-colors cursor-pointer';

      const current = steps[state.step];
      const selectedVal = state[current.id];

      container.innerHTML = `
        <div class="form-step-enter">
          <h3 class="text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">${current.question}</h3>
          <p class="mt-1.5 text-sm text-[#475569]">${current.helper}</p>

          <div class="mt-5 grid gap-3" role="radiogroup" aria-label="${current.question}">
            ${current.options
              .map((opt) => {
                const optionValue = opt.id || opt.value;
                const isSelected = selectedVal === optionValue;
                const badgePreselected =
                  current.id === 'packageKey' && isSelected && state.packagePreselected
                    ? `<span class="ml-auto shrink-0 font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]">Terpilih</span>`
                    : '';
                const badgeRec =
                  opt.recommended && !(current.id === 'packageKey' && isSelected && state.packagePreselected)
                    ? `<span class="ml-auto shrink-0 font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]">Disarankan</span>`
                    : '';

                return `
                  <button
                    type="button"
                    role="radio"
                    aria-checked="${isSelected}"
                    data-option-value="${optionValue.replace(/"/g, '&quot;')}"
                    class="w-full text-left flex items-center gap-3.5 p-3.5 sm:p-4 min-h-[54px] rounded-[12px] border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#0F172A] ring-1 ring-[#2563EB]'
                        : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#0F172A]'
                    }"
                  >
                    <span class="font-mono text-xs font-semibold w-7 h-7 shrink-0 rounded-[6px] flex items-center justify-center border ${
                      isSelected
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]'
                    }">${opt.key}</span>
                    <span class="text-sm sm:text-[15px] font-medium leading-snug">${opt.value}</span>
                    ${badgePreselected || badgeRec}
                    ${
                      isSelected
                        ? `<svg class="w-5 h-5 shrink-0 text-[#2563EB] ${badgePreselected || badgeRec ? 'ml-1' : 'ml-auto'}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`
                        : ''
                    }
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            state.error
              ? `<p role="alert" class="mt-3 text-sm font-medium text-[#DC2626]">${state.error}</p>`
              : ''
          }
        </div>
      `;

      container.querySelectorAll('[data-option-value]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.optionValue;
          state[current.id] = val;
          state.error = '';

          if (state.step === 0) {
            const pkg = getSelectedPackageMeta();
            trackEvent(
              'InitiateCheckout',
              { content_name: pkg.label, value: pkg.price, currency: 'IDR' },
              { once: true }
            );
          }

          render();
        });
      });
      return;
    }

    // Langkah 5: Nama, Usaha/Bidang, Catatan + Kirim ke WhatsApp (berkilau lembut)
    if (state.step === 4) {
      navBar.classList.remove('hidden');
      backBtn.classList.remove('invisible');
      nextBtn.textContent = 'Kirim ke WhatsApp →';
      nextBtn.className =
        'btn-wa-shimmer inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm sm:text-base px-6 min-h-[48px] transition-colors cursor-pointer';

      const nameErr = state.error === 'name';
      const bizErr = state.error === 'business';

      container.innerHTML = `
        <div class="form-step-enter">
          <h3 class="text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">Terakhir, perkenalkan nama dan usaha Anda</h3>
          <p class="mt-1.5 text-sm text-[#475569]">Jawaban Anda akan dirangkum otomatis menjadi pesan WhatsApp siap kirim.</p>

          <div class="mt-5 space-y-4">
            <div>
              <label for="wa-input-name" class="block text-sm font-semibold text-[#0F172A] mb-1.5">
                Nama panggilan <span class="text-[#DC2626]">*</span>
              </label>
              <input
                id="wa-input-name"
                type="text"
                autocomplete="given-name"
                placeholder="Contoh: Budi"
                value="${state.name.replace(/"/g, '&quot;')}"
                class="w-full min-h-[48px] px-3.5 rounded-[12px] border text-[15px] text-[#0F172A] bg-white placeholder:text-[#64748B] ${
                  nameErr ? 'border-[#DC2626] ring-1 ring-[#DC2626]' : 'border-[#E2E8F0] focus:border-[#2563EB]'
                }"
              />
              ${nameErr ? `<p role="alert" class="mt-1.5 text-xs font-medium text-[#DC2626]">Masukkan nama panggilan Anda terlebih dahulu.</p>` : ''}
            </div>

            <div>
              <label for="wa-input-business" class="block text-sm font-semibold text-[#0F172A] mb-1.5">
                Nama usaha / bidang <span class="text-[#DC2626]">*</span>
              </label>
              <input
                id="wa-input-business"
                type="text"
                placeholder="Contoh: Bengkel Motor Maju, Malang"
                value="${state.business.replace(/"/g, '&quot;')}"
                class="w-full min-h-[48px] px-3.5 rounded-[12px] border text-[15px] text-[#0F172A] bg-white placeholder:text-[#64748B] ${
                  bizErr ? 'border-[#DC2626] ring-1 ring-[#DC2626]' : 'border-[#E2E8F0] focus:border-[#2563EB]'
                }"
              />
              ${bizErr ? `<p role="alert" class="mt-1.5 text-xs font-medium text-[#DC2626]">Masukkan nama usaha atau bidang Anda.</p>` : ''}
            </div>

            <div>
              <label for="wa-input-note" class="block text-sm font-semibold text-[#0F172A] mb-1.5">
                Catatan singkat / link IG <span class="font-normal text-[#475569]">(opsional)</span>
              </label>
              <input
                id="wa-input-note"
                type="text"
                placeholder="Contoh: @bengkelmaju atau kebutuhan khusus"
                value="${state.note.replace(/"/g, '&quot;')}"
                class="w-full min-h-[48px] px-3.5 rounded-[12px] border border-[#E2E8F0] focus:border-[#2563EB] text-[15px] text-[#0F172A] bg-white placeholder:text-[#64748B]"
              />
            </div>

            <p class="text-xs text-[#475569] bg-[#F1F5F9] rounded-[10px] px-3.5 py-2.5 leading-relaxed">
              Data ini tidak disimpan di server dan hanya digunakan untuk menyusun pesan WhatsApp Anda.
            </p>
          </div>
        </div>
      `;

      const nameInput = document.getElementById('wa-input-name');
      const bizInput = document.getElementById('wa-input-business');
      const noteInput = document.getElementById('wa-input-note');

      nameInput?.addEventListener('input', (e) => {
        state.name = e.target.value;
        if (state.error === 'name') {
          state.error = '';
          nameInput.classList.remove('border-[#DC2626]', 'ring-1', 'ring-[#DC2626]');
        }
      });
      bizInput?.addEventListener('input', (e) => {
        state.business = e.target.value;
        if (state.error === 'business') {
          state.error = '';
          bizInput.classList.remove('border-[#DC2626]', 'ring-1', 'ring-[#DC2626]');
        }
      });
      noteInput?.addEventListener('input', (e) => {
        state.note = e.target.value;
      });
      return;
    }

    // Langkah 6 (state.step === 5): Layar Status & Fallback IAB WhatsApp
    navBar.classList.add('hidden');
    container.innerHTML = `
      <div class="form-step-enter">
        <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-1 rounded-[6px]">
          <span>SIAP DIKIRIM KE WHATSAPP</span>
        </div>
        <h3 class="mt-3 text-lg sm:text-xl font-bold text-[#0F172A]">Mengarahkan ke WhatsApp...</h3>
        <p class="mt-1.5 text-sm text-[#475569]">
          Jika aplikasi WhatsApp tidak terbuka otomatis (sering terjadi di browser dalam aplikasi TikTok atau Instagram), gunakan tombol di bawah ini:
        </p>

        <div class="mt-4 flex flex-col sm:flex-row gap-2.5">
          <a
            id="wa-fallback-open"
            href="${state.lastUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-wa-shimmer inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm px-5 min-h-[48px] transition-colors"
          >
            Buka WhatsApp Lagi →
          </a>
          <button
            id="wa-copy-msg"
            type="button"
            class="inline-flex items-center justify-center gap-2 rounded-[10px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] font-semibold text-sm px-4 min-h-[48px] transition-colors cursor-pointer"
          >
            Salin Teks Pesan
          </button>
          <button
            id="wa-copy-num"
            type="button"
            class="inline-flex items-center justify-center gap-2 rounded-[10px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] font-semibold text-sm px-4 min-h-[48px] transition-colors cursor-pointer"
          >
            Salin Nomor (${SITE_CONFIG.whatsappDisplay})
          </button>
        </div>

        <p id="wa-copy-feedback" class="mt-2 text-xs font-semibold text-[#0F766E] min-h-[18px]" aria-live="polite"></p>

        <div class="mt-3 bg-[#F1F5F9] rounded-[12px] p-3.5 border border-[#E2E8F0]">
          <p class="font-mono text-[11px] font-semibold text-[#475569] mb-1.5">PRATINJAU PESAN WHATSAPP</p>
          <pre id="wa-message-preview" class="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#0F172A] leading-relaxed">${state.lastMessage
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')}</pre>
        </div>

        <p class="mt-3 text-xs text-[#475569] leading-relaxed">
          <strong>Tips In-App Browser:</strong> Ketuk ikon titik tiga (⋮) di pojok atas layar lalu pilih <em>"Buka di Browser"</em> (Chrome/Safari).
        </p>

        <button
          id="wa-edit-answers"
          type="button"
          class="mt-4 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-4 cursor-pointer"
        >
          ← Ubah Jawaban Form
        </button>
      </div>
    `;

    const feedback = document.getElementById('wa-copy-feedback');
    const copyText = async (text, label) => {
      try {
        await navigator.clipboard.writeText(text);
        if (feedback) feedback.textContent = `${label} berhasil disalin.`;
      } catch {
        if (feedback) feedback.textContent = `Gagal menyalin otomatis. Silakan salin manual dari kotak pratinjau.`;
      }
    };

    document.getElementById('wa-copy-msg')?.addEventListener('click', () => {
      copyText(state.lastMessage, 'Teks pesan');
    });

    document.getElementById('wa-copy-num')?.addEventListener('click', () => {
      copyText(SITE_CONFIG.whatsappDisplay, 'Nomor WhatsApp');
    });

    document.getElementById('wa-edit-answers')?.addEventListener('click', () => {
      state.step = 4;
      render();
    });
  }

  backBtn.addEventListener('click', () => {
    if (state.step > 0) {
      state.step -= 1;
      state.error = '';
      render();
    }
  });

  nextBtn.addEventListener('click', () => {
    const steps = buildSteps();
    if (state.step < 4) {
      const current = steps[state.step];
      if (!state[current.id]) {
        state.error = 'Pilih salah satu opsi dulu ya.';
        render();
        return;
      }
      state.step += 1;
      state.error = '';
      render();
      return;
    }

    if (state.step === 4) {
      if (!state.name.trim()) {
        state.error = 'name';
        render();
        document.getElementById('wa-input-name')?.focus();
        return;
      }
      if (!state.business.trim()) {
        state.error = 'business';
        render();
        document.getElementById('wa-input-business')?.focus();
        return;
      }

      const message = buildWhatsAppMessage();
      const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      state.lastMessage = message;
      state.lastUrl = waUrl;

      const pkg = getSelectedPackageMeta();
      trackEvent('Contact', {
        content_name: pkg.label,
        value: pkg.price,
        currency: 'IDR',
      });

      state.step = 5;
      render();

      // Buka WhatsApp langsung dalam gesture klik pengguna (bukan async) agar tidak diblokir
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  });

  // Hubungkan klik kartu harga -> pre-select paket + scroll ke Form WA
  document.querySelectorAll('[data-select-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkgKey = btn.dataset.selectPackage;
      if (!pkgKey || !SITE_CONFIG.packages[pkgKey]) return;

      state.packageKey = pkgKey;
      state.packagePreselected = true;
      state.error = '';
      if (state.step === 5) state.step = 0;

      const pkg = getPackageState(pkgKey);
      trackEvent(
        'InitiateCheckout',
        { content_name: pkg.label, value: pkg.price, currency: 'IDR' },
        { once: true }
      );

      render();

      const formSection = document.getElementById('konsultasi');
      formSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  render();
}
