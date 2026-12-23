// The two sides of the site, and their icons. The icon SVGs use the gradients in GradientDefinitions.

const FUN_FILL = 'fill="url(#home-fun-fill)" stroke="#e9b949" stroke-width="3.5" stroke-linejoin="round"'
const FUN_LINE = 'fill="none" stroke="#e9b949" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
const WORK_FILL = 'fill="url(#home-work-fill)" stroke="#dfe7f0" stroke-width="3.5" stroke-linejoin="round"'

export const SIDE_DATA = {
  fun: {
    photo: '/images/homepage/hat.jpg',
    flipLabel: 'Flip to the work side',
    start: -90,
    toys: [
      {
        id: 'suitcase',
        label: 'Suitcase: where I am from',
        rotation: -6,
        html: '<span>Born in Antigua. Made in Brooklyn. Based in Boston.</span>',
        href: '/journey/',
        cta: 'Read my journey',
        svg: `<path d="M44 36V24c0-5 4-9 9-9h14c5 0 9 4 9 9v12" ${FUN_LINE}/><rect x="12" y="36" width="96" height="68" rx="12" ${FUN_FILL}/><path d="M34 36v68M86 36v68" ${FUN_LINE}/><circle cx="60" cy="62" r="11" fill="#e9b949"/><path d="m60 54 2.400 5.200 5.600.6-4.200 3.800 1.200 5.400L60 66.200 55 69l1.200-5.400L52 59.800l5.600-.6z" fill="#1b1119"/><rect x="46" y="82" width="28" height="10" rx="3" fill="#e9b949"/><path d="M22 104v6m76-6v6" ${FUN_LINE}/>`,
      },
      {
        id: 'hat',
        label: 'Cowboy hat: line dancing',
        rotation: -9,
        html: '<span>Line dancing is most of my week now.</span>',
        href: 'https://walls.dance/@challen_jerr',
        cta: 'Add me on Walls',
        svg: `<path d="M30 80c0-30 5-55 16-58 7-2 9 5 14 5s7-7 14-5c11 3 16 28 16 58z" ${FUN_FILL}/><path d="M31 63c18 6 40 6 58 0l1 13H30z" fill="#e9b949"/><path d="M60 29v18" ${FUN_LINE}/><path d="M3 58c10 14 28 15 57 15s47-1 57-15c1 26-24 42-57 42S2 84 3 58z" ${FUN_FILL}/>`,
      },
      {
        id: 'pokeball',
        label: 'Poké Ball: Pokémon GO',
        rotation: 0,
        html: '<span>I play Pokémon GO. Add me: 7595 9971 5182</span><button type="button" data-copy-code>Copy trainer code</button>',
        svg: `<circle cx="60" cy="60" r="49" ${FUN_FILL}/><path d="M12 58a48 48 0 0 1 96 0z" fill="#e9b949"/><path d="M12 60h31m34 0h31" fill="none" stroke="#1b1119" stroke-width="11"/><path d="M12 60h31m34 0h31" ${FUN_LINE}/><circle cx="60" cy="60" r="18" fill="#1b1119" stroke="#e9b949" stroke-width="4"/><circle cx="60" cy="60" r="8" fill="#e9b949"/>`,
      },
      {
        id: 'note',
        label: 'Music note: music',
        rotation: 6,
        html: '<span>I\'m a Chance the Rapper fan.</span>',
        href: 'https://music.apple.com/profile/krisaska1412',
        cta: 'Follow me on Apple Music',
        svg: `<path d="m38 22 66-14v74c0 11-9 19-20 19s-18-6-18-14c0-10 9-17 20-17l6 1V38l-42 9v50c0 11-9 19-20 19s-18-6-18-14c0-10 9-17 20-17l6 1z" ${FUN_FILL}/><path d="m50 35 42-9" ${FUN_LINE}/>`,
      },
      {
        id: 'knight',
        label: 'Chess knight: chess',
        rotation: -4,
        html: '<span>2018 national chess champion of Antigua and Barbuda.</span>',
        href: 'https://www.chess.com/member/KrisAska1412',
        cta: 'Challenge me on Chess.com',
        svg: `<path d="M36 90c0-19 21-27 22-43-8 5-15 9-24 11l-11-8 4-12 17-17 2-15 13 11c27 3 41 28 34 73z" ${FUN_FILL}/><path d="M67 23c16 9 22 32 16 58M43 34l9-3" ${FUN_LINE}/><path d="M26 90h76v10H26zM18 100h92v13H18z" ${FUN_FILL}/>`,
      },
    ],
  },
  work: {
    photo: '/images/homepage/back.jpg',
    flipLabel: 'Flip to the fun side',
    start: -90,
    toys: [
      {
        id: 'asi',
        label: 'ASI: Air Space Intelligence',
        rotation: 0,
        html: '<span>Engineer at Air Space Intelligence in Boston since 2026.</span>',
        href: '/experience/#asi',
        // ASI's lettermark from airspace-intelligence.com, unaltered, white on ASI red.
        svg: `<rect x="8" y="22" width="104" height="76" rx="18" fill="#ff0000" stroke="#dfe7f0" stroke-width="3.5"/><g transform="translate(15.02 46.80) scale(1.1)"><path d="M27.5761 6.30205V11.3959H22.5956L16.8711 17.6979H27.5761V24H33.8782V0H21.8007L0 24L8.47716 24L24.5533 6.30205H27.5761Z" fill="#fff"/><path d="M72.9521 0V6.30206L42.7022 6.30206V8.80716L72.9521 8.80716V24H36.4002V17.6979L66.6501 17.6979V15.1092L36.4002 15.1092V0H72.9521Z" fill="#fff"/><path d="M75.4727 0H81.7747V24H75.4727V0Z" fill="#fff"/></g>`,
      },
      {
        id: 'aws',
        label: 'AWS',
        rotation: 0,
        html: '<span>Worked on Wickr, encrypted messaging at AWS, 2023 to 2026.</span>',
        href: '/experience/#aws',
        svg: `<rect x="8" y="22" width="104" height="76" rx="18" ${WORK_FILL}/><text x="60" y="71" text-anchor="middle" font-family="Rubik, system-ui, sans-serif" font-weight="600" font-size="34" fill="#dfe7f0">AWS</text>`,
      },
      {
        id: 'vps',
        label: 'Villa Primary School crest: scholarship',
        rotation: 0,
        html: '<span>In 2023 I started the Aska Awards for top students at Villa Primary School in Antigua.</span>',
        href: '/experience/#aska-awards',
        // Redrawn from the Villa Primary School crest.
        svg: `<path d="M20 36 30 26c10 6 20 6 30-2 10 8 20 8 30 2l10 10c-6 8-6 16-2 26 4 20-14 36-38 50-24-14-42-30-38-50 4-10 4-18-2-26z" fill="none" stroke="#dfe7f0" stroke-width="9" stroke-linejoin="round"/><path d="M20 36 30 26c10 6 20 6 30-2 10 8 20 8 30 2l10 10c-6 8-6 16-2 26 4 20-14 36-38 50-24-14-42-30-38-50 4-10 4-18-2-26z" fill="#fff" stroke="#111" stroke-width="3.5" stroke-linejoin="round"/><path d="M48 17v7c4 2 20 2 24 0v-7" fill="#fff" stroke="#111" stroke-width="2.5"/><path d="M60 6 82 14 60 22 38 14z" fill="#fff" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 14 45 17v8" fill="none" stroke="#111" stroke-width="2"/><circle cx="60" cy="14" r="1.8" fill="#111"/><path d="M60 49c-7-5-16-5-23-2v13c7-3 16-2 23 2 7-4 16-5 23-2V47c-7-3-16-3-23 2z" fill="#fff" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 49v13M34 51v12c9-2 18-1 26 2 8-3 17-4 26-2V51" fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round"/><text x="60" y="91" text-anchor="middle" font-family="Rubik, system-ui, sans-serif" font-weight="900" font-size="22" fill="#111">VPS</text>`,
      },
      {
        id: 'sass',
        label: "St. Anthony's Secondary School",
        rotation: 0,
        html: '<span>Valedictorian at St. Anthony\'s Secondary School in Antigua, 2018.</span>',
        href: '/experience/#st-anthonys',
        // Redrawn from the St. Anthony's Secondary School inukshuk crest.
        svg: `<defs><linearGradient id="sass-k" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#111"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="sass-r" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e8262d"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="sass-y" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4e21c"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="sass-w" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="sass-b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2f4fd8"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect x="8" y="6" width="104" height="108" rx="18" fill="url(#sass-gold)" stroke="#dfe7f0" stroke-width="3.5"/><linearGradient id="sass-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6e08a"/><stop offset=".5" stop-color="#d9a93c"/><stop offset="1" stop-color="#f3d77a"/></linearGradient><path d="M51 30c0-8 5-13 10-13s10 4 10 12l-1 9H52z" fill="url(#sass-k)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M21 43c12-4 30-3 40-4s28 0 39 3l-1 9c-12 2-26 1-39 2s-27 1-38-1z" fill="url(#sass-r)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 56c10-3 24-2 33 0l1 7c-10 2-25 2-34 0z" fill="url(#sass-y)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 67c14-2 32-2 45 0l1 9c-14 2-31 2-46 0z" fill="url(#sass-w)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 80h17l-1 12H40zM64 80h17l-1 12H64zM38 96h19v11H39zM64 96h19l-1 11H64z" fill="url(#sass-b)" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>`,
      },
      {
        id: 'nyu',
        label: 'NYU',
        rotation: 0,
        html: '<span>Computer Engineering at NYU, class of 2023. I was lead TA for Computer Architecture.</span>',
        href: '/experience/#nyu',
        // NYU's official torch-and-NYU mark, unaltered, as white on NYU violet. Source: nyu.edu.
        svg: `<rect x="8" y="6" width="104" height="108" rx="18" fill="#57068c" stroke="#dfe7f0" stroke-width="3.5"/><g color="#fff" transform="translate(8.48 17.44) scale(1.12)"><path d="M72 52H20V0H72V52ZM44.2017 45.9189C44.2594 46.2872 45.0539 46.4606 45.2272 45.9189L47.0472 31.5106H42.6344L44.2089 45.9189H44.2017ZM48.5856 30.4706V28.2894H41.0817V30.4706H48.5856ZM46.4189 27.2206C55.9306 27.5672 56.6094 18.8933 56.6456 15.6506C56.6456 15.4628 56.5517 15.4483 56.5083 15.5783C56.2267 16.2572 54.9917 18.6767 51.5611 20.1428C48.4989 21.4572 46.6572 24.44 46.3322 27.1194C46.3178 27.1844 46.3756 27.2206 46.4189 27.2206ZM45.3717 26.5922C46.8739 19.37 52.7528 19.1967 53.28 17.8244C54.1033 15.6867 52.6011 11.895 52.2183 11.4472C52.1822 11.3967 52.1244 11.4328 52.11 11.4689C51.3156 13.2167 50.0228 14.885 49.0767 15.6506C47.7406 16.7267 42.6417 20.5111 45.2489 26.5922C45.2778 26.6644 45.3572 26.65 45.3717 26.5922ZM44.3317 26.8811C41.1467 20.0778 47.5167 15.6794 48.5567 14.7261C48.7011 14.5961 48.665 14.4661 48.6722 14.3144C48.6722 12.1694 47.4444 8.70278 47.04 8.20444C46.9822 8.125 46.9317 8.16111 46.91 8.24056C46.3683 10.3567 43.465 13.5056 42.88 14.1917C37.9617 20.0417 39.0883 23.6022 44.2233 26.9606C44.2883 27.0039 44.3678 26.9606 44.3317 26.8811ZM42.9089 27.1194C37.5789 23.9417 38.1133 19.3989 40.3233 16.0622C40.3739 15.99 40.3883 15.8744 40.3739 15.7372C40.28 14.9428 39.4133 12.935 39.0522 12.3861C38.9583 12.2489 38.8789 12.2561 38.8717 12.3572C38.8428 13.2672 37.81 15.5422 36.2283 18.1639C34.5456 20.9517 34.5456 27.0039 42.8944 27.2422C42.9739 27.2422 42.9956 27.1628 42.9161 27.1194H42.9089Z" fill="currentColor"/><path d="M20 58H23.5747L31.8265 69.0087V58H35.651V75.8814H32.3563L23.8245 64.5143V75.8814H20V58Z" fill="currentColor"/><path d="M44.352 68.8294L37.5859 58H42.1167L46.3202 65.1788L50.5968 58H54.9984L48.2324 68.7551V75.8814H44.3563V68.8294H44.352Z" fill="currentColor"/><path d="M56.6566 68.2173V58H60.5328V68.1168C60.5328 71.0285 61.9627 72.5369 64.3314 72.5369C66.7002 72.5369 68.13 71.081 68.13 68.2479V58H72.0019V68.0906C72.0019 73.5031 69.0086 76.1612 64.2754 76.1612C59.5422 76.1612 56.6523 73.4812 56.6523 68.2173H56.6566Z" fill="currentColor"/></g>`,
      },
    ],
  },
}

// Icons used around the site that don't orbit the homepage photo.
const EXTRA_ICONS = {
  trophy: {
    svg: `<path d="M38 26H22c0 16 8 24 18 24M82 26h16c0 16-8 24-18 24" ${FUN_LINE}/><path d="M38 16h44v28c0 14-10 24-22 24S38 58 38 44z" ${FUN_FILL}/><path d="M53 68h14v16H53z" ${FUN_FILL}/><rect x="34" y="84" width="52" height="18" rx="5" ${FUN_FILL}/><path d="m60 28 3.400 6.800 7.400.9-5.400 5 1.400 7.300L60 44.400 53.200 48l1.400-7.300-5.400-5 7.400-.9z" fill="#e9b949"/>`,
  },
  hold: {
    svg: `<path d="M18 72c-6-20 8-44 30-50 16-4 24 6 38 4 16-2 26 12 20 30-6 20-24 34-46 36-22 2-36-4-42-20z" ${FUN_FILL}/><circle cx="60" cy="60" r="11" fill="#e9b949"/><circle cx="60" cy="60" r="5" fill="#1b1119"/><path d="M34 46c4-6 10-10 16-12" ${FUN_LINE}/>`,
  },
}

export const ICONS = {
  ...Object.fromEntries(Object.values(SIDE_DATA).flatMap((side) => side.toys.map((toy) => [toy.id, toy]))),
  ...EXTRA_ICONS,
}
