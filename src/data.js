// All product facts below come from upsa-hydramax.com (December 2026).
// Fields marked `toConfirm` are missing or contradictory on the live site
// and must be checked against the approved label before launch.

const cdn = 'https://cdn.shopify.com/s/files/1/0676/2505/8383/files/'

export const DIRECTIONS = 'Mix 1 tablet with 16 fl oz (475 mL) of water.'

export const products = [
  {
    handle: 'daily',
    name: 'Daily',
    flavour: 'Strawberry',
    moment: 'Every day',
    when: 'When you know you don’t drink enough water',
    line: 'Your baseline. Four electrolytes and vitamin C in a strawberry fizz.',
    price: 12.99,
    compare: 13.99,
    pack3: 27.99,
    accent: '#D7261A',
    needs: ['everyday'],
    highlights: [
      'Sodium, potassium, chloride and magnesium',
      'With vitamin C',
      'Strawberry flavour',
    ],
    ingredients:
      'Electrolytes (sodium, potassium, chloride, magnesium), vitamin C, sugar, citric acid, sucralose, artificial strawberry flavor.',
    images: [cdn + 'Strawberry1.1.png?v=1788295264', cdn + '2.2.png?v=1787103061'],
  },
  {
    handle: 'sport',
    name: 'Sport',
    flavour: 'Orange',
    moment: 'After training',
    when: 'When you’ve trained and sweated',
    line: 'Four electrolytes with Panax ginseng extract and vitamin C, for after the session.',
    price: 14.99,
    pack3: 27.99,
    accent: '#4A4A4A',
    needs: ['recovery'],
    highlights: [
      '4 key electrolytes',
      'Panax ginseng extract',
      'With vitamin C',
      'Orange flavour',
    ],
    ingredients:
      'Electrolytes (sodium, potassium, chloride, magnesium), Panax ginseng extract, vitamin C, citric acid, sucralose.',
    images: [cdn + 'Sport1.1.png?v=1788295322', cdn + '5.2.png?v=1787103092'],
  },
  {
    handle: 'boost',
    name: 'Boost',
    flavour: null,
    moment: 'Afternoon slump',
    when: 'When 3 pm arrives and you’d rather skip a second coffee',
    line: 'Electrolytes with guarana, a natural source of caffeine, plus vitamins C and B3.',
    price: 14.99,
    pack3: 27.99,
    accent: '#E0582F',
    needs: ['energy'],
    highlights: [
      'Guarana, a natural source of caffeine',
      'Vitamins C and B3',
      'Essential electrolytes',
    ],
    ingredients: 'Essential electrolytes, guarana, vitamin C, vitamin B3.',
    toConfirm: 'Full ingredient list, flavour and caffeine amount are not published on the current site.',
    images: [cdn + 'Boost1.1.png?v=1788295294', cdn + 'Boost1.21.png?v=1792060957'],
  },
  {
    handle: 'zero-sugar',
    name: 'Zero Sugar',
    flavour: 'Berries',
    moment: 'No sugar',
    when: 'When you want the hydration without the sugar',
    line: 'The four electrolytes and vitamin C, with zero sugar. Sweetened with isomalt.',
    price: 16.99,
    pack3: 31.99,
    accent: '#9B4DCA',
    needs: ['zero-sugar', 'everyday'],
    highlights: ['Zero sugar', 'Four electrolytes', 'With vitamin C', 'Hydration Berries flavour'],
    ingredients: 'Essential electrolytes, vitamin C, isomalt. Artificially flavored.',
    toConfirm: 'Full ingredient list is not published on the current site.',
    images: [cdn + 'Berries1.1.png?v=1788295228', cdn + '1.2.png?v=1787102928'],
  },
  {
    handle: 'lemon',
    name: 'Zero Sugar Lemon',
    short: 'Lemon',
    flavour: 'Lemon',
    moment: 'No sugar, citrus',
    when: 'When you want zero sugar and something sharper',
    line: 'Zero Sugar hydration in a lemon fizz.',
    price: 12.99,
    compare: 16.99,
    pack3: 31.99,
    accent: '#E8C400',
    needs: ['zero-sugar', 'everyday'],
    highlights: ['Zero sugar', 'Lemon flavour'],
    ingredients: null,
    toConfirm:
      'The live listing reuses the Berries description, so the ingredient list for Lemon needs to come from its label.',
    images: [cdn + 'Lemon1.1.png?v=1788588783', cdn + '7.1.png?v=1788588782'],
  },
  {
    handle: 'detox',
    name: 'Detox',
    flavour: null,
    moment: 'The day after',
    when: 'After a heavy meal, a late night or a long flight',
    line: 'Essential electrolytes with zinc and antioxidants.',
    price: 14.99,
    pack3: 27.99,
    accent: '#5FB02C',
    needs: ['recovery'],
    highlights: ['Essential electrolytes', 'With zinc', 'With antioxidants'],
    ingredients: 'Essential electrolytes, zinc, antioxidants.',
    toConfirm: 'Full ingredient list and flavour are not published on the current site.',
    images: [cdn + 'Detox1.1.png?v=1788295308', cdn + '4.2.png?v=1787103025'],
  },
  {
    handle: 'skin',
    name: 'Skin',
    flavour: null,
    moment: 'For your skin',
    when: 'When it’s about your skin, not your workout',
    line: 'The HydraMax formula made with skin in mind.',
    price: 14.99,
    compare: 16.99,
    pack3: 27.99,
    accent: '#C053BC',
    needs: ['skin'],
    highlights: ['Made with skin in mind'],
    ingredients: null,
    toConfirm:
      'The live listing reuses the Zero Sugar description, so the Skin ingredient list needs to come from its label.',
    images: [cdn + 'Skin1.1.png?v=1788588569', cdn + '6.2.png?v=1788588592'],
  },
]

export const byHandle = (h) => products.find((p) => p.handle === h)
export const label = (p) => p.short || p.name
export const money = (n) => '$' + n.toFixed(2)

export const needs = [
  { id: 'all', label: 'All formulas' },
  { id: 'everyday', label: 'Everyday' },
  { id: 'recovery', label: 'Recovery' },
  { id: 'energy', label: 'Energy' },
  { id: 'zero-sugar', label: 'Zero sugar' },
  { id: 'skin', label: 'Skin' },
]

export const electrolytes = [
  {
    sym: 'Na',
    name: 'Sodium',
    role: 'The main electrolyte in the fluid outside your cells. It sets how much water your body holds on to, and it is the one you lose most of in sweat.',
  },
  {
    sym: 'K',
    name: 'Potassium',
    role: 'Sodium’s counterpart inside the cell. Nerves fire and muscles contract by moving potassium and sodium across the cell wall.',
  },
  {
    sym: 'Mg',
    name: 'Magnesium',
    role: 'Involved in muscle and nerve function, and in the reactions that release energy from food.',
  },
  {
    sym: 'Cl',
    name: 'Chloride',
    role: 'Travels with sodium to keep fluid balanced between the inside and outside of cells, and is part of stomach acid.',
  },
]

export const faqs = [
  {
    q: 'How do I take HydraMax?',
    a: DIRECTIONS + ' Drop it in, let it fizz until the tablet has gone, and drink.',
  },
  {
    q: 'Which formula should I start with?',
    a: 'Pick by the moment. Daily is the baseline. Sport is for after training. Boost contains guarana, a natural source of caffeine, for the afternoon. Zero Sugar and Zero Sugar Lemon skip the sugar. Detox is for the day after, and Skin is made with skin in mind.',
  },
  {
    q: 'Is it safe for me?',
    a: 'HydraMax is made in certified facilities and meets safety and quality standards. If you have a health condition or take medication, talk to a healthcare provider before using it.',
  },
  {
    q: 'How should I store the tube?',
    a: 'In a cool, dry place, away from direct sunlight and out of the reach of children. Close the cap after each tablet.',
  },
  {
    q: 'What if I don’t like it?',
    a: 'There is a 30-day satisfaction guarantee for a refund or exchange. See the refund policy for details.',
  },
  {
    q: 'Does it contain stevia?',
    a: 'No. HydraMax is made without stevia.',
  },
]

export const timeline = [
  {
    year: '1935',
    title: 'A doctor in Agen makes medicine fizz',
    text: 'Dr Camille Bru, a radiologist in south-west France, develops the first effervescent medicine and founds UPSA to produce it.',
  },
  {
    year: '1958',
    title: 'The second generation',
    text: 'His son, Dr Jean Bru, takes over and sets out to turn one invention into an industrial laboratory built on research.',
  },
  {
    year: '1960',
    title: 'Effervescent aspirin',
    text: 'UPSA develops effervescent aspirin, and Agen becomes the home of the effervescent tablet.',
  },
  {
    year: '1972',
    title: 'Effervescent paracetamol',
    text: 'The same know-how is applied to paracetamol, with vitamin C.',
  },
  {
    year: '2019',
    title: 'Part of the Taisho group',
    text: 'UPSA joins Taisho Pharmaceutical, the Japanese self-care group, and keeps its base in Agen.',
  },
  {
    year: 'Today',
    title: 'HydraMax',
    text: 'Ninety years of effervescent expertise, applied to everyday hydration in seven formulas.',
  },
]
