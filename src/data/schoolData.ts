export type PageRoute =
  | 'home'
  | 'about'
  | 'academics'
  | 'academics-level'
  | 'admissions';

export type AcademicStageKey = 'preprimary' | 'primary' | 'middle' | 'secondary';

export const IMAGES = {
  crest:
    'https://lh3.googleusercontent.com/aida/ALJJyrD0I9jRA3nXy6EiijtB1d4i7iB-o2UJwjjRxXSMA7RRIRqzNLwK6uluCl9sKRZlnBSG6jXOlPKCHWb6bgDAjJxO_wBuXCcELbe23DyTW__j8DpjUOjvZBovBWAeSaaYY-hRuujsvM5p6_8uwN_gmBoZxUOoy-EXdDGJpgnJQDKH65_v1c-0KVeL7yfc1SpAjP1rhTNIdIRxWpqTqTfiayUoMSRWX9FkzKsEzmyheiKqpans',
  heroCampus:
    'https://lh3.googleusercontent.com/aida/ALJJyrDNkGCH46uB6qrHcGWssHh9q4XKyckltBFTOpViBM4e1A69SwqhniMdEG93r_lPwwmShjfP9JhFa0Rzv5fZtVbNRJmx-J1VZ0_J043s7BKl1Eyx1yl8jL9Oq321-N0LdwUIu0uS2EaBwmoaar6wA3tVi28R1NWdrbOotpu_b_DqijHJUc3uhuTp2onv0MP1VamQ8QC2NGawMjy8P53nqzHfLxExoQE-G5OAc0lQpe8J6Pj2LGGF',
  lifeAssembly:
    'https://lh3.googleusercontent.com/aida/ALJJyrDEtQV2p08zfrDTWcGKjtyzjTVGH-LfllpSNuubOoj2ndMxLV9d2DMIAfZYsUNcnbOFuYZAd4h6gzn9ZqZ2zq3aoSTpHn8OLxioDHtuMsVyZVOLcXQ1AtrL8UKGMfQpJrBHoIlxcIFjkeKYp-ltupyCELcPz7F0cRLBiP8exP9HSgQZUrZOuqwhf-PsdO5dKwh7duqQacPZEeR1gSpfZFsQ-t38imsmqWy-M3j5R7Lha0CUTHcCBfDe',
  lifeClassroom:
    'https://lh3.googleusercontent.com/aida/ALJJyrCAva9OjgyeUlGxegLY590XmGlbbLBmk2E3HD629IUHpzCo2Vt60OTO8K3fWK9LEIDTDP3uzP-vQI3paNcHiHcjERTUAiGvW6mpeTYGyXRZFNkgqb6JYTywBgiLX-RpFkPoWch9gQgOq330099geAsdPcParsc1ZuonpRFaLWTKlJxxoyJeC5gFCeNqS_ckRhZL4pFpA5IaeK-Z39w1LFuvMmtxZL24v4UZeEKREahhE1uyxQYZizsePA',
  lifeLibrary:
    'https://lh3.googleusercontent.com/aida/ALJJyrAjDFliBJIai1GlPzWHgUwnxyzcN60cIMnld0r4b9ymsFB1jCNHv18IEO5YLOr2Ue9e0IJqhgbjOxqOUA4PXfwh0AuiwIbh42I5AJelkaq29Qvh038xJ78w3HlWOeVR1GzKoyAYTAJqtRqttDEEejoXTbvNacfGBebrRnV4hczbwIhpgeaxX3FVU2Fvr9C4ySS9Llvw1gQcQ-0tjsFIqffyzpR5nLc51c79FFaqYDeqNuU1fITXqw',
  lifeScience:
    'https://lh3.googleusercontent.com/aida/ALJJyrAAWJ_J061BTReWkYL2Q_Rj5X4zRAz_yd-mTF1K2huNMvV_l5JNpq5rkIqHNuB3_wAyQ64xasOiYMsJ_NPpSyq2kUaH4XXqypPRFPCil5THVLv_AMGB5wyqo4m6KWEpUEMrmTzrEqp8UU3HOA8kMspNCb4SqkG7lkQzVSX05BgMGjPYo8M3Tvgw5Afq1C_hlMvEKLfW0wYAvBcHsDQGj23NcNZ8rVy0b_kOa8w9UX0jdtmmcfPy',
  lifeArts:
    'https://lh3.googleusercontent.com/aida/ALJJyrBVVNlK1hGoXLJThMcXk3x451BIDXCFSad67q4jFtRfHEgU0Kf_2xwYXyQ9wXEnwdjlBxwqhQ72j1kCX1ERcf6Xy8s_np0l7mlu4Se-bMJnIuNmo5rTRxI3BQgyw5sEgrd9wGU4NcUuBRSSPXkkC5K-JM1o2juvhF10rffcEDlSjG9frK5uIwoWGw5pqx-91OwDXVWQ6KuHxB49pkcMQ2B498ptK5BGBjlBDJRMhq5GgLjNzg',
  lifeSports:
    'https://lh3.googleusercontent.com/aida/ALJJyrBrAubN_K_tbk1EaFpCptIK5UJChld1EHzUbSwYazEWvCimFT0vNQVKuh2DJvobYf6ucP2PVBEisGecJSrGq06s0E5YVKEU4s2ayAdnX9dN9Zcxx6-0ZBHM6HPlYW0ChQWBqQ13BNjr6Hf9f0MeN0Es6HYbl-ZY4Jc0NRTQgwcpooR9kE-6MwoRgblsY09BxF7wsDQhgpP85cjikRr1WUevCC9nSqn6nKJRaf4woKzqc4s_8XsZ',
  lifeGarden:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_hYYXYt-ltPE_czC6TIkeUDe7MoW2nNCIYYQMNmSfiBaLSPgZeaNaXEr_HPpEBtZACdOHhPeJbeUDviPzfgekESZMV_VDU30NfQvaua7Es6TJSBn_vd-IRjMdZyNUtGaFVLxkm3k72D7LFVn6-wcuHYYsn8XlqP5n32CM5HXrADPpzDppDcb0ia5Xlj2vSyht8yWweYczIvrPZK9Zzy1-vYf9NEWa2Bt_obaMTDj_ZLLApoE',
  lifeStudy:
    'https://lh3.googleusercontent.com/aida/ALJJyrChzIntaO0sWKCAEMq8T0UFkvbma6xMOeASV9eNnOzysaMmuY9h5y5cbE4yBgPi7M2yeNwTIFVEW_pq1BCArvXEctDlblLSG83BubfKwpeskZeirc73KHTcQTyGTKR8xVPFSIfbSzq8r0UrGOndSBxZwGeYyf7iOl7rMF5m7Gb05e51Xby9DJjhAWp35aiWgWIzPmgnuPcUb9dnU8roeQERfR1F84Sxkky901OvmGn6C6TJX_c',
  signatureYoga:
    'https://lh3.googleusercontent.com/aida/ALJJyrAng8JFjfj2dCkKQ-vYe5N2hEFowy6Cjbv2BKDlAhT1HCZoB_wZUKxRSPimPEeTYyJoWTQqTphof-cpx9d9fkaR-Mr2h26UEh7UgX4_YMo-B8kvGp22pamc2lvF1xGRiy_4t3_VnUpQ65KZ25n5czS0xutC_-MQt7HTNR9A76eevG8r_LC3g8wSbcaSYKYTwFUugLl6APInrRokhhJDePTp13PcV9ONDKeUSr5UDp6VEokgCl70yCn9yw',
  aboutHeroCampus:
    'https://lh3.googleusercontent.com/aida/ALJJyrAKb3JiVIEJmucoOs1Xx9ChyywwXYS6k6B9ZcdZf30xPIYHObdHYZ5E_id_Im9HV7SEgDDIkO27o5Z18gAoKj9scoPLzC5_LP-DjrPDLRoab7EHT8GDQuHHHl9xJIdbyNpvPQOhny7jcR-ZnGQLF3VTErxddRlG3L7ueYbB9rx-OueD1ZXe0BKxInNsa5kWNcxpVCpqeO2npoeY4JV3N1lQshPJnxXVtLrXrvFZyV11I1CUnvrR7AX6ykD-og',
  aboutVivekananda:
    'https://lh3.googleusercontent.com/aida/ALJJyrC7nsuNNktz6ma_x2Wri0zX3x9bqKSN-UsrPoMubJxRA5Mq8NAT-J9-VvkjSc4ZxClc4EtMURD5aJD66vpsDFSSIY_fOQH5_6F8gkNSBhD8sgO9UbHKFQtsu0bWQ_oECmulxUHdoCna7cflh51Pp0C97RFjf_655gKmHzwtX6d1yhqz_v7wm7u2k8K6O0VexKixe1AEOCxCc95eC77v5gkTmkcq41h__m1gF9NdRtxxJ7x8jAfb35J35TtRGw',
  aboutHeritage:
    'https://lh3.googleusercontent.com/aida/ALJJyrBZ2hZAsRTBLcrvEUln_iUmvOTQ4FHZQIuKav4Gmpgj06e33ifBKoVviHKoRoyQtPwU62QRVdFWd1ZO8DAponUfqqhwbx_bJb-yfGOh8kTnJPLDqCW7czMcZ4HK-fWmcqDnZugVB53xJ2IWlvLB96JiETzaHgbdoffaJ0museaPz7KQXPWi3n4cI9IsnYwszlkk7zBbSB6u0LsVWZuzSwPhzlvG1D-2-CbQ_FLW2iS27f92V3ZkQEJk',
  aboutPrincipal:
    'https://lh3.googleusercontent.com/aida/ALJJyrCy9bH1yTn5cbJXyHpbyNxI2J96Muyflwvc9g6ZpWHMHVukmyxAQic0rv5H8ei6qWUbo6PBrvvX6f0a6Ubvwmu1OWRk_T1gR_qqx0pKe7aDcI4Tt1jwJlweRtMfqhCQAq8aIOZSHieXuh1DEwXtTX2LtxVPWQHlXpcTtnBW3Bxgh-1jLmlWTRGxJIlmuWhE3P5FPudez84aaantzIU0D__ojRER2n-92ZiUOAJ6WsNpNo9w2jevcmffpek',
  academicsHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrDphRgjPMkUtzYGl8FJ2M8Jt5nJ3iI9AW6J6WfFAIDOJ2OFx4djQJyHHvG0zNGrX2Ny9rETBBnQNQge8YUZ0AAS0FmEgdl3gu1Kin6UTmouDOVl_vFll6p_-3Z236XtWPMax8yuMYfxRZu0nrMqJtyRFAYoiniyLxDnZWDb7lPLPfFvNuFbAfBRlj4wrTxmtlcb4_xVQWkWAgrBSBTb67GUFKjVwdszSsoUeOdQPQcH6xNVqBZ3Oj8c-A',
  academicsLevelHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrB4IQZdTGSOj31-kdC6KCEcr0uAOEEegN6KSWu3u1MEdel6aBT7-8u4mQXxO-Wi1-dgg1H9b6NBJC-AZ4YuiVGLHsCysHvMzaIngFCzQx_X3zB03kXUgMPFkJHEeq0MajFlkfY0uD1OVEvyd77aryi15t8_aytRz5q6VUsQl5p9HN7hFgQjh-QLRVjuzE_3_KqsYb8DKRuLoWVI5XXTOtj3tgaZCY2NtkZg0Z7kF1FE9lAHGCuTDV8NKg1U5CrZaA',
  admissionsHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrDeAe9KSeFPvgF9IwDbtPT2kcXNthFuKMIkSigOSjjKFiA_ADQB-u3u6EDwbNYGg3-HlHiohYu4xU8HpugSQ_1vUvHlqXg2DjEepPmHxPHTJmqrlW2OlDY59p6SuCG7hW1kDMcRCfdLcvlT_XMCY53DmmE1j2s-uW7B9Z4W8Nx2tVsERqp39eKYTNzQeHtYTQr-GmU3gfQzKrPP6Y6Lonzvp9fn6357FodV4wJzUTVVDHQdFlxEiY85azg',
} as const;

export const LIFE_AT_VSK_GALLERY = [
  {
    src: IMAGES.lifeAssembly,
    alt: 'Morning courtyard assembly at VSK',
    caption: 'Morning Assembly',
    detail: 'Twenty-five minutes of courtyard prayer, Sanskrit shlokas, and reflective storytelling before classes begin.',
  },
  {
    src: IMAGES.lifeClassroom,
    alt: 'Sunlit primary classroom with teacher and students',
    caption: 'Guided Classrooms',
    detail: 'Unhurried dialogue in 20:1 student-teacher cohorts across sunlit classrooms.',
  },
  {
    src: IMAGES.lifeLibrary,
    alt: 'Students reading quietly in the VSK library',
    caption: 'The Reading Room',
    detail: 'Curated Odia, English, and Sanskrit collections fostering quiet daily reading habits.',
  },
  {
    src: IMAGES.lifeScience,
    alt: 'Secondary students in the science laboratory',
    caption: 'Science Practicum',
    detail: 'Dedicated Physics, Chemistry, and Biology laboratories supporting BSE Odisha inquiry.',
  },
  {
    src: IMAGES.lifeArts,
    alt: 'Indian classical music practice with harmonium and tabla',
    caption: 'Music & Fine Arts',
    detail: 'Harmonium, tabla, choral recitation, and visual arts woven into weekly rhythm.',
  },
  {
    src: IMAGES.lifeSports,
    alt: 'Outdoor athletics on the Kuruda school playground',
    caption: 'Playground & Athletics',
    detail: 'Afternoons on our green Kuruda grounds for athletics, kho-kho, kabaddi, and team games.',
  },
  {
    src: IMAGES.lifeGarden,
    alt: 'Students caring for the campus herbal garden',
    caption: 'Campus Stewardship',
    detail: 'Daily seva tending the campus herbal and neem gardens across Bahanaga.',
  },
  {
    src: IMAGES.lifeStudy,
    alt: 'Notebooks and textbooks on a wooden desk',
    caption: 'Quiet Study',
    detail: 'Neat handwriting, structured revision notebooks, and disciplined personal reflection.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '“My son has grown not only in his Class IX mathematics and science, but in how calmly and respectfully he speaks to elders at home.”',
    author: 'Subhashree Mohanty',
    role: 'Parent, Class IX · Kuruda',
  },
  {
    quote:
      '“The morning yoga and small classroom cohorts gave our daughter confidence without ever feeling pressured. VSK feels like an extended family.”',
    author: 'Bikram Keshari Panda',
    role: 'Parent, Class V · Bahanaga',
  },
  {
    quote:
      '“Everything I value today—discipline, clear writing, and a habit of service—began in the courtyard of Vivekananda Shikya Kendra.”',
    author: 'Dr. Debasish Nayak',
    role: 'Alumnus, Batch of 2009 · Balasore',
  },
];

export const TIMELINE_MILESTONES = [
  {
    year: '1998',
    title: 'Foundation in Village Kuruda',
    description:
      'Established by local educators and community trustees with Nursery and Primary classes under the shade of courtyard neem trees.',
  },
  {
    year: '2004',
    title: 'Middle School Wing Opened',
    description:
      'Added Classes VI to VIII along with our first dedicated reading room and morning yoga assembly programme.',
  },
  {
    year: '2010',
    title: 'BSE Odisha High School Recognition',
    description:
      'Inaugurated Classes IX and X; our maiden matriculation cohort achieved a 100% pass rate.',
  },
  {
    year: '2017',
    title: 'Science & Computer Laboratories',
    description:
      'Completed the two-storey academic block housing Physics, Chemistry, Biology, and Computer Science labs.',
  },
  {
    year: '2026',
    title: '28 Years of Holistic Education',
    description:
      'Serving over 640 students from Kuruda, Bahanaga, Soro, and neighbouring villages with 32 dedicated teachers.',
  },
];

export const CORE_VALUES = [
  {
    index: '01 · Discipline',
    title: 'Self-mastery over compulsion',
    description:
      'Punctuality, neatness, and attentive listening practiced calmly every morning so students govern themselves with pride.',
  },
  {
    index: '02 · Service',
    title: 'Seva as daily habit',
    description:
      'Caring for the campus garden, assisting younger peers, and participating in community cleanliness and relief drives in Bahanaga.',
  },
  {
    index: '03 · Self-Confidence',
    title: 'Fearless expression',
    description:
      'Guided elocution, morning assembly speaking, and supportive mentorship that help every child find their voice.',
  },
  {
    index: '04 · Curiosity',
    title: 'Asking why, not just what',
    description:
      'Hands-on science observation, library reading hours, and open classroom dialogue that reward genuine questions.',
  },
  {
    index: '05 · Respect',
    title: 'Reverence for all',
    description:
      'Gratitude toward parents, teachers, elders, and the natural environment of Odisha.',
  },
];

export const MANAGING_COMMITTEE = [
  {
    role: 'President · Vivekananda Educational Trust',
    name: 'Sri Harekrushna Jena',
    note: 'Retired Headmaster & Founding Trustee, Kuruda',
  },
  {
    role: 'Secretary & Correspondent',
    name: 'Sri Pravat Kumar Rout',
    note: 'Community Advocate & Campus Infrastructure Lead',
  },
  {
    role: 'Academic Advisor',
    name: 'Dr. Niranjan Behera',
    note: 'Former Reader in Physics, Balasore',
  },
];

export const ACHIEVEMENTS = [
  {
    kicker: 'Board Results',
    title: '98.4% BSE Pass Rate',
    body: 'Consistent first-division distinctions in Class X HSC examinations across the last decade.',
  },
  {
    kicker: 'State Honours',
    title: 'District Yoga & Kho-Kho',
    body: 'Multiple Balasore district-level podiums in youth yoga, athletics, and traditional team sports.',
  },
  {
    kicker: 'Science & Debate',
    title: 'Block Science Exhibition',
    body: 'First-place honours in Bahanaga Block Science & Environmental Innovation Fairs (2023, 2025).',
  },
  {
    kicker: 'Alumni Network',
    title: '1,800+ Graduates',
    body: 'Former students serving today as doctors, teachers, engineers, and civil servants across Odisha.',
  },
];

export interface AcademicStageData {
  key: AcademicStageKey;
  label: string;
  titlePrefix: string;
  titleEmphasis: string;
  sub: string;
  heading: string;
  body: string;
  subjects: string[];
  schedule: { time: string; activity: string }[];
  moments: { src: string; alt: string }[];
}

export const ACADEMIC_STAGES: Record<AcademicStageKey, AcademicStageData> = {
  preprimary: {
    key: 'preprimary',
    label: 'Pre-Primary',
    titlePrefix: 'Pre-Primary — Years of ',
    titleEmphasis: 'wonder',
    sub: 'Nursery, LKG, and UKG gently nurture curiosity, joyful speech, and social confidence.',
    heading: 'Playful rhythm and sensory discovery',
    body: 'In our sunlit Pre-Primary wing, children learn through songs, clay modelling, Odia and English picture stories, and outdoor garden walks without heavy homework.',
    subjects: [
      'Odia & English Phonics',
      'Counting & Number Play',
      'Nature & Story Circle',
      'Clay, Drawing & Music',
      'Morning Yoga Stretches',
      'Social & Self-Care Habits',
    ],
    schedule: [
      { time: '07:45 – 08:10 AM', activity: 'Welcome Circle, Songs & Gentle Yoga Stretches' },
      { time: '08:10 – 09:45 AM', activity: 'Phonics, Picture Stories & Counting Play' },
      { time: '09:45 – 10:15 AM', activity: 'Mid-Morning Tiffin & Courtyard Free Play' },
      { time: '10:15 – 11:30 AM', activity: 'Clay Modelling, Drawing & Herbal Garden Walk' },
      { time: '11:30 – 12:15 PM', activity: 'Music, Rhymes & Calm Dismissal' },
    ],
    moments: [
      { src: IMAGES.lifeClassroom, alt: 'Pre-Primary guided classroom activity' },
      { src: IMAGES.lifeGarden, alt: 'Young learners exploring the campus garden' },
      { src: IMAGES.lifeArts, alt: 'Rhythm and music circle' },
    ],
  },
  primary: {
    key: 'primary',
    label: 'Primary (I–V)',
    titlePrefix: 'Primary — Years of ',
    titleEmphasis: 'foundation',
    sub: 'Classes I to V establish fluency in reading, writing, arithmetic, and environmental care.',
    heading: 'Building steady reading and number habits',
    body: 'Primary classrooms emphasize clear handwriting, daily reading aloud, mental arithmetic, and curiosity about plants, seasons, and life in coastal Odisha.',
    subjects: [
      'Odia Language & Reading',
      'English Grammar & Story',
      'Primary Mathematics',
      'Environmental Studies (EVS)',
      'Hindi Introduction (IV–V)',
      'Arts, Craft & Games',
    ],
    schedule: [
      { time: '07:30 – 07:55 AM', activity: 'Morning Courtyard Assembly, Shlokas & Yoga' },
      { time: '08:00 – 10:15 AM', activity: 'Odia, English Reading & Primary Mathematics' },
      { time: '10:15 – 10:45 AM', activity: 'Mid-Morning Tiffin & Courtyard Rest' },
      { time: '10:45 – 12:30 PM', activity: 'Environmental Studies & Library Story Hour' },
      { time: '12:30 – 01:30 PM', activity: 'Handwriting, Arts & Playground Games' },
    ],
    moments: [
      { src: IMAGES.lifeLibrary, alt: 'Primary students reading in the reading room' },
      { src: IMAGES.lifeClassroom, alt: 'Teacher guiding Primary students' },
      { src: IMAGES.lifeSports, alt: 'Afternoon games on the Kuruda playground' },
    ],
  },
  middle: {
    key: 'middle',
    label: 'Middle (VI–VIII)',
    titlePrefix: 'Middle School — Years of ',
    titleEmphasis: 'discovery',
    sub: 'Classes VI to VIII build disciplined scientific reasoning, independent writing, and classical language roots.',
    heading: 'Bridging curiosity and structured scholarship',
    body: 'In Classes VI through VIII, students transition from general environmental studies into distinct disciplines. Teachers guide learners to frame hypotheses in our science lab, debate historical events with evidence, and write clearly in both Odia and English.',
    subjects: [
      'Odia Literature & Grammar',
      'English Reading & Composition',
      'Mathematics (Arithmetic & Geometry)',
      'General Science (Physics, Chem, Bio)',
      'History, Civics & Geography',
      'Sanskrit & Computer Basics',
    ],
    schedule: [
      { time: '07:30 – 07:55 AM', activity: 'Morning Courtyard Assembly, Shlokas & Yoga' },
      { time: '08:00 – 10:30 AM', activity: 'Core Academic Blocks (Mathematics & Languages)' },
      { time: '10:30 – 11:00 AM', activity: 'Mid-Morning Tiffin & Courtyard Rest' },
      { time: '11:00 – 01:15 PM', activity: 'Sciences, Social Studies & Library Practicum' },
      { time: '01:15 – 02:00 PM', activity: 'Arts, Clubs & Playground Games' },
    ],
    moments: [
      { src: IMAGES.lifeLibrary, alt: 'Students reading in the library' },
      { src: IMAGES.lifeScience, alt: 'Science laboratory session' },
      { src: IMAGES.lifeArts, alt: 'Music and fine arts practice' },
    ],
  },
  secondary: {
    key: 'secondary',
    label: 'Secondary (IX–X)',
    titlePrefix: 'Secondary — Years of ',
    titleEmphasis: 'mastery',
    sub: 'Classes IX and X prepare students for BSE Odisha HSC examinations with calm confidence.',
    heading: 'Focused board preparation with character',
    body: 'Secondary students receive structured syllabus pacing, weekly laboratory practicums, past-paper workshops, and personal faculty mentorship leading up to the BSE Odisha Matriculation examination.',
    subjects: [
      'First Language Odia',
      'Second Language English',
      'Third Language Sanskrit / Hindi',
      'Mathematics (Algebra & Geometry)',
      'Physical & Life Sciences',
      'History, Geography & Civics',
    ],
    schedule: [
      { time: '07:30 – 07:55 AM', activity: 'Morning Courtyard Assembly, Pranayama & Reflection' },
      { time: '08:00 – 10:30 AM', activity: 'Mathematics & Physical Science Problem Workshops' },
      { time: '10:30 – 11:00 AM', activity: 'Mid-Morning Tiffin & Courtyard Rest' },
      { time: '11:00 – 01:15 PM', activity: 'Languages, Life Science Lab & Social Studies' },
      { time: '01:15 – 02:00 PM', activity: 'Board Mentorship, Athletics & Quiet Study' },
    ],
    moments: [
      { src: IMAGES.lifeStudy, alt: 'Secondary board study notebooks and textbooks' },
      { src: IMAGES.lifeScience, alt: 'Secondary science laboratory practicum' },
      { src: IMAGES.lifeAssembly, alt: 'Morning assembly discipline' },
    ],
  },
};

export const ADMISSIONS_FAQS = [
  {
    q: 'What is the medium of instruction at VSK?',
    a: 'We follow the BSE Odisha curriculum with strong bilingual fluency in Odia and English, ensuring students are confident in both state board examinations and wider academic communication.',
  },
  {
    q: 'Is school transport available from nearby villages?',
    a: 'Yes. School vans and buses operate along Bahanaga, Gopalpur, Soro road, and neighbouring gram panchayats with trained attendants on every route.',
  },
  {
    q: 'How can I view the 2026–27 fee structure?',
    a: 'Fees vary by class stage. Click “Fees” in the top navigation bar to request the detailed class-wise schedule directly from our Kuruda office.',
  },
  {
    q: 'Is there an entrance test for Pre-Primary or Primary?',
    a: 'No. For Nursery through Class I, we hold a gentle, informal conversation with the child and parents. For Classes II–IX, a brief readiness check helps us place the student appropriately.',
  },
];

export const SCHOOL_NEWS_CIRCULARS = [
  {
    date: '15 January 2026',
    category: 'Admissions',
    title: '2026–27 Registration Forms Open (Nursery to Class IX)',
    summary:
      'Registration booklets and campus visit slots are available from the Kuruda school office Monday through Saturday, 8:00 AM – 1:30 PM.',
  },
  {
    date: '12 January 2026',
    category: 'Observance',
    title: 'National Youth Day — Swami Vivekananda Jayanti',
    summary:
      'Morning courtyard assembly, inter-house elocution in Odia and English, and community seva drive across Kuruda and Bahanaga.',
  },
  {
    date: '08 February 2026',
    category: 'Academics',
    title: 'Annual Science & Environmental Exhibition',
    summary:
      'Middle and Secondary cohorts present working water-conservation and coastal ecology models in the Academic Block courtyard.',
  },
  {
    date: '02 April 2026',
    category: 'Calendar',
    title: 'Commencement of the 2026–27 Academic Session',
    summary:
      'Morning prayer and orientation welcome for new and returning students across all wings from Nursery to Class X.',
  },
];
