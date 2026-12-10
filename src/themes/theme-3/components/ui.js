// Shared building blocks for theme-3 (monochrome, photo driven).
import {useCallback, useEffect, useState} from 'react';
import {Inter, Italiana} from 'next/font/google';
import {motion} from 'framer-motion';
import styled, {css, keyframes} from 'styled-components';

export const inter = Inter({subsets: ['latin']});
export const italiana = Italiana({subsets: ['latin'], weight: '400'});
// A couple can override any of these with `colors` in its data file.
export const defaultPalette = {
  page: '#D3D0CC', // section background
  card: '#FFFFFF', // cards and light sections
  dark: '#1E1E1E', // text and buttons; keep it dark, buttons use white text
  // onPage: text placed directly on `page`. Defaults to `dark`; set it to a
  // light colour when `page` is a strong colour.
};

// CSS variables, set by Theme from the palette above.
export const colors = {
  page: 'var(--color-page)',
  card: 'var(--color-card)',
  dark: 'var(--color-dark)',
  onPage: 'var(--color-on-page)',
};

// Photo lists for a section, in order of preference. Slideshow uses the
// first one that has a photo which actually loads.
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
    transition={{duration: 1.5, delay}}
    {...rest}
  >
    {children}
  </motion.div>
);

const kenBurns = keyframes`
  from { transform: scale(1); }
  to { transform: scale(1.15); }
`;

const Slide = styled.div`
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transition: opacity 2s ease-in-out;
  ${({$active}) =>
    $active &&
    css`
      opacity: 1;
    `}
  animation: ${kenBurns} 9s ease-in-out infinite alternate;
`;

const Layer = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #000;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(20, 16, 14, 0.55);
  }
`;

// With no usable photo this stays a plain dark backdrop.
export const Slideshow = ({images}) => {
  const [index, setIndex] = useState(0);
  const [broken, markBroken] = useBrokenImages();
  const usable =
    images
      .map((group) => group.filter((src) => !broken.includes(src)))
      .find((group) => group.length > 0) || [];
  const list = [...new Set(images.flat())].join('|');

  // Background images report no errors, so check each one separately.
  useEffect(() => {
    list
      .split('|')
      .filter(Boolean)
      .forEach((src) => {
        const probe = new window.Image();
        probe.onerror = () => markBroken(src);
        probe.src = src;
      });
  }, [list, markBroken]);

  useEffect(() => {
    if (usable.length < 2) return undefined;
    const timer = setInterval(() => setIndex((i) => i + 1), 4000);
    return () => clearInterval(timer);
  }, [usable.length]);

  return (
    <Layer aria-hidden="true">
      {usable.map((src, i) => (
        <Slide
          key={src}
          $active={i === index % usable.length}
          style={{backgroundImage: `url("${src}")`}}
        />
      ))}
    </Layer>
  );
};

export const Title = styled.h2.attrs({
  className: italiana.className,
})`
  margin: 0 0 16px;
  font-size: var(--fs-title);
  text-align: center;
`;

export const Card = styled.div`
  background: ${colors.card};
  color: ${colors.dark};
  border-radius: 36px;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.35);
  overflow: hidden;
  text-align: center;
`;

// One shape for every button; only the colours differ.
export const BUTTON_RADIUS = '6px';

export const DarkButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 190px;
  padding: 9px 18px;
  border: 1px solid ${colors.dark};
  border-radius: ${BUTTON_RADIUS};
  background: ${colors.dark};
  color: #fff;
  font-family: inherit;
  font-size: var(--fs-body);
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

// For buttons placed on top of photos.
export const OutlineButton = styled(DarkButton)`
  border-color: #fff;
  background: transparent;
`;
