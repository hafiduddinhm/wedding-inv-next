import {LocationOnRounded, MapRounded} from '@mui/icons-material';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {
  Bab,
  Card,
  CardStack,
  StackPaper,
  StackSeal,
  ChapterTitle,
  DarkButton,
  Ornament,
  SkySection,
  StarMap,
  colors,
  italiana,
} from './ui';

const Section = styled(SkySection)`
  padding: 180px 26px 60px;
`;

const Paper = styled(Card)`
  padding: 52px 22px 56px;

  p {
    margin: 0 0 10px;
  }
`;

const DayName = styled.div.attrs({className: italiana.className})`
  font-size: 2.6rem;
  line-height: 1.1;
`;

const FullDate = styled.div`
  font-size: 1.4rem;
  font-weight: 600;
`;

const Columns = styled.div`
  display: flex;
  justify-content: center;
  gap: 18px;
  margin: 6px 0 18px;

  > div {
    flex: 1;
  }

  b {
    display: block;
    font-size: 1.05rem;
  }
`;

const Hijri = styled.div`
  margin-top: 6px;
  font-size: inherit;
`;

// "Ahad, 4 April 2027" -> ["Ahad", "4 April 2027"].
const splitDate = (date = '') => {
  const [day, ...rest] = date.split(',');
  return rest.length
    ? [day.trim(), rest.join(',').trim()]
    : ['', day];
};

const Acara = () => {
  const data = useCoupleData();
  const {
    akad,
    resepsi,
    venueName,
    venueAddress,
    mapsLink,
    hijriDate,
  } = data.event;
  const sameDay = akad && resepsi && akad.date === resepsi.date;
  const [day, fullDate] = splitDate((akad || resepsi).date);
  const items = [
    ['Akad Nikah', akad],
    ['Resepsi', resepsi],
  ].filter(([, detail]) => detail);

  return (
    <Section>
      <StarMap name="beforeEvent" style={{top: 26}} />
      <CardStack>
        <StackSeal>
          <Bab number={2} />
        </StackSeal>
        <StackPaper>
          <Paper>
            <ChapterTitle>Hari Bahagia</ChapterTitle>
            {day && <DayName>{day}</DayName>}
            <FullDate>{fullDate}</FullDate>
            {hijriDate && <Hijri>{hijriDate}</Hijri>}
            <Ornament />
            <Columns>
              {items.map(([title, detail]) => (
                <div key={title}>
                  <b>{title}</b>
                  {!sameDay && <Hijri>{detail.date}</Hijri>}
                  <b style={{color: colors.dark}}>{detail.time}</b>
                </div>
              ))}
            </Columns>
            <MapRounded fontSize="large" />
            <p>
              {venueName && (
                <>
                  <b>{venueName}</b>
                  <br />
                </>
              )}
              {venueAddress}
            </p>
            {mapsLink && (
              <DarkButton
                as="a"
                href={mapsLink}
                target="_blank"
                rel="noreferrer"
                style={{width: '100%', marginTop: 10}}
              >
                <LocationOnRounded fontSize="small" />
                Lihat Lokasi
              </DarkButton>
            )}
            {data.turutMengundang?.length > 0 && (
              <p style={{marginTop: 28}}>
                <b className={italiana.className}>Turut Mengundang</b>
                {data.turutMengundang.map((name) => (
                  <span key={name} style={{display: 'block'}}>
                    {name}
                  </span>
                ))}
              </p>
            )}
          </Paper>
        </StackPaper>
      </CardStack>
    </Section>
  );
};

export default Acara;
