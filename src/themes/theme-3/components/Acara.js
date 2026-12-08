import {useRef} from 'react';
import {LocationOnRounded, MapRounded} from '@mui/icons-material';
import {motion, useInView} from 'framer-motion';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {
  DarkButton,
  FadeUp,
  Slideshow,
  Title,
  italiana,
  pickImages,
  colors,
} from './ui';

const Section = styled.section`
  position: relative;
  padding: 80px 40px;
  text-align: center;
`;

const Capsule = styled.div`
  position: relative;
  isolation: isolate;
  color: ${colors.dark};
  padding: 80px 18px;
  border-radius: 170px;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.35);

  /* See-through card colour behind the content. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: ${colors.card};
    opacity: 0.72;
  }
`;

const BigDate = styled.div`
  font-weight: bold;
  font-size: var(--fs-body);

  strong {
    display: flex;
    justify-content: center;
    font-size: var(--fs-title);
    line-height: 1.2;
  }
`;

const Digit = styled.span`
  height: 1.2em;
  overflow: hidden;

  span {
    display: block;
  }
`;

// 0-9 twice, so every digit travels at least one full round.
const REEL = Array.from({length: 20}, (_, i) => i % 10);

// Odometer style number that rolls into place when scrolled into view.
const RollingNumber = ({value}) => {
  const ref = useRef(null);
  const inView = useInView(ref, {once: true, amount: 0.8});

  return (
    <strong ref={ref} aria-label={value}>
      {[...value].map((digit, position) => (
        <Digit key={position} aria-hidden="true">
          <motion.span
            initial={{y: '0%'}}
            // Each reel item is 1/20 (5%) of the strip.
            animate={{
              y: inView ? `-${(10 + Number(digit)) * 5}%` : '0%',
            }}
            transition={{
              duration: 2 + position * 0.4,
              delay: 0.3,
              ease: [0.2, 0.7, 0.2, 1],
            }}
          >
            {REEL.map((n, i) => (
              <span key={i}>{n}</span>
            ))}
          </motion.span>
        </Digit>
      ))}
    </strong>
  );
};

// Splits "Sabtu, 13 Mei 2023" so the day number can be shown large.
const EventDate = ({date}) => {
  const match = /^(.+?),\s*(\d{1,2})\s+(.+)$/.exec(date);
  if (!match) return <BigDate>{date}</BigDate>;
  const [, day, number, monthYear] = match;
  return (
    <BigDate>
      {day}
      <RollingNumber value={number} />
      {monthYear}
    </BigDate>
  );
};

const Event = ({title, detail, venueName, address, mapsLink}) => (
  <FadeUp style={{marginBottom: 48}}>
    <Title>
      <i>{title}</i>
    </Title>
    <EventDate date={detail.date} />
    <p>
      <b>Pukul : {detail.time}</b>
    </p>
    <MapRounded fontSize="large" />
    <p>
      Bertempat di :
      <br />
      {venueName && (
        <>
          {venueName}
          <br />
        </>
      )}
      {address}
    </p>
    {mapsLink && (
      <DarkButton
        as="a"
        href={mapsLink}
        target="_blank"
        rel="noreferrer"
      >
        <LocationOnRounded fontSize="small" />
        Lihat Lokasi
      </DarkButton>
    )}
  </FadeUp>
);

const Acara = () => {
  const data = useCoupleData();
  const {akad, resepsi, venueName, venueAddress, mapsLink} =
    data.event;

  return (
    <Section>
      <Slideshow images={pickImages(data, 'eventImages')} />
      <Capsule>
        {[
          ['Akad Nikah', akad],
          ['Resepsi', resepsi],
        ].map(
          ([title, detail]) =>
            detail && (
              <Event
                key={title}
                title={title}
                detail={detail}
                venueName={venueName}
                address={detail.address || venueAddress}
                mapsLink={mapsLink}
              />
            ),
        )}
        {data.turutMengundang?.length > 0 && (
          <FadeUp>
            <p>
              <span
                className={italiana.className}
                style={{
                  display: 'block',
                  fontSize: 'var(--fs-subtitle)',
                }}
              >
                Turut Mengundang
              </span>
              {data.turutMengundang.map((name) => (
                <span key={name} style={{display: 'block'}}>
                  {name}
                </span>
              ))}
            </p>
          </FadeUp>
        )}
      </Capsule>
    </Section>
  );
};

export default Acara;
