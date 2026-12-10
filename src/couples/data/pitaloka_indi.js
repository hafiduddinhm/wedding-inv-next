// TODO: parents, story and accounts still need to be filled in.
// Photos go in public/media/pitaloka_indi: 1.webp to 10.webp for the
// gallery, plus bride.webp and groom.webp. Missing files are skipped.
const photo = (n) => `/media/pitaloka_indi/${n}.webp`;

const data = {
  slug: 'pitaloka_indi',
  theme: 'theme-3',
  title: 'Pitaloka & Indi Wedding',
  shortNames: 'Pitaloka & Indi',
  description: 'Selasa, 22 Desember 2026',
  ogImage: photo(2),
  heroImage: photo(26),

  // Theme colours (hex). Remove a line to use the theme default.
  colors: {
    page: '#c98385', // section background
    card: '#f4e2d6', // cards and gallery background
    dark: '#682125', // text and buttons; buttons use white text on it
    onPage: '#f4e2d6', // text directly on the page background
  },

  bride: {
    name: 'Pitaloka Salsabila, A.Md.Keb.',
    nickname: 'Pitaloka',
    parents:
      'Putri Tunggal dari Bpk Uden Hambali & Ibu Heni Nurhaeni',
    photo: photo(12),
    instagram: '',
  },
  groom: {
    name: 'Pratu Indi Juliana',
    nickname: 'Indi',
    parents: 'Putra Pertama dari Bpk Yono & Ibu Juju Julaeha',
    photo: photo(20),
    instagram: '',
  },

  event: {
    countdownTarget: '2026-12-22T08:00:00',
    calendarStart: '2026-12-22T08:00:00',
    calendarEnd: '2026-12-22T14:00:00',
    akad: {
      date: 'Selasa, 22 Desember 2026',
      time: '08.00 s/d 10.00 WIB',
    },
    resepsi: {
      date: 'Selasa, 22 Desember 2026',
      time: '11.00 s/d 14.00 WIB',
    },
    venueName: 'BJS Rumah Putih',
    venueAddress:
      'Jl. Neglasari No. 155 B RT 03/RW 20, Cileunyi Kulon, Kec. Cileunyi, Kabupaten Bandung, Jawa Barat 40622',
    mapsLink: 'https://maps.app.goo.gl/k5f12HjkPtqZ9RF68?g_st=ic',
  },

  // The section is only shown when `link` is filled in.
  liveStreaming: {
    link: '',
  },

  // Photo backgrounds. Each list is optional and falls back to `gallery`.
  coverImages: [photo(1), photo(2), photo(3), photo(4), photo(5)],
  heroImages: [
    photo(6),
    photo(7),
    photo(8),
    photo(9),
    photo(10),
    photo(11),
  ],
  eventImages: [photo(23)],
  closingImages: [photo(23)],

  quote:
    'What counts in making a happy marriage is not so much how compatible you are, but how you deal with incompatibility.',

  story: [
    {
      title: 'First Impression',
      date: '2018',
      detail:
        'Ada pertemuan yang datang tanpa direncanakan, namun terasa seperti sudah lama di tuliskan. Di tahun 2018 di saat kami masih duduk dibangku SMA tiba tiba dipertemukan pada saat pulang sekolah, kami tidak pernah menyangka momen sederhana itu akan menjadi awal dari kisah yang jauh lebih besar dari yang pernah kami bayangkan.',
    },
    {
      title: 'Perkenalan',
      date: '2021',
      detail:
        'Waktu membawa kami pada jalan yang berbeda arah dan di tahun 2021 ada percakapan singkat, lalu tumbuh rasa ingin tahu, tumbuh kenyamanan yg tidak terburu-buru untuk didefinisikan. Perlahan, kami yang tadinya asing mulai belajar satu sama lain tentang kebiasaan kecil, cara berpikir, dan hal-hal sederhana yang ternyata membuat kami semakin yakin bahwa ini bukan sekedar kebetulan.',
    },
    {
      title: 'Relationship',
      date: '02 Februari 2022',
      detail:
        'Di tgl 02 Februari 2022 kami memutuskan untuk menjalin hubungan, meski ada jarak yang harus kami lalui tetapi ada momen kecil yang perlahan menyatukan dua arah hidup kami menjadi satu tujuan. Kami belajar bahwa cinta bukan tentang selalu sempurna, melainkan tentang terus memilih untuk saling menguatkan.',
    },
    {
      title: 'Engagement',
      date: '20 Mei 2024',
      detail:
        'Tgl 20 Mei 2024 dengan restu dari kedua orang tua, kami resmi mengikat janji untuk menjadi pendamping hidup satu sama lain. Yang dahulu hanya angan, kini menjadi langkah nyata menuju satu ikatan suci.',
    },
    {
      title: 'The Beginning of Forever',
      date: '22 Desember 2026',
      detail:
        'Perjalanan kami tidak selalu mudah, namun setiap langkah membawa kami semakin dekat. \nDan pada tanggal 22 Desember 2026, kami memilih untuk saling menggenggam lebih erat dalam sebuah ikatan yang abadi.',
    },
  ],

  // Moving photo strip above the verse. Falls back to `gallery`.
  verseImages: [15, 14, 17, 16, 21, 18, 19, 20, 22].map(photo),

  // Gallery section grid.
  gallery: [2, 5, 24, 25, 15, 14, 17, 16, 19, 18, 7, 9, 26, 8].map(
    photo,
  ),

  // The gift section stays hidden until an account is filled in, e.g.
  // {bankName: 'BRI', number: '...', holder: 'Pitaloka Salsabila'}
  accounts: [
    {
      bankName: 'Mandiri',
      number: '1310023015011',
      holder: 'PITALOKA SALSABILA',
    },
    {
      bankName: 'BRI',
      number: '429201024572539',
      holder: 'PITALOKA SALSABILA',
    },
    {
      bankName: 'BRI',
      number: '416101044195536',
      holder: 'INDI JULIANA',
    },
  ],

  // Physical gift delivery. Hidden until `recipient` is filled in.
  giftAddress: {
    recipient: 'PITALOKA SALSABILA',
    phone: '0857-9276-2715',
    address:
      'Kp. Warunglega, RT 001 RW 006 Desa Tanjunglaya Kec. Cikancung Kab. Bandung',
    link: 'https://maps.app.goo.gl/csTFnoM9EG2TvKq69', // e.g. Google Maps URL
  },

  // Footer credit. Add one entry per collaborator; without `logo` the
  // name is shown as text.
  madeWith: [
    {
      name: 'Menghitung Hari',
      logo: '/logo/menghitung-hari-white.png',
    },
    {name: 'Pitaloka', logo: '/logo/pitaloka-white.png'},
  ],

  rsvpEndpoint: 'https://wedding-inv-be.vercel.app/pitaloka_indi',
  audioUrl:
    'https://f005.backblazeb2.com/b2api/v1/b2_download_file_by_id?fileId=4_za2e91be36419d72d827d081b_f1192c57189aabfa4_d20261210_m134822_c005_v0501055_t0040_u01796910502970',
};

export default data;
