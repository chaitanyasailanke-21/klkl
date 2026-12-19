import type { MaterialTabKey, RewardItem, VesselKey, VesselProduct } from '../types';

export const IMAGES = {
  heroDailyKit:
    'https://lh3.googleusercontent.com/aida/ALJJyrD747slh6TScfWEfwnVIRWCenrD_H_otwbzWb7LnHFqj0lfLD4xGw5WTs4EbkLfnmcfR2rSo80dswBRpJxv6Q3BsLEyCAEMGuwx3XQw0eLTmS9gUX2rKNHO2Z8dqRJi1Jr7QZOlJJh41f4WFWQZGQsIWlYygKYyAsjIl1ueO4V7015r8OjKHaIqwfeWhIDQP11O2Nv9Nw79sJPHAn-FL8tpqpm_1KsvjE3GDHPX-6jVK0x_0PXoFaUO',
  bottle500ml:
    'https://lh3.googleusercontent.com/aida/ALJJyrDs7lKDENDQG1Xn8C5x_kz3oT1_eI5QbjaU7xnXrIwYm0edfIEGnidwAOY3tUrNI_K3Dbg7XdBkG_RBCYjXCc5bSYyC_P9G4zajkt1oPX3esm4wI0O_ZlSAuMCuKxVF7X0HWX0UiTmmXtzlVZH8p8zzITHXSI8uuQenwbvNoQw4dI01qv5X6ZZytGMnOvNH1peb7hc4hHg3EGeo4djSN54T8Zzasu_VTPZTNhBJyHH-R4hT7-oA',
  bottle1l:
    'https://lh3.googleusercontent.com/aida/ALJJyrAydPUxJkmRNCp0cz6zI6ALnPiJv9angyYBAMdYVBldR58HN5FEb7TxYD8dk-MFR5ZvoGPU1zUK3VpiI_gzXqdjQdQ-KRARq1gb7lH46piX5CMuzLVpx9L0wJJGyF6leBKHGUCJNjLldaJoLSLojfY18yorDVXsWwR3XzJeGVWfwuUpup9KBpafR8_OL2TfR98Tk-XCysAonI99jprTVSjDw165SA8UOvO7uzdRYeyKsNaT',
  paperCoffeeCups:
    'https://lh3.googleusercontent.com/aida/ALJJyrAZ8z9cT81iNDys7Z-Yp_dcSH7D6JMt_FA3Tcs0hYOkSsIPIrW8DMyRSYqcoa8_Bg_RHM7YgpH-pwPn3OOW1GU7qfIlqnVLjAW4FGbNm3sr68XF24Rks7po_AxRfPW6E4rsxFIUMFxvJgFuaaZXHjXlY0JGGzKuwODZB5ddX2Hq1D9Y2_TeXWMm4Vb5ByObnOFyRgoizRThvl1gqSD-z5wEJfd8h9r3s7L5QBP5jJWY7LPVdEvTLbR1jbtw',
} as const;

export const VESSEL_ORDER: VesselKey[] = ['500ml', '1l', 'cups'];

export const VESSELS: Record<VesselKey, VesselProduct> = {
  '500ml': {
    key: '500ml',
    title: 'Daily Field Bottle',
    detailName: 'Daily Field Bottle — 500 ml',
    shortName: 'Daily Field Bottle (500 ml)',
    capacityLabel: '500 ml',
    originTag: 'Bamboo & Paper Pulp',
    metaLine: '142 g · Bamboo & Paper Pulp',
    specLine: '142 g · 120+ washes · Leakproof cork cap',
    price: 30,
    image: IMAGES.bottle500ml,
    alt: '500 ml Daily Field Bottle crafted from pressed bamboo and unbleached paper pulp',
    cardDescription:
      'Compact commuter silhouette sized for backpack side pockets. Sealed with a leakproof cork-lined plant cap.',
    detailDescription:
      'Compact commuter vessel heat-pressed from unbleached paper pulp and bamboo fiber. Designed to replace hundreds of single-use plastic bottles, then repulp cleanly in standard paper recycling.',
    reuseRating: '120+ washes',
    endOfLifeShort: 'Paper bin / compost',
    dims: '195 × 68 mm',
    lining: 'Plant-wax (PFAS-free)',
    care: 'Warm hand wash',
    eol: 'Paper bin / compost',
    subtitleShort: 'Recyclable paper pulp · Natural bamboo cap',
    composition: {
      pulp: 55,
      bambooCane: 35,
      waxCork: 10,
    },
    impactPerMonth: {
      avoided: 15,
      plasticKg: 0.3,
      carbonPct: 68,
    },
    activeWashes: {
      done: 86,
      total: 120,
    },
  },
  '1l': {
    key: '1l',
    title: 'All-Day Studio Bottle',
    detailName: 'All-Day Studio Bottle — 1 L',
    shortName: 'All-Day Studio Bottle (1 L)',
    capacityLabel: '1 L',
    originTag: 'Sugarcane & Bamboo',
    metaLine: '210 g · Sugarcane & Bamboo',
    specLine: '210 g · 150+ washes · Wide 42 mm mouth',
    price: 60,
    image: IMAGES.bottle1l,
    alt: '1 Liter All-Day Studio Bottle made from sugarcane bagasse and bamboo composite',
    cardDescription:
      'Full-day desk and trail capacity reinforced with dense sugarcane bagasse fibers for a rigid, dry grip.',
    detailDescription:
      'Full-day desk and trail bottle reinforced with dense sugarcane bagasse fibers. Holds twice the water with half the refills and breaks down cleanly in paper recycling.',
    reuseRating: '150+ washes',
    endOfLifeShort: 'Paper bin / compost',
    dims: '248 × 84 mm',
    lining: 'Plant-wax (PFAS-free)',
    care: 'Warm hand wash',
    eol: 'Paper bin / compost',
    subtitleShort: 'Sugarcane-lined pulp · Leakproof bamboo seal',
    composition: {
      pulp: 45,
      bambooCane: 45,
      waxCork: 10,
    },
    impactPerMonth: {
      avoided: 24,
      plasticKg: 0.5,
      carbonPct: 72,
    },
    activeWashes: {
      done: 56,
      total: 150,
    },
  },
  cups: {
    key: 'cups',
    title: 'Paper Coffee Cups',
    detailName: 'Reusable Paper Coffee Cups — 12 oz (6-pack)',
    shortName: 'Paper Coffee Cups (6-pack)',
    capacityLabel: '12 oz',
    originTag: 'Paper Pulp & Sugarcane',
    metaLine: 'Pack of 6 · Pulp & Sugarcane',
    specLine: '355 ml · 40+ washes each · Thermal double wall',
    price: 45,
    image: IMAGES.paperCoffeeCups,
    alt: 'Reusable double-walled paper coffee cups made from unbleached paper pulp and sugarcane',
    cardDescription:
      'Double-walled thermal paper cups with a plant-wax interior barrier. Safe for hot espresso and rinse-and-reuse routines.',
    detailDescription:
      'Double-walled reusable coffee cups pressed from unbleached paper pulp and heat-resistant sugarcane bagasse. Rinse and reuse for weeks, then recycle curbside.',
    reuseRating: '40+ washes',
    endOfLifeShort: 'Curbside paper bin',
    dims: '112 × 88 mm',
    lining: 'Carnauba plant-wax',
    care: 'Hand rinse after use',
    eol: 'Curbside paper bin',
    subtitleShort: 'Double-walled FSC pulp · PFAS-free',
    composition: {
      pulp: 60,
      bambooCane: 30,
      waxCork: 10,
    },
    impactPerMonth: {
      avoided: 20,
      plasticKg: 0.4,
      carbonPct: 64,
    },
    activeWashes: {
      done: 24,
      total: 40,
    },
    packOptions: [
      { size: 6, label: '6-pack', price: 45, name: 'Paper Coffee Cups (6-pack)' },
      { size: 12, label: '12-pack', price: 85, name: 'Paper Coffee Cups (12-pack)' },
    ],
  },
};

export interface MaterialDetail {
  key: MaterialTabKey;
  tabLabel: string;
  heading: string;
  body: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
}

export const MATERIALS: MaterialDetail[] = [
  {
    key: 'pulp',
    tabLabel: 'Paper Pulp',
    heading: 'Unbleached Paper Pulp',
    body: 'Sourced from post-consumer office paper and FSC-certified softwood trimmings. Wet-pressed without chlorine bleaching so fibers remain long, strong, and ready to re-pulp in standard paper recycling.',
    stat1Label: 'Used in',
    stat1Value: '500 ml bottle & 12 oz cups',
    stat2Label: 'Repulp time',
    stat2Value: '< 15 min in standard mill',
  },
  {
    key: 'bamboo',
    tabLabel: 'Bamboo',
    heading: 'Pressed Bamboo Stem',
    body: 'Fast-regrowing Moso bamboo offcuts add structural stiffness to bottle walls and threaded necks without adding weight or synthetic polymers.',
    stat1Label: 'Used in',
    stat1Value: '500 ml & 1 L bottle shells',
    stat2Label: 'Regrowth cycle',
    stat2Value: '90 days harvest-to-harvest',
  },
  {
    key: 'sugarcane',
    tabLabel: 'Sugarcane',
    heading: 'Sugarcane Bagasse',
    body: 'Fibrous stalk residue left after juice extraction. Naturally heat-resistant up to 95 °C, keeping hot coffee cups rigid and comfortable to hold.',
    stat1Label: 'Used in',
    stat1Value: '1 L bottle & coffee cups',
    stat2Label: 'Thermal rating',
    stat2Value: 'Up to 95 °C',
  },
];

export const REWARDS_CATALOG: RewardItem[] = [
  {
    id: 'reward-bottle-500ml',
    category: 'vessel',
    title: 'Daily Field Bottle (500 ml)',
    tag: 'Worth ₹30',
    description: 'Redeem for a fresh bamboo & paper pulp commuter bottle.',
    cost: 300,
    vesselKey: '500ml',
    image: IMAGES.bottle500ml,
    alt: '500 ml bottle reward',
  },
  {
    id: 'reward-pocket-250ml',
    category: 'vessel',
    title: 'Recyclable Pocket Bottle (250 ml)',
    tag: 'Free at 500 pts',
    description: 'Compact 250 ml curbside-recyclable paper pulp & bamboo bottle.',
    cost: 500,
    vesselKey: '500ml',
    image: IMAGES.bottle500ml,
    alt: '250 ml recyclable bottle reward',
  },
  {
    id: 'reward-cups-6pk',
    category: 'vessel',
    title: 'Paper Coffee Cups (6-pack)',
    tag: 'Worth ₹45',
    description: 'Reusable 12 oz double-walled pulp & sugarcane cups.',
    cost: 400,
    vesselKey: 'cups',
    image: IMAGES.paperCoffeeCups,
    alt: 'Paper coffee cups reward',
  },
  {
    id: 'reward-credit-30',
    category: 'credit',
    title: '₹30 Storefront Credit',
    tag: 'Instant',
    description: 'Applies automatically to your next SolaVessel order.',
    cost: 250,
    creditAmount: 30,
    icon: 'payments',
  },
];

export const LIFECYCLE_STEPS = [
  {
    icon: 'grass',
    title: 'Harvested fiber',
    description: 'Agricultural cane residue, bamboo trimmings, and recovered pulp.',
  },
  {
    icon: 'compress',
    title: 'Heat-pressed form',
    description: 'Molded under steam pressure with plant-wax lining and zero PFAS.',
  },
  {
    icon: 'water_drop',
    title: 'Daily reuse',
    description: 'Hand-wash with warm soapy water for 40 to 150+ daily fills.',
  },
  {
    icon: 'recycling',
    title: 'Curbside recycle',
    description: 'Drop in standard paper recycling or home compost at end of life.',
  },
];

export const MANUFACTURING_STAGES = [
  {
    stage: 'Stage 1',
    icon: 'water_drop',
    title: 'Fiber pulping & blending',
    description:
      'Unbleached FSC paper pulp is hydropulped in closed-loop water vats and blended with crushed sugarcane bagasse and bamboo fibers without chlorine bleach.',
    spec: '55% pulp · 35% cane & bamboo',
  },
  {
    stage: 'Stage 2',
    icon: 'precision_manufacturing',
    title: 'High-heat thermo-molding',
    description:
      'Wet fiber slurry is vacuum-formed and pressed at 185 °C in precision molds, bonding cellulose fibers into a rigid, impact-resistant wall.',
    spec: '2.4 mm wall density',
  },
  {
    stage: 'Stage 3',
    icon: 'eco',
    title: 'Botanical wax barrier',
    description:
      'Interior surfaces receive a food-grade carnauba plant-wax mist that blocks moisture absorption without PFAS, BPA, or plastic film liners.',
    spec: 'Food-safe · Repulpable',
  },
  {
    stage: 'Stage 4',
    icon: 'verified',
    title: 'Bamboo cap & leak test',
    description:
      'Turned bamboo collars and natural cork gaskets are fitted, pressure-tested for 120–150+ washes, and packed in recycled kraft.',
    spec: '100% leak-checked',
  },
];
