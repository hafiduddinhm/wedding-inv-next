import {useSearchParams} from 'next/navigation';
import {motion} from 'framer-motion';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {
  CoupleNames,
  Handwriting,
  OutlineButton,
  SafeImage,
  colors,
  italiana,
  paperBackground,
  Stars,
  tornPaper,
} from './ui';

const Cover = styled(motion.div)`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 50%;
  z-index: 10;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  margin-left: max(-50%, -240px);
  background-color: ${colors.sky};
  text-align: center;
`;

const Top = styled.div`
  position: relative;
  isolation: isolate;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4vh 0 0;
  color: ${colors.dark};
  ${tornPaper({
    top: false,
    bottom: true,
    seed: 5,
    paper: paperBackground,
  })}

  > p {
    margin: 0 0 1.5vh;
    font-size: 1.1rem;
  }
`;

// Drop shadow for the torn edge; the paper's clip-path would cut it off.
const TopShadow = styled.div`
  position: relative;
  z-index: 2;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.9))
    drop-shadow(0 0 14px rgba(0, 0, 0, 0.85));

  > div {
    flex: 1;
  }
`;

const Couple = styled(SafeImage)`
  flex: 1;
  min-height: 0;
  margin-top: 1vh;
  padding-bottom: 24px;
  object-fit: contain;
  object-position: bottom;
  min-height: 30vh;
  max-width: 86%;
`;

const Bottom = styled.div`
  position: relative;
  z-index: 1;
  padding: 4vh 24px 3.5vh;
  color: ${colors.cream};

  p {
    margin: 0;
  }

  .guest {
    margin: 8px 0 22px;
    color: ${colors.goldLight};
    font-size: var(--fs-lead);
    line-height: 1.2;
  }
`;

const OpeningModal = ({onOpen}) => {
  const data = useCoupleData();
  const guest = useSearchParams().get('to') || 'Tamu Undangan';

  return (
    <Cover exit={{y: '-100%'}} transition={{duration: 0.9}}>
      <TopShadow>
        <Top>
          <Handwriting />
          <p>You are invited to our wedding</p>
          <CoupleNames
            first={data.bride.nickname}
            second={data.groom.nickname}
            size="min(23vw, 6.6rem, 11vh)"
          />
          <Couple
            src={data.coverIllustration}
            alt={data.shortNames}
          />
        </Top>
      </TopShadow>
      <Bottom>
        <Stars count={26} seed={9} />
        <p>Kepada Bapak/Ibu/Saudara/i</p>
        <p className={`guest ${italiana.className}`}>{guest}</p>
        <OutlineButton
          type="button"
          onClick={onOpen}
          style={{width: '78%', fontSize: '1.15rem'}}
        >
          Buka Undangan
        </OutlineButton>
      </Bottom>
    </Cover>
  );
};

export default OpeningModal;
