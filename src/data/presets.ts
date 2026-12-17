import {
  BouquetArrangementId,
  BouquetConfig,
  ChristmasGift,
  EnvelopeColorId,
  EnvelopeConfig,
  EnvelopeDesignId,
  FlowerSpeciesId,
  FoliageId,
  GalleryPreset,
  LetterBorderId,
  LetterConfig,
  LetterDecorationId,
  LetterFontId,
  LetterPaperId,
  RibbonStyleId,
  StampId,
  WaxSealColorId,
  WaxSealSymbolId,
  WrappingPaperId,
} from '../types/gift';

export const LETTER_FONTS: {
  id: LetterFontId;
  name: string;
  cssFamily: string;
  className: string;
  sample: string;
}[] = [
  {
    id: 'dancing',
    name: 'Warm Script',
    cssFamily: "'Dancing Script', cursive",
    className: 'font-hand-dancing',
    sample: 'Merry Christmas',
  },
  {
    id: 'great-vibes',
    name: 'Royal Calligraphy',
    cssFamily: "'Great Vibes', cursive",
    className: 'font-display-script',
    sample: 'Dear Christmas',
  },
  {
    id: 'alex-brush',
    name: 'Fountain Pen',
    cssFamily: "'Alex Brush', cursive",
    className: 'font-hand-alex',
    sample: 'Warmest Wishes',
  },
  {
    id: 'caveat',
    name: 'Handwritten Note',
    cssFamily: "'Caveat', cursive",
    className: 'font-hand-caveat',
    sample: 'With all my love',
  },
  {
    id: 'cormorant',
    name: 'Atelier Serif',
    cssFamily: "'Cormorant Garamond', Georgia, serif",
    className: 'font-editorial',
    sample: 'Season’s Greetings',
  },
  {
    id: 'lora',
    name: 'Classic Book',
    cssFamily: "'Lora', Georgia, serif",
    className: 'font-body-serif',
    sample: 'Peace & Joy',
  },
];

export const LETTER_PAPERS: {
  id: LetterPaperId;
  name: string;
  className: string;
  bgHex: string;
  edgeHex: string;
}[] = [
  { id: 'parchment', name: 'Vintage Parchment', className: 'paper-parchment', bgHex: '#F0DFC0', edgeHex: '#C5A26D' },
  { id: 'ivory', name: 'Warm Ivory Cotton', className: 'paper-ivory', bgHex: '#FAF4E8', edgeHex: '#DFCDAE' },
  { id: 'linen', name: 'Snow-Dusted Linen', className: 'paper-linen', bgHex: '#F4F5F2', edgeHex: '#BCC8CD' },
  { id: 'blush', name: 'Blush Velvet Paper', className: 'paper-blush', bgHex: '#F8ECE8', edgeHex: '#D8B3AE' },
  { id: 'botanical', name: 'Forest Botanical Cream', className: 'paper-botanical', bgHex: '#F3F0E4', edgeHex: '#A7B89C' },
  { id: 'crimson-gold', name: 'Festive Red & Gold', className: 'paper-crimson-gold', bgHex: '#FCF5E8', edgeHex: '#7A121C' },
];

export const LETTER_BORDERS: { id: LetterBorderId; name: string }[] = [
  { id: 'holly-gold', name: 'Holly & Gold Frame' },
  { id: 'pine-cabin', name: 'Winter Cabin & Pines' },
  { id: 'gold-filigree', name: 'Antique Gold Filigree' },
  { id: 'snowflake', name: 'Snowflake Frosted Frame' },
  { id: 'vintage-post', name: 'Vintage Stationery Rule' },
  { id: 'none', name: 'Clean Unbordered' },
];

export const LETTER_DECORATIONS: { id: LetterDecorationId; name: string }[] = [
  { id: 'velvet-bow', name: 'Crimson Velvet Bow' },
  { id: 'holly-corner', name: 'Holly & Berries' },
  { id: 'winter-cabin', name: 'Winter Cabin Sketch' },
  { id: 'golden-star', name: 'Bethlehem Star' },
  { id: 'tiny-heart', name: 'Hand-Drawn Heart' },
  { id: 'candle-sprig', name: 'Warm Candlelight' },
  { id: 'reindeer', name: 'Golden Reindeer' },
  { id: 'snowflakes', name: 'Delicate Snowflakes' },
];

export const INK_COLORS: { name: string; hex: string }[] = [
  { name: 'Aged Sepia', hex: '#3B2314' },
  { name: 'Deep Burgundy', hex: '#68101A' },
  { name: 'Forest Pine', hex: '#193524' },
  { name: 'Midnight Charcoal', hex: '#1E2028' },
  { name: 'Antique Gold', hex: '#8A6421' },
  { name: 'Crimson Berry', hex: '#8E1B24' },
];

export interface LetterTemplate {
  id: string;
  name: string;
  subtitle: string;
  config: Partial<LetterConfig>;
}

export const LETTER_TEMPLATES: LetterTemplate[] = [
  {
    id: 'classic-christmas',
    name: 'Classic Christmas',
    subtitle: 'Vintage parchment, velvet bow & timeless script',
    config: {
      templateId: 'classic-christmas',
      greeting: 'Merry Christmas,',
      body: 'May this Christmas bring warmth to your heart, peace to your mind, and happiness to your days. Thank you for being such a special part of my life.\n\nWishing you a season as wonderful as you are.',
      signature: 'With all my love,\nEleanor',
      postscript: 'December 25th · Sent with winter warmth',
      font: 'dancing',
      fontSize: 19,
      textColor: '#3B2314',
      alignment: 'left',
      paper: 'parchment',
      border: 'pine-cabin',
      decorations: ['velvet-bow', 'holly-corner', 'winter-cabin', 'tiny-heart'],
    },
  },
  {
    id: 'vintage-parchment',
    name: 'Vintage Parchment',
    subtitle: 'Heirloom sepia calligraphy on aged deckled paper',
    config: {
      templateId: 'vintage-parchment',
      greeting: 'Dearest Friend,',
      body: 'Outside the frost settles softly over the windowpane, while inside the hearth glows bright. May the quiet magic of Christmas Eve linger with you throughout the coming year, bringing gentle mornings and joyful company.',
      signature: 'Yours warmly,\nArthur',
      postscript: 'P.S. Save a mug of spiced cider for me.',
      font: 'alex-brush',
      fontSize: 21,
      textColor: '#3B2314',
      alignment: 'left',
      paper: 'parchment',
      border: 'vintage-post',
      decorations: ['candle-sprig', 'holly-corner', 'reindeer'],
    },
  },
  {
    id: 'minimal-elegance',
    name: 'Minimal Elegance',
    subtitle: 'Crisp warm ivory with gold filigree & editorial serif',
    config: {
      templateId: 'minimal-elegance',
      greeting: 'Season’s Greetings,',
      body: 'In the stillness of winter, we remember the moments and people who give the year its meaning. Thank you for your kindness, your laughter, and every quiet memory we shared.',
      signature: 'Warmest wishes,\nClara',
      postscript: '',
      font: 'cormorant',
      fontSize: 18,
      textColor: '#1E2028',
      alignment: 'center',
      paper: 'ivory',
      border: 'gold-filigree',
      decorations: ['golden-star'],
    },
  },
  {
    id: 'romantic-floral',
    name: 'Romantic Floral Stationery',
    subtitle: 'Blush paper, royal script & crimson berry ink',
    config: {
      templateId: 'romantic-floral',
      greeting: 'My Dearest,',
      body: 'Every snow-dusted evening feels warmer knowing you are in my life. Here is a bouquet of winter blooms and a note folded with gratitude for every gentle moment we share.',
      signature: 'Forever yours,\nJulian',
      postscript: 'Under the mistletoe & candlelight',
      font: 'great-vibes',
      fontSize: 22,
      textColor: '#68101A',
      alignment: 'center',
      paper: 'blush',
      border: 'holly-gold',
      decorations: ['velvet-bow', 'tiny-heart', 'holly-corner'],
    },
  },
  {
    id: 'snowy-winter',
    name: 'Snowy Winter',
    subtitle: 'Frosted linen texture & forest pine handwriting',
    config: {
      templateId: 'snowy-winter',
      greeting: 'Happy Holidays,',
      body: 'Like fresh snow blanketing the evergreens, may this winter bring a peaceful new beginning. Sending you cozy evenings, crackling fires, and bright mornings ahead.',
      signature: 'Fondly,\nMaeve',
      postscript: 'Watch the snow fall softly tonight.',
      font: 'caveat',
      fontSize: 20,
      textColor: '#193524',
      alignment: 'left',
      paper: 'linen',
      border: 'snowflake',
      decorations: ['snowflakes', 'winter-cabin'],
    },
  },
  {
    id: 'festive-red-gold',
    name: 'Festive Red & Gold',
    subtitle: 'Rich crimson trim, antique gold frame & grand wishes',
    config: {
      templateId: 'festive-red-gold',
      greeting: 'A Very Merry Christmas,',
      body: 'May your home be filled with the scent of cedarwood, the glow of golden candles, and the joy of loved ones gathered near. Wishing you wonder, health, and abundance in the New Year.',
      signature: 'With festive cheer,\nThe Bennett Family',
      postscript: 'Cheers to a luminous New Year!',
      font: 'lora',
      fontSize: 17,
      textColor: '#68101A',
      alignment: 'center',
      paper: 'crimson-gold',
      border: 'holly-gold',
      decorations: ['velvet-bow', 'golden-star', 'candle-sprig'],
    },
  },
];

export interface FlowerCatalogItem {
  species: FlowerSpeciesId;
  name: string;
  seasonNote: string;
  defaultColor: string;
  colors: { name: string; hex: string }[];
}

export const FLOWER_CATALOG: FlowerCatalogItem[] = [
  {
    species: 'red-rose',
    name: 'Red Roses',
    seasonNote: 'Velvet crimson petals',
    defaultColor: '#8E111E',
    colors: [
      { name: 'Velvet Crimson', hex: '#8E111E' },
      { name: 'Deep Burgundy', hex: '#5D0B14' },
      { name: 'Scarlet', hex: '#B41F2B' },
    ],
  },
  {
    species: 'white-rose',
    name: 'White Roses',
    seasonNote: 'Snow-ivory garden blooms',
    defaultColor: '#FBF7EE',
    colors: [
      { name: 'Snow Ivory', hex: '#FBF7EE' },
      { name: 'Warm Cream', hex: '#F4E7CE' },
      { name: 'Champagne', hex: '#ECD9BA' },
    ],
  },
  {
    species: 'pink-rose',
    name: 'Pink Roses',
    seasonNote: 'Romantic winter blush',
    defaultColor: '#DDA0A7',
    colors: [
      { name: 'Dusty Blush', hex: '#DDA0A7' },
      { name: 'Rosewood', hex: '#C26B7A' },
      { name: 'Soft Petal', hex: '#F2C5C9' },
    ],
  },
  {
    species: 'white-lily',
    name: 'White Lilies',
    seasonNote: 'Star-shaped winter elegance',
    defaultColor: '#FFFDF8',
    colors: [
      { name: 'Pure Lily', hex: '#FFFDF8' },
      { name: 'Cream Silk', hex: '#F7EEDB' },
      { name: 'Blush Throat', hex: '#F8DFE2' },
    ],
  },
  {
    species: 'tulip',
    name: 'Tulips',
    seasonNote: 'Cupped botanical stems',
    defaultColor: '#A81D2B',
    colors: [
      { name: 'Christmas Red', hex: '#A81D2B' },
      { name: 'Ivory Cream', hex: '#F5EBD4' },
      { name: 'Antique Gold', hex: '#DBA63D' },
      { name: 'Soft Coral', hex: '#D87478' },
    ],
  },
  {
    species: 'carnation',
    name: 'Carnations',
    seasonNote: 'Ruffled heirloom petals',
    defaultColor: '#B52B3C',
    colors: [
      { name: 'Garnet Red', hex: '#B52B3C' },
      { name: 'Porcelain White', hex: '#FAF5EC' },
      { name: 'Mauve Rose', hex: '#C98A95' },
    ],
  },
  {
    species: 'babys-breath',
    name: "Baby's Breath",
    seasonNote: 'Delicate snowy clouds',
    defaultColor: '#FFFFFF',
    colors: [
      { name: 'Frost White', hex: '#FFFFFF' },
      { name: 'Warm Pearl', hex: '#F6EEDF' },
    ],
  },
  {
    species: 'sunflower',
    name: 'Sunflowers',
    seasonNote: 'Warm golden radiance',
    defaultColor: '#E3A42B',
    colors: [
      { name: 'Honey Gold', hex: '#E3A42B' },
      { name: 'Amber Russet', hex: '#C97B24' },
    ],
  },
  {
    species: 'peony',
    name: 'Peonies',
    seasonNote: 'Lush layered blossoms',
    defaultColor: '#E6B3BA',
    colors: [
      { name: 'Blush Peony', hex: '#E6B3BA' },
      { name: 'Ivory Silk', hex: '#F8EFE2' },
      { name: 'Berry Peony', hex: '#99283D' },
    ],
  },
  {
    species: 'seasonal',
    name: 'Seasonal Poinsettia',
    seasonNote: 'Festive winter star blooms',
    defaultColor: '#9E1420',
    colors: [
      { name: 'Poinsettia Red', hex: '#9E1420' },
      { name: 'Winter Cream', hex: '#F2E7CF' },
      { name: 'Frost Berry', hex: '#7A1B32' },
    ],
  },
];

export const BOUQUET_ARRANGEMENTS: {
  id: BouquetArrangementId;
  name: string;
  desc: string;
}[] = [
  { id: 'classic-round', name: 'Classic Round', desc: 'Balanced dome of blooms & greenery' },
  { id: 'cascading', name: 'Cascading Botanical', desc: 'Flowing asymmetrical winter drape' },
  { id: 'hand-tied', name: 'Hand-Tied Posy', desc: 'Intimate cottage garden gather' },
  { id: 'tall-architectural', name: 'Tall Architectural', desc: 'Layered height with lilies & pine' },
];

export const WRAPPING_PAPERS: {
  id: WrappingPaperId;
  name: string;
  primaryHex: string;
  secondaryHex: string;
  trimHex: string;
}[] = [
  { id: 'burgundy-gold', name: 'Burgundy Velvet & Gold', primaryHex: '#630E18', secondaryHex: '#43070E', trimHex: '#D4AF6A' },
  { id: 'kraft-parchment', name: 'Vintage Kraft Parchment', primaryHex: '#C7A275', secondaryHex: '#9E794D', trimHex: '#EAD5B3' },
  { id: 'forest-linen', name: 'Forest Pine Linen', primaryHex: '#193524', secondaryHex: '#102418', trimHex: '#D4AF6A' },
  { id: 'ivory-silk', name: 'Warm Ivory Silk', primaryHex: '#EFE3CE', secondaryHex: '#D6C2A3', trimHex: '#9E7834' },
  { id: 'tartan-crimson', name: 'Festive Tartan Crimson', primaryHex: '#7B1620', secondaryHex: '#1F3B28', trimHex: '#E5C37A' },
  { id: 'frosted-blue', name: 'Winter Slate & Silver', primaryHex: '#2B3E50', secondaryHex: '#1C2936', trimHex: '#DCE5EC' },
];

export const RIBBON_COLORS: { name: string; hex: string; darkHex: string }[] = [
  { name: 'Burgundy Velvet', hex: '#7C101B', darkHex: '#4A070E' },
  { name: 'Antique Gold', hex: '#C89E52', darkHex: '#8E6B28' },
  { name: 'Forest Emerald', hex: '#1E462F', darkHex: '#112A1C' },
  { name: 'Warm Ivory', hex: '#EFE4D0', darkHex: '#C9B79A' },
  { name: 'Midnight Navy', hex: '#1E2C45', darkHex: '#111A2B' },
  { name: 'Dusty Rose', hex: '#B96B78', darkHex: '#85434F' },
];

export const RIBBON_STYLES: { id: RibbonStyleId; name: string }[] = [
  { id: 'velvet-bow', name: 'Velvet Bow' },
  { id: 'silk-tails', name: 'Long Silk Tails' },
  { id: 'twine-tag', name: 'Heritage Twine' },
  { id: 'double-organza', name: 'Layered Double Bow' },
];

export const FOLIAGE_OPTIONS: { id: FoliageId; name: string }[] = [
  { id: 'noble-fir', name: 'Noble Fir & Pine' },
  { id: 'holly-berries', name: 'Holly & Red Berries' },
  { id: 'eucalyptus', name: 'Silver Eucalyptus' },
  { id: 'dusty-miller', name: 'Frosted Dusty Miller' },
  { id: 'pinecones', name: 'Cedar & Pinecones' },
];

export const ENVELOPE_COLORS: {
  id: EnvelopeColorId;
  name: string;
  bodyHex: string;
  flapHex: string;
  shadowHex: string;
  textHex: string;
}[] = [
  { id: 'kraft', name: 'Vintage Kraft', bodyHex: '#DFC59F', flapHex: '#E8D2B0', shadowHex: '#B99769', textHex: '#3B2314' },
  { id: 'burgundy', name: 'Deep Burgundy', bodyHex: '#5D0E17', flapHex: '#70141F', shadowHex: '#3A060C', textHex: '#F7E7C8' },
  { id: 'ivory', name: 'Warm Ivory', bodyHex: '#F5EBDC', flapHex: '#FAF4E8', shadowHex: '#D5C3A5', textHex: '#3B2314' },
  { id: 'forest', name: 'Forest Green', bodyHex: '#1A3826', flapHex: '#234932', shadowHex: '#0F2217', textHex: '#F5E7C9' },
  { id: 'gold', name: 'Champagne Gold', bodyHex: '#C9A86A', flapHex: '#D7B980', shadowHex: '#9A7A40', textHex: '#2C180B' },
  { id: 'midnight', name: 'Winter Midnight', bodyHex: '#1C263B', flapHex: '#25334D', shadowHex: '#101725', textHex: '#F5E8CE' },
];

export const ENVELOPE_DESIGNS: { id: EnvelopeDesignId; name: string; desc: string }[] = [
  { id: 'twine-tie', name: 'Twine & Wax Tie', desc: 'Rustic gold-linen cord looped around the seal' },
  { id: 'gold-lined', name: 'Antique Gold Liner', desc: 'Metallic gold-trimmed flap & interior' },
  { id: 'botanical-liner', name: 'Holly Botanical Liner', desc: 'Printed evergreen sprig interior' },
  { id: 'tartan-liner', name: 'Festive Tartan Liner', desc: 'Classic heritage plaid inner lining' },
  { id: 'airmail', name: 'North Pole Air-Mail', desc: 'Crimson & forest notched border trim' },
  { id: 'classic-v', name: 'Classic Tailored V-Flap', desc: 'Clean luxury stationery silhouette' },
];

export const WAX_SEAL_COLORS: {
  id: WaxSealColorId;
  name: string;
  hex: string;
  rimHex: string;
  darkHex: string;
}[] = [
  { id: 'crimson', name: 'Christmas Crimson', hex: '#9E1722', rimHex: '#C23540', darkHex: '#5B0810' },
  { id: 'antique-gold', name: 'Antique Gold', hex: '#C29747', rimHex: '#DFBC72', darkHex: '#7D5C1E' },
  { id: 'forest', name: 'Forest Pine', hex: '#1E462F', rimHex: '#356A4C', darkHex: '#0E2417' },
  { id: 'wine', name: 'Deep Mulberry Wine', hex: '#540E1D', rimHex: '#7B1E32', darkHex: '#2E040D' },
  { id: 'champagne', name: 'Champagne Pearl', hex: '#D8C3A0', rimHex: '#EFE0C4', darkHex: '#9C8763' },
  { id: 'midnight', name: 'Midnight Wax', hex: '#23304A', rimHex: '#3E5175', darkHex: '#111828' },
];

export const WAX_SEAL_SYMBOLS: { id: WaxSealSymbolId; name: string }[] = [
  { id: 'snowflake', name: 'Snowflake' },
  { id: 'tree', name: 'Christmas Tree' },
  { id: 'holly', name: 'Holly Sprig' },
  { id: 'heart', name: 'Heart' },
  { id: 'star', name: 'Winter Star' },
  { id: 'crown', name: 'Royal Crown' },
  { id: 'monogram', name: 'Initial Monogram' },
];

export const POSTAGE_STAMPS: { id: StampId; name: string; value: string; accent: string }[] = [
  { id: 'north-pole', name: 'North Pole Express', value: '25¢', accent: '#8E1B24' },
  { id: 'winter-robin', name: 'Winter Robin', value: '19¢', accent: '#1F4630' },
  { id: 'holly-25', name: 'Botanical Holly', value: '25¢', accent: '#7A121C' },
  { id: 'candle-post', name: 'Candlelight Post', value: '32¢', accent: '#9E7834' },
  { id: 'sleigh-star', name: 'Midnight Sleigh', value: '50¢', accent: '#1F2F4C' },
];

export const DEFAULT_GIFT: ChristmasGift = {
  title: 'A Candlelit Christmas Gift',
  createdAt: new Date().toISOString(),
  letter: {
    templateId: 'classic-christmas',
    recipientName: 'Clara',
    greeting: 'Merry Christmas,',
    body: 'May this Christmas bring warmth to your heart, peace to your mind, and happiness to your days. Thank you for being such a special part of my life.\n\nWishing you a season as wonderful as you are.',
    signature: 'With all my love,\nEleanor',
    postscript: 'December 25th · Sent by candlelight',
    font: 'dancing',
    fontSize: 19,
    textColor: '#3B2314',
    alignment: 'left',
    paper: 'parchment',
    border: 'pine-cabin',
    decorations: ['velvet-bow', 'holly-corner', 'winter-cabin', 'tiny-heart'],
  },
  bouquet: {
    flowers: [
      { species: 'red-rose', count: 5, color: '#8E111E' },
      { species: 'white-lily', count: 2, color: '#FFFDF8' },
      { species: 'babys-breath', count: 4, color: '#FFFFFF' },
      { species: 'seasonal', count: 2, color: '#9E1420' },
    ],
    arrangement: 'classic-round',
    wrappingPaper: 'burgundy-gold',
    ribbonColor: '#7C101B',
    ribbonStyle: 'velvet-bow',
    foliage: ['noble-fir', 'holly-berries', 'pinecones'],
    showTag: true,
    tagMessage: 'Merry Christmas, Clara',
    tagMotif: 'tree',
  },
  envelope: {
    color: 'kraft',
    design: 'twine-tie',
    recipientLine: 'Dearest Clara',
    subAddressLine: 'By the Winter Hearth · December 25th',
    senderLine: 'From Eleanor',
    waxColor: 'crimson',
    waxSymbol: 'snowflake',
    monogramChar: 'C',
    stamps: ['north-pole', 'holly-25'],
    showPostmark: true,
  },
};

export const GALLERY_PRESETS: GalleryPreset[] = [
  {
    id: 'preset-candlelit-heirloom',
    category: 'complete',
    title: 'Candlelit Heirloom',
    subtitle: 'Vintage parchment letter, crimson roses, white lilies & wax-sealed kraft',
    accentHex: '#8E111E',
    letter: DEFAULT_GIFT.letter,
    bouquet: DEFAULT_GIFT.bouquet,
    envelope: DEFAULT_GIFT.envelope,
  },
  {
    id: 'preset-snowy-evergreen',
    category: 'complete',
    title: 'Snowy Evergreen',
    subtitle: 'Frosted linen letter, white roses, eucalyptus & forest pine envelope',
    accentHex: '#1E462F',
    letter: {
      ...DEFAULT_GIFT.letter,
      templateId: 'snowy-winter',
      greeting: 'Warm Winter Wishes,',
      body: 'As snow settles over the quiet pines, I am thinking of all the warmth and laughter you brought into this year. May your holidays sparkle softly and your new year bloom with peace.',
      signature: 'Always fondly,\nMaeve',
      font: 'caveat',
      fontSize: 20,
      textColor: '#193524',
      paper: 'linen',
      border: 'snowflake',
      decorations: ['snowflakes', 'winter-cabin'],
    },
    bouquet: {
      flowers: [
        { species: 'white-rose', count: 6, color: '#FBF7EE' },
        { species: 'white-lily', count: 2, color: '#FFFDF8' },
        { species: 'babys-breath', count: 5, color: '#FFFFFF' },
      ],
      arrangement: 'cascading',
      wrappingPaper: 'forest-linen',
      ribbonColor: '#EFE4D0',
      ribbonStyle: 'silk-tails',
      foliage: ['noble-fir', 'eucalyptus', 'dusty-miller'],
      showTag: true,
      tagMessage: 'Peace & Winter Light',
      tagMotif: 'snowflake',
    },
    envelope: {
      ...DEFAULT_GIFT.envelope,
      color: 'forest',
      design: 'gold-lined',
      waxColor: 'antique-gold',
      waxSymbol: 'tree',
      stamps: ['winter-robin'],
    },
  },
  {
    id: 'preset-royal-blush',
    category: 'complete',
    title: 'Velvet Blush & Peony',
    subtitle: 'Romantic floral calligraphy, pink peonies & deep burgundy seal',
    accentHex: '#C26B7A',
    letter: {
      ...DEFAULT_GIFT.letter,
      templateId: 'romantic-floral',
      greeting: 'My Dearest,',
      body: 'You make every ordinary winter day feel like a story worth keeping. Here is a handful of winter peonies and a heartfelt thank you for everything you are to me.',
      signature: 'Forever yours,\nJulian',
      font: 'great-vibes',
      fontSize: 23,
      textColor: '#68101A',
      alignment: 'center',
      paper: 'blush',
      border: 'holly-gold',
      decorations: ['velvet-bow', 'tiny-heart', 'holly-corner'],
    },
    bouquet: {
      flowers: [
        { species: 'peony', count: 5, color: '#E6B3BA' },
        { species: 'pink-rose', count: 4, color: '#DDA0A7' },
        { species: 'white-rose', count: 3, color: '#FBF7EE' },
        { species: 'babys-breath', count: 4, color: '#FFFFFF' },
      ],
      arrangement: 'hand-tied',
      wrappingPaper: 'ivory-silk',
      ribbonColor: '#7C101B',
      ribbonStyle: 'double-organza',
      foliage: ['eucalyptus', 'dusty-miller'],
      showTag: true,
      tagMessage: 'Forever Yours',
      tagMotif: 'heart',
    },
    envelope: {
      ...DEFAULT_GIFT.envelope,
      color: 'burgundy',
      design: 'botanical-liner',
      waxColor: 'champagne',
      waxSymbol: 'heart',
      stamps: ['candle-post'],
    },
  },
  {
    id: 'preset-letter-royal',
    category: 'letter',
    title: 'Midnight & Gold Filigree',
    subtitle: 'Crisp editorial serif centered on warm ivory cotton stationery',
    accentHex: '#9E7834',
    letter: LETTER_TEMPLATES[2].config,
  },
  {
    id: 'preset-letter-festive',
    category: 'letter',
    title: 'Festive Crimson Border',
    subtitle: 'Rich red and antique gold border with candlelight sprig',
    accentHex: '#7A121C',
    letter: LETTER_TEMPLATES[5].config,
  },
  {
    id: 'preset-bouquet-solstice',
    category: 'bouquet',
    title: 'Golden Solstice Sun',
    subtitle: 'Warm amber sunflowers, cream tulips & vintage kraft wrapping',
    accentHex: '#DBA63D',
    bouquet: {
      flowers: [
        { species: 'sunflower', count: 4, color: '#E3A42B' },
        { species: 'tulip', count: 5, color: '#F5EBD4' },
        { species: 'carnation', count: 3, color: '#B52B3C' },
        { species: 'babys-breath', count: 3, color: '#FFFFFF' },
      ],
      arrangement: 'classic-round',
      wrappingPaper: 'kraft-parchment',
      ribbonColor: '#C89E52',
      ribbonStyle: 'twine-tag',
      foliage: ['noble-fir', 'pinecones'],
      showTag: true,
      tagMessage: 'Warmest Winter Sun',
      tagMotif: 'star',
    },
  },
  {
    id: 'preset-bouquet-tartan',
    category: 'bouquet',
    title: 'Highland Holiday Posy',
    subtitle: 'Poinsettias, red carnations & festive tartan wrap with gold ribbon',
    accentHex: '#7B1620',
    bouquet: {
      flowers: [
        { species: 'seasonal', count: 4, color: '#9E1420' },
        { species: 'carnation', count: 5, color: '#B52B3C' },
        { species: 'white-rose', count: 3, color: '#FBF7EE' },
      ],
      arrangement: 'tall-architectural',
      wrappingPaper: 'tartan-crimson',
      ribbonColor: '#C89E52',
      ribbonStyle: 'velvet-bow',
      foliage: ['noble-fir', 'holly-berries', 'pinecones'],
      showTag: true,
      tagMessage: 'Joy & Cheer',
      tagMotif: 'tree',
    },
  },
  {
    id: 'preset-envelope-midnight',
    category: 'envelope',
    title: 'Midnight Star Post',
    subtitle: 'Deep winter navy envelope, antique gold star wax seal & sleigh stamp',
    accentHex: '#23304A',
    envelope: {
      color: 'midnight',
      design: 'gold-lined',
      recipientLine: 'To Someone Special',
      subAddressLine: 'Delivered Under Starlight',
      senderLine: 'With Warmest Wishes',
      waxColor: 'antique-gold',
      waxSymbol: 'star',
      monogramChar: 'S',
      stamps: ['sleigh-star', 'candle-post'],
      showPostmark: true,
    },
  },
];
