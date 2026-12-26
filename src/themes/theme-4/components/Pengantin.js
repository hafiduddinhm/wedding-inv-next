import {Instagram} from '@mui/icons-material';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {
  Bab,
  ChapterTitle,
  DarkButton,
  FadeUp,
  Handwriting,
  Ornament,
  PaperSection,
  SealOnEdge,
  SafeImage,
  StarMap,
  colors,
  italiana,
  tornAll,
} from './ui';

const Section = styled(PaperSection)`
  margin: 0 0 30px;
  padding: 56px 30px 70px;

  > div:not([aria-hidden]) {
    position: relative;
  }

  p {
    margin: 0 0 12px;
  }
`;

// Portrait on a scrap of torn paper. The paper is smaller than the
// illustration, whose head rises above the paper's top edge.
const Portrait = styled.div`
  position: relative;
  width: 64%;
  margin: 46px auto 20px;
  transform: rotate(${({$tilt = 0}) => $tilt}deg);

  img {
    position: absolute;
    bottom: 3%;
    left: 50%;
    width: auto;
    height: 110%;
    transform: translateX(-50%);
  }
`;

// Soft shadow around the paper (its clip-path would cut its own).
const FrameShadow = styled.div`
  filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.3));
`;

// Tan textured paper torn on all sides, with a light rim.
const Frame = styled.div`
  position: relative;
  isolation: isolate;
  aspect-ratio: 1.09 / 1;
  background: #f8f3e6;
  clip-path: ${tornAll({seed: 31})};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: #ede1cd url('/themes/theme-4/paper.webp') center /
      cover;
    background-blend-mode: multiply;
    clip-path: ${tornAll({seed: 31, inset: 3})};
  }
`;

const Name = styled.h3.attrs({className: italiana.className})`
  margin: 0 -14px 10px;
  /* 96px on the 1080px-wide design. */
  font-size: min(8.9vw, 42.7px);
  font-weight: 400;
  line-height: 1.1;

  small {
    display: block;
    margin-top: 2px;
    font-size: 0.5em;
  }
`;

// Parents wrap onto two lines, as in the design.
const Parents = styled.p`
  max-width: 240px;
  margin: 0 auto 12px !important;
  font-size: 0.95rem;
  line-height: 1.45;
`;

const Amp = styled.p.attrs({className: italiana.className})`
  margin: 30px 0 0 !important;
  color: ${colors.gold};
  font-size: 2.2rem;
`;

// "Riri Ismayanti, S.Pd." -> name large, degree small.
const Person = ({person, tilt = 0}) => {
  const [main, ...degree] = person.name.split(',');

  return (
    <FadeUp>
      <Portrait $tilt={tilt}>
        <FrameShadow>
          <Frame />
        </FrameShadow>
        <SafeImage src={person.photo} alt={person.name} />
      </Portrait>
      <Name>
        {main}
        {degree.length > 0 && ','}
        {degree.length > 0 && (
          <small>{degree.join(',').trim()}</small>
        )}
      </Name>
      <Parents>{person.parents}</Parents>
      {person.instagram && (
        <DarkButton
          as="a"
          href={person.instagram}
          target="_blank"
          rel="noreferrer"
        >
          <Instagram fontSize="small" />
          @Instagram
        </DarkButton>
      )}
    </FadeUp>
  );
};

const Pengantin = () => {
  const {bride, groom} = useCoupleData();

  return (
    <>
      <SealOnEdge>
        <Bab number={1} />
      </SealOnEdge>
      <Section tornTop seed={13}>
        <Handwriting />
        <FadeUp>
          <ChapterTitle>Mempelai</ChapterTitle>
          <p>
            <b>Assalamu&apos;alaikum Warahmatullahi Wabarakatuh</b>
          </p>
          <p>
            Tanpa mengurangi rasa hormat, kami mengundang
            Bapak/Ibu/Saudara/i serta kerabat sekalian untuk
            menghadiri acara pernikahan kami
          </p>
        </FadeUp>
        <Person person={bride} tilt={-2.5} />
        <Amp>&amp;</Amp>
        <Person person={groom} tilt={2.5} />
        <Ornament />
      </Section>
    </>
  );
};

export default Pengantin;
