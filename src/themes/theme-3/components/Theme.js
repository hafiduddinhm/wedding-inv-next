import {useEffect, useRef, useState} from 'react';
import {AlbumRounded} from '@mui/icons-material';
import {ThemeProvider, createTheme} from '@mui/material/styles';
import {AnimatePresence} from 'framer-motion';
import styled, {
  createGlobalStyle,
  keyframes,
} from 'styled-components';

import {CoupleDataProvider} from '@/context/CoupleDataContext';
import {colors, defaultPalette, inter} from './ui';
import OpeningModal from './OpeningModal';
import Home from './Home';
import Pengantin from './Pengantin';
import Ayat from './Ayat';
import Acara from './Acara';
import LiveStreaming from './LiveStreaming';
import PerjalananCinta from './PerjalananCinta';
import Gallery from './galery';
import AmplopDigital from './AmplopDigital';
import Ucapan from './Ucapan';
import Closing from './Closing';

// Also covers MUI parts rendered outside the page (menu, snackbar).
const muiTheme = createTheme({
  typography: {fontFamily: inter.style.fontFamily},
});

// On :root so MUI parts rendered outside the page get the colours too.
const Palette = createGlobalStyle`
  :root {
    --color-page: ${({$page}) => $page};
    --color-card: ${({$card}) => $card};
    --color-dark: ${({$dark}) => $dark};
    --color-on-page: ${({$onPage}) => $onPage};
  }
`;

const Page = styled.div`
  /* Type scale: every text in the theme uses one of these sizes. */
  --fs-title: 2.3rem;
  --fs-subtitle: 1.8rem;
  --fs-lead: 1.2rem; /* guest name on the cover */
  --fs-body: 0.9rem;
  --fs-small: 0.75rem;

  min-height: 100vh;
  background: #151311;
  font-size: var(--fs-body);
`;

const Column = styled.main`
  max-width: 480px;
  margin: 0 auto;
  overflow: hidden;
  background: ${colors.page};
  color: ${colors.onPage};

  p {
    line-height: 1.7;
  }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const MusicButton = styled.button`
  position: fixed;
  right: max(14px, calc(50% - 226px));
  bottom: 18px;
  z-index: 5;
  display: flex;
  padding: 2px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: ${colors.dark};

  svg {
    font-size: 38px;
    animation: ${spin} 3s linear infinite;
    animation-play-state: ${({$playing}) =>
      $playing ? 'running' : 'paused'};
  }
`;

const Theme = ({data}) => {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const palette = {...defaultPalette, ...data.colors};

  useEffect(() => {
    window.scrollTo(0, 0);
    const audio = new Audio(data.audioUrl);
    audio.loop = true;
    audio.volume = 0.5;
    audio.addEventListener('play', () => setIsPlaying(true));
    audio.addEventListener('pause', () => setIsPlaying(false));
    audioRef.current = audio;
    return () => audio.pause();
  }, [data.audioUrl]);

  useEffect(() => {
    document.body.style.overflow = isOpened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  // Playback can be refused (blocked or failed to load); the button then
  // simply stays in its paused state.
  const play = () => audioRef.current?.play().catch(() => {});

  const handleOpen = () => {
    setIsOpened(true);
    play();
  };

  const toggleMusic = () => {
    if (isPlaying) audioRef.current.pause();
    else play();
  };

  return (
    <ThemeProvider theme={muiTheme}>
      <CoupleDataProvider value={data}>
        <Palette
          $page={palette.page}
          $card={palette.card}
          $dark={palette.dark}
          $onPage={palette.onPage || palette.dark}
        />
        <Page className={inter.className}>
          <AnimatePresence>
            {!isOpened && <OpeningModal onOpen={handleOpen} />}
          </AnimatePresence>
          <Column>
            <Home />
            <Pengantin />
            <Ayat />
            <Acara />
            {data.liveStreaming?.link && <LiveStreaming />}
            {data.story?.length > 0 && <PerjalananCinta />}
            {data.gallery?.length > 0 && <Gallery />}
            {(data.accounts?.length > 0 ||
              data.giftAddress?.recipient) && <AmplopDigital />}
            <Ucapan />
            <Closing />
          </Column>
          {isOpened && (
            <MusicButton
              type="button"
              onClick={toggleMusic}
              $playing={isPlaying}
              aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
            >
              <AlbumRounded />
            </MusicButton>
          )}
        </Page>
      </CoupleDataProvider>
    </ThemeProvider>
  );
};

export default Theme;
