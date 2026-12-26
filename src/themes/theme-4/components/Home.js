import {useEffect, useState} from 'react';
import {EventRounded} from '@mui/icons-material';
import {AnimatePresence, motion} from 'framer-motion';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {
  CoupleNames,
  DarkButton,
  FadeUp,
  Handwriting,
  PaperSection,
  SafeImage,
} from './ui';

const Section = styled(PaperSection)`
  padding: 40px 24px 70px;

  > div:not([aria-hidden]) {
    position: relative;
  }

  /* One line: the size follows the screen width. */
  .quote {
    margin: 0 0 8px;
    font-size: clamp(0.7rem, 3.5vw, 1.05rem);
    white-space: nowrap;
  }

  .date {
    margin: 4px 0 0;
    font-weight: 500;
  }
`;

const Illustration = styled(SafeImage)`
  display: block;
  width: 92%;
  margin: 12px auto 0;
`;

const Countdown = styled.div`
  display: flex;
  justify-content: center;
  gap: 28px;
  margin: 14px 0 22px;
  line-height: 1.2;

  > div {
    min-width: 3rem;
    text-align: center;
  }

  strong {
    font-size: 1.5rem;
    font-weight: 600;
  }

  small {
    display: block;
    font-size: var(--fs-small);
  }
`;

// Clips the digits while they slide. Old and new value share one grid
// cell, so they overlap during the transition.
const Digits = styled.div`
  display: grid;
  justify-items: center;
  overflow: hidden;
  font-variant-numeric: tabular-nums;

  strong {
    grid-area: 1 / 1;
  }
`;

function remaining(target) {
  const diff = Math.max(new Date(target) - new Date(), 0);
  return [
    ['hari', Math.floor(diff / 86400000)],
    ['jam', Math.floor(diff / 3600000) % 24],
    ['menit', Math.floor(diff / 60000) % 60],
    ['detik', Math.floor(diff / 1000) % 60],
  ];
}

const Home = () => {
  const data = useCoupleData();
  const {countdownTarget, calendarStart, calendarEnd, mapsLink} =
    data.event;
  const [countdown, setCountdown] = useState(() =>
    remaining(countdownTarget),
  );

  useEffect(() => {
    const timer = setInterval(
      () => setCountdown(remaining(countdownTarget)),
      1000,
    );
    return () => clearInterval(timer);
  }, [countdownTarget]);

  const saveTheDate = () => {
    const toIcsDate = (iso) => iso.replace(/[-:]/g, '');
    const url =
      'https://www.google.com/calendar/render?action=TEMPLATE' +
      `&text=${encodeURIComponent(`Pernikahan ${data.shortNames}`)}` +
      `&location=${encodeURIComponent(mapsLink || '')}` +
      `&dates=${toIcsDate(calendarStart)}+0700/${toIcsDate(calendarEnd)}+0700` +
      `&details=${encodeURIComponent(`https://menghitunghari2.vercel.app/${data.slug}`)}`;
    window.open(url);
  };

  return (
    <Section>
      <Handwriting />
      <FadeUp>
        {data.quote && (
          <p className="quote">
            &ldquo;{data.quote}&rdquo;
            {data.quoteSource && <> [{data.quoteSource}]</>}
          </p>
        )}
        <CoupleNames
          first={data.bride.nickname}
          second={data.groom.nickname}
          size="min(23vw, 6.2rem)"
        />
        <Illustration src={data.heroIllustration} alt="" />
        <p className="date">{data.description}</p>
        <Countdown>
          {countdown.map(([label, value]) => (
            <div key={label}>
              <Digits>
                <AnimatePresence initial={false}>
                  <motion.strong
                    key={value}
                    initial={{y: '-100%', opacity: 0}}
                    animate={{y: 0, opacity: 1}}
                    exit={{y: '100%', opacity: 0}}
                    transition={{duration: 0.4}}
                  >
                    {String(value).padStart(2, '0')}
                  </motion.strong>
                </AnimatePresence>
              </Digits>
              <small>{label}</small>
            </div>
          ))}
        </Countdown>
        {calendarStart && (
          <DarkButton
            type="button"
            onClick={saveTheDate}
            style={{width: '70%'}}
          >
            <EventRounded fontSize="small" />
            Save The Date
          </DarkButton>
        )}
      </FadeUp>
    </Section>
  );
};

export default Home;
