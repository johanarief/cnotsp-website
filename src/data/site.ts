/**
 * Central band config — edit this file to update links, embeds, and details.
 */
export const site = {
  shortName: 'cnotsp',
  fullName: "compound notice of the student's personality",
  email: 'thisbandofhis@gmail.com',
  epkUrl: '/epk/cnotsp-epk.pdf',
  bandcampUrl: 'https://compoundnoticeofthestudentspersonality.bandcamp.com',
  instagramUrl: 'https://www.instagram.com/cnotsp/',
  youtubeUrl: 'https://www.youtube.com/channel/UCdSrPknDBa2nWKON8OrYRCw',

  hero: {
    src: '/images/roof.jpg',
    width: 1424,
    height: 1072,
    alt: "compound notice of the student's personality on a rooftop at night",
    caption: 'cnotsp_roof_1.jpg',
  },

  streaming: [
    { label: 'bandcamp', href: 'https://compoundnoticeofthestudentspersonality.bandcamp.com' },
    { label: 'youtube', href: 'https://www.youtube.com/channel/UCdSrPknDBa2nWKON8OrYRCw' },
  ],

  socials: [
    { label: 'instagram', href: 'https://www.instagram.com/cnotsp/' },
    { label: 'bandcamp', href: 'https://compoundnoticeofthestudentspersonality.bandcamp.com' },
    { label: 'youtube', href: 'https://www.youtube.com/channel/UCdSrPknDBa2nWKON8OrYRCw' },
  ],

  embeds: {
    // Optional: paste a Bandcamp or Spotify embed iframe URL when ready.
    audioPlayer: '' as string,
    // Optional: add YouTube video IDs (e.g. { id: 'abc123', title: 'song' }) to embed directly.
    videos: [] as { id: string; title: string }[],
  },

  gallery: [
    {
      src: '/images/roof.jpg',
      width: 1424,
      height: 1072,
      caption: 'roof_1.jpg',
      alt: 'Band on a rooftop at night',
    },
    {
      src: '/images/collage.jpg',
      width: 800,
      height: 816,
      caption: 'collage.jpg',
      alt: 'Live photo collage in white face paint with star decals',
    },
    {
      src: '/images/band.jpg',
      width: 796,
      height: 800,
      caption: 'room.jpg',
      alt: 'Band in rehearsal room with pixelated green tracking boxes',
    },
    {
      src: '/images/night.jpg',
      width: 764,
      height: 780,
      caption: 'night.jpg',
      alt: 'Pixel-art night scene with sparkling stars and periwinkle wireframe floor',
    },
  ],
} as const;
