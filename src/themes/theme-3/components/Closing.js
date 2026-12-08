import {Fragment} from 'react';
import {FavoriteRounded} from '@mui/icons-material';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {
  FadeUp,
  Slideshow,
  italiana,
  pickImages,
  SafeImage,
} from './ui';

const Section = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 100vh;
  padding: 72px 32px;
  color: #fff;
  text-align: center;

  h2 {
    margin: 0 0 32px;
    font-size: var(--fs-title);
  }

  p {
    margin: 0 0 32px;
    line-height: 1.9;
  }
`;

const Credit = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 12px;

  img {
    width: 70px;
  }
`;

const DEFAULT_CREDIT = [{name: 'Menghitung Hari'}];

const Closing = () => {
  const data = useCoupleData();
  const credits = data.madeWith?.length
    ? data.madeWith
    : DEFAULT_CREDIT;

  return (
    <Section>
      <Slideshow images={pickImages(data, 'closingImages')} />
      <FadeUp style={{position: 'relative'}}>
        <h2 className={italiana.className}>Terima Kasih</h2>
        <p>
          Merupakan suatu kehormatan dan kebahagiaan bagi kami,
          apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan
          doa restu. Atas kehadiran dan doa restunya, kami mengucapkan
          terima kasih.
        </p>
        <p>
          <b>Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh</b>
        </p>
        <p style={{marginTop: 48, marginBottom: 12}}>
          Kami yang berbahagia
        </p>
        <h2 className={italiana.className} style={{marginBottom: 56}}>
          {data.shortNames}
        </h2>
        <div>
          Made with{' '}
          <FavoriteRounded
            titleAccess="love"
            sx={{color: '#e0364b', fontSize: '1rem'}}
          />
          <Credit>
            {credits.map(({name, logo}, i) => (
              <Fragment key={name}>
                {i > 0 && <span>&times;</span>}
                <SafeImage
                  src={logo}
                  alt={name}
                  fallback={<b>{name}</b>}
                />
              </Fragment>
            ))}
          </Credit>
        </div>
      </FadeUp>
    </Section>
  );
};

export default Closing;
