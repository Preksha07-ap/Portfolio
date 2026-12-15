export type ArtworkOrientation = 'portrait' | 'landscape' | 'square';
export type ArtworkCategory =
  | 'Portrait Paintings'
  | 'Landscape Paintings'
  | 'Drawings & Sketches'
  | 'Square Studies';

export interface PaintingRecord {
  id: string;
  /** Neutral archival title — replace with official artwork title when provided */
  title: string;
  image: string;
  category: ArtworkCategory;
  orientation: ArtworkOrientation;
  /** Visual medium observed on the original piece */
  medium: string;
  /** Meaningful accessible alt text describing the artwork */
  alt: string;
  /** Editable curator caption or artist note */
  description: string;
  signedAs?: string;
  aspectRatio: number;
  featuredInOpening?: boolean;
}

export const PAINTINGS: PaintingRecord[] = [
  {
    id: 'artwork-01',
    title: 'Untitled Study I',
    image: '/assets/paintings/artwork-01.webp',
    category: 'Portrait Paintings',
    orientation: 'portrait',
    medium: 'Paint on textured paper',
    alt: 'Forest waterfall painting framed by dark tree trunks, lush green foliage, and birds above blue water',
    description: 'Editable placeholder caption — original vertical painting by Preksha Paramesh.',
    aspectRatio: 579 / 714,
    featuredInOpening: true,
  },
  {
    id: 'artwork-02',
    title: 'Untitled Study II',
    image: '/assets/paintings/artwork-02.webp',
    category: 'Landscape Paintings',
    orientation: 'landscape',
    medium: 'Watercolor on crinkled paper',
    alt: 'Landscape watercolor showing a large leafy tree beside arched stone buildings and walking figures',
    description: 'Editable placeholder caption — original landscape watercolor by Preksha Paramesh.',
    aspectRatio: 808 / 540,
  },
  {
    id: 'artwork-03',
    title: 'Untitled Study III',
    image: '/assets/paintings/artwork-03.webp',
    category: 'Portrait Paintings',
    orientation: 'portrait',
    medium: 'Acrylic on canvas',
    alt: 'Expressive portrait canvas combining a stylized monochrome visage with a red flower and warm ochre-green strokes',
    description: 'Editable placeholder caption — original mixed-palette canvas by Preksha Paramesh.',
    aspectRatio: 654 / 806,
    featuredInOpening: true,
  },
  {
    id: 'artwork-04',
    title: 'Untitled Study IV',
    image: '/assets/paintings/artwork-04.webp',
    category: 'Landscape Paintings',
    orientation: 'landscape',
    medium: 'Watercolor on textured paper',
    alt: 'Coastal watercolor scene with wooden sailboats moored near shore and distant figures under blue skies',
    description: 'Editable placeholder caption — original coastal watercolor by Preksha Paramesh.',
    aspectRatio: 755 / 503,
  },
  {
    id: 'artwork-05',
    title: 'Untitled Study V',
    image: '/assets/paintings/artwork-05.webp',
    category: 'Portrait Paintings',
    orientation: 'portrait',
    medium: 'Paint & ink on paper',
    alt: 'Traditional stylized illustration of Krishna playing the flute beneath a tree canopy with a cow beside him',
    description: 'Editable placeholder caption — original folk-inspired painting signed PREKSHA A P.',
    signedAs: 'PREKSHA A P',
    aspectRatio: 603 / 684,
    featuredInOpening: true,
  },
  {
    id: 'artwork-06',
    title: 'Untitled Study VI',
    image: '/assets/paintings/artwork-06.webp',
    category: 'Drawings & Sketches',
    orientation: 'portrait',
    medium: 'Graphite & colored pencil on sketchbook paper',
    alt: 'Sketchbook drawing of a blue stream flowing beside shaded rocks, green pine trees, and mountain peaks',
    description: 'Editable placeholder caption — original sketchbook landscape drawing by Preksha Paramesh.',
    aspectRatio: 646 / 894,
  },
  {
    id: 'artwork-07',
    title: 'Untitled Study VII',
    image: '/assets/paintings/artwork-07.webp',
    category: 'Square Studies',
    orientation: 'square',
    medium: 'Acrylic on canvas',
    alt: 'White blossoms arranged in a blue glass jar against a textured mint-green painted background',
    description: 'Editable placeholder caption — original floral canvas signed PREKSHA A P.',
    signedAs: 'PREKSHA A P',
    aspectRatio: 656 / 618,
    featuredInOpening: true,
  },
  {
    id: 'artwork-08',
    title: 'Untitled Study VIII',
    image: '/assets/paintings/artwork-08.webp',
    category: 'Portrait Paintings',
    orientation: 'portrait',
    medium: 'Paint on paper',
    alt: 'Warm golden sunset silhouette featuring twin coconut palms, a sailboat on calm water, and birds',
    description: 'Editable placeholder caption — original sunset silhouette painting signed PREKSHA.',
    signedAs: 'PREKSHA',
    aspectRatio: 541 / 664,
  },
  {
    id: 'artwork-09',
    title: 'Untitled Study IX',
    image: '/assets/paintings/artwork-09.webp',
    category: 'Landscape Paintings',
    orientation: 'landscape',
    medium: 'Paint on paper',
    alt: 'Deep blue moonlit night scene with dark tree branches, a glowing full moon, and four birds in flight',
    description: 'Editable placeholder caption — original nocturnal landscape by Preksha Paramesh.',
    aspectRatio: 680 / 618,
    featuredInOpening: true,
  },
  {
    id: 'artwork-10',
    title: 'Untitled Study X',
    image: '/assets/paintings/artwork-10.webp',
    category: 'Portrait Paintings',
    orientation: 'portrait',
    medium: 'Paint on paper',
    alt: 'Fiery red-to-yellow twilight sky behind silhouettes of utility poles, wires, palm trees, and birds',
    description: 'Editable placeholder caption — original twilight study signed PREKSHA.',
    signedAs: 'PREKSHA',
    aspectRatio: 710 / 784,
  },
  {
    id: 'artwork-11',
    title: 'Untitled Study XI',
    image: '/assets/paintings/artwork-11.webp',
    category: 'Drawings & Sketches',
    orientation: 'portrait',
    medium: 'Graphite & ink on drawing sheet',
    alt: 'Intricate monochrome mandala-patterned peacock drawing with ornate geometric and floral feather motifs',
    description: 'Editable placeholder caption — original fine-line peacock study by Preksha Paramesh.',
    aspectRatio: 624 / 864,
  },
  {
    id: 'artwork-12',
    title: 'Untitled Study XII',
    image: '/assets/paintings/artwork-12.webp',
    category: 'Landscape Paintings',
    orientation: 'landscape',
    medium: 'Watercolor on crinkled paper',
    alt: 'Rural village watercolor with thatched-roof cottages, tall trees, and small figures on a grassy clearing',
    description: 'Editable placeholder caption — original village watercolor by Preksha Paramesh.',
    aspectRatio: 1031 / 665,
  },
  {
    id: 'artwork-13',
    title: 'Untitled Study XIII',
    image: '/assets/paintings/artwork-13.webp',
    category: 'Landscape Paintings',
    orientation: 'landscape',
    medium: 'Watercolor on crinkled paper',
    alt: 'Watercolor woodland clearing framed by curving violet-toned tree trunks and bright green foliage',
    description: 'Editable placeholder caption — original woodland watercolor by Preksha Paramesh.',
    aspectRatio: 846 / 530,
  },
  {
    id: 'artwork-14',
    title: 'Untitled Study XIV',
    image: '/assets/paintings/artwork-14.webp',
    category: 'Square Studies',
    orientation: 'square',
    medium: 'Acrylic on mini canvas',
    alt: 'Meditating figure draped in warm ochre against a blue-to-crimson horizon with white Kannada lettering below',
    description: 'Editable placeholder caption — original miniature canvas by Preksha Paramesh.',
    aspectRatio: 1600 / 1501,
  },
  {
    id: 'artwork-15',
    title: 'Untitled Study XV',
    image: '/assets/paintings/artwork-15.webp',
    category: 'Square Studies',
    orientation: 'square',
    medium: 'Acrylic on mini canvas',
    alt: 'Starry twilight sky with a crescent moon fading into warm orange above dark mountain peaks and trees',
    description: 'Editable placeholder caption — original miniature night-sky canvas by Preksha Paramesh.',
    aspectRatio: 1515 / 1443,
  },
];
