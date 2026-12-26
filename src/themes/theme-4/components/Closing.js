import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {
  FadeUp,
  Ornament,
  SkySection,
  StarMap,
  colors,
  italiana,
  names,
} from './ui';

const Section = styled(SkySection)`
  padding: 250px 32px 130px;
  overflow: hidden;

  h2 {
    margin: 0 0 24px;
    font-size: var(--fs-title);
    font-weight: 400;
  }

  p {
    margin: 0 0 24px;
    line-height: 1.9;
  }

  /* Gold ornament on the sky. */
  [aria-hidden='true'] {
    color: ${colors.goldLight};
  }
`;

// The rim of a big full moon rising at the bottom, with a soft glow.
const MoonRise = styled.div`
  position: absolute;
  bottom: -1120px;
  left: 50%;
  width: 1200px;
  height: 1200px;
  margin-left: -600px;
  border-radius: 50%;
  background: #f1e1b8;
  box-shadow: 0 0 60px 20px rgba(241, 225, 184, 0.25);
`;

const Closing = () => {
  const data = useCoupleData();

  return (
    <Section>
      <StarMap name="closing" style={{top: 60}} />
      <MoonRise aria-hidden="true" />
      <FadeUp style={{position: 'relative', zIndex: 1}}>
        <h2 className={italiana.className}>Terima Kasih</h2>
        <Ornament />
        <p>
          Merupakan suatu kehormatan dan kebahagiaan bagi kami,
          apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan
          doa restu. Atas kehadiran dan doa restunya, kami mengucapkan
          terima kasih.
        </p>
        <p>
          <b>Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh</b>
        </p>
        <p style={{marginTop: 40, marginBottom: 12}}>
          Kami yang berbahagia
        </p>
        <h2
          className={names.className}
          style={{
            marginBottom: 40,
            color: colors.goldLight,
            fontSize: '3rem',
          }}
        >
          {data.bride.nickname} &amp; {data.groom.nickname}
        </h2>
      </FadeUp>
    </Section>
  );
};

export default Closing;
