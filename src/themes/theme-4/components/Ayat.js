import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {FadeUp, Moon, SkySection, StarMap, colors} from './ui';

const DEFAULT_VERSE = {
  text: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.',
  source: 'Ar-Rum 30 : 21',
};

// Proportions follow the design: moon and a constellation above the
// verse, another constellation below it.
const Section = styled(SkySection)`
  padding: 235px 30px 175px;
`;

const Verse = styled.div`
  position: relative;
  z-index: 1;
  font-size: 1rem;
  font-style: italic;
  line-height: 1.75;

  p {
    margin: 0 0 26px;
  }

  .source {
    margin-bottom: 0;
    color: ${colors.goldLight};
    font-style: normal;
    font-weight: 600;
  }
`;

const Ayat = () => {
  const data = useCoupleData();
  const verse = data.verse || DEFAULT_VERSE;

  return (
    <Section>
      <Moon style={{top: 48, left: 44, width: 89}} />
      <StarMap name="verseTop" style={{top: 52}} />
      <StarMap name="verseBottom" style={{bottom: 24}} />
      <FadeUp>
        <Verse>
          <p>{verse.text}</p>
          <p className="source">[{verse.source}]</p>
        </Verse>
      </FadeUp>
    </Section>
  );
};

export default Ayat;
