export const SITE_CONFIG = {
  whatsappNumber: '6283835164798',
  whatsappDisplay: '0838-3516-4798',
  ownerName: 'Rafi Nagata',
  location: 'Malang, Jawa Timur',
  // Kosongkan dulu sampai ID Pixel asli siap dimasukkan.
  // Pixel hanya akan dimuat jika ID terisi DAN pengunjung menekan tombol "Terima".
  pixels: {
    metaPixelId: '',
    tiktokPixelId: '',
  },
  // Satu sumber pengaturan harga & batas waktu Promo Tahun Baru (WIB / UTC+7)
  promo: {
    badgeLabel: 'PROMO TAHUN BARU',
    validityLabel: 'Berlaku sampai 15 Januari 2027',
    normalPriceNote: 'Harga coret = harga normal mulai 16 Januari 2027',
    endsAtIso: '2027-01-15T23:59:59+07:00',
  },
  packages: {
    basic: {
      id: 'basic',
      name: 'Basic',
      normalPrice: 300000,
      promoPrice: null, // Tanpa harga coret
      formSuffix: 'tanpa domain & hosting',
    },
    siapOnline: {
      id: 'siapOnline',
      name: 'Siap Online',
      normalPrice: 800000,
      promoPrice: 600000,
      recommended: true,
      formSuffix: 'Domain .my.id & Hosting 1 thn',
    },
    max: {
      id: 'max',
      name: 'Max',
      normalPrice: 1300000,
      promoPrice: 1000000,
      formSuffix: 'Domain .my.id, Hosting, Maint. 3 bln',
    },
    consult: {
      id: 'consult',
      name: 'Belum yakin, ingin diskusi dulu',
      normalPrice: 0,
      promoPrice: null,
      formSuffix: '',
    },
  },
};

export function formatRupiah(amount) {
  return 'Rp' + Number(amount).toLocaleString('id-ID');
}

export function isPromoActive(now = new Date()) {
  const deadline = new Date(SITE_CONFIG.promo.endsAtIso).getTime();
  return now.getTime() <= deadline;
}

export function getPackageState(pkgKey, now = new Date()) {
  const pkg = SITE_CONFIG.packages[pkgKey] || SITE_CONFIG.packages.consult;
  if (pkg.id === 'consult') {
    return {
      ...pkg,
      price: 0,
      hasPromo: false,
      priceFormatted: '',
      normalPriceFormatted: '',
      label: pkg.name,
      formOptionLabel: pkg.name,
    };
  }

  const hasPromo = isPromoActive(now) && typeof pkg.promoPrice === 'number';
  const price = hasPromo ? pkg.promoPrice : pkg.normalPrice;
  const priceFormatted = formatRupiah(price);
  const normalPriceFormatted = formatRupiah(pkg.normalPrice);

  const label = hasPromo
    ? `${pkg.name} (${priceFormatted} — Promo Tahun Baru)`
    : `${pkg.name} (${priceFormatted})`;

  const formOptionLabel = hasPromo
    ? `${pkg.name} — ${priceFormatted} (normal ${normalPriceFormatted} • ${pkg.formSuffix})`
    : `${pkg.name} — ${priceFormatted} (${pkg.formSuffix})`;

  return {
    ...pkg,
    price,
    hasPromo,
    priceFormatted,
    normalPriceFormatted,
    label,
    formOptionLabel,
  };
}
