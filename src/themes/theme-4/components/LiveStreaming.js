import {VideocamRounded} from '@mui/icons-material';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {Card, DarkButton, FadeUp, Title, SafeImage} from './ui';

const Section = styled.section`
  padding: 48px 30px;

  img {
    width: 100%;
    aspect-ratio: 2 / 3;
    object-fit: cover;
  }
`;

const LiveStreaming = () => {
  const data = useCoupleData();
  const {link, image = data.heroImage} = data.liveStreaming;

  return (
    <Section>
      <FadeUp>
        <Card>
          <SafeImage src={image} loading="lazy" />
          <div style={{padding: '14px 16px 24px'}}>
            <Title>Live Streaming</Title>
            <p>
              Kami mengajak Anda yang tidak dapat hadir langsung untuk
              bergabung pada momen spesial kami melalui siaran
              langsung.
            </p>
            <DarkButton
              as="a"
              href={link}
              target="_blank"
              rel="noreferrer"
            >
              <VideocamRounded fontSize="small" />
              Gabung Live Streaming
            </DarkButton>
          </div>
        </Card>
      </FadeUp>
    </Section>
  );
};

export default LiveStreaming;
