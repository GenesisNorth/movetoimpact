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
      "Our first project began with a social media page. The team came across the Ajegunle community online, then went there in person.",
      "We brought educational materials and clothing. The theme was Dreams from the Slum.",
    ],
    image: { src: "/images/supplies.webp", alt: "Cartons and bags of supplies stacked behind a van" },
  },
  {
    n: 2, year: "2019", when: "April 2019", place: "Ajegunle, Lagos", title: "We went back",
    short: "Same community, on purpose. A bigger team, and more to share.",
    body: ["A year later we returned to the same community, and we did it on purpose. This time we came with a bigger team and more materials to share."],
    image: { src: "/images/story/2019-1400.webp", alt: "A volunteer talks with children gathered in the Ajegunle community", pos: "45% 45%" },
  },
  {
    n: 3, year: "2020", when: "2020", place: "Ajegunle, Lagos", title: "Through the pandemic",
    short: "While much of the world stopped, a small team took precautions and returned.",
    body: ["COVID-19 halted many initiatives. We took precautions and returned to the same community to offer hope in a hard year, small as we were."],
    image: { src: "/images/story/2020-1400.webp", alt: "Children in face masks stand with the team beneath a mural that reads The main hope of a nation lies in the proper education", pos: "50% 45%" },
  },
  {
    n: 4, year: "2021", when: "2021", place: "Ajegunle, Lagos", title: "The first career talk",
    short: "Pens, notebooks and flasks, and a conversation about what comes after school.",
    body: ["We returned with pens, notebooks and flasks. We also held a career talk, so students could picture what comes after school."],
    image: { src: "/images/story/2021-1400.webp", alt: "Volunteers and young people gather together in an Ajegunle street", pos: "50% 50%" },
  },
  {
    n: 5, year: "2022", when: "2022", place: "Lagos", title: "Young mothers, too",
    short: "We widened the circle to women whose education had stopped for want of funding or encouragement.",
    body: [
      "For our fifth edition we celebrated in grand style, and widened the circle.",
      "Alongside the school children we focused on young mothers: women who would have gone further in their education but lacked the motivation or the funding, and who needed help to provide for themselves and their children.",
    ],
    image: { src: "/images/story/2022-1400.webp", alt: "The team in Move to Impact shirts with young people and mothers in a narrow street", pos: "40% 50%" },
  },
  {
    n: 6, year: "2023", when: "16 March 2023", place: "Obanikoro, Lagos", title: "Developing Your Talent",
    short: "A whole school for a whole day. Five scholarships, and our first spelling bee, debate and spoken word stage.",
    body: [
      "We chose one high school in Obanikoro and worked with all of it, on the theme Developing Your Talent.",
      "Together with the school we funded scholarships, donated educational materials and extra facilities, and hosted a spelling bee, a debate and a spoken word event. Every participant went home with a certificate.",
    ],
    facts: ["5 scholarships", "₦540,000 in prizes"],
    image: { src: "/images/speaker.webp", alt: "A student speaks into a microphone on the sixth edition stage", pos: "40% 50%" },
  },
  {
    n: 7, year: "2024", when: "April 2024", place: "Lagos", title: "The landmark edition",
    short: "Academics in one room, soap making, juice making and tie-dye in the next.",
    body: [
      "The seventh edition went beyond academics. Professionals taught students soap making, juice making and tie-dye, and a creative segment invited anyone with a talent to show it on the spot.",
      "There was a spelling bee, a debate and a mathematics competition. We funded three scholarships and left the school with a public address system of its own.",
    ],
    facts: ["3 scholarships", "₦810,000 in prizes", "1 public address system"],
    image: { src: "/images/story/2024-1400.webp", alt: "Students in green uniforms hold up their certificates on stage", pos: "50% 55%" },
    day: {
      text: "The day was 30 April 2024 at Surulere Girls Secondary School, under the theme Your Dreams Are Valid. Students sat with the team in small groups, and learnt practical skills in hands-on workshops.",
      photos: ["e7-a1", "e7-a0", "e7-a3"], album: "seventh", label: "See the 7th edition photos",
    },
  },
  {
    n: 8, year: "2025", when: "May 2025", place: "Surulere, Lagos", title: "Ten schools, one final",
    short: "We grew from one school to ten, with the final held at Surulere Girls Secondary School.",
    body: [
      "Our breakout year. We expanded to ten secondary schools and held the final at Surulere Girls Secondary School.",
      "Speakers from the creative industries led the sessions. Winners of the spelling bee, debate and mathematics competitions took home cash prizes and plaques, and we partnered with Beat and Feet on a dance contest.",
    ],
    facts: ["10 schools", "₦1,350,000 in prizes"],
    image: { src: "/images/gift-1400.webp", alt: "The spelling bee winner holds her plaque and gift with her teachers, behind a ₦250,000 Move to Impact prize cheque", pos: "45% 60%" },
    day: {
      text: "The final was on 7 May 2025, under the theme Be The Change. Finalists sat on stage with their school numbers, guest speakers held a panel, and the winners went home with prize cheques and plaques.",
      photos: ["e8-029", "e8-a2", "e8-a6"], album: "eighth", label: "See the 8th edition photos",
    },
  },
  {
    n: 9, year: "2026", when: "2026", place: "Ibadan", title: "Building Tomorrow, Today",
    short: "Jericho High School, Ibadan: six scholarships, materials for 200 students and a year of staying in touch.",
    body: [
      "The ninth edition was planned around Jericho High School in Ibadan, with panel sessions led by the Onakwe Educational Foundation.",
      "The goals: scholarships for six students, learning materials for 200, three academic competitions, five renovated classroom whiteboards, and contact with the school for a full year afterwards.",
    ],
    facts: ["6 scholarships", "200 students", "5 classroom boards", "₦1,050,000 in prizes"],
    image: { src: "/images/story/2026-1400.webp", alt: "A volunteer hands out gift bags to students under a canopy", pos: "62% 50%" },
    day: {
      text: "On 15 May 2026 we set up tents and a stage on the field at Jericho. Students competed in mathematics, spelling and debate, broke into small groups for sessions under the canopies, and went home with gift bags. Winners left with plaques and cash prizes.",
      photos: ["e9-095", "e9-103", "e9-167"], album: "ninth", label: "See the 9th edition photos",
    },
  },
];

export const tenth = {
  n: 10, year: "10", when: "Next", title: "The tenth edition",
  short: "This place in the circle is still open. It belongs to whoever helps us make it happen.",
};

export const christmas = [
  { when: "21 December 2023", figure: "5", unit: "new mothers", text: "In Araromi, Ajegunle, we gave five new mothers baskets of diapers, wipes and baby clothes. Many others received cash gifts. One woman told us she had always watched other people be surprised like this. It was her first time." },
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
  { title: "Scholarships", text: "We pay academic bills for students who would struggle to stay in school without help. More than 30 since 2023, and we are still counting.", image: { src: "/images/judge.webp", alt: "A student writes at a table while volunteers look on" } },
  { title: "Competitions", text: "Spelling bee, debate, mathematics and essay writing, with real prize money and a real stage. Everyone who takes part is recognised.", image: { src: "/images/spelling.webp", alt: "A student bends over his answer sheet while classmates wait behind him" } },
  { title: "Teaching and learning", text: "Panels, career talks and hands-on workshops. Students hear from working professionals and learn skills they can earn from, such as soap making and tie-dye.", image: { src: "/images/teaching-1400.webp", alt: "A volunteer in a Move to Impact shirt talks with students in green uniforms" } },
  { title: "Donations", text: "Books, notebooks, writing pads, bookmarks, and clothing where it is needed. Useful things, put directly into students’ hands.", image: { src: "/images/bags-800.webp", alt: "Yellow Move to Impact gift bags lined up and ready to hand out" } },
  { title: "School projects", text: "Every school should keep something after we leave. It has been a public address system, extra facilities, and renovated classroom boards in the Ibadan plan.", image: { src: "/images/school-project-1400.webp", alt: "The team on stage presents a donation to the school", pos: "85% 50%" } },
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
  { n: 10, title: "Reduced Inequalities", colour: "#DD1367", text: "We go to the communities society too often overlooks, and we keep going back." },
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
