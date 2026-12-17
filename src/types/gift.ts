export type PageRoute =
  | 'home'
  | 'letter'
  | 'bouquet'
  | 'envelope'
  | 'gift'
  | 'gallery'
  | 'shared';

export type LetterFontId =
  | 'dancing'
  | 'great-vibes'
  | 'alex-brush'
  | 'caveat'
  | 'cormorant'
  | 'lora';

export type LetterPaperId =
  | 'parchment'
  | 'ivory'
  | 'linen'
  | 'blush'
  | 'botanical'
  | 'crimson-gold';

export type LetterBorderId =
  | 'none'
  | 'holly-gold'
  | 'gold-filigree'
  | 'pine-cabin'
  | 'snowflake'
  | 'vintage-post';

export type LetterDecorationId =
  | 'velvet-bow'
  | 'holly-corner'
  | 'winter-cabin'
  | 'golden-star'
  | 'tiny-heart'
  | 'candle-sprig'
  | 'reindeer'
  | 'snowflakes';

export type LetterAlignment = 'left' | 'center' | 'right';

export interface LetterConfig {
  templateId: string;
  recipientName: string;
  greeting: string;
  body: string;
  signature: string;
  postscript: string;
  font: LetterFontId;
  fontSize: number;
  textColor: string;
  alignment: LetterAlignment;
  paper: LetterPaperId;
  border: LetterBorderId;
  decorations: LetterDecorationId[];
}

export type FlowerSpeciesId =
  | 'red-rose'
  | 'white-rose'
  | 'pink-rose'
  | 'white-lily'
  | 'tulip'
  | 'carnation'
  | 'babys-breath'
  | 'sunflower'
  | 'peony'
  | 'seasonal';

export interface FlowerSelection {
  species: FlowerSpeciesId;
  count: number;
  color: string;
}

export type BouquetArrangementId =
  | 'classic-round'
  | 'cascading'
  | 'hand-tied'
  | 'tall-architectural';

export type WrappingPaperId =
  | 'burgundy-gold'
  | 'kraft-parchment'
  | 'forest-linen'
  | 'ivory-silk'
  | 'tartan-crimson'
  | 'frosted-blue';

export type RibbonStyleId =
  | 'velvet-bow'
  | 'silk-tails'
  | 'twine-tag'
  | 'double-organza';

export type FoliageId =
  | 'noble-fir'
  | 'eucalyptus'
  | 'holly-berries'
  | 'dusty-miller'
  | 'pinecones';

export type TagMotifId = 'tree' | 'heart' | 'snowflake' | 'star';

export interface BouquetConfig {
  flowers: FlowerSelection[];
  arrangement: BouquetArrangementId;
  wrappingPaper: WrappingPaperId;
  ribbonColor: string;
  ribbonStyle: RibbonStyleId;
  foliage: FoliageId[];
  showTag: boolean;
  tagMessage: string;
  tagMotif: TagMotifId;
}

export type EnvelopeColorId =
  | 'kraft'
  | 'burgundy'
  | 'ivory'
  | 'forest'
  | 'gold'
  | 'midnight';

export type EnvelopeDesignId =
  | 'classic-v'
  | 'gold-lined'
  | 'botanical-liner'
  | 'tartan-liner'
  | 'airmail'
  | 'twine-tie';

export type WaxSealColorId =
  | 'crimson'
  | 'antique-gold'
  | 'forest'
  | 'wine'
  | 'champagne'
  | 'midnight';

export type WaxSealSymbolId =
  | 'snowflake'
  | 'tree'
  | 'holly'
  | 'heart'
  | 'crown'
  | 'star'
  | 'monogram';

export type StampId =
  | 'north-pole'
  | 'winter-robin'
  | 'holly-25'
  | 'candle-post'
  | 'sleigh-star';

export interface EnvelopeConfig {
  color: EnvelopeColorId;
  design: EnvelopeDesignId;
  recipientLine: string;
  subAddressLine: string;
  senderLine: string;
  waxColor: WaxSealColorId;
  waxSymbol: WaxSealSymbolId;
  monogramChar: string;
  stamps: StampId[];
  showPostmark: boolean;
}

export interface ChristmasGift {
  id?: string;
  title: string;
  createdAt: string;
  letter: LetterConfig;
  bouquet: BouquetConfig;
  envelope: EnvelopeConfig;
}

export interface GalleryPreset {
  id: string;
  category: 'complete' | 'letter' | 'bouquet' | 'envelope';
  title: string;
  subtitle: string;
  accentHex: string;
  letter?: Partial<LetterConfig>;
  bouquet?: Partial<BouquetConfig>;
  envelope?: Partial<EnvelopeConfig>;
}
