import type { MetadataRoute } from 'next';

import { site } from '@/data/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.alternateName,
    short_name: site.alternateName.split(' ')[0],
    start_url: '/',
    display: 'standalone',
    background_color: '#0E0F11',
    theme_color: '#0E0F11',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
