import styled, {keyframes} from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {FadeUp, useBrokenImages} from './ui';

const scroll = keyframes`
  to { transform: translateX(-50%); }
`;

const Strip = styled.div`
  overflow: hidden;
`;

const Track = styled.div`
  display: flex;
  width: max-content;
  animation: ${scroll} ${({$duration}) => $duration}s linear infinite;

  img {
    width: 86px;
    height: 110px;
    margin-right: 10px;
    border-radius: 10px;
    object-fit: cover;
  }
`;

const Verse = styled.div`
  padding: 24px 20px 48px;
  font-style: italic;
  text-align: center;
`;

const Ayat = () => {
  const data = useCoupleData();
  const [broken, markBroken] = useBrokenImages();
  const gallery = (data.gallery || []).filter(
    (src) => src && !broken.includes(src),
  );

  return (
    <section>
      {gallery.length > 0 && (
        <Strip aria-hidden="true">
          {/* Two copies so the loop restarts without a visible jump. */}
          <Track $duration={gallery.length * 3}>
            {[...gallery, ...gallery].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                loading="lazy"
                onError={() => markBroken(src)}
              />
            ))}
          </Track>
        </Strip>
      )}
      <FadeUp>
        <Verse>
          <p>
            Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia
            menciptakan pasangan-pasangan untukmu dari jenismu
            sendiri, agar kamu cenderung dan merasa tenteram
            kepadanya, dan Dia menjadikan di antaramu rasa kasih dan
            sayang. Sungguh, pada yang demikian itu benar-benar
            terdapat tanda-tanda (kebesaran Allah) bagi kaum yang
            berpikir.
          </p>
          <p>QS. Ar-Rum Ayat 21</p>
        </Verse>
      </FadeUp>
    </section>
  );
};

export default Ayat;
