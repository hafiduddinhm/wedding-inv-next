import {useEffect} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import styled from 'styled-components';

import {
  ConstellationGlyph,
  Handwriting,
  Ornament,
  STORY_ORDER,
  colors,
  italiana,
  paperBackground,
  tornAll,
} from './ui';

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 1300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(5, 11, 20, 0.78);
`;

// Soft shadow around the scrap (its clip-path would cut its own).
const Shadow = styled(motion.div)`
  width: min(88%, 360px);
  filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.9))
    drop-shadow(0 0 16px rgba(0, 0, 0, 0.8));
`;

// A scrap of paper torn on all sides, with a light rim.
const Scrap = styled.div`
  position: relative;
  isolation: isolate;
  background: #f8f3e6;
  color: ${colors.dark};
  text-align: center;
  clip-path: ${tornAll({seed: 41, depth: 9, count: 40})};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    ${paperBackground}
    clip-path: ${tornAll({seed: 41, depth: 9, count: 40, inset: 3})};
  }
`;

const Body = styled.div`
  max-height: 78vh;
  overflow-y: auto;
  padding: 40px 30px 42px;

  svg {
    display: block;
    width: 34%;
    height: auto;
    margin: 0 auto 14px;
  }

  h3 {
    margin: 0 0 4px;
    font-size: 2.2rem;
    font-weight: 400;
    line-height: 1.1;
  }

  .date {
    margin: 0;
    color: ${colors.gold};
    font-size: 0.85rem;
    font-weight: 600;
  }

  .detail {
    margin: 0;
    font-size: 0.92rem;
    line-height: 1.8;
    white-space: pre-line;
  }
`;

const Close = styled.button`
  position: absolute;
  top: 16px;
  right: 18px;
  z-index: 1;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 0;
  background: none;
  color: ${colors.dark};
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
`;

// The love story behind a constellation, on a scrap of paper. Closes
// on the × button, a click outside or Escape.
const StoryModal = ({stories, index, onClose}) => {
  const story = index === null ? null : stories[index];

  useEffect(() => {
    if (!story) return undefined;
    const onKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [story, onClose]);

  return (
    <AnimatePresence>
      {story && (
        <Backdrop
          key="story"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.25}}
          onClick={onClose}
        >
          <Shadow
            role="dialog"
            aria-modal="true"
            aria-label={story.title}
            initial={{opacity: 0, y: 40, rotate: -6, scale: 0.9}}
            animate={{opacity: 1, y: 0, rotate: -1.5, scale: 1}}
            exit={{opacity: 0, y: 30, rotate: 3, scale: 0.92}}
            transition={{type: 'spring', stiffness: 220, damping: 22}}
            onClick={(event) => event.stopPropagation()}
          >
            <Scrap>
              <Handwriting />
              <Close
                type="button"
                onClick={onClose}
                aria-label="Tutup cerita"
                autoFocus
              >
                &times;
              </Close>
              <Body>
                <ConstellationGlyph name={STORY_ORDER[index]} />
                <h3 className={italiana.className}>{story.title}</h3>
                {(story.date || story.year) && (
                  <p className="date">{story.date || story.year}</p>
                )}
                <Ornament />
                <p className="detail">{story.detail}</p>
              </Body>
            </Scrap>
          </Shadow>
        </Backdrop>
      )}
    </AnimatePresence>
  );
};

export default StoryModal;
