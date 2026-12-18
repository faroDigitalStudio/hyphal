// Display catalog and links only. The server must resolve each key against Square for any future checkout.
// Stable public keys are assigned once. Keep them even if Square changes the URL or you rename a product.
// Paths and prices last checked December 17, 2026. Keep all private credentials outside the public site.
const storeURL = 'https://hyphalhealth.square.site';
function displayUSD(cents) {
  return (cents / 100).toFixed(cents % 100 ? 2 : 0);
}
function squareItemURL(option) {
  return storeURL + '/product/' + option.path;
}
const products = [
  {
    id: 'rise',
    category: 'tinctures',
    name: 'Rise Tincture',
    notes: 'Lion’s mane & cordyceps',
    description:
      'The morning half of the Rise & Rest pair. Two mushrooms in one amber dropper bottle, ready for the kitchen counter or your carry-on.',
    species: ['lions-mane', 'cordyceps'],
    options: [
      {
        size: '1 fl oz',
        path: 'rise-tincture-1-fl-oz/TALAI2WLUERWXECLR44DEOV6',
        key: 'rise-tincture-1-fl-oz',
        priceCents: 2000,
      },
      {
        size: '2 fl oz',
        path: 'rise-tincture-2-fl-oz/WPJWDCGX2QYWHMU3ON32KUGJ',
        key: 'rise-tincture-2-fl-oz',
        priceCents: 3000,
      },
    ],
    photo: 'cards/rise',
    extra: '',
  },
  {
    id: 'spark',
    category: 'teas',
    name: 'Spark Tea',
    notes: 'Ruby red · Loose leaf',
    description:
      'A ruby-red brew for a slower start to the day. Steep the loose leaves in a tea ball, or pour over ice for a South Texas afternoon.',
    species: [],
    options: [
      {
        size: '1 oz',
        path: 'spark-tea-1-oz/EXGLIPHAZMSQPPAKHJ4RNK74',
        key: 'spark-tea-1-oz',
        priceCents: 1000,
      },
    ],
    photo: 'cards/spark',
    extra: '',
  },
  {
    id: 'bloom',
    category: 'pantry',
    name: 'NeuroBloom',
    notes: 'Dark chocolate · Goji berry',
    description:
      'Tart goji berries and lion’s mane in 72% dark chocolate. Break off a square after lunch or share the bar over coffee.',
    species: ['lions-mane'],
    options: [
      {
        size: '1.75 oz',
        path: 'neurobloom/N2U2BPFRIDKMDN57G4XBZ366',
        key: 'neurobloom',
        priceCents: 750,
      },
    ],
    photo: 'cards/bloom',
    extra: 'Contains soy.',
  },
  {
    id: 'bones',
    category: 'pets',
    name: 'Bone Combo',
    notes: 'Smarty Paws & Sleepy Paws',
    description:
      'Both mushroom dog treats in one set. Smarty Paws pairs lion’s mane with turkey tail. Sleepy Paws pairs reishi with turkey tail.',
    species: ['turkey-tail'],
    options: [
      {
        size: 'Two bags',
        path: 'bone-combo/VG3F34JV4KANNKSR23KPHCQ2',
        key: 'bone-combo',
        priceCents: 2000,
      },
    ],
    photo: 'cards/bones',
    extra: 'For dogs. Contains wheat, egg and peanut.',
  },
  {
    id: 'duo',
    category: 'tinctures',
    name: 'Rise & Rest',
    notes: 'Two double extracts',
    description:
      'A morning blend of lion’s mane and cordyceps alongside an evening blend of reishi, turkey tail and chaga. Choose the size of each bottle in the pair.',
    species: ['lions-mane', 'cordyceps', 'reishi', 'turkey-tail', 'chaga'],
    options: [
      {
        size: '2 × 1 fl oz',
        path: 'rise-rest-combo-1-fl-oz/5TCBM5Z75CNLSCPJ2JLYUBKR',
        key: 'rise-rest-combo-1-fl-oz',
        priceCents: 3500,
      },
      {
        size: '2 × 2 fl oz',
        path: 'rise-rest-combo-2-fl-oz/YIK6T3VJRWZE2RMACAKCOIHF',
        key: 'rise-rest-combo-2-fl-oz',
        priceCents: 5000,
      },
    ],
    photo: 'cards/duo',
    extra: '',
  },
  {
    id: 'lion',
    category: 'tinctures',
    name: 'Lion’s Mane Tincture',
    notes: 'Single mushroom · Double extract',
    description:
      'One mushroom in a double extract. An easy place to start if you prefer a single species over a blend.',
    species: ['lions-mane'],
    options: [
      {
        size: '1 fl oz',
        path: 'lion-s-mane-tincture-1-fl-oz/CGZVU3NUASEUZCRY3GS27LJ4',
        key: 'lion-s-mane-tincture-1-fl-oz',
        priceCents: 2000,
      },
      {
        size: '2 fl oz',
        path: 'lion-s-mane-tincture-2-fl-oz/E2GHKGREM4PEMRIZAPGTMOLS',
        key: 'lion-s-mane-tincture-2-fl-oz',
        priceCents: 3000,
      },
    ],
    photo: 'cards/lion',
    extra: '',
  },
  {
    id: 'rest',
    category: 'tinctures',
    name: 'Rest Tincture',
    notes: 'Reishi, turkey tail & chaga',
    description:
      'The evening half of the Rise & Rest pair. A three-mushroom double extract for the quieter end of the day.',
    species: ['reishi', 'turkey-tail', 'chaga'],
    options: [
      {
        size: '1 fl oz',
        path: 'rest-tincture-1-fl-oz/F553KAXKTRVWZXA3J4EWPC6A',
        key: 'rest-tincture-1-fl-oz',
        priceCents: 2000,
      },
      {
        size: '2 fl oz',
        path: 'rest-tincture-2-fl-oz/N5JZOVU4J725ABT3X2RNGILT',
        key: 'rest-tincture-2-fl-oz',
        priceCents: 3000,
      },
    ],
    photo: 'cards/rest',
    extra: '',
  },
  {
    id: 'calm',
    category: 'teas',
    name: 'Calm Tea',
    notes: 'Golden brew · Loose leaf',
    description:
      'A golden cup to close the day. Brew it in a glass pot to watch the color develop, then strain into your favorite mug.',
    species: [],
    options: [
      {
        size: '1 oz',
        path: 'calm-tea-1-oz/MYD6PYQWGRTLGROZTFWMLYJ6',
        key: 'calm-tea-1-oz',
        priceCents: 1000,
      },
    ],
    photo: 'cards/calm',
    extra: '',
  },
  {
    id: 'both-teas',
    category: 'teas',
    name: 'Tea Combo',
    notes: 'Spark, Calm & a tea ball',
    description:
      'Try both loose-leaf blends side by side. The set includes a tea ball so you can brew a single cup without a teapot.',
    species: [],
    options: [
      {
        size: 'Three-piece set',
        path: 'tea-combo/FMJGTIWZ3KKT7I7FWRB4J4FN',
        key: 'tea-combo',
        priceCents: 2000,
      },
    ],
    photo: 'cards/both-teas',
    extra: '',
  },
  {
    id: 'ball',
    category: 'teas',
    name: 'Tea Ball Strainer',
    notes: 'Brewing accessory',
    description: 'A reusable mesh strainer for loose-leaf tea. Already included with the Tea Combo.',
    species: [],
    options: [
      {
        size: 'One strainer',
        path: 'tea-ball-strainer/COWUFKI5V7Z6FUV73ACOWDQU',
        key: 'tea-ball-strainer',
        priceCents: 300,
      },
    ],
    photo: 'cards/ball',
    extra: '',
  },
  {
    id: 'soothe',
    category: 'pantry',
    name: 'NeuroSoothe',
    notes: 'Dark chocolate · Tart cherry',
    description:
      'Reishi and tart cherry meet 72% dark chocolate. A deeper fruit note than the goji in NeuroBloom.',
    species: ['reishi'],
    options: [
      {
        size: '1.75 oz',
        path: 'neurosoothe/HF7VLIDWXFXQXS77QGCY3OME',
        key: 'neurosoothe',
        priceCents: 750,
      },
    ],
    photo: 'cards/soothe',
    extra: 'Contains soy.',
  },
  {
    id: 'chips',
    category: 'pantry',
    name: 'Mushroom Chips',
    notes: 'Maitake & yellowfoot',
    description:
      'Air-fried mushroom chips tossed in a house blend of mushroom powders, sea salt, garlic, onion and spices.',
    species: [],
    options: [
      {
        size: '1 oz',
        path: 'mushroom-chips/U5N4OQCRM6AMKXDMGURLSICV',
        key: 'mushroom-chips',
        priceCents: 1000,
      },
    ],
    photo: 'cards/chips',
    extra: '',
  },
  {
    id: 'smarty',
    category: 'pets',
    name: 'Smarty Paws',
    notes: 'Lion’s mane & turkey tail',
    description:
      'Small-batch dog biscuits with pumpkin, peanut butter, chia, flax and a blend of two mushrooms.',
    species: ['turkey-tail'],
    options: [
      {
        size: '50 bones',
        path: 'smarty-paws-50-bones/LGJXA6IK7PQ7SPCLOVVUDOCV',
        key: 'smarty-paws-50-bones',
        priceCents: 1250,
      },
    ],
    photo: 'cards/smarty',
    extra: 'For dogs. Contains wheat, egg and peanut.',
  },
  {
    id: 'sleepy',
    category: 'pets',
    name: 'Sleepy Paws',
    notes: 'Reishi & turkey tail',
    description:
      'Pumpkin and peanut butter biscuits with reishi and turkey tail. The companion to Smarty Paws.',
    species: ['turkey-tail'],
    options: [
      {
        size: '50 bones',
        path: 'sleepy-paws-50-bones/UP34WBJOH4WC5ET3N6SNUP2Y',
        key: 'sleepy-paws-50-bones',
        priceCents: 1250,
      },
    ],
    photo: 'cards/sleepy',
    extra: 'For dogs. Contains wheat, egg and peanut.',
  },
  {
    id: 'figurine',
    category: 'goods',
    name: 'Mushroom Figurine',
    notes: 'For the shelf',
    description:
      'A little orange-capped mushroom cluster to tuck between books or sit beside a favorite houseplant.',
    species: [],
    options: [
      {
        size: 'One figurine',
        path: 'mushroom-figurine/JMR67VFPIKR6VNHEY7HAIMTN',
        key: 'mushroom-figurine',
        priceCents: 300,
      },
    ],
    photo: 'cards/figurine',
    extra: '',
  },
];
