/** Everything an editor is likely to change lives in this file. */
export const site = {
  name: "Move to Impact",
  url: "https://www.movetoimpact.org",
  tagline: "Building tomorrow, today.",
  instagram: { handle: "@movetoimpactt", url: "https://www.instagram.com/movetoimpactt/" },
  youtube: { handle: "@MoveToImpact", url: "https://www.youtube.com/@MoveToImpact" },
  phones: [
    { label: "0705 698 1398", tel: "+2347056981398" },
    { label: "0813 910 0549", tel: "+2348139100549" },
  ],
  whatsapp: "2347056981398", // 0705 698 1398
  email: "MovetoImpactt@gmail.com",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/story/", label: "Our story" },
  { href: "/work/", label: "What we do" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/ten/", label: "MTI @ 10" },
  { href: "/get-involved/", label: "Get involved" },
];

export type Edition = {
  n: number;
  year: string;
  when: string;
  place: string;
  title: string;
  short: string;
  body: string[];
  facts?: string[];
  image?: { src: string; alt: string; pos?: string };
  /** What happened on the day, with a row of photos from the gallery. */
  day?: { text: string; photos: string[]; album: string; label: string };
};

export const editions: Edition[] = [
  {
    n: 1, year: "2018", when: "April 2018", place: "Ajegunle, Lagos", title: "Dreams from the Slum",
    short: "We found a community’s page on social media and went to meet them, with school materials, clothing and hope.",
    body: [
      "Our journey began with a social media page. Through our online engagement, the team discovered the Ajegunle community, which inspired us to move beyond the digital space and experience the community firsthand.",
      "We visited the community with educational materials and clothing, seeking to support the children and create an opportunity to make a difference in their lives. The project, themed “Dreams from the Slum,” was our first step towards turning our desire to make an impact into meaningful action. It marked the beginning of a journey driven by the belief that every child deserves an opportunity to dream, grow and become more, regardless of their circumstances.",
    ],
    image: { src: "/images/supplies.webp", alt: "Cartons and bags of supplies stacked behind a van" },
  },
  {
    n: 2, year: "2019", when: "April 2019", place: "Ajegunle, Lagos", title: "We went back",
    short: "Same community, on purpose. A bigger team, and more to share.",
    body: [
      "A year after our first visit, we returned to the same community, and this time, it was intentional. We came with a bigger team, more educational materials, clothing and an even stronger commitment to making a difference.",
      "It was more than a return visit; it was a reminder that our commitment to the community did not end with our first intervention. We were only getting started.",
    ],
    image: { src: "/images/story/2019-1400.webp", alt: "A volunteer talks with children gathered in the Ajegunle community", pos: "45% 45%" },
  },
  {
    n: 3, year: "2020", when: "2020", place: "Ajegunle, Lagos", title: "Impact, even through a pandemic",
    short: "While much of the world stopped, a small team took precautions and returned.",
    body: [
      "When the COVID-19 pandemic disrupted lives and brought many initiatives to a standstill, we refused to let the circumstances end our commitment. With the necessary precautions in place, we returned to the same community, determined to bring hope and support during an especially difficult period.",
      "We may have been small in size and resources, but we understood that even the smallest act of kindness could make a meaningful difference.",
    ],
    image: { src: "/images/story/2020-1400.webp", alt: "Children in face masks stand with the team beneath a mural that reads The main hope of a nation lies in the proper education", pos: "50% 45%" },
  },
  {
    n: 4, year: "2021", when: "2021", place: "Ajegunle, Lagos", title: "Our first career talk",
    short: "Pens, notebooks and flasks, and a conversation about what comes after school.",
    body: ["We returned with pens, notebooks and flasks, alongside our first career talk, helping students explore possibilities beyond the classroom and begin to envision life after school."],
    image: { src: "/images/story/2021-1400.webp", alt: "Volunteers and young people gather together in an Ajegunle street", pos: "50% 50%" },
  },
  {
    n: 5, year: "2022", when: "2022", place: "Lagos", title: "Young mothers, too",
    short: "We widened the circle to women whose education had stopped for want of funding or encouragement.",
    body: [
      "For our fifth edition, we expanded our reach beyond school children to include young mothers.",
      "We supported women whose educational aspirations had been interrupted by financial challenges or limited opportunities, while also providing support to help them care for themselves and their children.",
    ],
    image: { src: "/images/story/2022-1400.webp", alt: "The team in Move to Impact shirts with young people and mothers in a narrow street", pos: "40% 50%" },
  },
  {
    n: 6, year: "2023", when: "16 March 2023", place: "Obanikoro, Lagos", title: "Developing Your Talent",
    short: "A whole school for a whole day. Seven scholarships, and our first spelling bee, debate and spoken word stage.",
    body: [
      "We partnered with a high school in Obanikoro to nurture students’ potential through scholarships, educational materials, facility support, and spelling bee, debate and spoken word competitions.",
      "The initiative also featured ₦540,000 in educational scholarship prizes, creating opportunities for students to learn, grow and showcase their talents.",
    ],
    facts: ["7 educational scholarships", "₦540,000 in prizes"],
    image: { src: "/images/speaker.webp", alt: "A student speaks into a microphone on the sixth edition stage", pos: "40% 50%" },
  },
  {
    n: 7, year: "2024", when: "April 2024", place: "Lagos", title: "The landmark edition",
    short: "Academics in one room, soap making, juice making and tie-dye in the next.",
    body: [
      "Our seventh edition, themed Your Dreams Are Valid, took place at Surulere Girls Secondary School on 30 April 2024. Beyond academics, students participated in hands-on workshops in soap making, juice making and tie-dye, alongside spelling bee, debate and mathematics competitions.",
      "We awarded 7 educational scholarships worth ₦810,000 in prizes and donated a public address system to the school, leaving behind both opportunities and lasting value.",
    ],
    facts: ["7 educational scholarships", "₦810,000 in prizes", "1 public address system"],
    image: { src: "/images/story/2024-1400.webp", alt: "Students in green uniforms hold up their certificates on stage", pos: "50% 55%" },
    day: {
      text: "Between the workshops and the competitions, students sat with the team in small groups.",
      photos: ["e7-a1", "e7-a0", "e7-a3"], album: "seventh", label: "See the 7th edition photos",
    },
  },
  {
    n: 8, year: "2025", when: "May 2025", place: "Surulere, Lagos", title: "Ten schools, one final",
    short: "We grew from one school to ten, with the final held at Surulere Girls Secondary School.",
    body: [
      "Our breakout year saw us expand to ten secondary schools, culminating in a grand finale at Surulere Girls Secondary School on 7 May 2025, themed Be The Change.",
      "With sessions led by creative industry professionals, spelling bee, debate and mathematics competitions, and a dance contest in partnership with Beat and Feet, the edition awarded ₦1,350,000 in prizes, alongside plaques and recognition for outstanding students.",
    ],
    facts: ["₦1,350,000 in prizes"],
    image: { src: "/images/gift-1400.webp", alt: "The spelling bee winner holds her plaque and gift with her teachers, behind a ₦250,000 Move to Impact prize cheque", pos: "45% 60%" },
    day: {
      text: "On the day, finalists sat on stage with their school numbers, guest speakers held a panel, and the winners went home with prize cheques.",
      photos: ["e8-029", "e8-a2", "e8-a6"], album: "eighth", label: "See the 8th edition photos",
    },
  },
  {
    n: 9, year: "2026", when: "May 2026", place: "Ibadan", title: "Building Tomorrow, Today",
    short: "Jericho High School, Ibadan: seven scholarships, materials for 200 students and a year of staying in touch.",
    body: [
      "Our ninth edition took place at Jericho High School, Ibadan, on 15 May 2026, bringing together students for mathematics, spelling and debate competitions, alongside interactive learning sessions led by the Onakwe Educational Foundation.",
      "The initiative supported 200 students with learning materials, awarded 7 educational scholarships worth ₦1,050,000 in prizes, and renovated 5 classroom boards, reinforcing our commitment to creating lasting educational impact.",
    ],
    facts: ["7 educational scholarships", "200 students", "5 classroom boards", "₦1,050,000 in prizes"],
    image: { src: "/images/story/2026-1400.webp", alt: "A volunteer hands out gift bags to students under a canopy", pos: "62% 50%" },
    day: {
      text: "We set up tents and a stage on the field at Jericho. Students broke into small groups for sessions under the canopies, and went home with gift bags.",
      photos: ["e9-095", "e9-103", "e9-167"], album: "ninth", label: "See the 9th edition photos",
    },
  },
];

export const tenth = {
  n: 10, year: "10", when: "Next", title: "The tenth edition",
  short: "This place in the circle is still open. It belongs to whoever helps us make it happen.",
};

export const christmas = [
  { when: "21 December 2023", figure: "5", unit: "new mothers", text: "In Araromi, Ajegunle, we gave five new mothers baskets of diapers, wipes and baby clothes. Many others received cash gifts. One woman told us she had always watched other people being surprised like this. It was her first time." },
  { when: "30 December 2024", figure: "25+", unit: "vehicles fuelled", text: "We stood at an MRS filling station and bought fuel for the motorists who happened to drive in." },
  { when: "23 December 2025", figure: "70+", unit: "people given gas", text: "We did it again at a gas station, paying for the people who came in that day." },
];

/** Running totals for the impact band. Update them as they grow. */
export const impact = [
  { figure: 9, suffix: "", unit: "editions", note: "Every year since 2018" },
  { figure: 30, suffix: "+", unit: "scholarships", note: "Since 2023" },
  { figure: 10, suffix: "+", unit: "mothers supported", note: "Since 2023" },
  { figure: 10, suffix: "+", unit: "family Christmas boxes", note: "Delivered each December" },
];

export const founder = {
  name: "Oyebanjo Ayomidipupo",
  role: "Founder and Convener",
  image: { src: "/images/founder-928.webp", small: "/images/founder-640.webp", alt: "Oyebanjo Ayomidipupo, smiling, in a white embroidered kaftan" },
  intro: "Oyebanjo Ayomidipupo is a visionary leader, marketing and brand strategist, youth development advocate, and community builder committed to empowering young people, developing talent, and creating meaningful social impact.",
  bio: [
    "He is the Convener of Move to Impact and The Agenda, platforms focused on youth development, leadership, collaboration, talent discovery, and creative excellence. Through these initiatives, he creates opportunities for young people to learn, connect, express themselves, and grow.",
    "A graduate of the University of Lagos and a Master’s degree holder, Ayomidipupo has built experience across marketing, brands and communications, as well as talent development, business development, entertainment consulting, and event management.",
    "His professional work involves developing and executing marketing and brand strategies, strengthening communications, and helping organisations connect meaningfully with their audiences. Beyond his professional career, he is passionate about mentorship, education, leadership development, and building communities that create opportunities for young people.",
    "Through his work and initiatives, Ayomidipupo continues to build people, nurture talent, foster collaboration, and drive meaningful and lasting social impact.",
  ],
};

export const programmes = [
  { title: "Scholarships", text: "Supporting students with academic bills to keep them in school. Over 30 students supported since 2023 and counting.", image: { src: "/images/judge.webp", alt: "A student writes at a table while volunteers look on" } },
  { title: "Competitions", text: "Spelling, debate, maths and essay competitions that celebrate talent, reward excellence and give every participant a voice.", image: { src: "/images/spelling.webp", alt: "A student bends over his answer sheet while classmates wait behind him" } },
  { title: "Teaching and learning", text: "Career talks, expert sessions and practical workshops that equip students with knowledge and valuable, income-generating skills.", image: { src: "/images/teaching-1400.webp", alt: "A volunteer in a Move to Impact shirt talks with students in green uniforms" } },
  { title: "Donations", text: "Books, notebooks, writing pads, bookmarks and clothing, provided directly to students who need them.", image: { src: "/images/bags-800.webp", alt: "Yellow Move to Impact gift bags lined up and ready to hand out" } },
  { title: "School projects", text: "Providing lasting school improvements, including public address systems, classroom boards and essential facilities.", image: { src: "/images/school-project-1400.webp", alt: "The team on stage presents a donation to the school", pos: "85% 50%" } },
];

/** Total prize money given out each year, shared among the winners. */
export const prizes = [
  { year: "2023", amount: 540000 },
  { year: "2024", amount: 810000 },
  { year: "2025", amount: 1350000 },
  { year: "2026", amount: 1050000 },
];

/** What a gift supports. `kit` is the gift that covers one child; the scholarship figure comes from the ninth edition budget. */
export const costs = { kit: 10000, kitTarget: 200, scholarship: 250000, scholarshipTarget: 6, project: 500000 };

export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");

/** Move to Impact @ 10: the 2027 anniversary plan. */
export const anniversary = {
  title: "10 years. 10 states. One mission.",
  theme: "A decade of impact, a future of possibilities.",
  period: "February to October 2027",
  /** One secondary school in each. `state` matches a name in nigeria.ts; `pin` is the town, in map units. */
  locations: [
    { n: 1, state: "FCT Abuja", label: "Abuja", place: "Federal Capital Territory", major: true, pin: [392.6, 406.3] },
    { n: 2, state: "Niger", label: "Niger", place: "Niger State", major: false },
    { n: 3, state: "Nasarawa", label: "Nasarawa", place: "Nasarawa State", major: false },
    { n: 4, state: "Rivers", label: "Port Harcourt", place: "Rivers State", major: true, pin: [363.5, 766.2] },
    { n: 5, state: "Bayelsa", label: "Bayelsa", place: "Bayelsa State", major: false },
    { n: 6, state: "Akwa Ibom", label: "Akwa Ibom", place: "Akwa Ibom State", major: false },
    { n: 7, state: "Osun", label: "Osun", place: "Osun State", major: true },
    { n: 8, state: "Lagos", label: "Lagos", place: "Lagos State", major: false },
    { n: 9, state: "Ekiti", label: "Ekiti", place: "Ekiti State", major: false },
    { n: 10, state: "Ondo", label: "Ondo", place: "Ondo State", major: false },
  ] as { n: number; state: string; label: string; place: string; major: boolean; pin?: [number, number] }[],
  /** Where our first nine years took us. */
  past: ["Lagos", "Oyo", "Ogun"],
  shoesPerSchool: 100,
  shoePrice: 10000,
  prizes: {
    major: [
      { title: "Spelling bee", places: [200000, 100000, 50000] },
      { title: "Mathematics", places: [200000, 100000, 50000] },
      { title: "Essay", places: [200000] },
    ],
    other: { title: "Essay", places: [200000] },
  },
  budget: [
    { label: "1,000 pairs of school shoes and sandals", note: "₦10,000 a pair", amount: 10000000 },
    { label: "Essay prizes", note: "10 locations", amount: 2000000 },
    { label: "Spelling bee prizes", note: "3 locations", amount: 1050000 },
    { label: "Mathematics prizes", note: "3 locations", amount: 1050000 },
  ],
  phases: ["Planning", "Fundraising", "Choosing the schools", "Building partnerships", "Ten school visits", "Documenting it all"],
};

/** The UN Sustainable Development Goals our work contributes to, in order of how central they are. Colours are the official SDG colours. */
export const sdgs = [
  { n: 4, title: "Quality Education", colour: "#C5192D", text: "Everything we do starts here. Scholarships, learning materials, academic competitions, career talks and practical skills, so students stay in school and aim higher." },
  { n: 1, title: "No Poverty", colour: "#E5243B", text: "We pay school bills and support young mothers and families, so a lack of money does not end a child’s education." },
  { n: 5, title: "Gender Equality", colour: "#FF3A21", text: "We work in girls’ schools and with young mothers whose education stopped too early." },
  { n: 10, title: "Reduced Inequalities", colour: "#DD1367", text: "We go to the communities society too often overlooked, and we keep going back." },
  { n: 17, title: "Partnerships for the Goals", colour: "#19486A", text: "Schools, sponsors, foundations and volunteers work together on every edition." },
];

/** The video testimonial on the home and story pages. */
export const testimonial = {
  id: "Vmp5oVFezew",
  title: "Move to Impact testimonial, December 2023",
  when: "December 2023",
  quote: "God bless you, for this token.",
  poster: "/images/testimonial-2024.webp",
  posterSmall: "/images/testimonial-2024-800.webp",
};

/** Partners, shown as logos. A `cover` logo fills its card, because its background is part of the brand. */
export const partners: { name: string; logo: string; cover?: boolean }[] = [
  { name: "Onkawe Education Foundation", logo: "/images/partners/onkawe.webp" },
  { name: "Zaimak Prints & Gifts", logo: "/images/partners/zaimak.webp" },
  { name: "FZ Travel & Tours", logo: "/images/partners/fz-travel.webp", cover: true },
  { name: "Pawnshop by Bluradish", logo: "/images/partners/pawnshop.webp" },
  { name: "Busayo Ademuyiwa Foundation", logo: "/images/partners/baf.webp" },
  { name: "D’Lola’s Drink", logo: "/images/partners/dlolas.webp" },
  { name: "Zéra", logo: "/images/partners/zera.webp", cover: true },
  { name: "Bolu’s Place Foundation", logo: "/images/partners/bolus-place.webp" },
  { name: "iPoint Gadgets", logo: "/images/partners/ipoint.webp" },
  { name: "Mawena", logo: "/images/partners/mawena.webp" },
];
