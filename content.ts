// All page text lives here, in both languages. Edit this file to change the story.

export type Lang = "en" | "mn";
export const langs: Lang[] = ["en", "mn"];
export const defaultLang: Lang = "en";

type Row3 = { topic: string; startup: string; bank: string };

export type Content = {
  ui: { present: string; exit: string; readStory: string; navHint: string; fullscreen: string };
  profile: { name: string; occupation: string; oneWord: string; oneWordLabel: string };
  origin: { label: string; title: string; paragraphs: string[] };
  education: { label: string; title: string; degree: string; school: string; faculty: string; note: string };
  advantage: { label: string; title: string; quote: string; paragraphs: string[] };
  firstYears: { label: string; title: string; paragraphs: string[] };
  happiness: { label: string; title: string; paragraphs: string[] };
  compare: { label: string; title: string; columns: [string, string]; rows: Row3[]; note: string };
  salary: { label: string; title: string; columns: [string, string]; rows: Row3[]; advice: string[] };
  criteria: { label: string; title: string; items: { name: string; hint: string }[] };
  idiom: { label: string; text: string; original?: string };
  message: { label: string; lines: string[] };
};

const en: Content = {
  ui: {
    present: "▶ Present",
    exit: "✕ Exit",
    readStory: "Read the story ↓",
    navHint: "Scroll or press → to continue",
    fullscreen: "Fullscreen",
  },
  profile: {
    name: "Batmagnai",
    occupation: "Software Engineer",
    oneWord: "Solver",
    oneWordLabel: "My profession in one word",
  },
  origin: {
    label: "Why I chose this profession",
    title: "The boy who wanted to be an architect",
    paragraphs: [
      "I actually wanted to become an architect. But where I graduated, there was no path into that profession.",
      "What I always loved were computers and games. I got my first computer in 9th grade. My remote province had no professional computer repair person, and since I knew a bit more than most people back then, I installed and cleaned up programs and fixed hardware as far as I could.",
      "That's how I got hooked. I chose this profession as the safe choice.",
    ],
  },
  education: {
    label: "Education required",
    title: "University",
    degree: "Bachelor's degree",
    school: "MUST",
    faculty: "Mongolian University of Science and Technology · School of Information and Communication Technology",
    note: "In your first years at work, the gap in your way of thinking closes the longer you practice. That's why I strongly support studying at university.",
  },
  advantage: {
    label: "What makes it special",
    title: "There is always a solution",
    quote: "In software, there is always a solution.",
    paragraphs: [
      "The hardest part is finding it with the resources you're given. I want to be the best at that.",
    ],
  },
  firstYears: {
    label: "Challenges in the first years",
    title: "Rewiring the way I think",
    paragraphs: [
      "For the first 1–2 years, the hardest part was changing the way I think. You can't change that overnight.",
      "People whose thinking is already close to that process have an advantage. Mine was a little far off, haha. But the longer you work, the smaller that gap gets.",
      "In my first 3 years at work I had almost no personal time. There was no balance between work and life.",
    ],
  },
  happiness: {
    label: "Happiness and work",
    title: "Solutions that come at night",
    paragraphs: [
      "As a developer, you're always thinking: what's the solution, and how do I fix this?",
      "As a fresh graduate I worked at a startup: 10–12 hour days, often spending nights on projects we wanted to finish. Some solutions come at night, or after a good sleep. I was happy back then.",
      "But as I got closer to 30 and wanted to build a family, startup life became a hassle. I wanted to enjoy life, so I left. Now I'm happy as a 9-to-6 bank employee.",
      "Money-wise, I've always earned well compared to the median of other occupations.",
    ],
  },
  compare: {
    label: "Schedule & work environment",
    title: "Startup vs. Bank",
    columns: ["Startup", "Bank"],
    rows: [
      {
        topic: "Schedule",
        startup: "Flexible, depends on the product. Free time now and then",
        bank: "09:00–18:00 with a 1-hour lunch. Sometimes overtime on release days",
      },
      {
        topic: "Size",
        startup: "20–30 people, ~10 in development",
        bank: "2,000–3,000 employees, IT team of 80–100",
      },
      {
        topic: "Environment",
        startup: "PlayStation, PC games, tennis, remote days",
        bank: "None of that. The higher you go, the more meetings",
      },
      {
        topic: "Team",
        startup: "Where I met my best teammates",
        bank: "Who you work with keeps changing with each project",
      },
    ],
    note: "Clicking with your team really matters.",
  },
  salary: {
    label: "Average salary (monthly, MNT)",
    title: "Salary",
    columns: ["Startup", "Bank"],
    rows: [
      { topic: "Fresh graduate", startup: "₮2–3M", bank: "₮3.5–4M" },
      { topic: "Senior", startup: "₮5–8M", bank: "₮8–12M" },
      {
        topic: "Growth",
        startup: "Usually stuck there, barely any room to grow",
        bank: "Room to grow, but it takes time",
      },
    ],
    advice: [
      "At a bank, fresh graduates often get stuck behind the trends in software development.",
      "Fresh graduates need to put in extra hours to learn. That's why I strongly recommend starting at a startup.",
    ],
  },
  criteria: {
    label: "Key criteria",
    title: "Three skills",
    items: [
      { name: "Logical thinking", hint: "Break problems down, step by step" },
      { name: "Self-learning", hint: "Technology never stops changing" },
      { name: "Reading documentation", hint: "Read the docs, then build from them" },
    ],
  },
  idiom: {
    label: "My profession as a saying",
    text: "Seek and you shall find",
    original: "Mongolian saying: «Эрсэн хүн олно»",
  },
  message: {
    label: "To students",
    lines: [
      "Don't be afraid, kids.",
      "AI is getting a lot of attention, but we still need people to direct it.",
      "For now, AI is just a tool.",
      "Try to find your own solution to every problem.",
    ],
  },
};

const mn: Content = {
  ui: {
    present: "▶ Танилцуулах",
    exit: "✕ Гарах",
    readStory: "Түүхийг унших ↓",
    navHint: "Гүйлгэх эсвэл → дарж үргэлжлүүлнэ",
    fullscreen: "Бүтэн дэлгэц",
  },
  profile: {
    name: "Батмагнай",
    occupation: "Программ хангамжийн инженер",
    oneWord: "Шийдвэрлэгч",
    oneWordLabel: "Мэргэжлээ нэг үгээр илэрхийлбэл",
  },
  origin: {
    label: "Мэргэжлээ сонгосон шалтгаан",
    title: "Архитектор болохыг мөрөөдсөн хүү",
    paragraphs: [
      "Би угтаа архитектор болохыг хүсдэг байсан. Гэвч миний сургууль төгссөн газарт тэр мэргэжлээр явах боломж байгаагүй.",
      "Харин компьютер, тоглоомд үргэлж сонирхолтой байлаа. 9-р ангидаа анхны компьютертэй болсон. Алслагдсан аймагт мэргэжлийн компьютер засварчин гэж байгаагүй тул тухайн үедээ бусдаас арай түрүүлж мэддэг байсан би чадах хэрээрээ програм суулгаж, цэвэрлэж, техник хангамж засдаг болсон.",
      "Тэгээд л татагдчихсан. Энэ мэргэжлийг найдвартай сонголт гэж үзэн сонгосон.",
    ],
  },
  education: {
    label: "Шаардлагатай боловсрол",
    title: "Их сургууль",
    degree: "Бакалавр",
    school: "ШУТИС",
    faculty: "Мэдээлэл, холбооны технологийн сургууль (МХТС)",
    note: "Ажлын эхний жилүүдэд сэтгэлгээний зай ажилласан хугацаатай хамт ойртдог. Тиймээс их сургуульд суралцахыг би хатуу дэмждэг.",
  },
  advantage: {
    label: "Мэргэжлийн онцлог, давуу тал",
    title: "Шийдэл үргэлж байдаг",
    quote: "Программ хангамжид шийдэл үргэлж байдаг.",
    paragraphs: [
      "Хамгийн хэцүү нь өгөгдсөн нөөц бололцоондоо тулгуурлан тэр шийдлийг олох. Би үүнд хамгийн шилдэг нь болохыг хүсдэг.",
    ],
  },
  firstYears: {
    label: "Эхний жилүүдийн бэрхшээл",
    title: "Сэтгэлгээгээ шинээр бүтээх нь",
    paragraphs: [
      "Эхний 1–2 жил хамгийн хэцүү нь сэтгэх арга барилаа өөрчлөх байсан. Үүнийг нэг шөнийн дотор өөрчилж чадахгүй.",
      "Сэтгэлгээ нь энэ арга барилд ойр хүмүүст давуу тал бий. Миний хувьд арай хол байсан л даа, хэхэ. Гэхдээ удаан ажиллах тусам тэр зай ойртоно.",
      "Ажлын эхний 3 жилд хувийн цаг гэж бараг байгаагүй. Ажил, хувийн амьдралын тэнцвэр огт байгаагүй.",
    ],
  },
  happiness: {
    label: "Аз жаргал ба мэргэжил",
    title: "Шөнө ирдэг шийдлүүд",
    paragraphs: [
      "Хөгжүүлэгч хүн «шийдэл нь юу вэ, яаж засах вэ» гэж үргэлж бодож явдаг.",
      "Шинэ төгсөгч байхдаа стартапд ажиллаж, өдөрт 10–12 цаг ажилладаг, дуусгах гэсэн төсөл дээрээ шөнийг өнгөрөөдөг байлаа. Зарим шийдэл шөнө, эсвэл сайн унтаж босоод л санаанд орж ирдэг. Тэр үед би аз жаргалтай байсан.",
      "Харин 30 нас ойртож, гэр бүл болохыг хүсэх үед стартапын амьдрал хүндрэлтэй санагдаж, амьдралаас таашаал авахыг хүссэн. Тиймээс гарсан. Одоо 9–6 цагийн банкны ажилтан байгаадаа аз жаргалтай байна.",
      "Мөнгөний хувьд бусад мэргэжлийн дундажтай харьцуулахад үргэлж сайн цалинтай байсан.",
    ],
  },
  compare: {
    label: "Ажлын цаг, орчин нөхцөл",
    title: "Стартап ба Банк",
    columns: ["Стартап", "Банк"],
    rows: [
      {
        topic: "Цагийн хуваарь",
        startup: "Бүтээгдэхүүнээс хамаарч уян хатан, үе үе чөлөөт цаг их",
        bank: "09:00–18:00, 1 цаг үдийн цай. Release өдөр заримдаа илүү цаг",
      },
      {
        topic: "Байгууллага",
        startup: "20–30 хүн, хөгжүүлэлтийн баг ~10",
        bank: "2000–3000 ажилтан, IT баг 80–100",
      },
      {
        topic: "Орчин",
        startup: "PS, PC тоглоом, теннис, зайнаас ажиллах өдрүүд",
        bank: "Тийм зүйлс байхгүй. Албан тушаал ахих тусам уулзалт олширно",
      },
      {
        topic: "Хамт олон",
        startup: "Хамгийн шилдэг багийнхантайгаа учирсан",
        bank: "Төслөөс хамаарч хамт ажиллах хүмүүс байнга өөрчлөгддөг",
      },
    ],
    note: "Багийнхантайгаа таарч тохирох нь үнэхээр чухал.",
  },
  salary: {
    label: "Дундаж цалин (сарын, ₮)",
    title: "Цалин",
    columns: ["Стартап", "Банк"],
    rows: [
      { topic: "Шинэ төгсөгч", startup: "2–3 сая", bank: "3.5–4 сая" },
      { topic: "Ахлах (senior)", startup: "5–8 сая", bank: "8–12 сая" },
      {
        topic: "Өсөлт",
        startup: "Ихэвчлэн тэнд зогсоно, өсөх зай бараг үгүй",
        bank: "Өсөх зай бий, гэхдээ цаг хугацаа шаардана",
      },
    ],
    advice: [
      "Банкинд шинэ төгсөгчид программ хангамжийн хөгжлийн чиг хандлагаас хоцорч гацах нь элбэг.",
      "Шинэ төгсөгч илүү цаг гаргаж суралцах хэрэгтэй. Тиймээс би шинэ төгсөгчдөд стартапаас эхлэхийг хүчтэй зөвлөдөг.",
    ],
  },
  criteria: {
    label: "Мэргэжлийн гол шалгуур",
    title: "Гурван чадвар",
    items: [
      { name: "Логик сэтгэлгээ", hint: "Асуудлыг задлан, алхам алхмаар бодох" },
      { name: "Бие даан суралцах", hint: "Технологи байнга өөрчлөгддөг" },
      { name: "Баримт бичиг ойлгох", hint: "Documentation уншиж, хэрэгжүүлэх" },
    ],
  },
  idiom: {
    label: "Мэргэжлээ хэлц үгээр зүйрлэвэл",
    text: "Эрсэн хүн олно",
  },
  message: {
    label: "Сурагчдад хандаж хэлэх үг",
    lines: [
      "Битгий айгаарай, хүүхдүүдээ.",
      "AI улам бүр анхаарал татаж байгаа ч түүнийг чиглүүлэх хүмүүс бидэнд хэрэгтэй.",
      "AI бол одоохондоо зүгээр л хэрэгсэл.",
      "Асуудал бүрт өөрийн шийдлийг олохыг хичээгээрэй.",
    ],
  },
};

export const content: Record<Lang, Content> = { en, mn };
