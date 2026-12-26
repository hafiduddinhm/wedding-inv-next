import dynamic from 'next/dynamic';

// Add an entry here whenever a new theme folder is created under src/themes.
export const themeMap = {
  'theme-1': dynamic(() => import('./theme-1/components/Theme'), {
    ssr: false,
  }),
  'theme-3': dynamic(() => import('./theme-3/components/Theme'), {
    ssr: false,
  }),
  'theme-2': dynamic(() => import('./theme-2/components/Theme'), {
    ssr: false,
  }),
  'theme-4': dynamic(() => import('./theme-4/components/Theme'), {
    ssr: false,
  }),
};
