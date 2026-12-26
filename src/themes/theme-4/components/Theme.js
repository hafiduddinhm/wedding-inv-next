import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {AlbumRounded} from '@mui/icons-material';
import {ThemeProvider, createTheme} from '@mui/material/styles';
import {AnimatePresence} from 'framer-motion';
import styled, {
  createGlobalStyle,
  keyframes,
} from 'styled-components';

import {CoupleDataProvider} from '@/context/CoupleDataContext';
import {
  colors,
  defaultPalette,
  body,
  OpenedContext,
  Stars,
  StoryContext,
} from './ui';
import OpeningModal from './OpeningModal';
import Home from './Home';
import Pengantin from './Pengantin';
import Ayat from './Ayat';
import Acara from './Acara';
import LiveStreaming from './LiveStreaming';
import StoryModal from './StoryModal';
import Gallery from './galery';
import AmplopDigital from './AmplopDigital';
import Ucapan from './Ucapan';
import Closing from './Closing';

// Also covers MUI parts rendered outside the page (menu, snackbar).
const muiTheme = createTheme({
  typography: {fontFamily: body.style.fontFamily},
});

// On :root so MUI parts rendered outside the page get the colours too.
const Palette = createGlobalStyle`
  :root {
    --color-page: ${({$page}) => $page};
    --color-card: ${({$card}) => $card};
    --color-dark: ${({$dark}) => $dark};
    --color-sky: ${({$sky}) => $sky};
    --color-gold: ${({$gold}) => $gold};
    --color-gold-light: ${({$goldLight}) => $goldLight};
  }

  /* Pulling past the top or bottom shows the night sky, not white, and
     stops the bounce where the browser allows it. */
  html,
  body {
    background: #050b14;
    overscroll-behavior-y: none;
  }
`;

const Page = styled.div`
  /* Type scale: every text in the theme uses one of these sizes. */
  --fs-title: 2.2rem;
  --fs-subtitle: 1.7rem;
  --fs-lead: 1.9rem; /* guest name on the cover */
  --fs-body: 0.9rem;
  --fs-small: 0.75rem;

  min-height: 100vh;
  background: #050b14;
  font-size: var(--fs-body);
`;

// The night sky is static: tiled stars on the sky colour.
const Column = styled.main`
  position: relative;
  isolation: isolate;
  max-width: 480px;
  margin: 0 auto;
  overflow: hidden;
  background-color: ${colors.sky};
  background-image:
    radial-gradient(1.5px 1.5px at 30px 40px, #fff, transparent),
    radial-gradient(1px 1px at 120px 90px, #e8e0cc, transparent),
    radial-gradient(1px 1px at 200px 30px, #fff, transparent),
    radial-gradient(2px 2px at 260px 150px, #f3ecdc, transparent),
    radial-gradient(1px 1px at 70px 170px, #fff, transparent),
    radial-gradient(1px 1px at 330px 60px, #e8e0cc, transparent),
    radial-gradient(1.5px 1.5px at 390px 200px, #fff, transparent),
    radial-gradient(1px 1px at 160px 230px, #fff, transparent);
  background-size: 420px 260px;
  color: #f3ecdc;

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
  background: ${colors.cream};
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
  const [storyIndex, setStoryIndex] = useState(null);
  const audioRef = useRef(null);
  const closeStory = useCallback(() => setStoryIndex(null), []);
  // The love story is told through the constellations, not a section.
  const stories = useMemo(
    () => ({stories: data.story || [], open: setStoryIndex}),
    [data.story],
  );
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
          $sky={palette.sky}
          $gold={palette.gold}
          $goldLight={palette.goldLight}
        />
        <Page className={body.className}>
          <AnimatePresence>
            {!isOpened && <OpeningModal onOpen={handleOpen} />}
          </AnimatePresence>
          <OpenedContext.Provider value={isOpened}>
            <StoryContext.Provider value={stories}>
              <Column>
                <Stars count={80} seed={5} />
                <Home />
                <Ayat />
                <Pengantin />
                <Acara />
                {data.liveStreaming?.link && <LiveStreaming />}
                {data.gallery?.length > 0 && <Gallery />}
                {(data.accounts?.length > 0 ||
                  data.giftAddress?.recipient) && <AmplopDigital />}
                <Ucapan />
                <Closing />
              </Column>
            </StoryContext.Provider>
          </OpenedContext.Provider>
          <StoryModal
            stories={stories.stories}
            index={storyIndex}
            onClose={closeStory}
          />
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
