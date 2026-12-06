/* ==========================================================================
   Surfing Cat Studio: the one data file for all games.

   - Exactly ONE game has  featured: true  → it fills the big hero on the
     home page. Move the flag to feature another game.
   - Adding a game: add one entry below, then copy one folder in
     games/<slug>/ and privacy/<slug>/ (see README.md). The home page tiles,
     the game switcher, the footer and the notify buttons pick it up by themselves.
   - Paths are relative to the site root (the folder this file is in).
   - Leave a value empty ('') when it is not known yet: the site hides it or
     shows a clearly marked blank.
   ========================================================================== */

window.STUDIO = {
  name: 'Surfing Cat Studio',
  domain: 'surfingcat.studio',
  email: 'surfingcat@surfingcat.studio',          // ← contact address, e.g. hello@yourdomain. Empty = shown as a marked blank.
  social: {           // ← full URLs, empty = hidden
    tiktok: '',
    instagram: '',
    youtube: ''
  }
};

window.GAMES = [
  {
    slug: 'endboss',
    name: 'ENDBOSS',
    featured: true,
    status: 'coming-soon',            // released | coming-soon | in-development
    statusLabel: 'Coming soon',
    genre: 'Curved-shot boss hunt',
    tagline: ['One shot.', 'One boss.'],
    teaser: 'Draw the arc and hit the boss right in the heart.',
    lede: 'Draw a curved shot past everything in its way and hit the boss right in the heart. 163 missions in 16 worlds, and every boss you beat turns into a glittering trophy card.',
    platforms: 'Coming to iPhone and Android',
    logo: 'assets/games/endboss/endboss-logo.png',
    art: 'assets/games/endboss/boss-hit.jpg',
    trailer: 'assets/games/endboss/trailer.mp4',
    cards: ['assets/games/endboss/card0.jpg', 'assets/games/endboss/card80.jpg',
            'assets/games/endboss/card130.jpg', 'assets/games/endboss/card26.jpg'],
    stores: { appStore: '', googlePlay: '' },   // ← store links once live
    facts: [['163', 'missions'], ['16', 'worlds'], ['163', 'trophy cards']],
    theme: {                      // the game's own colours, used inside its sections
      bg: '#2b0b52', bg2: '#3d1478', deep: '#1a0636',
      ink: '#ffffff', soft: '#c9b6ff', accent: '#ffd21f', accent2: '#ff3da5',
      font: 'Bangers'
    }
  },
  {
    slug: 'bavarian-jumper',
    name: 'Bavarian Jumper',
    featured: false,
    status: 'in-development',
    statusLabel: 'In development',
    genre: 'Jumping game',
    teaser: 'A jumping game in a blocky little Bavaria of lakes, castles and snowy peaks.',
    logo: 'assets/games/bavarian-jumper/logo.png',
    art: 'assets/games/bavarian-jumper/island-cut.png',
    scene: 'alps',                // placeholder scene drawn by the site (SVG/CSS)
    stores: { appStore: '', googlePlay: '' },
    theme: {
      bg: '#1d9be6', bg2: '#46b4f0', deep: '#0b4f8a',
      ink: '#ffffff', soft: '#d9f0ff', accent: '#d7e83a', accent2: '#ffffff',
      font: 'Fredoka'
    }
  },
  {
    slug: 'diving-for-compliments',
    name: 'Diving for Compliments',
    featured: false,
    status: 'in-development',
    statusLabel: 'In development',
    genre: 'Submarine game',
    teaser: 'Take a little red submarine into the deep and go fishing for compliments.',
    logo: 'assets/games/diving-for-compliments/logo.png',
    art: 'assets/games/diving-for-compliments/app-icon.png',
    scene: 'deep',
    stores: { appStore: '', googlePlay: '' },
    theme: {
      bg: '#0a4f7a', bg2: '#127fb0', deep: '#04263f',
      ink: '#ffffff', soft: '#bfe8ff', accent: '#ff5a4a', accent2: '#5fe0ff',
      font: 'Fredoka'
    }
  }
];
