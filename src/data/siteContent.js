/**
 * Home page + global site content.
 *
 * Static for now. In the admin phase this object becomes the response of
 * `GET /api/site` — keep the shape stable so components don't change.
 * Image paths are relative to /public.
 */

// synth.build's approach: the four principles every project page scrolls through
const BUILD_PRINCIPLES = [
  { step: 'Direction', title: 'Idea Before Image', text: 'Every project starts with a clear spatial idea: proportion, hierarchy and movement, tested before anything is rendered.' },
  { step: 'System', title: 'Structure as Foundation', text: 'Structure, services and tolerances are resolved early. A building has to be buildable and exact, not only expressive.' },
  { step: 'Material', title: 'Material Intelligence', text: 'Materials are chosen for climate, longevity and how they age under the Gulf sun: glass, metal, stone and timber that earn their place.' },
  { step: 'Resolution', title: 'Detail as Discipline', text: 'Junctions, edges and finishes are refined through every stage, so nothing is left to chance on site.' },
];

export const siteContent = {
  brand: {
    name: 'SYNTH',
    tagline: 'A transdisciplinary creative practice',
    logo: {
      src: '/images/brand/synth-logo.svg', // official vector logo
      alt: 'synth.',
      width: 234,
      height: 81,
    },
  },

  // Animated logo shown once per session when the home page first opens.
  intro: {
    mp4: '/videos/synth-intro.mp4',
    webm: '/videos/synth-intro.webm',
  },

  statusBar: {
    descriptor: 'A transdisciplinary creative practice',
    location: 'Kuwait City, Kuwait',
    year: '2026',
    status: 'System active',
  },

  headerTags: [], // e.g. ['extract', 'reframe'] — shown at the top right of the header

  // Morse for "SYNTH", set with middle dots and em dashes as in the Figma file.
  // Used by every <MorseDivider /> and the vertical rule in Contact.
  morseCode: '···—·—— —·—····',

  hero: {
    // Official SYNTH logo (vector)
    wordmark: {
      src: '/images/brand/synth-logo.svg',
      alt: 'synth.',
      width: 234,
      height: 81,
    },
    tagline: 'A transdisciplinary creative practice',
    // Spline 3D scene (self-hosted copy of the Spline export) shown behind the wordmark
    blobScene: '/spline/synth-blob.splinecode',
    // How far the droplets chase the cursor (0–1). Lower keeps them inside the
    // scene's blend bounds, which otherwise slice them with a hard edge.
    blobReach: 0.5,
    // Scales the scene's blend group when it loads: a wider box for the blobs to
    // move in (no hard cut at the edges of wide screens) and bigger blobs.
    blobBlend: 'Shape Blend 2',
    blobBlendScale: 1.6,
    blobBlendScaleMobile: 0.7, // phones: smaller blobs on the narrow screen
  },

  // Option A — looping object videos drifting under the hero.
  objectReel: {
    label: 'synth. objects',
    items: [
      { id: 'typewriter', title: 'Typewriter', video: '/videos/world/typewriter.mp4', poster: '/videos/world/typewriter.jpg' },
      { id: 'rubiks-cube', title: 'Rubik’s cube', video: '/videos/world/rubiks-cube.mp4', poster: '/videos/world/rubiks-cube.jpg' },
      { id: 'fortune-teller', title: 'Fortune teller', video: '/videos/world/fortune-teller.mp4', poster: '/videos/world/fortune-teller.jpg' },
      { id: 'clock', title: 'Clock', video: '/videos/world/clock.mp4', poster: '/videos/world/clock.jpg' },
      { id: 'record-player', title: 'Record player', video: '/videos/world/record-player.mp4', poster: '/videos/world/record-player.jpg' },
      { id: 'pen', title: 'Pen', video: '/videos/world/pen.mp4', poster: '/videos/world/pen.jpg' },
      { id: 'moss-tablet', title: 'Moss tablet', video: '/videos/world/moss-tablet.mp4', poster: '/videos/world/moss-tablet.jpg' },
      { id: 'concrete-speaker', title: 'Concrete speaker', video: '/videos/world/concrete-speaker.mp4', poster: '/videos/world/concrete-speaker.jpg' },
      { id: 'breakfast-tray', title: 'Breakfast tray', video: '/videos/world/breakfast-tray.mp4', poster: '/videos/world/breakfast-tray.jpg' },
    ],
  },

  // Option B — "synth. world": every brand object in one gapless grid.
  // Each inner array is a desktop column; ratio = height / width of the tile.
  world: {
    label: 'synth. world',
    intro: 'Familiar objects, pressed by synth.',
    // The 11 kept objects, in four columns balanced by tile shape (ratio = height / width)
    columns: [
      [
        { id: 'typewriter-v', title: 'Typewriter', ratio: 1.78, video: '/videos/world/typewriter.mp4', poster: '/videos/world/typewriter.jpg' },
        { id: 'visitor-pass-i', title: 'Visitor pass', ratio: 1.24, image: '/images/world/visitor-pass.jpg' },
        { id: 'jenga-i', title: 'Jenga', ratio: 1.24, image: '/images/world/jenga.jpg' },
      ],
      [
        { id: 'rubiks-cube-v', title: 'Rubik’s cube', ratio: 1.78, video: '/videos/world/rubiks-cube.mp4', poster: '/videos/world/rubiks-cube.jpg' },
        { id: 'container-i', title: 'Container', ratio: 1.24, image: '/images/world/container.jpg' },
        { id: 'record-player-i', title: 'Record player', ratio: 1.24, image: '/images/world/record-player.jpg' },
      ],
      [
        { id: 'fortune-teller-v', title: 'Fortune teller', ratio: 1.78, video: '/videos/world/fortune-teller.mp4', poster: '/videos/world/fortune-teller.jpg' },
        { id: 'concrete-speaker-v', title: 'Concrete speaker', ratio: 1.33, video: '/videos/world/concrete-speaker.mp4', poster: '/videos/world/concrete-speaker.jpg' },
      ],
      [
        { id: 'moss-tablet-v', title: 'Moss tablet', ratio: 1.78, video: '/videos/world/moss-tablet.mp4', poster: '/videos/world/moss-tablet.jpg' },
        { id: 'breakfast-tray-v', title: 'Toast', ratio: 1.78, video: '/videos/world/breakfast-tray.mp4', poster: '/videos/world/breakfast-tray.jpg' },
      ],
    ],
  },

  location: {
    based: { label: 'Based in', value: 'Kuwait City' },
    working: { label: 'Working', value: 'Worldwide' },
  },

  statement: {
    heading: 'We question convention to uncover new possibilities',
    body:
      'Through research, experimentation, technology, and design, we reconstruct new perspectives that reveal possibilities previously unseen. We reconstruct perspectives, reframe perception, and shape visual culture through thoughtful design.',
  },

  services: {
    label: 'Services',
    items: [
      // Descriptions are DRAFT copy — replace with SYNTH's own wording.
      { id: 'architecture', title: 'Architecture', description: 'Spaces and structures built from research: interiors, retail and installations that make a brand physical.' },
      { id: 'brand-strategy', title: 'Brand Strategy', description: 'Positioning, naming and voice, built by questioning what the category takes for granted.' },
      { id: 'creative-direction', title: 'Creative Direction', description: 'One clear point of view across every touchpoint, from concept and art direction to the system that holds it together.' },
      { id: 'content-campaign', title: 'Content & Campaign', description: 'Campaigns, CGI and editorial imagery that reframe familiar products into scenes people stop for.' },
      { id: 'objects', title: 'Objects', description: 'Products and merchandise pressed with the brand: familiar things, reframed into objects worth keeping.' },
    ],
  },

  process: {
    label: 'Process',
    // Heading and descriptions are DRAFT copy — replace with SYNTH's own wording.
    heading: ['From research', 'to refined.'],
    items: [
      { id: 'research', title: 'Research', description: 'We study the brand, its audience and the category around it, until we know what everyone else takes for granted.' },
      { id: 'question', title: 'Question', description: 'Every assumption gets challenged: what the product is, who it is for, and what it could be instead.' },
      { id: 'reframe', title: 'Reframe', description: 'We shift the angle on the familiar and find the idea that makes people look twice.' },
      { id: 'create', title: 'Create', description: 'The idea is built out across campaigns, objects, spaces and identities, with one point of view throughout.' },
      { id: 'refine', title: 'Refine', description: 'Every detail is tested and tightened until the work feels inevitable.' },
    ],
  },

  // Sub-brands, shown as a record "track list" on the home page.
  // status: 'live' | 'wip'. href = the sub-brand page. Records are pure CSS.
  categories: {
    label: 'Categories',
    title: 'Track List',
    items: [
      { id: 'formed', name: 'synth.formed', meta: '21', color: '#cdf408', status: 'live', href: '/formed', note: 'This record is under right of synth. Kuwait City, Kuwait' },
      { id: 'objects', name: 'synth.objects', meta: '01', color: '#e8502a', status: 'live', href: '/objects', note: 'Objects pressed by synth. Now playing: Nagwa' },
      { id: 'build', name: 'synth.build', meta: '02', color: '#028985', status: 'live', href: '/build', note: 'Built by synth. Now playing: San Tee Pavilion' },
      { id: 'systems', name: 'synth.systems', meta: 'WIP', color: '#744dc8', status: 'wip', note: 'Currently in the studio. Release date to be announced' },
    ],
  },

  // The three shown on each sub-brand page, as one line
  highlights: {
    formed: ['art direction', 'motion design', 'ai-generated imagery'],
    objects: ['product design', 'furniture design', 'collectible objects'],
    build: ['spatial design', 'immersive environments', 'exhibition design'],
    systems: ['brand strategy', 'identity systems', 'creative direction'],
  },

  // Full discipline lists per sub-brand (reference)
  disciplines: {
    formed: ['visual culture', 'experimental media', 'digital storytelling', 'ai-generated imagery', 'visual production', 'creative experimentation', 'motion design', 'art direction', 'editorial campaigns', 'digital experiences', 'visual narratives', '3d visualization', 'conceptual imagery', 'moving images', 'emerging technologies'],
    build: ['spatial design', 'immersive environments', 'installations', 'interior design', 'experiential spaces', 'exhibition design', 'temporary structures', 'spatial storytelling', 'set design', 'pop-up experiences', 'retail environments', 'conceptual spaces', 'material exploration', 'environmental graphics', 'spatial interventions'],
    systems: ['brand strategy', 'identity systems', 'creative direction', 'brand positioning', 'visual identity', 'strategic thinking', 'brand architecture', 'research & development', 'conceptual frameworks', 'communication design', 'brand narratives', 'design systems', 'cultural research', 'creative consultancy', 'brand development'],
    objects: ['product design', 'furniture design', 'material exploration', 'collectible objects', 'functional art', 'object experimentation', 'industrial design', 'conceptual products', 'sculptural forms', 'everyday objects', 'physical artifacts', 'form development', 'object visualization', 'material innovation', 'experimental fabrication'],
  },

  // Sub-brand pages (/formed, /objects). Descriptions are DRAFT copy.
  // `showcase: 'home'` reuses the Selected work columns below.
  subBrands: {
    formed: {
      name: 'synth.formed',
      accent: '#cdf408',
      art: 'formed',
      meta: '(26) Clients',
      description:
        'Campaigns, identities and imagery. Familiar brands and products, formed into scenes and stories people stop for.',
      showcase: 'home',
      clients: true, // show the client cards instead of the bento
    },
    build: {
      name: 'synth.build',
      accent: '#028985',
      art: 'formed',
      meta: '(01) Project',
      description:
        'Spaces and structures built from research: interiors, retail and installations that make a brand physical.',
      // Project shown on the page: renders in /images/build/<slug>/, video in /videos/build/
      // DRAFT: project name, facts and description are placeholders until the final copy is in
      // one entry per project: /build lists them as columns, /build/<slug> is the page
      projects: [
        {
          slug: 'san-tee-pavilion', // → /build/san-tee-pavilion
          name: 'San Tee Pavilion',
          title: 'Pavilion',
          // the concept: shown under the details on the project page
          description:
            'The capital T of the Santa Nata logo, extracted and translated into architecture. The crossbar becomes a thin floating canopy; the stem becomes a fluted glass spine. Burl wood, brushed steel and terrazzo turn a single letter into a place to sit, perch and linger.',
          facts: [
            { label: 'Client', value: 'Santa Nata' },
            { label: 'Location', value: 'Murooj, Kuwait' },
            { label: 'Area', value: '80 sqm' },
            { label: 'Typology', value: 'Open-air F&B pavilion' },
            { label: 'Status', value: 'Design proposal' },
          ],
          // project page: the four principles, with the drawing turning into the render by scroll
          principles: BUILD_PRINCIPLES,
          // the section drawing that turns into the render (same framing, 864 × 1080);
          // callout and level positions are in the drawing's pixels
          section: {
            title: "Section A–A'",
            scale: '1:50',
            drawing: '/images/build/section/drawing.webp',
            render: '/images/build/section/render.webp',
            levels: [
              { value: '+3.20', label: 'Canopy', y: 68 },
              { value: '+1.10', label: 'Counter', y: 595 },
              { value: '±0.00', label: 'FFL', y: 885 },
            ],
            callouts: [
              { label: 'Fluted glass screen', x: 200, y: 250, side: 'top' },
              { label: 'Oculus canopy', x: 587, y: 75, side: 'top' },
              { label: 'Palm court', x: 800, y: 250, side: 'top' },
              { label: 'Burl wood counter', x: 150, y: 670, side: 'bottom' },
              { label: 'Stainless rail', x: 257, y: 775, side: 'bottom', row: 1 },
              { label: 'Pendant table', x: 430, y: 470, side: 'top', row: 1 },
              { label: 'Terrazzo floor', x: 560, y: 960, side: 'bottom' },
              { label: 'Pastry display', x: 755, y: 530, side: 'bottom', row: 1 },
            ],
          },
          video: '/videos/build/kiosk-artwork.mp4',
          poster: '/images/build/kiosk/artwork-poster.webp',
          cover: '/images/build/kiosk/close-up-1.webp', // the /build column
          // gallery: wide (16:9) views first, then the upright ones as a grid; ratio = width / height
          views: [
            { label: 'Front elevation', ratio: 1.6, image: '/images/build/kiosk/front.webp', thumb: '/images/build/kiosk/front-thumb.webp' },
            { label: 'Exterior perspective', ratio: 1.78, image: '/images/build/kiosk/exterior.webp', thumb: '/images/build/kiosk/exterior-thumb.webp' },
            { label: 'Seating detail', ratio: 0.8, image: '/images/build/kiosk/close-up-1.webp', thumb: '/images/build/kiosk/close-up-1-thumb.webp', focus: '50% 60%' },
            { label: 'Counter detail', ratio: 0.8, image: '/images/build/kiosk/close-up-2.webp', thumb: '/images/build/kiosk/close-up-2-thumb.webp', focus: '50% 45%' },
            { label: 'Seating close-up', ratio: 0.56, image: '/images/build/kiosk/close-up-3.webp', thumb: '/images/build/kiosk/close-up-3-thumb.webp', focus: '50% 55%' },
            { label: 'Table from above', ratio: 0.8, image: '/images/build/kiosk/axon.webp', thumb: '/images/build/kiosk/axon-thumb.webp', focus: '50% 40%' },
          ],
        },
        {
          slug: 'soft-play', // → /build/soft-play
          name: 'Soft Play',
          tone: 'light', // white opening panel and gallery (default 'dark': black)
          title: 'A Children’s Playroom',
          description:
            'A room shaped around light, movement and play. A window and two cove-lit rings fill the space with soft daylight, while a single play loop runs through it: up the stairs and climbing wall, across the lookout, down an oak spiral slide and into a pit of sage foam cubes. A hidden door sits in painted hills that double as a road for toy cars, and a fluted partition opens to the living room so the kids are always in clear sight.',
          facts: [
            { label: 'Location', value: 'Kuwait' },
            { label: 'Area', value: '24 sqm' },
            { label: 'Typology', value: 'Residential children’s playroom' },
            { label: 'Status', value: 'Design proposal' },
          ],
          principles: BUILD_PRINCIPLES,
          // a perspective study: the line drawing and the render from the project film
          section: {
            title: 'Play loop',
            scale: null, // a perspective, not to scale
            paper: '#e9eef0',
            drawing: '/images/build/softplay/section-drawing.webp',
            render: '/images/build/softplay/section-render.webp',
            levels: [],
            callouts: [
              { label: 'Arched openings', x: 120, y: 130, side: 'top' },
              { label: 'Lookout', x: 420, y: 300, side: 'top' },
              { label: 'Gym rings', x: 600, y: 470, side: 'top' },
              { label: 'Climbing wall', x: 60, y: 640, side: 'bottom' },
              { label: 'Porthole', x: 220, y: 600, side: 'bottom', row: 1 },
              { label: 'Climbing rope', x: 350, y: 640, side: 'bottom' },
              { label: 'Foam cube pit', x: 480, y: 980, side: 'bottom', row: 1 },
              { label: 'Oak spiral slide', x: 700, y: 560, side: 'bottom' },
            ],
          },
          video: '/videos/build/softplay-film.mp4',
          poster: '/images/build/softplay/film-poster.webp',
          cover: '/images/build/softplay/slide-foam-pit.webp',
          views: [
            { label: 'Axonometric reveal', ratio: 1.78, video: '/videos/build/softplay-axon.mp4', image: '/images/build/softplay/axon-poster.webp', thumb: '/images/build/softplay/slide-foam-pit-thumb.webp' },
            { label: 'The room', ratio: 1.78, image: '/images/build/softplay/the-room.webp', thumb: '/images/build/softplay/the-room-thumb.webp' },
            { label: 'Climbing wall and foam pit', ratio: 1.78, image: '/images/build/softplay/climbing-wall.webp', thumb: '/images/build/softplay/climbing-wall-thumb.webp' },
            { label: 'Oak spiral slide', ratio: 0.8, image: '/images/build/softplay/slide-foam-pit.webp', thumb: '/images/build/softplay/slide-foam-pit-thumb.webp' },
            { label: 'Play table by the window', ratio: 0.8, image: '/images/build/softplay/window-table.webp', thumb: '/images/build/softplay/window-table-thumb.webp' },
            { label: 'Hidden door in the painted hills', ratio: 0.8, image: '/images/build/softplay/hidden-door.webp', thumb: '/images/build/softplay/hidden-door-thumb.webp' },
            { label: 'Reading nook', ratio: 0.8, image: '/images/build/softplay/reading-nook.webp', thumb: '/images/build/softplay/reading-nook-thumb.webp' },
          ],
        },
        {
          slug: 'brick-hollow', // → /build/brick-hollow
          name: 'Brick Hollow',
          title: 'A Facade Written in Brick',
          description:
            'A new skin for an existing house, built from a single clay brick laid three ways. Flush where the house needs privacy, hollowed where it needs light and air, pushed out where it needs shade. No cladding, no applied ornament: the pattern is the structure itself. Set against raw concrete, the facade becomes a study in light, depth and shadow.',
          facts: [
            { label: 'Client', value: 'Private residence' },
            { label: 'Location', value: 'Khiran, Kuwait' },
            { label: 'Typology', value: 'Residential facade redesign' },
            { label: 'Status', value: 'Design proposal' },
          ],
          principles: BUILD_PRINCIPLES,
          // a perspective study of the courtyard stair: line drawing and render from the project film
          section: {
            title: 'Courtyard stair',
            scale: null, // a perspective, not to scale
            paper: '#e9eff0',
            drawing: '/images/build/brickhollow/section-drawing.webp',
            render: '/images/build/brickhollow/section-render.webp',
            levels: [],
            callouts: [
              { label: 'Pushed-out brick', x: 100, y: 250, side: 'top' },
              { label: 'Glass stair core', x: 300, y: 120, side: 'top', row: 1 },
              { label: 'Slit windows', x: 460, y: 380, side: 'top' },
              { label: 'Trailing planters', x: 650, y: 250, side: 'top', row: 1 },
              { label: 'Recessed glazing', x: 60, y: 650, side: 'bottom' },
              { label: 'Flush brick', x: 330, y: 460, side: 'bottom', row: 1 },
              { label: 'Hollowed brick screen', x: 640, y: 420, side: 'bottom' },
              { label: 'Courtyard palm', x: 520, y: 920, side: 'bottom', row: 1 },
            ],
          },
          video: '/videos/build/brickhollow-film.mp4',
          poster: '/images/build/brickhollow/film-poster.webp',
          cover: '/images/build/brickhollow/street.webp',
          views: [
            { label: 'Courtyard stair reveal', ratio: 1.78, video: '/videos/build/brickhollow-stair.mp4', image: '/images/build/brickhollow/stair-poster.webp', thumb: '/images/build/brickhollow/front-thumb.webp' },
            { label: 'Aerial view', ratio: 1.78, image: '/images/build/brickhollow/aerial.webp', thumb: '/images/build/brickhollow/aerial-thumb.webp' },
            { label: 'Street front', ratio: 1.78, image: '/images/build/brickhollow/front.webp', thumb: '/images/build/brickhollow/front-thumb.webp' },
            { label: 'Brick screen and concrete base', ratio: 1.78, image: '/images/build/brickhollow/brick-screen.webp', thumb: '/images/build/brickhollow/brick-screen-thumb.webp' },
            { label: 'Beach terrace', ratio: 0.8, image: '/images/build/brickhollow/beach-terrace.webp', thumb: '/images/build/brickhollow/beach-terrace-thumb.webp' },
            { label: 'Balcony screen', ratio: 0.8, image: '/images/build/brickhollow/balcony.webp', thumb: '/images/build/brickhollow/balcony-thumb.webp' },
            { label: 'From the street', ratio: 0.8, image: '/images/build/brickhollow/street.webp', thumb: '/images/build/brickhollow/street-thumb.webp' },
            { label: 'The courtyard from above', ratio: 0.8, image: '/images/build/brickhollow/courtyard-top.webp', thumb: '/images/build/brickhollow/courtyard-top-thumb.webp' },
          ],
        },
      ],
    },
    objects: {
      name: 'synth.objects',
      accent: '#e8502a',
      art: 'objects',
      meta: '(01) Project',
      description:
        'Physical products and merchandise pressed with an idea. Everyday objects, reframed into things worth keeping.',
      // Floating object table (replaces the bento). Images: transparent WebP cut-outs.
      // `thumb` is the small version scattered on the table, `image` the large one in the panel.
      field: {
        label: 'Objects',
        items: [
          {
            id: 'ramadan-hamper-pouf',
            name: 'Ramadan Hamper Pouf',
            meta: '01 / Nagwa',
            image: '/images/objects/ramadan-hamper-pouf.webp',
            thumb: '/images/objects/ramadan-hamper-pouf-sm.webp',
            gallery: [
              '/images/objects/ramadan-hamper-pouf.webp',
              '/images/objects/nagwa-hamper.webp',
              '/images/objects/nagwa-poufs.webp',
              '/images/objects/nagwa-board.webp',
            ],
            description: 'A sculptural pouf inspired by Nagwa’s Ramadan hamper collection, translating festive embroidery and ornamental textiles into ivory upholstery, green velvet panels, and a glossy pedestal base.',
          },
          {
            id: 'solitaire-playing-cards',
            hidden: true, // hidden for now
            name: 'Solitaire Playing Cards',
            meta: '02 / Studio Sweat',
            image: '/images/objects/solitaire-playing-cards.webp',
            thumb: '/images/objects/solitaire-playing-cards-sm.webp',
            gallery: [
              '/images/objects/solitaire-playing-cards.webp',
              '/images/objects/cards/cover-hard-launch.webp',
              '/images/objects/cards/royal-card-hard-launch.webp',
              '/images/objects/cards/card-hard-launch.webp',
              '/images/objects/cards/card-soft-launch.webp',
              { video: '/videos/objects/cards/joker.mp4', poster: '/images/objects/cards/joker-poster.webp', thumb: '/images/objects/cards/joker-poster-sm.webp' },
              { video: '/videos/objects/cards/pyramid.mp4', poster: '/images/objects/cards/pyramid-poster.webp', thumb: '/images/objects/cards/pyramid-poster-sm.webp' },
              { video: '/videos/objects/cards/pyramid-reversed.mp4', poster: '/images/objects/cards/pyramid-reversed-poster.webp', thumb: '/images/objects/cards/pyramid-reversed-poster-sm.webp' },
              { video: '/videos/objects/cards/fan.mp4', poster: '/images/objects/cards/fan-poster.webp', thumb: '/images/objects/cards/fan-poster-sm.webp' },
              { video: '/videos/objects/cards/floating-1.mp4', poster: '/images/objects/cards/floating-1-poster.webp', thumb: '/images/objects/cards/floating-1-poster-sm.webp' },
              { video: '/videos/objects/cards/floating-2.mp4', poster: '/images/objects/cards/floating-2-poster.webp', thumb: '/images/objects/cards/floating-2-poster-sm.webp' },
              { video: '/videos/objects/cards/cards-lines.mp4', poster: '/images/objects/cards/cards-lines-poster.webp', thumb: '/images/objects/cards/cards-lines-poster-sm.webp' },
            ],
            description: 'A sculptural house of cards inspired by Studio Sweat’s fitness identity, reimagining playing card graphics through workout-inspired motifs, rich red surfaces, and metallic detailing.',
          },
          {
            id: 'chocolate-stools',
            name: 'Chocolate Stools',
            meta: '03 / Pick',
            image: '/images/objects/chocolate-stools.webp',
            thumb: '/images/objects/chocolate-stools-sm.webp',
            gallery: [
              '/images/objects/chocolate-stools.webp',
              '/images/objects/pick-stools.webp',
              '/images/objects/pick-cake.webp',
              '/images/objects/pick-board.webp',
            ],
            description: 'A pair of playful stools inspired by Pick’s chocolate-coated treats, combining porous dessert-like textures, creamy layers, glossy chocolate drips, and wooden stick details.',
          },
          {
            id: 'granola-stool',
            name: 'Granola Stool',
            meta: '04 / JS Bakery',
            image: '/images/objects/granola-stool.webp',
            thumb: '/images/objects/granola-stool-sm.webp',
            gallery: [
              '/images/objects/granola-stool.webp',
              '/images/objects/jsbakery-granola.webp',
              '/images/objects/jsbakery-board.webp',
            ],
            description: 'A geometric stool inspired by JS Bakery’s granola bars, pairing a toasted, textured seat with contrasting speckled green supports and warm natural wood.',
          },
          {
            id: 'buckle-chair',
            name: 'Buckle Chair',
            meta: '05 / Thuna',
            image: '/images/objects/buckle-chair.webp',
            thumb: '/images/objects/buckle-chair-sm.webp',
            cutouts: ['/images/objects/thuna-shoe.webp'],
            gallery: [
              '/images/objects/buckle-chair.webp',
              '/images/objects/thuna-shoe.webp',
            ],
            description: 'An angular chair inspired by Thuna’s footwear, translating shoe construction into folded sculptural panels, smooth leather-like finishes, strap detailing, and patterned upholstery.',
          },
          {
            id: 'embroidered-pouf',
            name: 'Embroidered Pouf',
            meta: '06 / Nagwa',
            image: '/images/objects/embroidered-pouf.webp',
            thumb: '/images/objects/embroidered-pouf-sm.webp',
            gallery: [
              '/images/objects/embroidered-pouf.webp',
              '/images/objects/nagwa-poufs.webp',
              '/images/objects/nagwa-hamper.webp',
              '/images/objects/nagwa-board.webp',
            ],
            description: 'A rounded pouf inspired by Nagwa’s Ramadan collection, combining gathered ivory upholstery, intricately embroidered bands, and a polished cream pedestal to evoke festive craftsmanship.',
          },
          {
            id: 'sculptural-lounger',
            name: 'Sculptural Lounger',
            meta: '07 / Thuna',
            image: '/images/objects/sculptural-lounger.webp',
            thumb: '/images/objects/sculptural-lounger-sm.webp',
            cutouts: ['/images/objects/thuna-shoe.webp'],
            gallery: [
              '/images/objects/sculptural-lounger.webp',
              '/images/objects/thuna-shoe.webp',
            ],
            description: 'A low-profile lounger inspired by Thuna’s footwear silhouettes, translating curved soles, layered construction, and contrasting textures into a flowing upholstered seat with black supports.',
          },
          {
            id: 'bistro-chair',
            name: 'Bistro Chair',
            meta: '08 / Go Greek',
            image: '/images/objects/bistro-chair.webp',
            thumb: '/images/objects/bistro-chair-sm.webp',
            gallery: [
              '/images/objects/bistro-chair.webp',
              '/images/objects/gogreek-cup.webp',
              '/images/objects/gogreek-board.webp',
            ],
            description: 'A bistro chair inspired by Go Greek’s visual identity, combining signature blue-and-white striped upholstery, yellow honeycomb mesh, and a curved ivory frame.',
          },
          {
            id: 'oat-cookie-chair',
            name: 'Oat Cookie Chair',
            meta: '09 / BFS',
            image: '/images/objects/oat-cookie-chair.webp',
            thumb: '/images/objects/oat-cookie-chair-sm.webp',
            gallery: [
              '/images/objects/oat-cookie-chair.webp',
              '/images/objects/bfs-cookie.webp',
              '/images/objects/bfs-board.webp',
            ],
            description: 'A playful low chair inspired by BFS’ oat cookie, combining biscuit-toned textured upholstery, a checkerboard back support, sculptural chocolate-like detailing, and timber legs.',
          },
          {
            id: 'liberty-chair',
            name: 'Liberty Chair',
            meta: '10 / Liberation Tower',
            image: '/images/objects/liberty-chair.webp',
            thumb: '/images/objects/liberty-chair-sm.webp',
            gallery: [
              '/images/objects/liberty-chair.webp',
              '/images/objects/liberation-tower.webp',
              '/images/objects/liberation-board.webp',
            ],
            // DRAFT copy: not in the objects PDF yet
            description: 'A slender chair inspired by Kuwait’s Liberation Tower, translating its tapering spire and observation deck into a tall, needle-like back, a disc seat, and a tiled teal base.',
          },
        ]
          // hidden items stay in the list but don't show; the rest are renumbered 01, 02…
          .filter((item) => !item.hidden)
          .map((item, index) => ({ ...item, meta: item.meta?.replace(/^\d+/, String(index + 1).padStart(2, '0')) })),
      },
      showcase: {
        label: 'Selected work',
        intro: 'Studio Sweat: cards, merchandise and printed matter.',
        columns: [
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-01.jpg', shape: 'portrait' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-02.jpg', shape: 'landscape' },
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-03.jpg', shape: 'square' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-04.jpg', shape: 'hero' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-05.jpg', shape: 'short' },
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-06.jpg', shape: 'tall' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-07.jpg', shape: 'narrow' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-08.jpg', shape: 'large' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-09.jpg', shape: 'square' },
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-10.jpg', shape: 'landscape' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-11.jpg', shape: 'hero' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-12.jpg', shape: 'short' },
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-13.jpg', shape: 'tall' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-14.jpg', shape: 'narrow' },
          ],
          [
            { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/projects/studio-sweat/slide-15.jpg', shape: 'large' },
          ],
        ],
      },
    },
  },

  showcase: {
    label: 'Selected work',
    intro: 'Campaigns, objects and identities — familiar things, reframed.',
    // Each inner array is one column of the collage, top to bottom.
    // shape: portrait | landscape | square | short | tall | narrow | hero | large
    columns: [
      [
        { projectSlug: 'nice-bun', title: 'Nice Bun', image: '/images/showcase/nice-bun-04.jpg', shape: 'portrait' },
      ],
      [
        { projectSlug: 'maison-du-chocolatier', title: 'Maison du Chocolatier', image: '/images/showcase/maison-du-chocolatier-01.jpg', shape: 'landscape' },
        { projectSlug: 'synth', title: 'Synth Objects', image: '/images/showcase/synth-01.jpg', shape: 'square' },
      ],
      [
        { projectSlug: 'e-studio', title: 'E Studio', image: '/images/showcase/e-studio-01.jpg', shape: 'hero' },
      ],
      [
        { projectSlug: 'principale', title: 'Principale', image: '/images/showcase/principale-01.jpg', shape: 'short' },
        { projectSlug: 'oh-g', title: 'Oh G!', image: '/images/showcase/oh-g-02.jpg', shape: 'tall' },
      ],
      [
        { projectSlug: 'studio-sweat', title: 'Studio Sweat', image: '/images/showcase/studio-sweat-02.jpg', shape: 'narrow' },
      ],
      [
        { projectSlug: 'marzook', title: 'Marzook', image: '/images/showcase/marzook-15.jpg', shape: 'large' },
      ],
      [
        { projectSlug: 'runch', title: 'Runch!', image: '/images/showcase/runch-01.jpg', shape: 'square' },
        { projectSlug: 'garys-matcha', title: 'Gary’s Matcha', image: '/images/showcase/garys-matcha-01.jpg', shape: 'landscape' },
      ],
      [
        { projectSlug: 'gallerie-by-gigis', title: 'Gallerie by Gigis', image: '/images/showcase/gallerie-by-gigis-02.jpg', shape: 'hero' },
      ],
      [
        { projectSlug: 'marzook', title: 'Marzook', image: '/images/showcase/marzook-01.jpg', shape: 'short' },
        { projectSlug: 'sprei', title: 'Spréi', image: '/images/showcase/sprei-01.jpg', shape: 'tall' },
      ],
      [
        { projectSlug: 'atyab-al-marshoud', title: 'Atyab Al Marshoud', image: '/images/showcase/atyab-al-marshoud-01.jpg', shape: 'narrow' },
      ],
      [
        { projectSlug: 'bocado', title: 'Bocado', image: '/images/showcase/bocado-01.jpg', shape: 'large' },
      ],
      [
        { projectSlug: 'neighbourhood', title: 'Neighbourhood', image: '/images/showcase/neighbourhood-01.jpg', shape: 'square' },
        { projectSlug: 'the-pastry-studio', title: 'The Pastry Studio', image: '/images/showcase/the-pastry-studio-06.jpg', shape: 'landscape' },
      ],
    ],
  },

  archive: {
    label: 'Archive',
    // `projectSlug` links the thumbnail to a project page; null = image only.
    items: [
      { id: 'archive-01', image: '/images/archive/archive-01.jpg', alt: 'Nice Bun campaign', projectSlug: 'nice-bun' },
      { id: 'archive-02', image: '/images/archive/archive-02.jpg', alt: 'Principale campaign', projectSlug: 'principale' },
      { id: 'archive-03', image: '/images/archive/archive-03.jpg', alt: 'Studio Sweat campaign', projectSlug: 'studio-sweat' },
      { id: 'archive-04', image: '/images/archive/archive-04.jpg', alt: 'Studio Sweat campaign', projectSlug: 'studio-sweat' },
      { id: 'archive-05', image: '/images/archive/archive-05.jpg', alt: 'Runch! campaign', projectSlug: 'runch' },
      { id: 'archive-06', image: '/images/archive/archive-06.jpg', alt: 'Oh G! campaign', projectSlug: 'oh-g' },
      { id: 'archive-07', image: '/images/archive/archive-07.jpg', alt: 'Thuna campaign', projectSlug: 'thuna' },
      { id: 'archive-08', image: '/images/archive/archive-08.jpg', alt: 'Gallerie by Gigis campaign', projectSlug: 'gallerie-by-gigis' },
      { id: 'archive-09', image: '/images/archive/archive-09.jpg', alt: 'Marzook campaign', projectSlug: 'marzook' },
      { id: 'archive-10', image: '/images/archive/archive-10.jpg', alt: 'Bocado campaign', projectSlug: 'bocado' },
      { id: 'archive-11', image: '/images/archive/archive-11.jpg', alt: 'Maison du Chocolatier campaign', projectSlug: 'maison-du-chocolatier' },
      { id: 'archive-12', image: '/images/archive/archive-12.jpg', alt: '', projectSlug: null },
      { id: 'archive-13', image: '/images/archive/archive-13.jpg', alt: 'While I’m Baked campaign', projectSlug: 'while-im-baked' },
    ],
  },

  contact: {
    label: 'Contact',
    heading: 'Let’s make something unexpected',
    audiences: ['New business', 'Collaborators', 'General inquiries'],
    // contact form messages are emailed here
    formTo: 'info@thisissynth.com',
    // Web3Forms access key (get it free at web3forms.com with the address above).
    // Empty = the form opens the visitor's email app with the message filled in.
    formKey: 'd8549a77-51d2-434f-9572-a8cf2f06c33c',
    channels: [
      { id: 'email', name: 'Email', label: 'info@thisissynth.com', href: 'mailto:info@thisissynth.com' },
      { id: 'whatsapp', name: 'WhatsApp', label: '+965 9998 0709', href: 'https://wa.me/96599980709' },
      { id: 'instagram', name: 'Instagram', label: '@synth.formed', href: 'https://instagram.com/synth.formed' },
    ],
  },
};
