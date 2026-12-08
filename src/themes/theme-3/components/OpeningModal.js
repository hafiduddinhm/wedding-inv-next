import {useSearchParams} from 'next/navigation';
import {DraftsRounded} from '@mui/icons-material';
import {motion} from 'framer-motion';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {Slideshow, italiana, pickImages, OutlineButton} from './ui';

const Cover = styled(motion.div)`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 50%;
  z-index: 10;
  width: 100%;
  max-width: 480px;
  margin-left: max(-50%, -240px);
  color: #fff;
  text-align: center;
`;

const Content = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: 18vh 24px 22vh;

  h1 {
    margin: 20px 0;
    font-size: var(--fs-title);
  }

  p {
    margin: 0;
  }
`;

const OpenButton = styled(OutlineButton)`
  margin-top: 32px;
`;

const OpeningModal = ({onOpen}) => {
  const data = useCoupleData();
  const guest = useSearchParams().get('to') || 'Tamu Undangan';

  return (
    <Cover exit={{y: '-100%'}} transition={{duration: 0.9}}>
      <Slideshow images={pickImages(data, 'coverImages')} />
      <Content>
        <div>
          <p>The Wedding Of</p>
          <h1 className={italiana.className}>{data.shortNames}</h1>
          <p>{data.description}</p>
        </div>
        <div>
          <p>Kepada Bapak/Ibu/Saudara/i</p>
          <p
            style={{
              margin: '14px 0 0',
              fontSize: 'var(--fs-lead)',
              fontWeight: 600,
            }}
          >
            {guest}
          </p>
          <OpenButton type="button" onClick={onOpen}>
            <DraftsRounded fontSize="small" />
            Open Invitation
          </OpenButton>
        </div>
      </Content>
    </Cover>
  );
};

export default OpeningModal;
