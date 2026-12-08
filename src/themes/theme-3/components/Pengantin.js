import {Instagram} from '@mui/icons-material';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {
  Card,
  DarkButton,
  FadeUp,
  Title,
  italiana,
  SafeImage,
} from './ui';

const Section = styled.section`
  padding: 56px 30px;
  text-align: center;
`;

const Capsule = styled(Card)`
  margin-top: 32px;
  padding: 70px 16px;
  border-radius: 180px;
  box-shadow: none;

  h3 {
    margin: 24px 0 10px;
    font-size: var(--fs-subtitle);
  }
`;

const Photo = styled(SafeImage)`
  width: 74%;
  aspect-ratio: 3 / 4;
  border-radius: 999px;
  object-fit: cover;
`;

const Person = ({person}) => (
  <FadeUp>
    <Photo src={person.photo} alt={person.name} />
    <h3 className={italiana.className}>{person.name}</h3>
    <p>{person.parents}</p>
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

const Pengantin = () => {
  const {bride, groom} = useCoupleData();

  return (
    <Section>
      <FadeUp>
        <Title>
          <i>Bride &amp; Groom</i>
        </Title>
        <p>
          <b>Assalamu&apos;alaikum Warahmatullahi Wabarakatuh</b>
        </p>
        <p>
          Tanpa mengurangi rasa hormat. Kami mengundang
          Bapak/Ibu/Saudara/i serta Kerabat sekalian untuk menghadiri
          acara pernikahan kami:
        </p>
      </FadeUp>
      <Capsule>
        <Person person={bride} />
        <p
          className={italiana.className}
          style={{fontSize: 'var(--fs-title)', margin: '24px 0'}}
        >
          &amp;
        </p>
        <Person person={groom} />
      </Capsule>
    </Section>
  );
};

export default Pengantin;
