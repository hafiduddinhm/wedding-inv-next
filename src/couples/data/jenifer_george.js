// Demo data for theme-3. Photos and music follow rika_lilik;
// names, parents, address, accounts and story are placeholders.
const photo = (n) => `/media/rika_lilik/${n}.webp`;

const data = {
  slug: 'jenifer_george',
  theme: 'theme-3',
  title: 'Jenifer & George Wedding',
  shortNames: 'Jenifer & George',
  description: 'Jumat, 31 Desember 2100',
  ogImage: photo(6),
  heroImage: photo(10),

  bride: {
    name: 'Jenifer Amelia',
    nickname: 'Jenifer',
    parents: 'Putri dari Bapak Michael & Ibu Sarah',
    photo: '/couples/jenifer_george/bride.webp',
    instagram: 'https://www.instagram.com/menghitunghari_inv',
  },
  groom: {
    name: 'George Pratama',
    nickname: 'George',
    parents: 'Putra dari Bapak Robert & Ibu Diana',
    photo: '/couples/jenifer_george/groom.webp',
    instagram: 'https://www.instagram.com/menghitunghari_inv',
  },

  event: {
    countdownTarget: '2100-12-31T09:00:00',
    calendarStart: '2100-12-31T09:00:00',
    calendarEnd: '2100-12-31T15:00:00',
    akad: {
      date: 'Jumat, 31 Desember 2100',
      time: '09.00 s/d 10.00 WIB',
    },
    resepsi: {
      date: 'Jumat, 31 Desember 2100',
      time: '10.00 WIB s/d selesai',
    },
    venueName: 'Kediaman Mempelai Wanita',
    venueAddress:
      'Jl. Melati No. 123 RT 001 RW 002 Desa Sukamaju Kec. Sukasari Kab. Bandung',
    mapsLink: 'https://www.google.com/maps',
  },

  // The section is only shown when `link` is filled in.
  liveStreaming: {
    link: 'https://www.youtube.com/',
    image: photo(5),
  },

  // Photo backgrounds. Each list is optional and falls back to `gallery`.
  coverImages: [photo(10), photo(9), photo(6)],
  heroImages: [photo(2), photo(8), photo(4)],
  eventImages: [photo(3)],
  closingImages: [photo(9)],

  quote:
    'What counts in making a happy marriage is not so much how compatible you are, but how you deal with incompatibility.',

  story: [
    {
      title: 'Perkenalan',
      date: '1 April 2020',
      image: photo(2),
      detail:
        'Semua berawal dari pertemuan sederhana di tempat kerja. Dari rekan biasa, tumbuh rasa yang lebih dari sekadar teman.',
    },
    {
      title: 'Lamaran',
      date: '9 Juli 2022',
      image: photo(6),
      detail:
        'Setelah menjalani perjalanan bersama, kedua keluarga bertemu dan menyatukan niat baik kami.',
    },
    {
      title: 'Pernikahan',
      date: '31 Desember 2100',
      image: photo(8),
      detail:
        'Insya Allah kami memulai babak baru dalam satu ikatan suci. Mohon doa restunya.',
    },
  ],

  gallery: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(photo),

  accounts: [
    {
      bankName: 'BRI',
      number: '1234567890',
      holder: 'George Pratama',
    },
    {
      bankName: 'BCA',
      number: '0987654321',
      holder: 'Jenifer Amelia',
    },
  ],

  // Footer credit. Add one entry per collaborator; without `logo` the
  // name is shown as text.
  madeWith: [
    {
      name: 'Menghitung Hari',
      logo: '/logo/menghitung-hari-white.png',
    },
    {name: 'Pitaloka', logo: '/logo/pitaloka-white.png'},
  ],

  rsvpEndpoint: 'https://wedding-inv-be.vercel.app/demo',
  audioUrl:
    'https://f005.backblazeb2.com/file/menghitunghari-music/beautiful_in_white.mp3',
};

export default data;
