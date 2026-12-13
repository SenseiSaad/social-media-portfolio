export interface ReelItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  isFiftySec?: boolean;
  ratio: string;
  src: string;
  poster: string;
}

export const REELS: ReelItem[] = [
  {
    id: "promo-v3",
    title: "Winter Camp, Final Master v3",
    subtitle: "50s vertical promo with bilingual Urdu captions and paced b-roll cutaways",
    duration: "50s",
    isFiftySec: true,
    ratio: "9:16",
    src: "/media/promo_v3.mp4",
    poster: "/media/posters/promo_v3.jpg",
  },
  {
    id: "example",
    title: "Mercy & Reflection, Motion Study",
    subtitle: "Split-screen motion graphics, Arabic typography, and clean narrative pacing",
    duration: "52s",
    ratio: "9:16",
    src: "/media/Example.mp4",
    poster: "/media/posters/Example.jpg",
  },
  {
    id: "promo-test30-v4",
    title: "Winter Camp, 30s Hook Cut v4",
    subtitle: "Tight 30-second social hook built for Instagram Reels and YouTube Shorts",
    duration: "30s",
    ratio: "9:16",
    src: "/media/promo_test30_v4.mp4",
    poster: "/media/posters/promo_test30_v4.jpg",
  },
  {
    id: "promo-v2",
    title: "Winter Camp, Director Cut v2",
    subtitle: "Alternate 50s visual cadence with Hadith quote card overlays",
    duration: "50s",
    isFiftySec: true,
    ratio: "9:16",
    src: "/media/promo_v2.mp4",
    poster: "/media/posters/promo_v2.jpg",
  },
  {
    id: "promo-v1",
    title: "Winter Camp, First Assembly v1",
    subtitle: "Initial 50s narrative cut and studio color foundation",
    duration: "50s",
    isFiftySec: true,
    ratio: "9:16",
    src: "/media/promo_v1.mp4",
    poster: "/media/posters/promo_v1.jpg",
  },
];

export const PIPELINE_STEPS = [
  {
    num: "01",
    title: "Tight hook and silence compression",
    time: "00:00 to 00:08",
    split: 50,
    body: "We open on the strongest line rather than a slow introduction, removing dead air and filler pauses so the opening three seconds hold mobile viewers.",
  },
  {
    num: "02",
    title: "Word-level Urdu, Arabic, and English captions",
    time: "00:08 to 00:24",
    split: 26,
    body: "Transcripts are aligned to word timestamps and styled with clean contrast, subtle emphasis, and readable safe zones so muted viewers follow every thought.",
  },
  {
    num: "03",
    title: "Visual b-roll cards and sound transitions",
    time: "00:24 to 00:40",
    split: 74,
    body: "Calm architectural frames, quote cards, and light audio risers reset attention every few seconds without flashy clutter or distracting effects.",
  },
  {
    num: "04",
    title: "Platform packaging and weekly scheduling",
    time: "00:40 to 00:50",
    split: 14,
    body: "Each piece ships with custom cover frames, written captions, and staggered release times across Instagram Reels, TikTok, YouTube Shorts, and Facebook.",
  },
];

export const SERVICES = [
  {
    name: "Short-form video production",
    desc: "Turn long recordings, lectures, podcasts, or phone clips into paced 30s and 50s vertical reels with clean color, crisp audio mastering, and dignified b-roll cutaways.",
    deliverables: [
      "12 to 20 edited reels per month",
      "Frame-accurate 1080x1920 delivery",
      "Custom cover frames and hooks",
    ],
  },
  {
    name: "Bilingual caption and motion design",
    desc: "Clean typography in English, Urdu, and Arabic script, synced to speech cadence and formatted for vertical safe margins without noisy templates.",
    deliverables: [
      "Word-synced subtitle files",
      "Custom quote and reference cards",
      "Consistent brand type system",
    ],
  },
  {
    name: "Multi-platform account management",
    desc: "Monthly content calendars, copywriting, hashtag structure, community reply workflows, and reliable publishing across Instagram, TikTok, YouTube Shorts, and Facebook.",
    deliverables: [
      "Weekly publishing cadence",
      "Cross-platform aspect checks",
      "Monthly retention review",
    ],
  },
];

export const VISUAL_FRAMES = [
  { src: "/media/mosque_faisal.jpg", alt: "Faisal Mosque at dusk", caption: "Faisal Mosque, dusk", code: "B-roll 01" },
  { src: "/media/mosque_night.jpg", alt: "Illuminated mosque arches", caption: "Interior arches", code: "B-roll 02" },
  { src: "/media/quran.jpg", alt: "Archival manuscript folio", caption: "Archival folio", code: "B-roll 03" },
  { src: "/media/islamabad.jpg", alt: "Margalla ridge overlooking Islamabad", caption: "Margalla horizon", code: "B-roll 04" },
];
