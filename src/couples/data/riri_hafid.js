// Theme 4 "Aksara & Angkasa". Illustrations are in public/media/riri_hafid:
// couple-cover-shadow.webp (cover), couple-hero-shadow.webp (first page), bride.webp,
// groom.webp. TODO: audioUrl, rsvpEndpoint (backend must know this slug),
// gallery, story, accounts and parents' names are still placeholders.
const media = (name) => `/media/riri_hafid/${name}.webp`;

const data = {
  slug: 'riri_hafid',
  theme: 'theme-4',
  title: 'Riri & Hafid Wedding',
  shortNames: 'Riri & Hafid',
  description: '4 April 2027 | 26 Syawal 1448 H',
  ogImage: media('couple-cover-shadow'),

  coverIllustration: media('couple-cover-shadow'),
  heroIllustration: media('couple-hero-shadow'),

  // Theme colours (hex). Remove a line to use the theme default.
  colors: {
    page: '#cdc8c0', // paper pages
    card: '#efe6d3', // cream paper cards
    dark: '#0b1a2e', // text and buttons on paper
    sky: '#0a1628', // night sky
    gold: '#a07a3c', // accents on paper
    goldLight: '#d9b878', // accents on the sky
  },

  bride: {
    name: 'Riri Ismayanti, S.Pd.',
    nickname: 'Riri',
    parents: 'Putri Kedua Bapak Sukmara dan Ibu Iis Omah',
    photo: media('bride'),
    instagram: '',
  },
  groom: {
    name: 'Muhammad Hafiduddin, S.Kom.',
    nickname: 'Hafid',
    parents: 'Putra Pertama Bapak Mahmudin dan Ibu Eriyani',
    photo: media('groom'),
    instagram: '',
  },

  event: {
    countdownTarget: '2027-04-04T08:00:00',
    calendarStart: '2027-04-04T08:00:00',
    calendarEnd: '2027-04-04T15:00:00',
    hijriDate: '26 Syawal 1448 H',
    akad: {
      date: 'Ahad, 4 April 2027',
      time: '08.00 – 10.00',
    },
    resepsi: {
      date: 'Ahad, 4 April 2027',
      time: '11.00 – 15.00',
    },
    venueName: '',
    venueAddress:
      'Jalan Raya Barat Cicalengka Kp. Kebon Kalapa RT 004 RW 004 Desa Panenjoan Kec. Cicalengka Kab. Bandung',
    mapsLink: 'https://maps.app.goo.gl/C5uUSLfRH4uh5n2a7',
  },

  liveStreaming: {link: ''},

  // Love story, one chapter per constellation in page order.
  // PLACEHOLDER: replace with the couple's real story.
  story: [
    {
      title: 'Scorpius - Pertemuan',
      date: 'November 2025',
      detail:
        'Waktu membawa masing-masing pada perjalanan yang berbeda. Dan di antara sekian banyak kemungkinan, dua perjalanan akhirnya bersinggungan. Sebuah pertemuan yang mengingatkan bahwa tidak semua yang jauh akan selamanya terpisah, dan tidak semua yang lama tak bersua berarti kehilangan arah.',
    },
    {
      title: 'Capricornus - Hari Lahir',
      date: 'Januari & Februari',
      detail:
        'Obrolan kecil berubah menjadi kebiasaan. Kami saling mengenal, perlahan dan tanpa tergesa.',
    },
    {
      title: 'Pisces - Menikah',
      date: '4 April 2027',
      detail:
        'Pada akhirnya semua yang bermula, semua yang dipertemukan, dan semua yang diperjuangkan menemukan muaranya. Bukan sebagai akhir, melainkan sebuah babak permulaan untuk mensyukuri takdir, menuliskan banyak cerita, dengan arah dan tujuan yang kini berjalan beriringan.',
    },
    {
      title: 'Taurus - Khitbah',
      date: '14 Juni 2026',
      detail:
        'Sebuah niat baik menemukan keberaniannya untuk disampaikan, langkah yang semula ragu mulai diyakinkan, dan harapan perlahan dititipkan. Barangkali, begitulah takdir menemukan jalannya melalui hal-hal yang tak pernah disangka, tetapi tiba pada waktu yang semestinya.',
    },
    {
      title: 'Orion',
      detail:
        'Tiga cahaya berbaris di langit malam, masing-masing memiliki tempatnya sendiri. Seperti tiga penanda dalam sebuah perjalanan: dari mana kita bermula, ke mana langkah membawa, dan ke mana kelak akan menuju. Sebab perjalanan yang panjang bukan hanya tentang menemukan arah, tetapi juga tentang belajar saling menjaga dalam setiap langkah',
    },
  ],

  quote: '… and created you in pairs',
  quoteSource: 'An-Naba 78:8',

  verse: {
    text: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.',
    source: 'Ar-Rum 30 : 21',
  },

  rsvpEndpoint: 'https://wedding-inv-be.vercel.app/riri_hafid',
  audioUrl:
    'https://f005.backblazeb2.com/b2api/v1/b2_download_file_by_id?fileId=4_za2e91be36419d72d827d081b_f106327421f3efa4b_d20261226_m113752_c005_v0501058_t0031_u01798285072091',
};

export default data;
