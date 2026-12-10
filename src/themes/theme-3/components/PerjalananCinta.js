import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {Card, FadeUp, Title, italiana, useBrokenImages} from './ui';

const Section = styled.section`
  padding: 40px 12px;
  overflow-x: hidden;
`;

const StoryCard = styled(Card)`
  margin-bottom: 28px;
  padding: 30px 10px;
  border-radius: 14px;

  h4 {
    margin: 22px 0 10px;
    font-size: var(--fs-body);
  }

  /* Keeps the line breaks (\\n) written in the story text. */
  p {
    white-space: pre-line;
  }
`;

const Photo = styled.div`
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 14px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  span {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    padding: 60px 8px 12px;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
    color: #fff;
    font-size: var(--fs-subtitle);
  }
`;

// Photo with the title on top, or the title alone without a photo.
const StoryHead = ({item}) => {
  const [broken, markBroken] = useBrokenImages();

  if (!item.image || broken.includes(item.image)) {
    return (
      <p
        className={italiana.className}
        style={{fontSize: 'var(--fs-subtitle)', margin: 0}}
      >
        {item.title}
      </p>
    );
  }
  return (
    <Photo>
      <img
        src={item.image}
        alt=""
        loading="lazy"
        onError={() => markBroken(item.image)}
      />
      <span className={italiana.className}>{item.title}</span>
    </Photo>
  );
};

const PerjalananCinta = () => {
  const {story} = useCoupleData();

  return (
    <Section>
      <Title>Love Story</Title>
      {story.map((item, index) => (
        <FadeUp key={item.title} fromX={index % 2 === 0 ? -80 : 80}>
          <StoryCard>
            <StoryHead item={item} />
            <h4>{item.date || item.year}</h4>
            <p>
              <i>{item.detail}</i>
            </p>
          </StoryCard>
        </FadeUp>
      ))}
    </Section>
  );
};

export default PerjalananCinta;
