// Single source of truth for QTV Tutor content.
// Everything here was taken from the live qtvtutor.com (Dec 2026). Edit here, not in components.

export const site = {
  name: "QTV Tutor",
  founded: 2012,
  logo: "/brand/logo.svg", // copy https://www.qtvtutor.com/wp-content/uploads/2024/03/logo-2.svg here
  logoFallback: "https://www.qtvtutor.com/wp-content/uploads/2024/03/logo-2.svg",
  studentLogin: "https://www.qtvtutor.com/",
  whatsapp: "https://wa.me/922111127911",
  phones: [
    { country: "UK", flag: "🇬🇧", number: "0203-002-6366", href: "tel:+442030026366" },
    { country: "USA", flag: "🇺🇸", number: "1-212-381-1055", href: "tel:+12123811055" },
    { country: "Australia", flag: "🇦🇺", number: "61-3-8820-5043", href: "tel:+61388205043" },
    { country: "Pakistan", flag: "🇵🇰", number: "021-111-279-111", href: "tel:+9221111279111" },
  ],
  email: "info@qtvtutor.com", // TODO confirm — hidden behind Cloudflare on the live site
  apps: {
    ios: "https://apps.apple.com/app/qtv-tutor/id1572661621",
    android: "https://play.google.com/store/search?q=qtv%20tutor&c=apps",
  },
  social: [
    { name: "Facebook", href: "https://www.facebook.com/qtvtutor" },
    { name: "YouTube", href: "https://www.youtube.com/@qtvtutor" },
    { name: "Instagram", href: "https://www.instagram.com/qtvtutor" },
    { name: "TikTok", href: "https://www.tiktok.com/@qtvtutor" },
    { name: "X", href: "https://x.com/qtvtutor" },
  ],
  trustpilot: "https://www.trustpilot.com/review/qtvtutor.com",
};

export type Audience = "children" | "adults" | "females" | "language" | "short";

export const audiences: { id: Audience; title: string; blurb: string; arabic: string }[] = [
  { id: "children", title: "Children", blurb: "Patient tutors, short lessons and stories that keep young minds coming back.", arabic: "أطفال" },
  { id: "adults", title: "Adults", blurb: "Start from the alphabet or polish your Tajweed, at hours that fit your work.", arabic: "كبار" },
  { id: "females", title: "Sisters", blurb: "Learn with a female teacher, for yourself or your daughters.", arabic: "أخوات" },
  { id: "language", title: "Arabic language", blurb: "Read, understand and speak the language of the Quran.", arabic: "عربي" },
  { id: "short", title: "Short courses", blurb: "Focused courses on duas, salah and the basics of the deen.", arabic: "قصير" },
];

export type Course = {
  slug: string;
  title: string;
  audience: Audience[];
  level: "Beginner" | "Intermediate" | "Advanced";
  ages?: string;
  summary: string;
  outcomes: string[];
  arabic: string;
};

export const courses: Course[] = [
  { slug: "qaida-for-beginners", title: "Qaida for beginners", audience: ["children", "adults"], level: "Beginner", arabic: "القاعدة", summary: "The Arabic letters, their sounds and how they join — the first step to reading the Quran.", outcomes: ["Recognise and pronounce all 29 letters", "Read joined letters and short vowels", "Learn the basic Tajweed signs", "Move on to reading the Quran itself"] },
  { slug: "quran-reading-for-beginners", title: "Quran reading for beginners", audience: ["adults"], level: "Beginner", arabic: "ناظرة", summary: "Read the Quran fluently, page by page, with a tutor correcting you as you go.", outcomes: ["Read from the Mushaf without help", "Fix common pronunciation mistakes", "Build a daily reading habit", "Prepare for a Tajweed course"] },
  { slug: "quran-for-kids", title: "Quran for kids", audience: ["children"], level: "Beginner", ages: "4–12", arabic: "قرآن", summary: "A gentle, structured path from first letters to reading full surahs.", outcomes: ["Read the Quran with correct makharij", "Memorise short surahs", "Learn daily duas", "Weekly progress report for parents"] },
  { slug: "quran-recitation-for-kids", title: "Quran recitation for kids", audience: ["children"], level: "Intermediate", ages: "6–14", arabic: "تلاوة", summary: "For children who can read — now beautiful, confident recitation.", outcomes: ["Apply the rules of Tajweed", "Recite with rhythm and tarteel", "Practise with recorded lessons", "Recite in front of family with confidence"] },
  { slug: "quran-with-tajweed-and-tarteel", title: "Quran with Tajweed & Tarteel", audience: ["adults", "females"], level: "Intermediate", arabic: "تجويد", summary: "Recite the way it was revealed: every rule, every pause, every elongation.", outcomes: ["Master noon sakinah, meem sakinah and madd", "Recite with correct waqf (stopping)", "Recite in tarteel at a measured pace", "Certificate on completion"] },
  { slug: "online-quran-memorization-for-kids", title: "Quran memorization for kids", audience: ["children"], level: "Advanced", ages: "7+", arabic: "حفظ", summary: "Hifz with a daily sabaq, sabqi and manzil plan that parents can follow.", outcomes: ["Structured new / recent / old revision", "Personal memorisation plan", "Monthly assessment by a senior mentor", "Path toward full Hifz"] },
  { slug: "quran-memorization", title: "Quran memorization for adults", audience: ["adults", "females"], level: "Advanced", arabic: "تحفيظ", summary: "Memorise at your own pace — a juz, selected surahs or the whole Quran.", outcomes: ["A plan built around your schedule", "Revision system so you keep what you learn", "Recitation checks every class", "Certificate per milestone"] },
  { slug: "islam-for-kids", title: "Islam for kids", audience: ["children"], level: "Beginner", ages: "4–12", arabic: "إسلام", summary: "The pillars of Islam and Iman, explained in a child's language.", outcomes: ["The five pillars and six articles of faith", "Wudu and salah, step by step", "Manners of a Muslim", "Stories of the prophets"] },
  { slug: "basic-fiqh-learning", title: "Basic Fiqh", audience: ["children"], level: "Beginner", ages: "7–12", arabic: "فقه", summary: "Purity, prayer and fasting — the practical rulings every child needs.", outcomes: ["Taharah and wudu", "Correct salah", "Fasting in Ramadan", "Everyday halal and haram"] },
  { slug: "hadith-learning", title: "Hadith learning", audience: ["children"], level: "Beginner", arabic: "حديث", summary: "Short, memorable ahadith with their meaning and how to live them.", outcomes: ["Memorise 40 short ahadith", "Understand their meaning", "Apply them at home and school", "Quizzes and certificates"] },
  { slug: "kids-islamic-stories", title: "Islamic stories for kids", audience: ["children", "short"], level: "Beginner", ages: "4–10", arabic: "قصص", summary: "Stories of the prophets and companions, told to build love for the deen.", outcomes: ["Stories of 25 prophets", "Lessons from the Seerah", "Discussion and questions", "Drawing and activity sheets"] },
  { slug: "arabic-language", title: "Arabic language", audience: ["language", "adults"], level: "Beginner", arabic: "لغة", summary: "Quranic and modern standard Arabic: grammar, vocabulary and conversation.", outcomes: ["Core grammar (nahw & sarf)", "Quranic vocabulary", "Reading short texts", "Basic conversation"] },
  { slug: "basic-qaida-for-adults", title: "Basic Qaida for adults", audience: ["adults", "females", "short"], level: "Beginner", arabic: "أساس", summary: "Never too late: start reading Arabic letters with a patient adult tutor.", outcomes: ["Learn letters without embarrassment", "Private one-to-one pace", "Read the Quran within months", "Female tutor on request"] },
];

export const journey = [
  { step: "Qaida", arabic: "القاعدة", text: "Letters, sounds and how they join." },
  { step: "Nazra", arabic: "الناظرة", text: "Reading the Quran fluently from the Mushaf." },
  { step: "Tajweed", arabic: "التجويد", text: "The rules that make recitation correct and beautiful." },
  { step: "Hifz", arabic: "الحفظ", text: "Memorising, with a revision system that holds." },
  { step: "Understanding", arabic: "الفهم", text: "Arabic, tafsir and living what you recite." },
];

export const steps = [
  { title: "Register", text: "Fill in a short form. It takes under a minute and costs nothing." },
  { title: "Free assessment + 3 free classes", text: "A senior mentor checks your level, then you try 3 classes free." },
  { title: "Choose your schedule", text: "Pick days and times. Classes run 24/7 across every time zone." },
];

export const features = [
  { title: "Expert mentors", text: "Certified tutors, trained in our own teaching method." },
  { title: "Female teachers", text: "Available for sisters and children on request." },
  { title: "3 free trial classes", text: "Try before you pay. No card needed." },
  { title: "Lesson recordings", text: "Rewatch any class to revise at your own pace." },
  { title: "Daily progress reports", text: "Parents see what was covered and what's next." },
  { title: "Virtual classroom", text: "Video, audio and a shared Mushaf on any device." },
  { title: "Examination transcript", text: "Regular tests with written results." },
  { title: "Certificate of achievement", text: "Awarded as you complete each course." },
];

export const stats = [
  { value: 25, suffix: "", label: "courses" },
  { value: 200, suffix: "+", label: "qualified tutors" },
  { value: 50, suffix: "", label: "countries" },
  { value: 2012, suffix: "", label: "teaching since", plain: true },
];

// Shortened from public reviews on qtvtutor.com — replace with exact Trustpilot quotes before launch.
export const testimonials = [
  { quote: "My son finished his Qaida in four months. His teacher is so patient with him.", name: "Parent", place: "United Kingdom" },
  { quote: "I was embarrassed to start at 35. My tutor made it feel normal. Now I read every day.", name: "Adult student", place: "USA" },
  { quote: "The female teacher for my daughters was exactly what we needed.", name: "Parent", place: "Canada" },
  { quote: "Tajweed was always confusing. The way they explain the rules finally made sense.", name: "Student", place: "France" },
  { quote: "Scheduling across time zones is easy and the support team answers quickly.", name: "Parent", place: "Oman" },
  { quote: "The daily reports tell me exactly what my children learned.", name: "Parent", place: "Pakistan" },
];

export const faqs = [
  { q: "How do the 3 free trial classes work?", a: "Answer five quick questions and a senior mentor checks your level for free. You then take 3 one-to-one classes with your tutor, at no cost. Choose a monthly plan only if you're happy." },
  { q: "Do you have female teachers?", a: "Yes. Choose a female tutor when you register — for yourself, your daughters or younger children." },
  { q: "What do I need for classes?", a: "A phone, tablet or computer with internet. Classes run in our virtual classroom or through the QTV Tutor app." },
  { q: "What times are classes available?", a: "Around the clock, 7 days a week. You pick the days and times that suit your time zone." },
  { q: "How long is each class?", a: "Usually 30 minutes. Longer classes are available on some plans." },
  { q: "Can I change my tutor?", a: "Yes. If a tutor isn't the right fit, tell support and we'll match you with someone else." },
  { q: "How do I pay?", a: "Monthly, by card or bank transfer. See the fees page for plans." },
  { q: "Will I get a certificate?", a: "Yes. A certificate of achievement is awarded when you complete a course, with examination transcripts along the way." },
];

// TODO: replace with real prices from https://www.qtvtutor.com/feeplans/
export const plans = [
  { name: "2 days a week", classes: 8, price: 0, note: "Good for young children and busy adults" },
  { name: "3 days a week", classes: 12, price: 0, note: "Our most chosen plan", featured: true },
  { name: "5 days a week", classes: 20, price: 0, note: "For Hifz and fast progress" },
];

export const nav = {
  discover: [
    { label: "About us", href: "/about", text: "Teaching the Quran online since 2012" },
    { label: "How it works", href: "/#how-it-works", text: "Three steps to your first class" },
    { label: "Success stories", href: "/#stories", text: "Families in 50 countries" },
    { label: "FAQs", href: "/faq", text: "Answers before you register" },
    { label: "Download the app", href: "/#app", text: "iOS and Android" },
    { label: "Careers", href: "/contact?topic=careers", text: "Become a QTV tutor" },
  ],
};
