// Shared building blocks for theme-4 "Aksara & Angkasa": handwritten
// paper pages on a static night sky.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {Poppins, Dancing_Script} from 'next/font/google';
import localFont from 'next/font/local';
import {motion, useInView} from 'framer-motion';
import styled, {css, keyframes} from 'styled-components';

import {CONSTELLATIONS} from './constellations';

export const body = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});
export const script = Dancing_Script({subsets: ['latin']});
// Headings.
export const italiana = localFont({
  src: '../../../../public/fonts/bolandes/Bolandes-Light.woff2',
});
// Names on the cover use the same Bolandes Light as the headings.
export const names = italiana;

export const MOON = '/themes/theme-4/moon.webp';

// A couple can override any of these with `colors` in its data file.
export const defaultPalette = {
  page: '#cdc8c0', // paper pages
  card: '#efe6d3', // cream paper cards
  dark: '#0b1a2e', // text and buttons on paper; also the sky
  sky: '#0a1628', // night sky
  gold: '#a07a3c', // accents on paper
  goldLight: '#d9b878', // accents on the sky
};

// CSS variables, set by Theme from the palette above.
export const colors = {
  page: 'var(--color-page)',
  card: 'var(--color-card)',
  dark: 'var(--color-dark)',
  sky: 'var(--color-sky)',
  gold: 'var(--color-gold)',
  goldLight: 'var(--color-gold-light)',
  cream: '#f3ecdc',
};

// Deterministic jagged edge, so server and client agree.
// Small irregular teeth riding on a gentle wave, like torn paper.
const edgePoints = (seed, count, depth) => {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const phase = rnd() * 6;
  return Array.from({length: count + 1}, (_, i) => {
    const wave =
      (Math.sin(i * 0.11 + phase) +
        Math.sin(i * 0.37 + phase * 2) * 0.5 +
        1.5) /
      3;
    const tooth = i % 2 ? rnd() : rnd() * 0.35;
    return {
      x: Number(((i / count) * 100).toFixed(2)),
      y: Number(
        (wave * depth * 0.55 + tooth * depth * 0.45).toFixed(1),
      ),
    };
  });
};

const tornCache = {};

// clip-path for a torn paper edge on the top and/or bottom of a box.
export function torn({
  top = true,
  bottom = true,
  seed = 7,
  inset = 0,
} = {}) {
  const key = `${top}-${bottom}-${seed}-${inset}`;
  if (tornCache[key]) return tornCache[key];
  const topEdge = top
    ? edgePoints(seed, 110, 11).map(
        ({x, y}) => `${x}% ${y + inset}px`,
      )
    : ['0 0', '100% 0'];
  const bottomEdge = bottom
    ? edgePoints(seed + 11, 110, 11)
        .reverse()
        .map(({x, y}) => `${x}% calc(100% - ${y + inset}px)`)
    : ['100% 100%', '0 100%'];
  tornCache[key] =
    `polygon(${[...topEdge, ...bottomEdge].join(', ')})`;
  return tornCache[key];
}

// clip-path for a scrap of paper torn on all four sides.
export function tornAll({
  seed = 3,
  inset = 0,
  depth = 8,
  count = 44,
} = {}) {
  const key = `all-${seed}-${inset}-${depth}-${count}`;
  if (tornCache[key]) return tornCache[key];
  const d = (y) => y + inset;
  const top = edgePoints(seed, count, depth).map(
    ({x, y}) => `${x}% ${d(y)}px`,
  );
  const right = edgePoints(seed + 5, count, depth).map(
    ({x, y}) => `calc(100% - ${d(y)}px) ${x}%`,
  );
  const bottom = edgePoints(seed + 11, count, depth)
    .reverse()
    .map(({x, y}) => `${x}% calc(100% - ${d(y)}px)`);
  const left = edgePoints(seed + 17, count, depth)
    .reverse()
    .map(({x, y}) => `${d(y)}px ${x}%`);
  tornCache[key] =
    `polygon(${[...top, ...right, ...bottom, ...left].join(', ')})`;
  return tornCache[key];
}

// Grey paper with a paper grain.
export const paperBackground = css`
  background-color: ${colors.page};
  background-image: url('/themes/theme-4/paper.webp');
  background-size: cover;
  background-position: center;
`;

// Cream tint over the paper grain, for cards.
export const cardBackground = css`
  background:
    linear-gradient(
      color-mix(in srgb, ${colors.card} 78%, transparent),
      color-mix(in srgb, ${colors.card} 78%, transparent)
    ),
    url('/themes/theme-4/paper.webp') center / cover;
  background-color: ${colors.card};
`;

// Torn paper: a light rim follows the torn edge and the paper sits inside
// it. The element needs position: relative and isolation: isolate.
export const tornPaper = ({top, bottom, seed, paper}) => css`
  background: #f8f3e6;
  clip-path: ${torn({top, bottom, seed})};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    ${paper}
    clip-path: ${torn({top, bottom, seed, inset: 3})};
  }
`;

// Photo lists for a section, in order of preference.
export function pickImages(data, key) {
  return [data[key], data.gallery, [data.heroImage]].map(
    (list) => list?.filter(Boolean) || [],
  );
}

// Photos that fail to load (wrong path, deleted file).
export function useBrokenImages() {
  const [broken, setBroken] = useState([]);
  const markBroken = useCallback(
    (src) =>
      setBroken((list) =>
        list.includes(src) ? list : [...list, src],
      ),
    [],
  );
  return [broken, markBroken];
}

// An <img> that renders `fallback` when there is no photo to show.
export const SafeImage = ({
  src,
  fallback = null,
  alt = '',
  ...rest
}) => {
  const [broken, markBroken] = useBrokenImages();
  if (!src || broken.includes(src)) return fallback;
  return (
    <img
      src={src}
      alt={alt}
      onError={() => markBroken(src)}
      {...rest}
    />
  );
};

// `fromX` slides in from the side instead (negative = left).
export const FadeUp = ({children, delay = 0, fromX = 0, ...rest}) => (
  <motion.div
    initial={{opacity: 0, y: fromX ? 0 : 50, x: fromX}}
    whileInView={{opacity: 1, y: 0, x: 0}}
    viewport={{once: true, amount: 0.15}}
    transition={{duration: 1.2, delay}}
    {...rest}
  >
    {children}
  </motion.div>
);

const HANDWRITING =
  'pada malam kami titipkan nama, kepada bintang kami titipkan cerita, dan di atas kertas ini kami menulis awal dari sebuah perjalanan bersama kepada ';

const HandwritingLayer = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  color: ${colors.dark};
  font-size: 1.7rem;
  line-height: 2.5;
  z-index: -1;
  opacity: 0.045;
  pointer-events: none;
  white-space: normal;
  word-break: break-word;
  user-select: none;
`;

// Faint handwriting printed on the paper.
export const Handwriting = () => (
  <HandwritingLayer aria-hidden="true" className={script.className}>
    {HANDWRITING.repeat(18)}
  </HandwritingLayer>
);

// Soft dark shadow around torn paper. It has to sit on a wrapper: the
// paper's own clip-path would cut its shadow off.
export const PaperShadow = styled.div`
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.9))
    drop-shadow(0 0 14px rgba(0, 0, 0, 0.85));
`;

const PaperSheet = styled.section`
  position: relative;
  isolation: isolate;
  color: ${colors.dark};
  text-align: center;
  ${({$top = false, $bottom = true, $seed = 7}) =>
    tornPaper({
      top: $top,
      bottom: $bottom,
      seed: $seed,
      paper: paperBackground,
    })}
`;

// Paper section: grey paper, grain, handwriting, torn bottom edge (and top
// edge with `tornTop`), with a drop shadow. Children sit above.
export const PaperSection = ({
  tornTop = false,
  tornBottom = true,
  seed = 7,
  ...rest
}) => (
  <PaperShadow>
    <PaperSheet
      $top={tornTop}
      $bottom={tornBottom}
      $seed={seed}
      {...rest}
    />
  </PaperShadow>
);

// Chapter seal sitting across the torn top edge of the paper below it.
export const SealOnEdge = styled.div`
  position: relative;
  z-index: 2;
  margin-bottom: -37px;
  text-align: center;

  > div {
    margin-bottom: 0;
  }
`;

// Section on the night sky (the sky itself is the page background).
export const SkySection = styled.section`
  position: relative;
  color: #f3ecdc;
  text-align: center;
`;

export const Title = styled.h2.attrs({
  className: italiana.className,
})`
  margin: 0 0 16px;
  font-size: var(--fs-title);
  font-weight: 400;
  text-align: center;
`;

// Cream paper card with torn edges, used on the sky.
export const Card = styled.div`
  position: relative;
  isolation: isolate;
  color: ${colors.dark};
  text-align: center;
  ${tornPaper({
    top: true,
    bottom: true,
    seed: 23,
    paper: cardBackground,
  })}
`;

// One shape for every button; only the colours differ.
export const BUTTON_RADIUS = '8px';

export const DarkButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 190px;
  padding: 10px 22px;
  border: 1px solid ${colors.dark};
  border-radius: ${BUTTON_RADIUS};
  background: ${colors.dark};
  color: #fff;
  font-family: inherit;
  font-size: var(--fs-body);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    color: #fff;
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

// For buttons placed on the sky.
export const OutlineButton = styled(DarkButton)`
  border-color: ${colors.cream};
  background: ${colors.cream};
  color: ${colors.dark};

  &:hover {
    color: ${colors.dark};
  }
`;

// Light gold seal with a thin inner ring.
const BabCircle = styled.div`
  position: relative;
  z-index: 2;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 74px;
  height: 74px;
  margin-bottom: 8px;
  border-radius: 50%;
  background: #e3c27a;
  box-shadow:
    inset 0 0 0 5px #e3c27a,
    inset 0 0 0 6px ${colors.gold};
  color: ${colors.dark};
  line-height: 1;

  /* Each on its own line box so the tall numeral never rides up into
     "Bab". */
  small {
    display: block;
    margin-top: 2px;
    font-size: 0.95rem;
    line-height: 1;
  }

  b {
    display: block;
    margin-top: 5px;
    font-size: 1.9rem;
    font-weight: 400;
    line-height: 1;
  }
`;

export const Bab = ({number}) => (
  <BabCircle className={italiana.className}>
    <small>Bab</small>
    <b>{number}</b>
  </BabCircle>
);

const HeadingRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 4px 0 14px;
  color: ${colors.gold};
  font-size: 1.5rem;

  &::before,
  &::after {
    content: '';
    width: 36px;
    height: 1px;
    background: ${colors.gold};
  }
`;

// Chapter heading: a gold word between two thin lines.
export const ChapterTitle = ({children}) => (
  <HeadingRow className={italiana.className}>{children}</HeadingRow>
);

const OrnamentRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 14px auto;
  color: ${colors.gold};
  font-size: 0.9rem;

  &::before,
  &::after {
    content: '';
    width: 70px;
    height: 1px;
    background: currentColor;
    opacity: 0.6;
  }
`;

// Lifts a torn card off the sky with a soft dark shadow, and lets the
// chapter seal overlap its top edge. It plays its entrance once, from
// one trigger, so the order is fixed: the paper is laid down with a
// slight turn first, then the seal is stamped onto its edge. Only
// transform and opacity move, so it stays on the compositor.
export const CardStack = styled(motion.div).attrs({
  initial: 'hidden',
  whileInView: 'shown',
  viewport: {once: true, amount: 0.15},
})`
  position: relative;
  text-align: center;

  > div:last-child {
    filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.9))
      drop-shadow(0 0 14px rgba(0, 0, 0, 0.85));
  }

  > div:first-child {
    margin-bottom: -37px;
  }
`;

const EASE_OUT = [0.22, 1, 0.36, 1];
const PAPER_DURATION = 0.8;

export const StackSeal = ({children}) => (
  <motion.div
    // Its own transform makes a new layer, so it must be lifted above
    // the paper explicitly.
    style={{position: 'relative', zIndex: 2}}
    variants={{
      hidden: {opacity: 0, scale: 1.6, rotate: -18},
      shown: {
        opacity: 1,
        scale: 1,
        rotate: 0,
        transition: {
          delay: PAPER_DURATION - 0.15,
          type: 'spring',
          stiffness: 380,
          damping: 18,
        },
      },
    }}
  >
    {children}
  </motion.div>
);

export const StackPaper = ({children}) => (
  <motion.div
    variants={{
      hidden: {opacity: 0, y: 60, rotate: -2.5},
      shown: {
        opacity: 1,
        y: 0,
        rotate: 0,
        transition: {duration: PAPER_DURATION, ease: EASE_OUT},
      },
    }}
  >
    {children}
  </motion.div>
);

export const Ornament = () => (
  <OrnamentRow aria-hidden="true">+</OrnamentRow>
);

const LINE_COLOR = '#7c8386';
const STAR_COLOR = '#e3c078';

const StarMapBox = styled(motion.div)`
  position: absolute;
  z-index: 0;
  pointer-events: none;

  > svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }

  /* A constellation that opens a story takes clicks. */
  &[role='button'] {
    z-index: 2;
    cursor: pointer;
    pointer-events: auto;
    -webkit-tap-highlight-color: transparent;

    &:focus-visible {
      outline: 1px dashed ${STAR_COLOR};
      outline-offset: 6px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ripple {
      animation: none;
    }
  }
`;

// A ring that ripples out of one star now and then: a quiet sign that
// the constellation can be tapped.
const ripple = keyframes`
  0% { transform: scale(1); opacity: 0.9; }
  55%, 100% { transform: scale(3.6); opacity: 0; }
`;

// An HTML ring over the star (not an SVG shape), so its transform and
// opacity run on the compositor without repainting the figure.
const Ripple = styled.span`
  position: absolute;
  aspect-ratio: 1;
  border: 1.5px solid ${STAR_COLOR};
  border-radius: 50%;
  opacity: 0;
  animation: ${ripple} 3s ease-out 2s infinite;
`;

// Constellations in page order; the n-th one opens the n-th love story.
export const STORY_ORDER = [
  'verseTop',
  'verseBottom',
  'beforeEvent',
  'beforeWishes',
  'closing',
];

// Love stories and the function that opens one (by its index).
export const StoryContext = createContext({
  stories: [],
  open: () => {},
});

// A constellation drawn still, for the story card.
export const ConstellationGlyph = ({name, ...rest}) => {
  const map = CONSTELLATIONS[name];
  if (!map) return null;
  const [width, height] = map.viewBox;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      {...rest}
    >
      {map.lines.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          {...gapLine(map.stars[a], map.stars[b], map.r + 6)}
          stroke={LINE_COLOR}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      {map.stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={map.r} fill={STAR_COLOR} />
      ))}
    </svg>
  );
};

// Line between two stars, stopping short of both like in the design.
const gapLine = ([x1, y1], [x2, y2], gap) => {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const dx = ((x2 - x1) / length) * gap;
  const dy = ((y2 - y1) / length) * gap;
  return {x1: x1 + dx, y1: y1 + dy, x2: x2 - dx, y2: y2 - dy};
};

// False while the cover is still closed, so animations behind it wait.
export const OpenedContext = createContext(true);

// A constellation traced from the design. Its lines draw themselves one
// after another when it scrolls into view, and erase in reverse when it
// leaves. `style` sets top/bottom; the
// left position and width come from the design unless overridden.
export const StarMap = ({name, style}) => {
  const map = CONSTELLATIONS[name];
  const [width, height] = map.viewBox;
  const ref = useRef(null);
  // The watched area stops short of the screen edges, so the map starts
  // erasing while it is still on screen.
  const inView = useInView(ref, {
    margin: '-10% 0px -10% 0px',
    amount: 0.2,
  });
  const opened = useContext(OpenedContext);
  const {stories, open} = useContext(StoryContext);
  const storyIndex = STORY_ORDER.indexOf(name);
  const story = stories[storyIndex];
  const openStory = () => open(storyIndex);
  // The ripple comes from the star nearest the middle of the figure.
  const [mx, my] = map.stars.reduce(
    ([sx, sy], [x, y]) => [
      sx + x / map.stars.length,
      sy + y / map.stars.length,
    ],
    [0, 0],
  );
  const hintStar = map.stars.reduce((best, star) =>
    Math.hypot(star[0] - mx, star[1] - my) <
    Math.hypot(best[0] - mx, best[1] - my)
      ? star
      : best,
  );
  // Ring diameter as a share of the figure width.
  const ringSize = (((map.r + 4) * 2) / width) * 100;
  const clickable = story
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-label': `Buka cerita: ${story.title}`,
        onClick: openStory,
        onKeyDown: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openStory();
          }
        },
      }
    : {'aria-hidden': true};

  return (
    <StarMapBox
      style={{left: `${map.left}%`, width: `${map.width}%`, ...style}}
      ref={ref}
      initial="hidden"
      animate={inView && opened ? 'shown' : 'hidden'}
      {...clickable}
    >
      <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        {/* Takes clicks between the stars too. */}
        {story && (
          <rect width={width} height={height} fill="transparent" />
        )}
        {map.lines.map(([a, b], i) => (
          <motion.line
            key={`${a}-${b}`}
            {...gapLine(map.stars[a], map.stars[b], map.r + 6)}
            stroke={LINE_COLOR}
            strokeWidth="3"
            strokeLinecap="round"
            variants={{
              // Leaving: the lines erase in reverse order.
              hidden: {
                pathLength: 0,
                opacity: 0,
                transition: {
                  duration: 0.15,
                  delay: (map.lines.length - 1 - i) * 0.03,
                },
              },
              shown: {
                pathLength: 1,
                opacity: 1,
                transition: {duration: 0.25, delay: 0.15 + i * 0.07},
              },
            }}
          />
        ))}
        {map.stars.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={map.r}
            fill={STAR_COLOR}
            variants={{
              // Leaving: the stars fade once the lines are gone.
              hidden: {
                scale: 0,
                opacity: 0,
                transition: {
                  duration: 0.15,
                  delay:
                    map.lines.length * 0.03 +
                    (map.stars.length - 1 - i) * 0.015,
                },
              },
              shown: {
                scale: 1,
                opacity: 1,
                transition: {duration: 0.25, delay: i * 0.025},
              },
            }}
            style={{transformOrigin: `${x}px ${y}px`}}
          />
        ))}
      </svg>
      {story && (
        <Ripple
          className="ripple"
          style={{
            left: `${(hintStar[0] / width) * 100}%`,
            top: `${(hintStar[1] / height) * 100}%`,
            width: `${ringSize}%`,
            margin: `-${ringSize / 2}% 0 0 -${ringSize / 2}%`,
          }}
        />
      )}
    </StarMapBox>
  );
};

export const Moon = styled.img.attrs({
  src: MOON,
  alt: '',
  'aria-hidden': true,
})`
  position: absolute;
  z-index: 0;
  display: block;
  pointer-events: none;
`;

const NamesBox = styled.h1.attrs({className: names.className})`
  width: fit-content;
  /* The swash of the capitals rises above the line box. */
  margin: 0 auto;
  padding-top: 0.3em;
  color: ${colors.dark};
  font-size: ${({$size}) => $size};
  font-weight: 400;
  line-height: 1;
  text-align: left;

  .line {
    display: block;
    white-space: nowrap;
  }

  /* Sits on the same baseline as the first name. */
  .amp {
    margin-left: 0.12em;
    color: ${colors.gold};
    font-size: 0.72em;
  }

  /* Pushed to the right, under the end of the first name. */
  .second {
    display: block;
    margin: 0.1em 0 0 1.2em;
    text-align: right;
    white-space: nowrap;
  }
`;

// "Riri & Hafid" in the big cover style.
export const CoupleNames = ({first, second, size = '5rem'}) => (
  <NamesBox $size={size} aria-label={`${first} & ${second}`}>
    <span className="line">
      <span className="first">{first}</span>
      <span className="amp">&amp;</span>
    </span>
    <span className="second">{second}</span>
  </NamesBox>
);

// Opacity only: cheap for the compositor even with many stars.
const twinkle = keyframes`
  0%,
  100% {
    opacity: 0.15;
  }
  50% {
    opacity: 1;
  }
`;

const StarLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;

  span {
    position: absolute;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 0 4px rgba(255, 255, 255, 0.8);
    animation: ${twinkle} ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      animation: none;
      opacity: 0.6;
    }
  }
`;

const starCache = {};

const makeStars = (count, seed) => {
  const key = `${count}-${seed}`;
  if (starCache[key]) return starCache[key];
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  starCache[key] = Array.from({length: count}, () => ({
    left: `${(rnd() * 100).toFixed(2)}%`,
    top: `${(rnd() * 100).toFixed(2)}%`,
    size: 1.5 + rnd() * 2,
    duration: 2 + rnd() * 4,
    delay: -rnd() * 6,
  }));
  return starCache[key];
};

// Twinkling stars filling the positioned, isolated parent, behind its
// content.
export const Stars = ({count = 40, seed = 3}) => (
  <StarLayer aria-hidden="true">
    {makeStars(count, seed).map((star, i) => (
      <span
        key={i}
        style={{
          left: star.left,
          top: star.top,
          width: star.size,
          height: star.size,
          animationDuration: `${star.duration}s`,
          animationDelay: `${star.delay}s`,
        }}
      />
    ))}
  </StarLayer>
);
