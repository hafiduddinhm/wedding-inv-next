import {useEffect, useState} from 'react';
import {EventRounded} from '@mui/icons-material';
import {AnimatePresence, motion} from 'framer-motion';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {
  FadeUp,
  Slideshow,
  italiana,
  pickImages,
  OutlineButton,
} from './ui';

const Section = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 100vh;
  padding: 80px 24px 90px;
  color: #fff;
  text-align: center;
`;

const Content = styled.div`
  position: relative;

  h1 {
    margin: 4px 0 8px;
    font-size: var(--fs-title);
  }
`;

const Countdown = styled.div`
  display: flex;
  justify-content: space-evenly;
  margin: 24px 0;
  line-height: 1.2;
`;

// Clips the digits while they slide. Old and new value share one grid
// cell, so they overlap during the transition.
const Digits = styled.div`
  display: grid;
  overflow: hidden;

  span {
    grid-area: 1 / 1;
  }
`;

function remaining(target) {
  const diff = Math.max(new Date(target) - new Date(), 0);
  return [
    ['Hari', Math.floor(diff / 86400000)],
    ['Jam', Math.floor(diff / 3600000) % 24],
    ['Menit', Math.floor(diff / 60000) % 60],
    ['Detik', Math.floor(diff / 1000) % 60],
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
      <Slideshow images={pickImages(data, 'heroImages')} />
      <Content>
        <FadeUp>
          <p style={{margin: 0}}>The Wedding Of</p>
          <h1 className={italiana.className}>{data.shortNames}</h1>
          {data.quote && (
            <p>
              <i>&ldquo;{data.quote}&rdquo;</i>
            </p>
          )}
          <Countdown>
            {countdown.map(([label, value]) => (
              <div key={label}>
                <Digits>
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={value}
                      initial={{y: '-100%', opacity: 0}}
                      animate={{y: 0, opacity: 1}}
                      exit={{y: '100%', opacity: 0}}
                      transition={{duration: 0.4}}
                    >
                      {String(value).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </Digits>
                <div>{label}</div>
              </div>
            ))}
          </Countdown>
          {calendarStart && (
            <OutlineButton type="button" onClick={saveTheDate}>
              <EventRounded fontSize="small" />
              Save The Date
            </OutlineButton>
          )}
        </FadeUp>
      </Content>
    </Section>
  );
};

export default Home;
