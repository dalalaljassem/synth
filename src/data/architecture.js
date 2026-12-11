/**
 * /architecture: test page for the synth.build architecture direction.
 * Layout and motion follow a scroll-driven architecture studio reference;
 * every word and image here is SYNTH's own.
 * DRAFT copy throughout: swap in final text, projects and team when ready.
 */
const K = '/images/build/kiosk';

export const ARCH = {
  word: 'SYNTH',
  tagline: ['Strong presence.', 'Calm execution.'],
  statement: 'An architecture practice built on research, restraint and exact detail.',
  heroLabels: ['Architecture', 'Shapes Behaviour'],

  loader: {
    words: ['line', 'by', 'line'],
    top: 'Architecture is drawn',
    bottom: 'Until it stands',
  },

  nav: [
    { id: 'philosophy', label: 'Philosophy', col: 2 },
    { id: 'works', label: 'Works', col: 4 },
    { id: 'services', label: 'Services', col: 5 },
    { id: 'process', label: 'Process', col: 6 },
    { id: 'company', label: 'Company', col: 7 },
    { id: 'contact', label: 'Contact', col: 8 },
  ],

  // dark intro: three words swap, then a field of wireframe cubes
  perception: ['Space', 'Shapes', 'Behaviour'],
  cubeWords: ['Light', 'Volume', 'Material', 'Touch', 'Shadow', 'Scale'],

  philosophy: [
    { title: 'Strong', text: 'A clear position, held through proportion, structure and weight: a presence you feel before you name it.' },
    { title: 'Exact', text: 'A system of decisions where every junction is resolved, so the building performs as calmly as it looks.' },
    { title: 'Calm', text: 'Restraint over noise: architecture that does not compete for attention, yet stays with you long after.' },
  ],

  approach: {
    we: 'WE',
    label: 'Our Approach',
    verbs: ['DRAW', 'MODEL', 'BUILD', 'LIVE'],
    headline: 'Intuition sets the direction — engineering makes it stand.',
    intro: 'We turn research into buildings through a process that is staged, tested and drawn twice.',
  },

  principles: [
    { step: 'Direction', title: 'Idea Before Image', text: 'Every project starts with a clear spatial idea: proportion, hierarchy and movement, tested before anything is rendered.' },
    { step: 'System', title: 'Structure as Foundation', text: 'Structure, services and tolerances are resolved early. A building has to be buildable and exact, not only expressive.' },
    { step: 'Material', title: 'Material Intelligence', text: 'Materials are chosen for climate, longevity and how they age under the Gulf sun: glass, metal, stone and timber that earn their place.' },
    { step: 'Resolution', title: 'Detail as Discipline', text: 'Junctions, edges and finishes are refined through every stage, so nothing is left to chance on site.' },
  ],
  principlesVideo: '/videos/build/kiosk-artwork-scrub.mp4',
  principlesPoster: `${K}/drawing-poster.webp`,

  works: {
    label: 'Featured Projects',
    initial: 9,
    items: [
      { title: 'Café Pavilion — Front', image: `${K}/front.webp`, ratio: '16 / 10' },
      { title: 'Café Pavilion — Seating', image: `${K}/close-up-1.webp`, ratio: '4 / 5' },
      { title: 'Café Pavilion — Exterior', image: `${K}/exterior.webp`, ratio: '16 / 9' },
      { title: 'Café Pavilion — Counter', image: `${K}/close-up-2.webp`, ratio: '4 / 5' },
      { title: 'Café Pavilion — Plan View', image: `${K}/axon.webp`, ratio: '4 / 5' },
      { title: 'Sculptural Lounger', image: '/images/objects/sculptural-lounger.webp', ratio: '5 / 4' },
      { title: 'Café Pavilion — Detail', image: `${K}/close-up-3.webp`, ratio: '9 / 16' },
      { title: 'Pick Stools', image: '/images/objects/pick-stools.webp', ratio: '3 / 4' },
      { title: 'Nagwa Poufs', image: '/images/objects/nagwa-poufs.webp', ratio: '3 / 4' },
      { title: 'Liberation Tower', image: '/images/objects/liberation-tower.webp', ratio: '3 / 4' },
      { title: 'Buckle Chair', image: '/images/objects/buckle-chair.webp', ratio: '1 / 1' },
      { title: 'Granola Stool', image: '/images/objects/granola-stool.webp', ratio: '3 / 4' },
    ],
  },

  services: [
    { name: 'Architecture', text: 'From pavilions and villas to mixed-use buildings across Kuwait and the Gulf.', image: `${K}/exterior.webp` },
    { name: 'Interiors', text: 'Spatial identity turned into an everyday human experience.', image: `${K}/close-up-1.webp` },
    { name: 'Retail', text: 'Stores, kiosks and cafés that make a brand physical and easy to return to.', image: `${K}/close-up-2.webp` },
    { name: 'Installations', text: 'Temporary structures, pop-ups and event architecture, built to travel.', image: `${K}/axon.webp` },
    { name: 'Objects', text: 'Furniture and fixtures designed with the space, by synth.objects.', image: '/images/objects/pick-stools.webp' },
  ],

  process: {
    title: 'Process',
    intro: 'Every project runs through clearly defined stages.',
    stages: [
      { title: 'Research & Brief', text: 'We study the site, the brand and the people who will use the space, and agree on what success looks like.', scope: ['Site and context study', 'Brief and programme', 'Budget framing', 'Reference direction'] },
      { title: 'Alignment Session', text: 'A working session to lock the direction: priorities, constraints and the one idea the project will be built around.', scope: ['Design principles', 'Programme sign-off', 'Timeline', 'Key risks'] },
      { title: 'Concept Design', text: 'Massing, plans and atmosphere: the project takes shape in drawings, models and first renders.', scope: ['Massing options', 'Functional zoning', 'Material direction', 'Concept visualisations'] },
      { title: 'Design Development', text: 'The concept is engineered: structure, services and details resolved with consultants.', scope: ['Technical drawings', 'Lighting and furniture', 'Specifications', 'Cost check'] },
      { title: 'Delivery Support', text: 'We stay on through tender and construction so the built result matches the drawing.', scope: ['Tender package', 'Supplier coordination', 'Site visits', 'Snagging'] },
      { title: 'Launch & Story', text: 'With synth.formed we photograph, film and launch the space so it lands with the right audience.', scope: ['Photography and film', 'Launch campaign', 'Press kit', 'Social rollout'] },
    ],
  },

  company: {
    intro: 'A small team held together by curiosity, research and very high standards.',
    team: [
      { name: 'Name Surname', role: 'Founder & Creative Director' },
      { name: 'Name Surname', role: 'Lead Architect' },
      { name: 'Name Surname', role: 'Interior Designer' },
      { name: 'Name Surname', role: 'Visualisation' },
    ],
    marquee: 'Working Regionally',
    places: ['Kuwait', 'Saudi Arabia', 'UAE', 'Qatar', 'Bahrain', 'Oman'],
    placesNote: 'We work on projects and production across the Gulf and beyond.',
  },

  contact: {
    cta: 'Let’s Talk',
    ctaHref: '/#start-project',
    emails: [{ email: 'info@thisissynth.com', label: 'General Enquiries' }],
    address: 'Kuwait City, Kuwait',
    notesTitle: 'Studio Notes',
    notesLead: 'Nothing is secondary',
    notes: [
      'The quality of a building is defined as much by the decisions you never see as by the ones you do.',
      'That is why we draw every project twice: once to find the idea, and once to make sure it can be built exactly as imagined.',
      'Structure, climate, maintenance and the way materials age are considered from the first sketch, at every scale.',
    ],
  },
};
