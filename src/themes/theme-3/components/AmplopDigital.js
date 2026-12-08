import {useState} from 'react';
import {ContentCopyRounded} from '@mui/icons-material';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {getBankLogo} from '@/utils/bankLogo';
import {Card, FadeUp, Title, DarkButton, SafeImage} from './ui';

const Section = styled.section`
  padding: 48px 30px;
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

const AmplopDigital = () => {
  const {accounts} = useCoupleData();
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
      <FadeUp>
        <Card style={{padding: '28px 14px 28px'}}>
          <Title>Wedding Gift</Title>
          <p>
            Doa restu Anda merupakan karunia yang sangat berarti bagi
            kami. Namun jika memberi adalah ungkapan tanda kasih Anda,
            Anda dapat memberi kado secara cashless.
          </p>
          {accounts.map((account) => (
            <AtmCard key={account.number}>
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
          ))}
        </Card>
      </FadeUp>
    </Section>
  );
};

export default AmplopDigital;
