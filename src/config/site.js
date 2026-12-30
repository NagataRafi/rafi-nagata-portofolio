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
  packages: {
    basic: {
      id: 'basic',
      label: 'Basic (Rp250.000)',
      price: 250000,
    },
    siapOnline: {
      id: 'siapOnline',
      label: 'Siap Online (Rp600.000)',
      price: 600000,
    },
    max: {
      id: 'max',
      label: 'Max (Rp1.000.000)',
      price: 1000000,
    },
    consult: {
      id: 'consult',
      label: 'Belum yakin, ingin diskusi dulu',
      price: 0,
    },
  },
};
