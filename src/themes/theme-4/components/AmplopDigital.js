import {useState} from 'react';
import {
  CardGiftcardRounded,
  ContentCopyRounded,
  LocationOnRounded,
  WhatsApp,
} from '@mui/icons-material';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {getBankLogo} from '@/utils/bankLogo';
import {
  Card,
  FadeUp,
  Title,
  DarkButton,
  SafeImage,
  italiana,
} from './ui';

const Section = styled.section`
  padding: 48px 30px;
  overflow-x: hidden;
`;

// Soft grey shapes and a dot pattern, drawn in CSS behind the content.
const AtmCard = styled.div`
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  /* ISO/IEC 7810 ID-1, the size of a real bank card. */
  aspect-ratio: 85.6 / 53.98;
  margin-top: 24px;
  padding: 14px 18px;
  overflow: hidden;
  border-radius: 16px;
  background: linear-gradient(120deg, #fdfdfd, #e6eaec);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  text-align: left;

  &::before {
    content: '';
    position: absolute;
    top: -45%;
    left: 38%;
    z-index: -1;
    width: 26%;
    height: 190%;
    border-radius: 999px;
    background: rgba(150, 165, 172, 0.13);
    box-shadow: 80px 20px 0 rgba(150, 165, 172, 0.09);
    transform: rotate(45deg);
  }

  &::after {
    content: '';
    position: absolute;
    right: 0;
    bottom: 0;
    z-index: -1;
    width: 45%;
    height: 40%;
    background: radial-gradient(#fff 2px, transparent 2.5px) 0 0 / 9px
      9px;
  }
`;

const Logo = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: 30px;
  font-weight: 500;
  font-size: var(--fs-body);

  img {
    max-width: 45%;
    max-height: 100%;
  }
`;

const Chip = () => (
  <svg width="44" height="34" viewBox="0 0 44 34" aria-hidden="true">
    <defs>
      <linearGradient id="chip" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6e4a8" />
        <stop offset="1" stopColor="#bd9a4b" />
      </linearGradient>
    </defs>
    <rect
      x="0.5"
      y="0.5"
      width="43"
      height="33"
      rx="7"
      fill="url(#chip)"
      stroke="#8f7433"
    />
    <path
      d="M0 11h14M0 23h14M30 11h14M30 23h14M14 0v8l8 6 8-6V0M14 34v-8l8-6 8 6v8M14 8v18M30 8v18M22 14v6"
      fill="none"
      stroke="#8f7433"
    />
  </svg>
);

const Footer = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  font-size: var(--fs-body);

  button {
    flex-shrink: 0;
    min-width: 0;
    padding: 6px 14px;
  }
`;

const Parcel = styled.div`
  position: relative;
  isolation: isolate;
  margin-top: 24px;
  padding: 28px 18px 24px;
  overflow: hidden;
  border-radius: 16px;
  background: linear-gradient(120deg, #fdfdfd, #e6eaec);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  line-height: 1.5;
  text-align: center;
  font-size: var(--fs-body);

  /* Same dot pattern as the bank cards, in the top-left corner. */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 40%;
    height: 30%;
    background: radial-gradient(#fff 2px, transparent 2.5px) 0 0 / 9px
      9px;
  }

  p {
    margin: 0;
  }
`;

const ParcelTitle = styled.h3.attrs({className: italiana.className})`
  margin: 8px 0 14px;
  font-size: var(--fs-title);
  font-weight: 400;
`;

const Divider = styled.hr`
  width: 48px;
  margin: 12px auto;
  border: 0;
  border-top: 1px solid rgba(0, 0, 0, 0.25);
`;

const PhoneRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 4px;

  button,
  a {
    min-width: 0;
    padding: 4px 12px;
  }
`;

// 0857-... becomes 62857..., the format WhatsApp expects.
const whatsappLink = ({phone, recipient}) => {
  const number = phone.replace(/\D/g, '').replace(/^0/, '62');
  const name = recipient.split(' ')[0].toLowerCase();
  const text = `Halo ${name.charAt(0).toUpperCase()}${name.slice(1)}, aku mau kirim hadiah pernikahan 🎀`;
  return `https://api.whatsapp.com/send?phone=${number}&text=${encodeURIComponent(text)}`;
};

const AmplopDigital = () => {
  const {accounts = [], giftAddress} = useCoupleData();
  const hasParcel = Boolean(giftAddress?.recipient);
  const [copied, setCopied] = useState('');

  const copy = async (number) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(number);
      setTimeout(() => setCopied(''), 2000);
    } catch (error) {
      // Clipboard access denied: the number stays visible to copy by hand.
      console.error(error);
    }
  };

  return (
    <Section>
      <Card style={{padding: '28px 14px 28px'}}>
        <Title>Wedding Gift</Title>
        <p>
          Doa restu Anda merupakan karunia yang sangat berarti bagi
          kami. Namun jika memberi adalah ungkapan tanda kasih Anda,
          Anda dapat memberi kado secara cashless.
        </p>
        {accounts.map((account, index) => (
          <FadeUp
            key={account.number}
            fromX={index % 2 === 0 ? -80 : 80}
          >
            <AtmCard>
              <Logo>
                <SafeImage
                  src={getBankLogo(account)}
                  alt={account.bankName}
                  fallback={account.bankName}
                />
              </Logo>
              <Chip />
              <Footer>
                <div>
                  <div style={{fontWeight: 500}}>
                    {account.holder}
                  </div>
                  <div style={{color: '#6f6f6f'}}>
                    {account.number}
                  </div>
                </div>
                <DarkButton
                  type="button"
                  onClick={() => copy(account.number)}
                >
                  <ContentCopyRounded fontSize="inherit" />
                  {copied === account.number ? 'Tersalin' : 'Salin'}
                </DarkButton>
              </Footer>
            </AtmCard>
          </FadeUp>
        ))}
        {hasParcel && (
          <FadeUp fromX={accounts.length % 2 === 0 ? -80 : 80}>
            <Parcel>
              <CardGiftcardRounded fontSize="large" />
              <ParcelTitle>Kirim Hadiah</ParcelTitle>
              <p style={{fontWeight: 500}}>{giftAddress.recipient}</p>
              {giftAddress.phone && (
                <PhoneRow>
                  <span>{giftAddress.phone}</span>
                  <DarkButton
                    as="a"
                    href={whatsappLink(giftAddress)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kirim pesan WhatsApp"
                    style={{textDecoration: 'none'}}
                  >
                    <WhatsApp fontSize="inherit" />
                  </DarkButton>
                </PhoneRow>
              )}
              {giftAddress.address && (
                <>
                  <Divider />
                  <p>{giftAddress.address}</p>
                </>
              )}
              {giftAddress.link && (
                <DarkButton
                  as="a"
                  href={giftAddress.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    marginTop: 16,
                    textDecoration: 'none',
                  }}
                >
                  <LocationOnRounded fontSize="inherit" />
                  Lihat Lokasi
                </DarkButton>
              )}
            </Parcel>
          </FadeUp>
        )}
      </Card>
    </Section>
  );
};

export default AmplopDigital;
