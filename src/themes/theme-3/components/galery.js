import {useState} from 'react';
import {Dialog, IconButton} from '@mui/material';
import {
  ChevronLeftRounded,
  ChevronRightRounded,
  CloseRounded,
} from '@mui/icons-material';
import {motion} from 'framer-motion';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {Title, colors, useBrokenImages} from './ui';

const Section = styled.section`
  padding: 48px 10px;
  overflow-x: hidden;
  background: ${colors.card};
  color: ${colors.dark};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
`;

// Width of each tile on the six column grid. A big tile has no ratio of its
// own: it takes the height of the two small tiles beside it.
const SHAPES = {
  big: 'grid-column: span 4; grid-row: span 2;',
  small: 'grid-column: span 2; aspect-ratio: 2 / 3;',
  half: 'grid-column: span 3; aspect-ratio: 2 / 3;',
  full: 'grid-column: span 6; aspect-ratio: 4 / 5;',
};

const Photo = styled(motion.button)`
  position: relative;
  ${({$shape}) => SHAPES[$shape]}
  padding: 0;
  border: 0;
  background: none;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border-radius: 8px;
    object-fit: cover;
  }
`;

const Viewer = styled.div`
  position: relative;

  img {
    display: block;
    max-width: 92vw;
    max-height: 82vh;
  }

  .MuiIconButton-root {
    position: absolute;
    background: rgba(0, 0, 0, 0.45);
    color: #fff;
  }
`;

// Repeats every five photos: one big with two small beside it (the big one
// changes side each time), then two halves. Leftovers at the end are shaped
// so the grid never has a gap.
function shapeOf(index, total) {
  const rest = total % 5;
  const position = index % 5;
  if (index >= total - rest) {
    if (rest === 2) return 'half';
    // One or four left over: the last photo spans the whole width.
    if ((rest === 1 || rest === 4) && index === total - 1)
      return 'full';
  }
  if (position > 2) return 'half';
  const bigPosition = Math.floor(index / 5) % 2;
  return position === bigPosition ? 'big' : 'small';
}

// Which side of the grid a photo sits on (-1 left, 1 right, 0 full width),
// so it can slide in from that side. Mirrors the layout of shapeOf.
function sideOf(index, total) {
  const shape = shapeOf(index, total);
  if (shape === 'full') return 0;
  const rest = total % 5;
  if (shape === 'half') {
    const first =
      rest === 2 && index >= total - 2
        ? index === total - 2
        : index % 5 === 3;
    return first ? -1 : 1;
  }
  const bigOnRight = Math.floor(index / 5) % 2 === 1;
  return (shape === 'big') === bigOnRight ? 1 : -1;
}

const Gallery = () => {
  const data = useCoupleData();
  const [selected, setSelected] = useState(null);
  const [broken, markBroken] = useBrokenImages();
  const gallery = data.gallery.filter(
    (src) => src && !broken.includes(src),
  );

  const move = (step) =>
    setSelected((i) => (i + step + gallery.length) % gallery.length);

  if (gallery.length === 0) return null;

  return (
    <Section>
      <Title>Our Gallery</Title>
      <Grid>
        {gallery.map((src, i) => (
          <Photo
            key={src}
            type="button"
            $shape={shapeOf(i, gallery.length)}
            initial={{
              opacity: 0,
              x: sideOf(i, gallery.length) * 60,
              y: sideOf(i, gallery.length) ? 0 : 40,
            }}
            whileInView={{opacity: 1, x: 0, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 1.5}}
            aria-label={`Perbesar foto ${i + 1}`}
            onClick={() => setSelected(i)}
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              onError={() => markBroken(src)}
            />
          </Photo>
        ))}
      </Grid>
      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        maxWidth={false}
      >
        {selected !== null && (
          <Viewer>
            <img src={gallery[selected]} alt="" />
            <IconButton
              aria-label="Tutup"
              onClick={() => setSelected(null)}
              style={{top: 8, right: 8}}
            >
              <CloseRounded />
            </IconButton>
            <IconButton
              aria-label="Foto sebelumnya"
              onClick={() => move(-1)}
              style={{left: 8, top: '45%'}}
            >
              <ChevronLeftRounded />
            </IconButton>
            <IconButton
              aria-label="Foto berikutnya"
              onClick={() => move(1)}
              style={{right: 8, top: '45%'}}
            >
              <ChevronRightRounded />
            </IconButton>
          </Viewer>
        )}
      </Dialog>
    </Section>
  );
};

export default Gallery;
