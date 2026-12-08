// Bank and e-wallet logos shared by all themes. Files live in
// public/bankLogo. To add one, drop the file there and list it below.
const LOGOS = {
  bca: ['bca', 'bankcentralasia'],
  bni: ['bni', 'banknegaraindonesia'],
  bri: ['bri', 'bankrakyatindonesia'],
  bsi: ['bsi', 'banksyariahindonesia'],
  btn: ['btn', 'banktabungannegara'],
  cimb: ['cimb', 'cimbniaga', 'niaga'],
  dana: ['dana'],
  danamon: ['danamon'],
  gopay: ['gopay'],
  jago: ['jago'],
  linkaja: ['linkaja'],
  mandiri: ['mandiri'],
  mega: ['mega'],
  muamalat: ['muamalat'],
  ocbc: ['ocbc', 'ocbcnisp'],
  ovo: ['ovo'],
  permata: ['permata', 'permatabank'],
  seabank: ['seabank'],
};

// "Bank BCA", "bca" and "B C A" all mean the same bank.
const normalize = (name = '') =>
  name.toLowerCase().replace(/[^a-z0-9]/g, '');

// Returns the logo path for an account, or undefined when there is none.
// `bankLogoPath` in the couple data takes priority.
export function getBankLogo({bankName, bankLogoPath} = {}) {
  if (bankLogoPath) return bankLogoPath;
  const name = normalize(bankName);
  const names = [name, name.replace(/^bank/, '')];
  const file = Object.keys(LOGOS).find((key) =>
    LOGOS[key].some((alias) => names.includes(alias)),
  );
  return file && `/bankLogo/${file}.png`;
}
