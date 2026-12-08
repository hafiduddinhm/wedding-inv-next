import {useState} from 'react';
import {
  Dialog,
  IconButton,
  ImageList,
  ImageListItem,
} from '@mui/material';
import {
  ChevronLeftRounded,
  ChevronRightRounded,
  CloseRounded,
} from '@mui/icons-material';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {Title, useBrokenImages} from './ui';

const Section = styled.section`
  padding: 48px 10px;
  background: #fff;
`;

const Photo = styled.button`
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;

  img {
    display: block;
    width: 100%;
    border-radius: 8px;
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
      {/* Masonry grid, as in the bambang_endah theme. */}
      <ImageList variant="masonry" cols={2} gap={10}>
        {gallery.map((src, i) => (
          <ImageListItem key={src}>
            <Photo
              type="button"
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
          </ImageListItem>
        ))}
      </ImageList>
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
