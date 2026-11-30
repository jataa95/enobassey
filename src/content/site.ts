// All copy, artwork data and links live here so the site is easy to update.
// Items marked "CONFIRM" were inferred from the artist's posts and should be checked with Eno.

export const site = {
  name: "Eno Bassey",
  role: "Visual Artist",
  country: "Nigeria",
  motto: "Learn. Unlearn. Relearn.",
  url: "https://enobassey.vercel.app",
  email: "enohbasy@gmail.com",
  instagram: "https://www.instagram.com/_enobassey/",
  handle: "@_enobassey",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/_enobassey/" },
    { label: "Threads", href: "https://www.threads.net/@_enobassey" },
  ],
  credit: { label: "oj.dzn", href: "https://ojdzn.vercel.app/?ref=enobassey" },
};

export type Media = { src: string; alt: string; kind?: "image" | "film"; poster?: string };

export type Work = {
  slug: string;
  title: string;
  /** Short italic flourish shown under the title. */
  note: string;
  year: string;
  size: string;
  medium: string;
  tag: string;
  story: string;
  /** Background + foreground the page morphs to while this work is on screen. */
  bg: string;
  fg: string;
  accent: string;
  /** CSS aspect-ratio of the canvas, defaults to 4 / 5. */
  ratio?: string;
  image: Media;
  film?: { src: string; poster: string };
  details: Media[];
};

const acrylic = "Acrylic on canvas";

export const works: Work[] = [
  {
    slug: "reclaimed-identity-2026",
    title: "Reclaimed Identity",
    note: "Two profiles, one lineage",
    year: "2026",
    size: "10 × 10 in",
    medium: acrylic,
    tag: "New",
    story:
      "A young woman, braids strung with cowries, turns her face to the light while a royal Benin mask keeps its own counsel beside her. The ground is raised, ridged vermilion you can almost feel. The past is not behind her. It is right at her shoulder.",
    bg: "#8e2a1a",
    fg: "#f6ecd6",
    accent: "#e2bf74",
    ratio: "1 / 1",
    image: { src: "/art/reclaimed-red.webp", alt: "Reclaimed Identity (2026): a violet-skinned woman with cowrie-beaded braids beside a Benin mask on a textured red ground" },
    film: { src: "/film/reclaimed.mp4", poster: "/film/reclaimed.webp" },
    details: [
      { src: "/art/reclaimed-red-detail.webp", alt: "Close detail of the face and the mask on the textured red ground" },
      { src: "/art/reclaimed-red-easel.webp", alt: "Reclaimed Identity on the studio easel" },
    ],
  },
  {
    slug: "in-all-her-glory-ii",
    title: "In All Her Glory (II)",
    note: "A tribute to the female spirit",
    year: "2025",
    size: "48 × 60 in",
    medium: acrylic,
    tag: "Large work",
    story:
      "“In All Her Glory” is a celebration of the magnificence and diversity of womanhood. A tribute to the inner and outer beauty of women, and their capacity to inspire and nurture. It seeks to honour the countless ways in which women embody strength, grace and beauty.",
    bg: "#c8952c",
    fg: "#1e0d0a",
    accent: "#6b2417",
    image: { src: "/art/glory.webp", alt: "In All Her Glory (II): a seated woman in a flowing saffron robe holding a carved staff, a crowned reflection in the mirror and a German Shepherd at her side" },
    film: { src: "/film/glory.mp4", poster: "/film/glory.webp" },
    details: [
      { src: "/art/glory-detail.webp", alt: "Detail of the German Shepherd beside the saffron robe" },
      { src: "/art/glory-easel.webp", alt: "In All Her Glory (II) on the easel in the studio" },
      { src: "/art/eno-studio.webp", alt: "Eno Bassey seated beside In All Her Glory (II)" },
    ],
  },
  {
    slug: "reclaimed-identity-2025",
    title: "Reclaimed Identity",
    note: "Carrying a name home",
    year: "2025",
    size: "48 × 60 in",
    medium: acrylic,
    tag: "Large work",
    story:
      "A couple stands in tall grass under a moving sky, each cradling an Ife bronze head close to the heart, as if carrying a name home. Her gloves are pale as cloud; a Doberman rests on a red lead at her feet. The grass is built up in thick impasto, alive under the light.",
    bg: "#4a1b13",
    fg: "#f6ecd6",
    accent: "#dcb04f",
    image: { src: "/art/identity.webp", alt: "Reclaimed Identity (2025): a couple in tall grass under clouds, each holding an Ife bronze head, a Doberman on a red lead beside them" },
    film: { src: "/film/identity.mp4", poster: "/film/identity.webp" },
    details: [
      { src: "/art/identity-face.webp", alt: "Detail of the woman's face with cowries in her hair" },
      { src: "/art/identity-head.webp", alt: "Detail of the Ife head held against the cream dress" },
      { src: "/art/identity-hand.webp", alt: "Detail of the man's hand on the Ife head against the tan suit" },
      { src: "/art/identity-dog.webp", alt: "Detail of the Doberman on the impasto grass" },
      { src: "/art/identity-easel.webp", alt: "Reclaimed Identity (2025) on the easel in the studio" },
    ],
  },
  {
    slug: "perfect-pair",
    title: "Perfect Pair",
    note: "Dressed for an occasion",
    year: "2025",
    size: "36 × 48 in",
    medium: acrylic,
    tag: "Portrait",
    story:
      "An overcoat the colour of cinnamon, a closed umbrella, a gown of buttery yellow and a golden clutch. Tufted red leather, roses in a cobalt vase, a television switched off. Two people posed with old-studio formality, perfectly, unmistakably together.",
    bg: "#a8432a",
    fg: "#f6ecd6",
    accent: "#f1d9a0",
    image: { src: "/art/perfect-pair.webp", alt: "Perfect Pair: a man in a brown overcoat and a woman in a yellow gown standing before a red tufted sofa beside a vintage television" },
    film: { src: "/film/perfect-pair.mp4", poster: "/film/perfect-pair.webp" },
    details: [
      { src: "/art/perfect-pair-detail.webp", alt: "Perfect Pair seen at an angle, showing the faces and the yellow gown" },
      { src: "/art/studio-perfect-pair.webp", alt: "Perfect Pair on the easel beside paints and brushes" },
    ],
  },
  {
    slug: "untitled-coral",
    // CONFIRM: title, year and size not found in the source material.
    title: "Untitled (Coral)",
    note: "An heirloom she chose to keep",
    year: "—",
    size: "On request",
    medium: acrylic,
    tag: "Figure in landscape",
    story:
      "In a field of wild violets, a woman in a saffron gown wears coral at her crown, her throat and her wrist. She holds a Benin mask at her hip, lightly, like an heirloom she has decided to keep.",
    bg: "#e2bf74",
    fg: "#2e130e",
    accent: "#8e2a1a",
    image: { src: "/art/coral.webp", alt: "A woman in a saffron gown with coral beads, holding a Benin mask, standing in a field of violet flowers" },
    film: { src: "/film/coral.mp4", poster: "/film/coral.webp" },
    details: [],
  },
  {
    slug: "untitled-heirloom",
    // CONFIRM: title, year and size not found in the source material.
    title: "Untitled (Heirloom)",
    note: "Coral, lace and bronze",
    year: "—",
    size: "On request",
    medium: acrylic,
    tag: "Figure in landscape",
    story:
      "White shirt, red lace wrapper, strands of coral heavy at the chest. In one hand a bronze commemorative head; in the other a ceremonial blade, its white openwork catching the sun. A portrait of inheritance worn in full daylight.",
    bg: "#2e130e",
    fg: "#f6ecd6",
    accent: "#dcb04f",
    image: { src: "/art/heirloom.webp", alt: "A man in a white shirt and red lace wrapper wearing coral beads, holding a bronze head and a ceremonial blade in a green field" },
    film: { src: "/film/heirloom.mp4", poster: "/film/heirloom.webp" },
    details: [
      { src: "/art/heirloom-detail.webp", alt: "Detail of the bronze head and coral beads" },
      { src: "/art/heirloom-easel.webp", alt: "The painting on the easel in the studio" },
    ],
  },
];

export const keywords = ["Identity", "Heritage", "Womanhood", "Cowrie", "Coral", "Bronze", "Lineage", "Glory", "Memory"];

export const closeups = [
  { film: "/film/lace.mp4", poster: "/film/lace.webp", title: "Lace, raised in paint", text: "The red wrapper, pattern laid stroke over stroke." },
  { film: "/film/bronze.mp4", poster: "/film/bronze.webp", title: "Bronze, remembered", text: "Ife heads rendered line by line in acrylic." },
  { film: "/film/grass.mp4", poster: "/film/grass.webp", title: "Grass you can touch", text: "Impasto built thick enough to cast shadows." },
  { film: "/film/mask.mp4", poster: "/film/mask.webp", title: "Painting the mask", text: "A pendant mask taking shape, brush in hand." },
];

export const steps = [
  {
    n: "01",
    title: "The drawing",
    text: "Every work begins as a pencil drawing on primed canvas: the pose, the props, the room around the figure.",
    media: { src: "/art/process-wip.webp", alt: "Eno painting a saffron robe while a pencil drawing of a couple waits on the next easel", kind: "image" as const },
  },
  {
    n: "02",
    title: "Blocking colour",
    text: "Large fields go down first: the saffron of a gown, the green of a field, the vermilion of a ground.",
    media: { src: "/film/floor.mp4", poster: "/film/floor.webp", alt: "Eno painting a canvas laid flat on the studio floor", kind: "film" as const },
  },
  {
    n: "03",
    title: "Skin, texture, light",
    text: "Then the slow part: violet-dark skin stippled until it holds light like velvet, and surfaces built up in relief.",
    media: { src: "/film/heirloom.mp4", poster: "/film/heirloom.webp", alt: "A brush working over the face of a painted portrait", kind: "film" as const },
  },
  {
    n: "04",
    title: "Signed and lived with",
    text: "Finished, signed by hand and ready to hold a wall, a room, a family's story.",
    media: { src: "/art/identity-easel.webp", alt: "A finished painting on the easel beside shelves of paint", kind: "image" as const },
  },
];

export type Exhibition = {
  title: string;
  detail: string;
  where: string;
  start?: string; // ISO date, used to show a "Now showing" badge
  end?: string;
  year: string;
};

export const exhibitions: Exhibition[] = [
  {
    title: "Miniature Art Fair Lagos, 7th Edition",
    detail: "Presented by Ogirikan and Iwalewa Gallery in collaboration with Mega Plaza Shopping Mall · 11am–6pm daily · Free admission",
    where: "3rd Floor, Mega Plaza Car Park, 19 Idowu Martins, Victoria Island, Lagos",
    start: "2026-11-28",
    end: "2026-11-30",
    year: "2026",
  },
  {
    // CONFIRM: taken from an Instagram highlight cover; year and details to check.
    title: "Africa Collective × AfCFTA Secretariat",
    detail: "Spotlight on African talents",
    where: "Featured artist",
    year: "—",
  },
];

// CONFIRM: draft answers written from the work itself; check terms with Eno before launch.
export const faqs = [
  {
    q: "Do you take commissions?",
    a: "Yes. Eno paints commissioned portraits of individuals, couples and families, including the pets who complete them. Share your story through the form and she'll reply with ideas, sizes and a quote.",
  },
  {
    q: "Are the paintings on this site for sale?",
    a: "Some are available and some have found homes. Ask about any piece and you'll hear back with its current status and price.",
  },
  {
    q: "What sizes do you paint?",
    a: "From intimate 10 × 10 inch canvases to large 48 × 60 inch works. A commission can be sized to the wall it's going to live on.",
  },
  {
    q: "How long does a commission take?",
    a: "It depends on the size and the detail. You'll agree a timeline before work begins, and hear how the painting is coming along as it develops.",
  },
  {
    q: "Can you ship outside Nigeria?",
    a: "Get in touch with your location. Shipping options and costs are confirmed for each destination before anything is packed.",
  },
  {
    q: "How do I care for an acrylic painting?",
    a: "Hang it away from direct sunlight, heat and damp, and dust it gently with a soft, dry cloth. Never use water or cleaning products on the surface.",
  },
];

export const nav = [
  { href: "#works", label: "Works" },
  { href: "#closer", label: "Up Close" },
  { href: "#studio", label: "Studio" },
  { href: "#artist", label: "The Artist" },
  { href: "#faq", label: "Questions" },
  { href: "#commission", label: "Commission" },
];
