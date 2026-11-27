/* =========================================================
   ISKANDAR APP — ADVANCED STUDENT PLATFORM (JS ENGINE)
   Modular state management, localStorage persistence,
   17 interactive views, audio/video handlers & charts.
========================================================= */

const STORAGE_KEY = 'iskandar_app_v1_state';

// ================= INITIAL SEED DATA =================
const DEFAULT_STUDENTS = [
  {
    id: 'ID-202601',
    phone: '+998901112233',
    password: 'student123',
    name: 'Jasur Karimov',
    level: 'Intermediate',
    group: 'INT-14 (MWF 16:00)',
    teacher: 'Mr. Alexander Vance',
    branch: 'Tashkent — Yunusabad Campus',
    enrollmentDate: '2025-09-15',
    xp: 2450,
    streak: 14,
    attendanceRate: 94,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jasur'
  },
  {
    id: 'ID-202602',
    phone: '+998901234567',
    password: 'ielts2026',
    name: 'Madina Aliyeva',
    level: 'IELTS Preparation',
    group: 'IELTS-07 (TTS 18:00)',
    teacher: 'Ms. Elena Rostova',
    branch: 'Tashkent — Chilanzar Campus',
    enrollmentDate: '2025-10-02',
    xp: 3890,
    streak: 29,
    attendanceRate: 98,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Madina'
  }
];

const COURSES_DATA = [
  {
    id: 'c-beg',
    title: 'Beginner English',
    level: 'A1 Foundation',
    teacher: 'Ms. Dilnoza Yusupova',
    totalLessons: 24,
    completedLessons: 24,
    color: '#16A36A',
    description: 'Essential everyday greetings, alphabet phonetics, basic sentence structure, and survival vocabulary for newcomers.',
    syllabus: ['Unit 1: Greetings & Introductions', 'Unit 2: Numbers, Time & Daily Routines', 'Unit 3: Family, Food & Shopping', 'Unit 4: Present Simple Mastery']
  },
  {
    id: 'c-elem',
    title: 'Elementary English',
    level: 'A2 Elementary',
    teacher: 'Mr. Javohir Tursunov',
    totalLessons: 28,
    completedLessons: 28,
    color: '#2563EB',
    description: 'Build confidence describing past events, travel plans, work habits, and expressing opinions clearly.',
    syllabus: ['Unit 1: Past Experiences & Travel', 'Unit 2: Countable & Uncountable Nouns', 'Unit 3: Comparatives in Real Life', 'Unit 4: Future Plans with Going To']
  },
  {
    id: 'c-pre',
    title: 'Pre-Intermediate',
    level: 'B1 Threshold',
    teacher: 'Ms. Nilufar Karimova',
    totalLessons: 32,
    completedLessons: 32,
    color: '#7C3AED',
    description: 'Bridge the gap to independent communication with storytelling tenses, modal verbs, and structured paragraph writing.',
    syllabus: ['Unit 1: Present Perfect vs Past Simple', 'Unit 2: Modal Verbs of Obligation', 'Unit 3: First & Second Conditionals', 'Unit 4: Everyday Debates']
  },
  {
    id: 'c-int',
    title: 'Intermediate',
    level: 'B1+ Active',
    teacher: 'Mr. Alexander Vance',
    totalLessons: 36,
    completedLessons: 25,
    color: '#2563EB',
    description: 'Core general English fluency program focusing on natural idioms, passive voice, and extended speaking fluency.',
    syllabus: ['Unit 1: Narrative Tenses & Storytelling', 'Unit 2: Passive Voice & Reporting', 'Unit 3: Phrasal Verbs in Context', 'Unit 4: Opinion Essays & Presentations']
  },
  {
    id: 'c-upper',
    title: 'Upper-Intermediate',
    level: 'B2 Vantage',
    teacher: 'Mr. David Thorne',
    totalLessons: 36,
    completedLessons: 10,
    color: '#D97706',
    description: 'Master nuanced argumentation, mixed conditionals, formal correspondence, and high-speed native listening.',
    syllabus: ['Unit 1: Advanced Modals of Deduction', 'Unit 2: Mixed Conditionals', 'Unit 3: Academic & Business Register', 'Unit 4: Critical Listening Workshops']
  },
  {
    id: 'c-adv',
    title: 'Advanced',
    level: 'C1 Mastery',
    teacher: 'Dr. Sarah Jenkins',
    totalLessons: 40,
    completedLessons: 4,
    color: '#101D35',
    description: 'Near-native precision, rhetorical devices, inversion structures, and executive-level English fluency.',
    syllabus: ['Unit 1: Inversion & Emphatic Structures', 'Unit 2: C1 Idiomatic Lexicon', 'Unit 3: Persuasive Rhetoric', 'Unit 4: Policy & Literature Analysis']
  },
  {
    id: 'c-ielts',
    title: 'IELTS Preparation',
    level: 'Band 7.5+ Target',
    teacher: 'Ms. Elena Rostova',
    totalLessons: 30,
    completedLessons: 18,
    color: '#DC2626',
    description: 'Intensive training across Listening, Academic Reading, Writing Task 1 & 2, and 3-Part Speaking simulations.',
    syllabus: ['Module 1: Writing Task 1 Data & Maps', 'Module 2: Writing Task 2 Band 8 Essays', 'Module 3: True/False/Not Given Mastery', 'Module 4: Full Speaking Part 1-3 Mocks']
  }
];

const VIDEO_LESSONS_DATA = [
  {
    id: 'v1',
    title: 'Lesson 1: Mastering Narrative Tenses in Storytelling',
    duration: '08:45',
    module: 'Intermediate • Unit 1',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    description: 'Learn how Past Simple, Past Continuous, and Past Perfect work together to tell vivid, engaging stories in IELTS Speaking Part 2.'
  },
  {
    id: 'v2',
    title: 'Lesson 2: Collocations & Idioms for Daily Fluency',
    duration: '11:20',
    module: 'Intermediate • Unit 2',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    description: 'Stop translating word-for-word from Uzbek or Russian. Use natural English collocations like "make a decision" and "take responsibility".'
  },
  {
    id: 'v3',
    title: 'Lesson 3: IELTS Speaking Part 2 Cue Card Strategy',
    duration: '14:10',
    module: 'IELTS Prep • Module 4',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
    description: 'How to structure your 1-minute preparation notes so you can speak effortlessly for a full 2 minutes without hesitation.'
  },
  {
    id: 'v4',
    title: 'Lesson 4: Writing Task 2 Coherence & Cohesion',
    duration: '12:50',
    module: 'IELTS Prep • Module 2',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    description: 'Upgrade basic linking words to Band 8 academic transitions while maintaining crystal-clear paragraph progression.'
  }
];

const INITIAL_HOMEWORK = [
  {
    id: 'hw1',
    title: 'Writing Essay: Technology in Modern Education',
    course: 'Intermediate',
    dueDate: '2026-11-30',
    xpReward: 120,
    status: 'pending',
    instructions: 'Write a 180–220 word opinion essay discussing whether tablets and AI tools improve student learning outcomes. Include at least 3 linking phrases.',
    submissionText: '',
    attachedFile: '',
    submittedAt: ''
  },
  {
    id: 'hw2',
    title: 'Grammar Drill: Present Perfect vs Past Simple',
    course: 'Intermediate',
    dueDate: '2026-12-02',
    xpReward: 90,
    status: 'pending',
    instructions: 'Write 6 original sentences comparing unfinished life experiences (Present Perfect) with specific finished past events (Past Simple).',
    submissionText: '',
    attachedFile: '',
    submittedAt: ''
  },
  {
    id: 'hw3',
    title: 'IELTS Speaking Part 2 Cue Card: A Memorable Journey',
    course: 'IELTS Preparation',
    dueDate: '2026-11-24',
    xpReward: 150,
    status: 'completed',
    instructions: 'Prepare a detailed 2-minute script describing a trip across Uzbekistan or abroad.',
    submissionText: 'Last summer I traveled to Samarkand by the Afrosiyob high-speed train. The architecture of Registan Square left an unforgettable impression on me...',
    attachedFile: 'samarkand_speaking_notes.pdf',
    submittedAt: '2026-11-23 19:40'
  }
];

const SPEAKING_PROMPTS = {
  part1: [
    'Do you prefer studying in the morning or late at night? Why?',
    'What kind of music is popular among young people in Uzbekistan today?',
    'How has your hometown changed over the last five years?',
    'Do you enjoy cooking at home or eating out with friends?'
  ],
  part2: [
    'Describe a skill you learned recently that helped you in your studies or work. You should say: what the skill is, how you learned it, how long it took, and why it is useful.',
    'Describe a book or movie that had a strong impact on you. You should say: what it was about, when you experienced it, and why you remember it so clearly.'
  ],
  part3: [
    'Why do some people find it harder to learn a foreign language as adults compared to children?',
    'How might artificial intelligence transform traditional classrooms in the next decade?',
    'Is international travel necessary to truly understand another culture?'
  ]
};

const VOCAB_DATA = [
  { id: 'w1', en: 'Perseverance', uz: 'Qat’iyatlilik, matonat', ipa: '/ˌpɜː.sɪˈvɪə.rəns/', cat: 'Academic', example: 'Success in IELTS requires daily perseverance and smart feedback.' },
  { id: 'w2', en: 'Elaborate', uz: 'Batafsil tushuntirmoq', ipa: '/ɪˈlæb.ə.reɪt/', cat: 'Speaking', example: 'Could you elaborate on why you prefer living in a big city?' },
  { id: 'w3', en: 'Substantial', uz: 'Salmoqli, sezilarli', ipa: '/səbˈstæn.ʃəl/', cat: 'IELTS', example: 'There has been a substantial increase in renewable energy investments.' },
  { id: 'w4', en: 'Collaborate', uz: 'Hamkorlik qilmoq', ipa: '/kəˈlæb.ə.reɪt/', cat: 'Business', example: 'Students collaborate on group projects every Friday.' },
  { id: 'w5', en: 'Inevitable', uz: 'Muqarrar, qochib bo‘lmaydigan', ipa: '/ɪˈnev.ɪ.tə.bəl/', cat: 'Academic', example: 'Technological change in education is inevitable.' },
  { id: 'w6', en: 'Eloquent', uz: 'Notiq, ravon so‘zlovchi', ipa: '/ˈel.ə.kwənt/', cat: 'Speaking', example: 'She gave an eloquent speech at the graduation ceremony.' },
  { id: 'w7', en: 'Fluctuate', uz: 'O‘zgarib turmoq, tebranmoq', ipa: '/ˈflʌk.tʃu.eɪt/', cat: 'IELTS', example: 'The chart shows that temperatures fluctuate between 15°C and 32°C.' },
  { id: 'w8', en: 'Breakthrough', uz: 'Katta yutuq, kashfiyot', ipa: '/ˈbreɪk.θruː/', cat: 'Business', example: 'Scientists announced a major breakthrough in clean battery tech.' }
];

const GRAMMAR_TOPICS = [
  {
    id: 'g1',
    title: 'Present Simple',
    formula: 'Subject + V1 (s/es)',
    explanation: 'Used for permanent facts, daily habits, schedules, and general truths.',
    examples: ['Our classes start at 4:00 PM every Monday.', 'Water boils at 100 degrees Celsius.'],
    question: 'She _____ to Iskandar Academy three times a week.',
    options: ['go', 'goes', 'is going'],
    answer: 1
  },
  {
    id: 'g2',
    title: 'Present Continuous',
    formula: 'Subject + am/is/are + V-ing',
    explanation: 'Used for actions happening right now, temporary situations, and confirmed near-future arrangements.',
    examples: ['I am currently preparing for my mock IELTS exam.', 'They are building a new library downtown.'],
    question: 'Listen! The teacher _____ the new grammar rule.',
    options: ['explains', 'is explaining', 'explained'],
    answer: 1
  },
  {
    id: 'g3',
    title: 'Past Simple',
    formula: 'Subject + V2 / -ed',
    explanation: 'Used for completed actions at a specific time in the past (yesterday, in 2024, two days ago).',
    examples: ['Jasur passed his Pre-Intermediate exam last month.', 'We visited Bukhara last spring.'],
    question: 'We _____ a great documentary in class yesterday.',
    options: ['watch', 'have watched', 'watched'],
    answer: 2
  },
  {
    id: 'g4',
    title: 'Past Continuous',
    formula: 'Subject + was/were + V-ing',
    explanation: 'Used for an ongoing action in progress at a specific moment in the past or interrupted by another action.',
    examples: ['I was reviewing flashcards when you called me.', 'At 8 PM yesterday, they were practicing speaking.'],
    question: 'While I _____ my essay, the power went out.',
    options: ['wrote', 'was writing', 'am writing'],
    answer: 1
  },
  {
    id: 'g5',
    title: 'Present Perfect',
    formula: 'Subject + have/has + V3',
    explanation: 'Connects the past to the present: life experiences, recent results, and actions starting in the past continuing now.',
    examples: ['I have already completed 25 lessons.', 'She has lived in Tashkent since 2020.'],
    question: 'They _____ their homework yet.',
    options: ["haven't finished", "didn't finish", "aren't finishing"],
    answer: 0
  },
  {
    id: 'g6',
    title: 'Future Forms',
    formula: 'will + V1 / be going to + V1',
    explanation: 'Use "will" for instant decisions and predictions; use "going to" for prior plans and evidence-based predictions.',
    examples: ['I am going to take the IELTS exam in June.', 'I think AI will personalize education even further.'],
    question: 'Look at those dark clouds! It _____ soon.',
    options: ['will raining', 'is going to rain', 'rains'],
    answer: 1
  },
  {
    id: 'g7',
    title: 'Comparatives',
    formula: 'adj + -er + than / more + adj + than',
    explanation: 'Compares two people, places, or ideas.',
    examples: ['Speaking regularly is more effective than memorizing lists.', 'Tashkent is larger than Samarkand.'],
    question: 'This mock test was much _____ than the previous one.',
    options: ['difficult', 'more difficult', 'most difficult'],
    answer: 1
  },
  {
    id: 'g8',
    title: 'Superlatives',
    formula: 'the + adj + -est / the most + adj',
    explanation: 'Identifies the extreme degree within a group of three or more.',
    examples: ['Madina has the highest attendance in our group.', 'This is the most useful vocabulary app.'],
    question: 'That was _____ presentation in the entire class.',
    options: ['the better', 'the best', 'best'],
    answer: 1
  },
  {
    id: 'g9',
    title: 'Modal Verbs',
    formula: 'must / should / might / can + V1',
    explanation: 'Expresses obligation, advice, possibility, or ability without changing form for third person.',
    examples: ['You should practice speaking for 15 minutes daily.', 'Students must arrive 5 minutes before class.'],
    question: 'You _____ bring your dictionary; the teacher provides all materials.',
    options: ["don't have to", 'must', 'should'],
    answer: 0
  },
  {
    id: 'g10',
    title: 'Articles',
    formula: 'a / an / the / Ø (zero article)',
    explanation: 'Use a/an for singular non-specific countable nouns, "the" for specific/unique nouns, and zero article for general plurals.',
    examples: ['She wants to become an engineer.', 'The sun rises in the east.'],
    question: 'He is _____ honest student who always helps his peers.',
    options: ['a', 'an', 'the'],
    answer: 1
  },
  {
    id: 'g11',
    title: 'Prepositions',
    formula: 'in / on / at (Time & Place)',
    explanation: 'Use "at" for exact times/points, "on" for days/dates/surfaces, and "in" for months, years, and enclosed spaces.',
    examples: ['Our lesson is on Monday at 6:00 PM in Room 304.'],
    question: 'The next IELTS mock exam takes place _____ Saturday morning.',
    options: ['in', 'at', 'on'],
    answer: 2
  }
];

const EXAM_QUESTIONS = [
  { q: '1. By the time we arrived at the station, the train _____.', opts: ['left', 'had already left', 'has left', 'was leaving'], ans: 1 },
  { q: '2. If I _____ more free time, I would learn a third language.', opts: ['have', 'had', 'will have', 'would have'], ans: 1 },
  { q: '3. Choose the closest synonym for "substantial":', opts: ['tiny', 'significant', 'fragile', 'temporary'], ans: 1 },
  { q: '4. Neither the teacher nor the students _____ aware of the schedule change.', opts: ['was', 'were', 'is', 'has been'], ans: 1 },
  { q: '5. She succeeded _____ passing the IELTS exam with Band 8.0.', opts: ['on', 'at', 'in', 'for'], ans: 2 },
  { q: '6. This report _____ by our research team last week.', opts: ['wrote', 'was written', 'has written', 'is writing'], ans: 1 },
  { q: '7. I look forward to _____ from you soon.', opts: ['hear', 'hearing', 'heard', 'be heard'], ans: 1 },
  { q: '8. Hardly _____ the classroom when the bell rang.', opts: ['I had entered', 'had I entered', 'I entered', 'did I entered'], ans: 1 },
  { q: '9. Which word means "able to speak smoothly and persuasively"?', opts: ['reluctant', 'eloquent', 'ambiguous', 'obsolete'], ans: 1 },
  { q: '10. You had better _____ your essay before submitting it.', opts: ['proofread', 'to proofread', 'proofreading', 'proofreaded'], ans: 0 },
  { q: '11. Despite _____ tired, he finished all his vocabulary flashcards.', opts: ['he was', 'of being', 'being', 'to be'], ans: 2 },
  { q: '12. The graph illustrates a sharp _____ in mobile learning between 2020 and 2026.', opts: ['rise', 'raise', 'risen', 'arose'], ans: 0 },
  { q: '13. Could you tell me where _____?', opts: ['is the library', 'the library is', 'was the library', 'does the library'], ans: 1 },
  { q: '14. He has been studying English _____ five years.', opts: ['since', 'during', 'for', 'from'], ans: 2 },
  { q: '15. Not only _____ smart, but she is also remarkably hardworking.', opts: ['she is', 'is she', 'she was', 'has she'], ans: 1 },
  { q: '16. Which sentence uses the Third Conditional correctly?', opts: ['If I studied, I would have passed.', 'If I had studied, I would have passed.', 'If I had studied, I would pass.', 'If I study, I will have passed.'], ans: 1 },
  { q: '17. The professor asked us to _____ our main arguments clearly.', opts: ['articulate', 'hesitate', 'diminish', 'postpone'], ans: 0 },
  { q: '18. Students are prohibited _____ using mobile phones during the exam.', opts: ['to', 'with', 'from', 'against'], ans: 2 },
  { q: '19. By next June, I _____ at Iskandar Academy for two full years.', opts: ['will study', 'will have studied', 'am studying', 'studied'], ans: 1 },
  { q: '20. Choose the correct collocation: "_____ an effort"', opts: ['Do', 'Make', 'Take', 'Have'], ans: 1 }
];

const SHOP_ITEMS = [
  { id: 's1', name: '2x XP Booster (24h)', desc: 'Double your earned XP from lessons and vocabulary drills.', price: 300, icon: 'fa-bolt', type: 'boost' },
  { id: 's2', name: 'Emerald Campus Theme', desc: 'Unlock a sleek Emerald Green UI accent across your dashboard.', price: 500, icon: 'fa-palette', type: 'theme', themeValue: 'emerald' },
  { id: 's3', name: 'Royal Gold VIP Theme', desc: 'Prestigious Gold accent theme for top-ranking scholars.', price: 800, icon: 'fa-crown', type: 'theme', themeValue: 'royal-gold' },
  { id: 's4', name: 'IELTS Scholar Badge', desc: 'Display an exclusive Scholar badge on the Student Leaderboard.', price: 450, icon: 'fa-award', type: 'badge', badgeName: 'IELTS Scholar' },
  { id: 's5', name: '1-on-1 Speaking Mock Voucher', desc: 'Redeem a simulated private 15-min speaking feedback ticket.', price: 1000, icon: 'fa-ticket', type: 'reward' },
  { id: 's6', name: 'Streak Freeze Shield', desc: 'Protects your daily learning streak if you miss one day.', price: 250, icon: 'fa-shield-halved', type: 'reward' }
];

const LEADERBOARD_PEERS = [
  { id: 'ID-202602', name: 'Madina Aliyeva', level: 'IELTS Prep', weeklyXp: 940, monthlyXp: 3890, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Madina', badge: 'Top Scholar' },
  { id: 'ID-202609', name: 'Azizbek Normurodov', level: 'Upper-Intermediate', weeklyXp: 820, monthlyXp: 3120, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aziz', badge: 'Streak Master' },
  { id: 'ID-202614', name: 'Sevara Mirzayeva', level: 'IELTS Prep', weeklyXp: 760, monthlyXp: 2890, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sevara', badge: 'Grammar Pro' },
  { id: 'ID-202621', name: 'Bobur Rahmonov', level: 'Intermediate', weeklyXp: 610, monthlyXp: 2150, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bobur', badge: 'Rising Star' },
  { id: 'ID-202633', name: 'Kamola Abdullayeva', level: 'Pre-Intermediate', weeklyXp: 540, monthlyXp: 1920, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kamola', badge: 'Vocab Hunter' }
];

const I18N = {
  en: {
    nav_main: 'MAIN MENU', nav_practice: 'PRACTICE & AI', nav_analytics: 'PROGRESS & COMMUNITY', nav_account: 'ACCOUNT',
    page_dashboard: 'Dashboard', page_courses: 'My Courses', page_videos: 'Video Lessons', page_homework: 'Homework',
    page_speaking: 'Speaking Practice', page_ai: 'AI Teacher', page_vocab: 'Vocabulary', page_grammar: 'Grammar',
    page_tests: 'Tests & Exams', page_attendance: 'Attendance', page_progress: 'Progress', page_leaderboard: 'Leaderboard',
    page_rewards: 'Rewards', page_shop: 'Shop', page_notifications: 'Notifications', page_profile: 'Profile', page_settings: 'Settings',
    welcome: 'Welcome back, Student!'
  },
  uz: {
    nav_main: 'ASOSIY MENYU', nav_practice: 'AMALIYOT VA AI', nav_analytics: 'NATIJALAR VA REYTING', nav_account: 'PROFIL',
    page_dashboard: 'Bosh sahifa', page_courses: 'Mening kurslarim', page_videos: 'Video darslar', page_homework: 'Uy vazifalari',
    page_speaking: 'Speaking mashqi', page_ai: 'AI O‘qituvchi', page_vocab: 'Lug‘at (Vocabulary)', page_grammar: 'Grammatika',
    page_tests: 'Test va Imtihonlar', page_attendance: 'Davomat', page_progress: 'O‘sish ko‘rsatkichi', page_leaderboard: 'Reyting jadvali',
    page_rewards: 'Yutuqlar', page_shop: 'XP Do‘koni', page_notifications: 'Bildirishnomalar', page_profile: 'Profil', page_settings: 'Sozlamalar',
    welcome: 'Xush kelibsiz, Talaba!'
  },
  ru: {
    nav_main: 'ГЛАВНОЕ МЕНЮ', nav_practice: 'ПРАКТИКА И ИИ', nav_analytics: 'ПРОГРЕСС И РЕЙТИНГ', nav_account: 'АККАУНТ',
    page_dashboard: 'Дашборд', page_courses: 'Мои курсы', page_videos: 'Видеоуроки', page_homework: 'Домашнее задание',
    page_speaking: 'Разговорная практика', page_ai: 'ИИ Учитель', page_vocab: 'Словарь', page_grammar: 'Грамматика',
    page_tests: 'Тесты и Экзамены', page_attendance: 'Посещаемость', page_progress: 'Прогресс', page_leaderboard: 'Лидерборд',
    page_rewards: 'Награды', page_shop: 'Магазин XP', page_notifications: 'Уведомления', page_profile: 'Профиль', page_settings: 'Настройки',
    welcome: 'С возвращением, Студент!'
  }
};

// ================= APPLICATION STATE =================
let appState = {
  currentUser: null,
  students: [...DEFAULT_STUDENTS],
  currentPage: 'dashboard',
  theme: 'light',
  profileTheme: 'default',
  lang: 'en',
  courses: JSON.parse(JSON.stringify(COURSES_DATA)),
  completedVideos: ['v1'],
  activeVideoId: 'v1',
  homework: JSON.parse(JSON.stringify(INITIAL_HOMEWORK)),
  favorites: ['w1', 'w3'],
  flashcardIndex: 0,
  flashcardFlipped: false,
  dailyChallengeClaimed: false,
  testHistory: [
    { date: '2026-11-18', title: 'Intermediate Mid-Term Diagnostic', score: 17, total: 20, percent: 85 }
  ],
  purchasedItems: [],
  activeBadge: 'Dedicated Learner',
  notifications: [
    { id: 'n1', type: 'homework', title: 'New Homework Assigned', text: 'Writing Essay: Technology in Modern Education is due Nov 30.', time: '2 hours ago', read: false },
    { id: 'n2', type: 'lesson', title: 'Upcoming Live Lesson', text: 'Intermediate Group INT-14 starts tomorrow at 16:00 (Room 304).', time: '5 hours ago', read: false },
    { id: 'n3', type: 'test', title: 'Diagnostic Test Graded', text: 'You scored 85% (17/20) on your Intermediate Diagnostic Test!', time: '2 days ago', read: false },
    { id: 'n4', type: 'achievement', title: '14-Day Streak Unlocked!', text: 'Consistency pays off! You earned +100 Bonus XP.', time: '3 days ago', read: false }
  ],
  notifPrefs: { homework: true, lessons: true, announcements: true },
  chatHistory: [
    { sender: 'ai', text: 'Assalomu alaykum! Welcome to Iskandar AI Teacher. Ask me about English grammar, IELTS Speaking Band 8 tips, vocabulary differences, or Uzbek-English translations!' }
  ]
};

// ================= PERSISTENCE HELPERS =================
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      appState = { ...appState, ...parsed };
    }
  } catch (e) {
    console.warn('Could not load saved state:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.warn('Could not save state:', e);
  }
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--green)"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

// ================= AUTHENTICATION LOGIC =================
function fillDemoLogin(id, pass) {
  switchAuthTab('login');
  document.getElementById('login-identifier').value = id;
  document.getElementById('login-password').value = pass;
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  document.getElementById(`${tab}-form`).classList.add('active');
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  const icon = btn.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const ident = document.getElementById('login-identifier').value.trim();
  const pass = document.getElementById('login-password').value.trim();
  const errBox = document.getElementById('login-error');

  const user = appState.students.find(
    s => (s.id.toLowerCase() === ident.toLowerCase() || s.phone.replace(/\s+/g, '') === ident.replace(/\s+/g, '')) && s.password === pass
  );

  if (!user) {
    errBox.textContent = 'Invalid Student ID/Phone or Password. Try demo account ID-202601 / student123.';
    errBox.classList.remove('hidden');
    return;
  }

  errBox.classList.add('hidden');
  appState.currentUser = user;
  saveState();
  enterApplication();
});

document.getElementById('register-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const level = document.getElementById('reg-level').value;
  const password = document.getElementById('reg-password').value.trim();

  const newId = 'ID-' + Math.floor(202603 + Math.random() * 899);
  const newStudent = {
    id: newId,
    phone,
    password,
    name,
    level,
    group: `${level.slice(0, 3).toUpperCase()}-01 (MWF 18:00)`,
    teacher: 'Mr. Alexander Vance',
    branch: 'Tashkent — Yunusabad Campus',
    enrollmentDate: new Date().toISOString().split('T')[0],
    xp: 500,
    streak: 1,
    attendanceRate: 100,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`
  };

  appState.students.push(newStudent);
  appState.currentUser = newStudent;
  saveState();
  showToast(`Welcome ${name}! Your Student ID is ${newId}`);
  enterApplication();
});

document.getElementById('forgot-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const val = document.getElementById('forgot-input').value.trim();
  const msg = document.getElementById('forgot-msg');
  msg.textContent = `Demo SMS verification code (4829) sent to ${val}.`;
  msg.classList.remove('hidden');
});

function logoutUser() {
  appState.currentUser = null;
  saveState();
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
}

function enterApplication() {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  applyTheme();
  applyLanguage();
  syncHeaderUI();
  navigateTo(appState.currentPage || 'dashboard');
}

// ================= HEADER, THEME & NAVIGATION =================
function syncHeaderUI() {
  const u = appState.currentUser;
  if (!u) return;
  document.getElementById('header-user-name').textContent = u.name;
  document.getElementById('header-user-id').textContent = u.id;
  document.getElementById('header-avatar').src = u.avatar;
  document.getElementById('header-xp').textContent = u.xp.toLocaleString();
  document.getElementById('header-streak').textContent = u.streak;

  const pendingHw = appState.homework.filter(h => h.status === 'pending').length;
  const hwBadge = document.getElementById('nav-hw-badge');
  hwBadge.textContent = pendingHw;
  hwBadge.style.display = pendingHw > 0 ? 'inline-block' : 'none';

  const unreadNotifs = appState.notifications.filter(n => !n.read).length;
  const notifBadge = document.getElementById('nav-notif-badge');
  notifBadge.textContent = unreadNotifs;
  notifBadge.style.display = unreadNotifs > 0 ? 'inline-block' : 'none';
  document.getElementById('header-notif-dot').style.display = unreadNotifs > 0 ? 'block' : 'none';
}

function addXP(amount, reason) {
  appState.currentUser.xp += amount;
  const idx = appState.students.findIndex(s => s.id === appState.currentUser.id);
  if (idx !== -1) appState.students[idx].xp = appState.currentUser.xp;
  saveState();
  syncHeaderUI();
  if (reason) showToast(`+${amount} XP — ${reason}`);
}

function toggleTheme() {
  appState.theme = appState.theme === 'light' ? 'dark' : 'light';
  saveState();
  applyTheme();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', appState.theme);
  document.documentElement.setAttribute('data-profile-theme', appState.profileTheme || 'default');
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.className = appState.theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

function changeLanguage(lang) {
  appState.lang = lang;
  saveState();
  applyLanguage();
  navigateTo(appState.currentPage);
}

function applyLanguage() {
  const dict = I18N[appState.lang] || I18N.en;
  document.getElementById('header-lang-select').value = appState.lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
}

function toggleSidebar(open) {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (open) {
    sidebar.classList.add('open');
    overlay.classList.add('active');
  } else {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
  }
}

document.querySelectorAll('.nav-item').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const page = link.getAttribute('data-page');
    navigateTo(page);
    toggleSidebar(false);
  });
});

function navigateTo(page) {
  appState.currentPage = page;
  saveState();

  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.getAttribute('data-page') === page);
  });

  const dict = I18N[appState.lang] || I18N.en;
  const labelKey = 'page_' + (page === 'ai-teacher' ? 'ai' : page === 'vocabulary' ? 'vocab' : page);
  document.getElementById('topbar-page-title').textContent = dict[labelKey] || page.toUpperCase();

  const container = document.getElementById('page-container');
  const renderers = {
    'dashboard': renderDashboard,
    'courses': renderCourses,
    'videos': renderVideos,
    'homework': renderHomework,
    'speaking': renderSpeaking,
    'ai-teacher': renderAITeacher,
    'vocabulary': renderVocabulary,
    'grammar': renderGrammar,
    'tests': renderTests,
    'attendance': renderAttendance,
    'progress': renderProgress,
    'leaderboard': renderLeaderboard,
    'rewards': renderRewards,
    'shop': renderShop,
    'notifications': renderNotifications,
    'profile': renderProfile,
    'settings': renderSettings
  };

  if (renderers[page]) {
    renderers[page](container);
  }
}

// ================= MODAL HELPERS =================
function openModal(title, htmlContent) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = htmlContent;
  document.getElementById('app-modal').classList.remove('hidden');
}
function closeModal() {
  document.getElementById('app-modal').classList.add('hidden');
}
function closeModalOnBackdrop(e) {
  if (e.target.id === 'app-modal') closeModal();
}

// ================= 1. DASHBOARD PAGE =================
function renderDashboard(el) {
  const u = appState.currentUser;
  const dict = I18N[appState.lang] || I18N.en;
  const activeCourse = appState.courses.find(c => c.title.includes(u.level)) || appState.courses[3];
  const coursePct = Math.round((activeCourse.completedLessons / activeCourse.totalLessons) * 100);
  const totalCompletedLessons = appState.courses.reduce((sum, c) => sum + c.completedLessons, 0);
  const pendingHw = appState.homework.filter(h => h.status === 'pending').length;

  el.innerHTML = `
    <div class="hero-banner">
      <div>
        <span class="hero-level-pill"><i class="fa-solid fa-star"></i> ${u.level} • ${u.group}</span>
        <h1>${dict.welcome}</h1>
        <p>Hello <strong>${u.name}</strong> (${u.id})! You are currently studying with <strong>${u.teacher}</strong>. Keep your ${u.streak}-day streak alive today.</p>
        <div class="hero-actions">
          <button class="btn btn-gold" onclick="navigateTo('videos')"><i class="fa-solid fa-play"></i> Continue Learning</button>
          <button class="btn btn-secondary" style="background:rgba(255,255,255,0.14);color:#fff;border:none;" onclick="navigateTo('ai-teacher')"><i class="fa-solid fa-robot"></i> Ask AI Teacher</button>
        </div>
      </div>
      <div style="text-align:center;z-index:1;background:rgba(255,255,255,0.1);padding:18px 24px;border-radius:16px;backdrop-filter:blur(6px);">
        <img src="${u.avatar}" alt="Student" style="width:72px;height:72px;border-radius:50%;border:3px solid var(--gold);margin-bottom:8px;" />
        <div style="font-weight:700;">${appState.activeBadge}</div>
        <div style="font-size:0.78rem;color:#CBD5E1;">Level ${Math.floor(u.xp / 500) + 1} Scholar</div>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:24px;">
      <div class="card kpi-card">
        <div class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);"><i class="fa-solid fa-layer-group"></i></div>
        <div>
          <div class="kpi-label">English Level</div>
          <div class="kpi-value">${u.level}</div>
          <div class="kpi-sub">Active Track</div>
        </div>
      </div>
      <div class="card kpi-card">
        <div class="kpi-icon" style="background:var(--green-soft);color:var(--green);"><i class="fa-solid fa-calendar-check"></i></div>
        <div>
          <div class="kpi-label">Attendance Rate</div>
          <div class="kpi-value">${u.attendanceRate}%</div>
          <div class="kpi-sub">Excellent standing</div>
        </div>
      </div>
      <div class="card kpi-card">
        <div class="kpi-icon" style="background:var(--gold-soft);color:#D97706;"><i class="fa-solid fa-coins"></i></div>
        <div>
          <div class="kpi-label">Total XP Points</div>
          <div class="kpi-value">${u.xp.toLocaleString()}</div>
          <div class="kpi-sub"><i class="fa-solid fa-fire"></i> ${u.streak}-day streak</div>
        </div>
      </div>
      <div class="card kpi-card">
        <div class="kpi-icon" style="background:var(--red-soft);color:var(--red);"><i class="fa-solid fa-book-open-reader"></i></div>
        <div>
          <div class="kpi-label">Lessons & Homework</div>
          <div class="kpi-value">${totalCompletedLessons} Done</div>
          <div class="kpi-sub" style="color:${pendingHw ? 'var(--red)' : 'var(--green)'};">${pendingHw} pending tasks</div>
        </div>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:24px;">
      <div class="card">
        <div class="section-header">
          <h3><i class="fa-solid fa-graduation-cap" style="color:var(--primary)"></i> Current Active Course</h3>
          <span class="badge badge-blue">${coursePct}% Complete</span>
        </div>
        <h4 style="font-size:1.15rem;margin-bottom:4px;">${activeCourse.title} (${activeCourse.level})</h4>
        <p style="color:var(--text-muted);font-size:0.88rem;margin-bottom:14px;">Instructor: ${activeCourse.teacher} • ${activeCourse.completedLessons}/${activeCourse.totalLessons} Lessons</p>
        <div class="progress-track" style="margin-bottom:16px;">
          <div class="progress-fill" style="width:${coursePct}%"></div>
        </div>
        <div style="display:flex;gap:10px;">
          <button class="btn btn-primary btn-sm" onclick="navigateTo('courses')">View Syllabus</button>
          <button class="btn btn-secondary btn-sm" onclick="navigateTo('videos')">Watch Video Lesson</button>
        </div>
      </div>

      <div class="card">
        <div class="section-header">
          <h3><i class="fa-solid fa-chart-column" style="color:var(--green)"></i> Weekly XP Activity</h3>
          <span class="badge badge-green-soft">+480 XP this week</span>
        </div>
        <canvas id="dash-weekly-chart" width="460" height="150" style="width:100%;height:150px;"></canvas>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="section-header">
          <h3><i class="fa-solid fa-list-check" style="color:var(--gold)"></i> Pending Homework</h3>
          <a href="#" class="text-link" onclick="navigateTo('homework');return false;">View All</a>
        </div>
        ${appState.homework.slice(0, 2).map(hw => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-color);">
            <div>
              <div style="font-weight:600;font-size:0.92rem;">${hw.title}</div>
              <div style="font-size:0.78rem;color:var(--text-muted);">Due: ${hw.dueDate} • +${hw.xpReward} XP</div>
            </div>
            <span class="badge ${hw.status === 'completed' ? 'badge-green-soft' : 'badge-gold-soft'}">${hw.status.toUpperCase()}</span>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="section-header">
          <h3><i class="fa-solid fa-bolt" style="color:var(--primary)"></i> Daily Quick Actions</h3>
        </div>
        <div class="grid-2" style="gap:12px;">
          <button class="btn btn-secondary" onclick="navigateTo('speaking')"><i class="fa-solid fa-microphone"></i> Speaking Mic</button>
          <button class="btn btn-secondary" onclick="navigateTo('vocabulary')"><i class="fa-solid fa-clone"></i> Flashcards</button>
          <button class="btn btn-secondary" onclick="navigateTo('tests')"><i class="fa-solid fa-stopwatch"></i> 20-Q Mock Exam</button>
          <button class="btn btn-secondary" onclick="navigateTo('shop')"><i class="fa-solid fa-store"></i> Spend XP</button>
        </div>
      </div>
    </div>
  `;

  drawBarChart('dash-weekly-chart', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [65, 90, 50, 110, 85, 45, 75], '#2563EB');
}

// ================= 2. MY COURSES PAGE =================
function renderCourses(el) {
  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>Academic English & IELTS Programs</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Structured CEFR levels from Beginner (A1) to IELTS Band 8.0+ Preparation.</p>
      </div>
    </div>
    <div class="grid-3">
      ${appState.courses.map(c => {
        const pct = Math.round((c.completedLessons / c.totalLessons) * 100);
        return `
          <div class="card course-card">
            <div class="course-cover" style="background:linear-gradient(135deg, ${c.color}, #101D35);">
              <div class="course-cover-content">
                <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;margin-bottom:6px;">${c.level}</span>
                <h3 style="color:#fff;font-size:1.2rem;">${c.title}</h3>
              </div>
            </div>
            <div class="course-body">
              <div>
                <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:12px;">${c.description}</p>
                <div class="course-meta">
                  <span><i class="fa-solid fa-chalkboard-user"></i> ${c.teacher}</span>
                  <span><strong>${c.completedLessons}/${c.totalLessons}</strong> lessons</span>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px;">
                  <span>Course Progress</span>
                  <span>${pct}%</span>
                </div>
                <div class="progress-track" style="margin-bottom:16px;">
                  <div class="progress-fill ${pct === 100 ? 'green' : ''}" style="width:${pct}%"></div>
                </div>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-primary btn-sm" style="flex:1;" onclick="openCourseDetail('${c.id}')">Continue Learning</button>
                <button class="btn btn-secondary btn-sm" onclick="openCourseDetail('${c.id}')"><i class="fa-solid fa-circle-info"></i></button>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function openCourseDetail(courseId) {
  const c = appState.courses.find(x => x.id === courseId);
  if (!c) return;
  const pct = Math.round((c.completedLessons / c.totalLessons) * 100);

  openModal(`${c.title} — Course Overview`, `
    <div style="margin-bottom:16px;">
      <span class="badge badge-blue">${c.level}</span>
      <span class="badge badge-green-soft" style="margin-left:6px;">Instructor: ${c.teacher}</span>
    </div>
    <p style="color:var(--text-muted);margin-bottom:16px;">${c.description}</p>
    <div style="background:var(--bg-subtle);padding:14px;border-radius:12px;margin-bottom:18px;">
      <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:8px;">
        <span>Completed: ${c.completedLessons} of ${c.totalLessons} Lessons</span>
        <span>${pct}%</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    <h4 style="margin-bottom:10px;">Course Syllabus Modules</h4>
    <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;margin-bottom:20px;">
      ${c.syllabus.map((s, i) => `
        <li style="padding:10px 12px;border:1px solid var(--border-color);border-radius:8px;display:flex;align-items:center;gap:10px;">
          <i class="fa-solid fa-circle-check" style="color:${i < 2 ? 'var(--green)' : 'var(--text-muted)'}"></i>
          <span>${s}</span>
        </li>
      `).join('')}
    </ul>
    <div style="display:flex;gap:10px;justify-content:flex-end;">
      ${c.completedLessons < c.totalLessons ? `<button class="btn btn-green" onclick="completeNextCourseLesson('${c.id}')"><i class="fa-solid fa-check"></i> Mark Next Lesson Complete (+50 XP)</button>` : ''}
      <button class="btn btn-primary" onclick="closeModal();navigateTo('videos')">Go to Video Player</button>
    </div>
  `);
}

function completeNextCourseLesson(courseId) {
  const c = appState.courses.find(x => x.id === courseId);
  if (c && c.completedLessons < c.totalLessons) {
    c.completedLessons += 1;
    addXP(50, `Completed lesson in ${c.title}`);
    openCourseDetail(courseId);
    if (appState.currentPage === 'courses') renderCourses(document.getElementById('page-container'));
  }
}

// ================= 3. VIDEO LESSONS PLATFORM =================
function renderVideos(el) {
  const idx = VIDEO_LESSONS_DATA.findIndex(v => v.id === appState.activeVideoId);
  const current = VIDEO_LESSONS_DATA[idx >= 0 ? idx : 0];
  const isDone = appState.completedVideos.includes(current.id);
  const overallPct = Math.round((appState.completedVideos.length / VIDEO_LESSONS_DATA.length) * 100);

  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>Interactive Video Classroom</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Watch HD grammar & IELTS strategy lectures and earn XP per completed video.</p>
      </div>
      <div style="min-width:210px;">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:4px;">
          <span>Video Progress</span><span>${overallPct}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill green" style="width:${overallPct}%"></div></div>
      </div>
    </div>

    <div class="video-layout">
      <div class="card">
        <div class="video-player-box" style="margin-bottom:16px;">
          <video id="lesson-video-player" controls poster="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80">
            <source src="${current.url}" type="video/mp4">
            Your browser does not support HTML5 video.
          </video>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <span class="badge badge-blue">${current.module}</span>
            <h3 style="margin-top:6px;">${current.title}</h3>
          </div>
          <button class="btn ${isDone ? 'btn-secondary' : 'btn-green'}" onclick="toggleVideoCompleted('${current.id}')">
            <i class="fa-solid ${isDone ? 'fa-circle-check' : 'fa-check'}"></i>
            ${isDone ? 'Completed' : 'Mark as Completed (+40 XP)'}
          </button>
        </div>
        <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:18px;">${current.description}</p>
        <div style="display:flex;justify-content:space-between;border-top:1px solid var(--border-color);padding-top:14px;">
          <button class="btn btn-secondary" ${idx <= 0 ? 'disabled' : ''} onclick="selectVideo('${VIDEO_LESSONS_DATA[Math.max(0, idx - 1)].id}')">
            <i class="fa-solid fa-arrow-left"></i> Previous Lesson
          </button>
          <button class="btn btn-primary" ${idx >= VIDEO_LESSONS_DATA.length - 1 ? 'disabled' : ''} onclick="selectVideo('${VIDEO_LESSONS_DATA[Math.min(VIDEO_LESSONS_DATA.length - 1, idx + 1)].id}')">
            Next Lesson <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom:14px;">Course Playlist (${appState.completedVideos.length}/${VIDEO_LESSONS_DATA.length})</h3>
        <div class="lesson-playlist">
          ${VIDEO_LESSONS_DATA.map((v, i) => {
            const done = appState.completedVideos.includes(v.id);
            return `
              <div class="playlist-item ${v.id === current.id ? 'active' : ''} ${done ? 'completed' : ''}" onclick="selectVideo('${v.id}')">
                <div class="playlist-num">${done ? '<i class="fa-solid fa-check"></i>' : i + 1}</div>
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:600;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${v.title}</div>
                  <div style="font-size:0.76rem;color:var(--text-muted);">${v.module} • ${v.duration}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function selectVideo(id) {
  appState.activeVideoId = id;
  saveState();
  renderVideos(document.getElementById('page-container'));
}

function toggleVideoCompleted(id) {
  if (!appState.completedVideos.includes(id)) {
    appState.completedVideos.push(id);
    addXP(40, 'Video lesson completed');
  } else {
    appState.completedVideos = appState.completedVideos.filter(x => x !== id);
    saveState();
  }
  renderVideos(document.getElementById('page-container'));
}

// ================= 4. HOMEWORK MANAGEMENT =================
function renderHomework(el) {
  const pending = appState.homework.filter(h => h.status === 'pending');
  const completed = appState.homework.filter(h => h.status === 'completed');

  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>Homework & Assignments</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Submit written essays or attach files before deadlines to earn XP.</p>
      </div>
      <div style="display:flex;gap:10px;">
        <span class="badge badge-gold-soft">${pending.length} Pending</span>
        <span class="badge badge-green-soft">${completed.length} Completed</span>
      </div>
    </div>

    <div class="grid-2">
      <div>
        <h3 style="margin-bottom:14px;">Pending Tasks</h3>
        ${pending.length === 0 ? '<div class="card"><p style="color:var(--text-muted);">All homework completed! Great job.</p></div>' : pending.map(hw => `
          <div class="card" style="margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
              <span class="badge badge-blue">${hw.course}</span>
              <span class="badge badge-red-soft"><i class="fa-regular fa-clock"></i> Due ${hw.dueDate}</span>
            </div>
            <h4 style="margin-bottom:8px;">${hw.title}</h4>
            <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:14px;">${hw.instructions}</p>
            <button class="btn btn-primary btn-sm" onclick="openHomeworkModal('${hw.id}')">
              <i class="fa-solid fa-paper-plane"></i> Open & Submit (+${hw.xpReward} XP)
            </button>
          </div>
        `).join('')}
      </div>

      <div>
        <h3 style="margin-bottom:14px;">Submitted & Graded</h3>
        ${completed.map(hw => `
          <div class="card" style="margin-bottom:16px;border-left:4px solid var(--green);">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
              <span class="badge badge-green-soft"><i class="fa-solid fa-check"></i> Submitted</span>
              <span style="font-size:0.78rem;color:var(--text-muted);">${hw.submittedAt}</span>
            </div>
            <h4 style="margin-bottom:6px;">${hw.title}</h4>
            <p style="font-size:0.85rem;background:var(--bg-subtle);padding:10px;border-radius:8px;margin-bottom:8px;">"${hw.submissionText}"</p>
            ${hw.attachedFile ? `<div style="font-size:0.8rem;color:var(--primary);"><i class="fa-solid fa-paperclip"></i> ${hw.attachedFile}</div>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function openHomeworkModal(hwId) {
  const hw = appState.homework.find(h => h.id === hwId);
  if (!hw) return;

  openModal('Submit Homework Assignment', `
    <span class="badge badge-blue" style="margin-bottom:8px;">${hw.course} • Due ${hw.dueDate}</span>
    <h4 style="margin-bottom:8px;">${hw.title}</h4>
    <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:16px;">${hw.instructions}</p>
    <form onsubmit="submitHomeworkForm(event, '${hw.id}')">
      <div class="form-group">
        <label>Your Written Answer</label>
        <textarea id="hw-answer-text" rows="5" placeholder="Type your essay or answers here..." required></textarea>
      </div>
      <div class="form-group">
        <label>Attach Document / Audio (Optional)</label>
        <input type="file" id="hw-file-input" />
      </div>
      <button type="submit" class="btn btn-green btn-block"><i class="fa-solid fa-check-circle"></i> Confirm & Submit Homework</button>
    </form>
  `);
}

function submitHomeworkForm(e, hwId) {
  e.preventDefault();
  const hw = appState.homework.find(h => h.id === hwId);
  const text = document.getElementById('hw-answer-text').value.trim();
  const fileInput = document.getElementById('hw-file-input');
  const fileName = fileInput.files && fileInput.files[0] ? fileInput.files[0].name : '';

  hw.status = 'completed';
  hw.submissionText = text;
  hw.attachedFile = fileName;
  hw.submittedAt = new Date().toLocaleString();

  closeModal();
  addXP(hw.xpReward, `Submitted "${hw.title}"`);
  renderHomework(document.getElementById('page-container'));
}

// ================= 5. SPEAKING PRACTICE STUDIO =================
let mediaRecorder = null;
let audioChunks = [];
let recInterval = null;
let recSeconds = 0;

function renderSpeaking(el) {
  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>IELTS Speaking Practice Studio</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Practice Part 1, Part 2 Cue Cards, and Part 3 discussions using your browser microphone.</p>
      </div>
    </div>

    <div class="card" style="background:var(--primary-soft);border-color:var(--primary);margin-bottom:20px;display:flex;gap:12px;align-items:center;">
      <i class="fa-solid fa-circle-info" style="color:var(--primary);font-size:1.3rem;"></i>
      <div style="font-size:0.88rem;">
        <strong>Architecture Note:</strong> Browser audio recording and playback run locally via the MediaRecorder API. Automated pronunciation scoring and AI speech evaluation require connecting an external Speech-to-Text or AI Audio API.
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" onclick="generateSpeakingPrompt('part1')">IELTS Part 1</button>
          <button class="btn btn-secondary btn-sm" onclick="generateSpeakingPrompt('part2')">IELTS Part 2 (Cue Card)</button>
          <button class="btn btn-secondary btn-sm" onclick="generateSpeakingPrompt('part3')">IELTS Part 3</button>
        </div>
        <div style="background:var(--bg-subtle);padding:18px;border-radius:12px;min-height:130px;margin-bottom:16px;">
          <span class="badge badge-gold-soft" id="speaking-part-label">IELTS SPEAKING PART 1</span>
          <h4 id="speaking-prompt-text" style="margin-top:10px;line-height:1.5;">${SPEAKING_PROMPTS.part1[0]}</h4>
        </div>
        <h4 style="font-size:0.9rem;margin-bottom:8px;"><i class="fa-solid fa-wand-magic-sparkles" style="color:var(--gold)"></i> Band 8 Vocabulary Boosters</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-blue">To be honest...</span>
          <span class="badge badge-blue">From my perspective</span>
          <span class="badge badge-blue">Play a pivotal role</span>
          <span class="badge badge-blue">On a regular basis</span>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom:14px;">Voice Recorder</h3>
        <div class="recorder-box">
          <div id="rec-status-label" style="font-size:0.85rem;font-weight:600;color:var(--text-muted);">Ready to record</div>
          <div class="rec-timer" id="rec-timer-display">00:00</div>
          <div style="display:flex;gap:12px;justify-content:center;margin-bottom:16px;">
            <button id="btn-start-rec" class="btn btn-danger" onclick="startSpeakingRecording()"><i class="fa-solid fa-microphone"></i> Start Recording</button>
            <button id="btn-stop-rec" class="btn btn-secondary" disabled onclick="stopSpeakingRecording()"><i class="fa-solid fa-stop"></i> Stop</button>
          </div>
          <audio id="speaking-audio-playback" controls class="hidden" style="width:100%;margin-top:10px;"></audio>
        </div>
      </div>
    </div>
  `;
}

function generateSpeakingPrompt(part) {
  const list = SPEAKING_PROMPTS[part];
  const randomQ = list[Math.floor(Math.random() * list.length)];
  const labels = { part1: 'IELTS SPEAKING PART 1', part2: 'IELTS SPEAKING PART 2 (2 MIN)', part3: 'IELTS SPEAKING PART 3' };
  document.getElementById('speaking-part-label').textContent = labels[part];
  document.getElementById('speaking-prompt-text').textContent = randomQ;
}

async function startSpeakingRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];
    mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: 'audio/webm' });
      const url = URL.createObjectURL(blob);
      const audioEl = document.getElementById('speaking-audio-playback');
      audioEl.src = url;
      audioEl.classList.remove('hidden');
      stream.getTracks().forEach(t => t.stop());
      addXP(35, 'Completed speaking practice recording');
    };

    mediaRecorder.start();
    recSeconds = 0;
    document.getElementById('btn-start-rec').disabled = true;
    document.getElementById('btn-stop-rec').disabled = false;
    document.getElementById('rec-status-label').innerHTML = '<span class="rec-pulse"></span> Recording in progress...';

    recInterval = setInterval(() => {
      recSeconds++;
      const mins = String(Math.floor(recSeconds / 60)).padStart(2, '0');
      const secs = String(recSeconds % 60).padStart(2, '0');
      const timerEl = document.getElementById('rec-timer-display');
      if (timerEl) timerEl.textContent = `${mins}:${secs}`;
    }, 1000);
  } catch (err) {
    showToast('Microphone permission denied or unavailable in this browser.');
  }
}

function stopSpeakingRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }
  clearInterval(recInterval);
  document.getElementById('btn-start-rec').disabled = false;
  document.getElementById('btn-stop-rec').disabled = true;
  document.getElementById('rec-status-label').textContent = 'Recording saved! Listen to your playback below:';
}

// ================= 6. AI TEACHER ASSISTANT =================
function renderAITeacher(el) {
  el.innerHTML = `
    <div class="card chat-shell">
      <div class="chat-header">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="brand-icon"><i class="fa-solid fa-robot"></i></div>
          <div>
            <h3 style="font-size:1.05rem;">Iskandar AI Tutor</h3>
            <span style="font-size:0.78rem;color:var(--green);"><i class="fa-solid fa-circle"></i> Online • Demo Interactive Engine (API-Ready)</span>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="clearAIChat()">Clear Chat</button>
      </div>

      <div class="chat-messages" id="ai-chat-messages">
        ${appState.chatHistory.map(m => `
          <div class="msg-bubble ${m.sender === 'user' ? 'msg-user' : 'msg-ai'}">${m.text}</div>
        `).join('')}
      </div>

      <div class="chat-suggestions">
        <button class="chip-btn" onclick="sendSuggestedAI('Explain Present Perfect vs Past Simple')">Present Perfect vs Past Simple</button>
        <button class="chip-btn" onclick="sendSuggestedAI('Give me an IELTS Speaking Part 2 topic')">IELTS Speaking Prompt</button>
        <button class="chip-btn" onclick="sendSuggestedAI('Translate to English: Bilim olish kelajak kalitidir')">Translate Uzbek → English</button>
        <button class="chip-btn" onclick="sendSuggestedAI('Difference between Make and Do')">Make vs Do</button>
      </div>

      <form class="chat-input-bar" onsubmit="handleAIChatSubmit(event)">
        <input type="text" id="ai-chat-input" placeholder="Ask a grammar question, request vocabulary, or translate..." required />
        <button type="submit" class="btn btn-primary"><i class="fa-solid fa-paper-plane"></i> Send</button>
      </form>
    </div>
  `;
  const box = document.getElementById('ai-chat-messages');
  box.scrollTop = box.scrollHeight;
}

function sendSuggestedAI(promptText) {
  document.getElementById('ai-chat-input').value = promptText;
  handleAIChatSubmit(new Event('submit'));
}

function handleAIChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('ai-chat-input');
  const text = input.value.trim();
  if (!text) return;

  appState.chatHistory.push({ sender: 'user', text });
  const reply = generateAIResponse(text);
  appState.chatHistory.push({ sender: 'ai', text: reply });
  saveState();
  renderAITeacher(document.getElementById('page-container'));
}

function generateAIResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('present perfect') || q.includes('past simple')) {
    return '<strong>Present Perfect (have/has + V3)</strong> focuses on life experiences or past actions with a present result (e.g., <em>"I have finished my homework"</em>). <strong>Past Simple (V2)</strong> is used when a specific finished time is mentioned (e.g., <em>"I finished my homework at 7 PM yesterday"</em>).';
  }
  if (q.includes('speaking') || q.includes('ielts')) {
    return 'Here is a Band 8 Speaking Cue Card: <strong>"Describe an innovation that changed your daily routine."</strong> Tip: Use signpost phrases like <em>"To kick things off..."</em> and <em>"What struck me most was..."</em>.';
  }
  if (q.includes('translate') || q.includes('bilim')) {
    return '<strong>Translation:</strong> "Acquiring knowledge is the key to the future."<br><strong>Academic Upgrade:</strong> "Pursuing knowledge serves as the cornerstone of future success."';
  }
  if (q.includes('make') || q.includes('do')) {
    return 'Use <strong>MAKE</strong> when creating or producing something (<em>make a decision, make progress, make a mistake</em>). Use <strong>DO</strong> for tasks, work, and general activities (<em>do homework, do research, do your best</em>).';
  }
  return `Great question! In academic English, clarity and precision matter most. Try structuring your idea with a clear topic sentence, a supporting reason, and a concrete example. <em>(Note: Connect a live LLM endpoint in script.js for open-ended generative answers.)</em>`;
}

function clearAIChat() {
  appState.chatHistory = [appState.chatHistory[0]];
  saveState();
  renderAITeacher(document.getElementById('page-container'));
}

// ================= 7. VOCABULARY & FLASHCARDS =================
let vocabFilterCat = 'All';
let vocabSearchQuery = '';

function renderVocabulary(el) {
  const filtered = VOCAB_DATA.filter(w => {
    const matchCat = vocabFilterCat === 'All' || (vocabFilterCat === 'Favorites' ? appState.favorites.includes(w.id) : w.cat === vocabFilterCat);
    const matchSearch = w.en.toLowerCase().includes(vocabSearchQuery.toLowerCase()) || w.uz.toLowerCase().includes(vocabSearchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const cardWord = VOCAB_DATA[appState.flashcardIndex % VOCAB_DATA.length];

  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>Smart Vocabulary & Flashcards</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Master high-frequency IELTS & Academic English words with Uzbek translations.</p>
      </div>
      <button class="btn ${appState.dailyChallengeClaimed ? 'btn-secondary' : 'btn-gold'}" ${appState.dailyChallengeClaimed ? 'disabled' : ''} onclick="claimDailyVocabChallenge()">
        <i class="fa-solid fa-star"></i> ${appState.dailyChallengeClaimed ? 'Daily Challenge Completed' : 'Complete Daily Vocab Challenge (+75 XP)'}
      </button>
    </div>

    <!-- INTERACTIVE FLASHCARD -->
    <div class="card" style="margin-bottom:24px;text-align:center;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span class="badge badge-blue">Interactive Flashcard ${appState.flashcardIndex + 1} / ${VOCAB_DATA.length}</span>
        <span style="font-size:0.82rem;color:var(--text-muted);">Click card to flip</span>
      </div>
      <div class="flashcard-scene" onclick="flipFlashcard()">
        <div class="flashcard-inner ${appState.flashcardFlipped ? 'flipped' : ''}">
          <div class="flashcard-face flashcard-front">
            <span class="badge badge-gold-soft" style="margin-bottom:12px;">${cardWord.cat}</span>
            <h2 style="font-size:2rem;margin-bottom:6px;">${cardWord.en}</h2>
            <p style="color:var(--text-muted);font-family:monospace;">${cardWord.ipa}</p>
            <button type="button" class="btn btn-secondary btn-sm" style="margin-top:16px;" onclick="event.stopPropagation();speakWord('${cardWord.en}')">
              <i class="fa-solid fa-volume-high"></i> Pronounce
            </button>
          </div>
          <div class="flashcard-face flashcard-back">
            <div style="font-size:0.82rem;color:var(--gold);font-weight:700;margin-bottom:8px;">UZBEK TRANSLATION</div>
            <h3 style="color:#fff;font-size:1.55rem;margin-bottom:14px;">${cardWord.uz}</h3>
            <p style="color:#E2E8F0;font-size:0.92rem;font-style:italic;">"${cardWord.example}"</p>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:12px;justify-content:center;">
        <button class="btn btn-secondary" onclick="prevFlashcard()"><i class="fa-solid fa-arrow-left"></i> Previous</button>
        <button class="btn btn-primary" onclick="flipFlashcard()"><i class="fa-solid fa-rotate"></i> Flip Card</button>
        <button class="btn btn-secondary" onclick="nextFlashcard()">Next <i class="fa-solid fa-arrow-right"></i></button>
      </div>
    </div>

    <!-- SEARCH & FILTER -->
    <div style="display:flex;gap:12px;margin-bottom:18px;flex-wrap:wrap;">
      <input type="text" placeholder="Search English or Uzbek word..." value="${vocabSearchQuery}" oninput="vocabSearchQuery=this.value;renderVocabulary(document.getElementById('page-container'))" style="max-width:300px;" />
      ${['All', 'Favorites', 'Academic', 'IELTS', 'Speaking', 'Business'].map(cat => `
        <button class="btn btn-sm ${vocabFilterCat === cat ? 'btn-primary' : 'btn-secondary'}" onclick="vocabFilterCat='${cat}';renderVocabulary(document.getElementById('page-container'))">${cat}</button>
      `).join('')}
    </div>

    <div class="grid-2">
      ${filtered.map(w => {
        const isFav = appState.favorites.includes(w.id);
        return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;">
              <div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <h3 style="font-size:1.15rem;">${w.en}</h3>
                  <span style="color:var(--text-muted);font-size:0.85rem;">${w.ipa}</span>
                  <button class="icon-btn" style="width:30px;height:30px;" onclick="speakWord('${w.en}')"><i class="fa-solid fa-volume-high"></i></button>
                </div>
                <div style="color:var(--primary);font-weight:700;margin:4px 0 8px;">${w.uz}</div>
              </div>
              <button class="icon-btn" onclick="toggleFavoriteWord('${w.id}')" style="color:${isFav ? 'var(--gold)' : 'var(--text-muted)'};">
                <i class="fa-${isFav ? 'solid' : 'regular'} fa-star"></i>
              </button>
            </div>
            <p style="font-size:0.86rem;color:var(--text-muted);font-style:italic;">"${w.example}"</p>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function flipFlashcard() {
  appState.flashcardFlipped = !appState.flashcardFlipped;
  renderVocabulary(document.getElementById('page-container'));
}
function nextFlashcard() {
  appState.flashcardIndex = (appState.flashcardIndex + 1) % VOCAB_DATA.length;
  appState.flashcardFlipped = false;
  renderVocabulary(document.getElementById('page-container'));
}
function prevFlashcard() {
  appState.flashcardIndex = (appState.flashcardIndex - 1 + VOCAB_DATA.length) % VOCAB_DATA.length;
  appState.flashcardFlipped = false;
  renderVocabulary(document.getElementById('page-container'));
}
function toggleFavoriteWord(id) {
  if (appState.favorites.includes(id)) {
    appState.favorites = appState.favorites.filter(x => x !== id);
  } else {
    appState.favorites.push(id);
    showToast('Saved to Favorite Words');
  }
  saveState();
  renderVocabulary(document.getElementById('page-container'));
}
function speakWord(word) {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = 'en-US';
    window.speechSynthesis.speak(utter);
  }
}
function claimDailyVocabChallenge() {
  appState.dailyChallengeClaimed = true;
  addXP(75, 'Daily Vocabulary Challenge Completed');
  renderVocabulary(document.getElementById('page-container'));
}

// ================= 8. GRAMMAR LESSONS =================
let selectedGrammarId = 'g1';

function renderGrammar(el) {
  const topic = GRAMMAR_TOPICS.find(g => g.id === selectedGrammarId) || GRAMMAR_TOPICS[0];

  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>Interactive Grammar Reference & Drills</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">11 essential English grammar modules with formulas, examples, and instant checks.</p>
      </div>
    </div>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
      ${GRAMMAR_TOPICS.map(g => `
        <button class="btn btn-sm ${g.id === topic.id ? 'btn-primary' : 'btn-secondary'}" onclick="selectedGrammarId='${g.id}';renderGrammar(document.getElementById('page-container'))">
          ${g.title}
        </button>
      `).join('')}
    </div>

    <div class="grid-2">
      <div class="card">
        <span class="badge badge-blue" style="margin-bottom:10px;">FORMULA: ${topic.formula}</span>
        <h3 style="font-size:1.35rem;margin-bottom:10px;">${topic.title}</h3>
        <p style="color:var(--text-muted);margin-bottom:16px;">${topic.explanation}</p>
        <h4 style="font-size:0.9rem;margin-bottom:8px;">Key Examples:</h4>
        <ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;">
          ${topic.examples.map(ex => `<li style="font-weight:500;">${ex}</li>`).join('')}
        </ul>
      </div>

      <div class="card">
        <span class="badge badge-gold-soft" style="margin-bottom:10px;">QUICK PRACTICE EXERCISE</span>
        <h4 style="font-size:1.05rem;margin-bottom:16px;">${topic.question}</h4>
        <div style="display:flex;flex-direction:column;gap:10px;" id="grammar-options-box">
          ${topic.options.map((opt, idx) => `
            <button class="btn btn-secondary" style="justify-content:flex-start;" onclick="checkGrammarExercise('${topic.id}', ${idx}, this)">
              <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}
            </button>
          `).join('')}
        </div>
        <div id="grammar-feedback" style="margin-top:14px;font-weight:600;"></div>
      </div>
    </div>
  `;
}

function checkGrammarExercise(topicId, chosenIdx, btn) {
  const topic = GRAMMAR_TOPICS.find(g => g.id === topicId);
  const fb = document.getElementById('grammar-feedback');
  if (chosenIdx === topic.answer) {
    btn.style.background = 'var(--green)';
    btn.style.color = '#fff';
    fb.innerHTML = '<span style="color:var(--green);"><i class="fa-solid fa-circle-check"></i> Correct! +20 XP earned.</span>';
    addXP(20);
  } else {
    btn.style.background = 'var(--red)';
    btn.style.color = '#fff';
    fb.innerHTML = `<span style="color:var(--red);"><i class="fa-solid fa-circle-xmark"></i> Incorrect. Correct answer: ${topic.options[topic.answer]}</span>`;
  }
}

// ================= 9. TESTS & EXAMS (20 QUESTIONS) =================
let examState = {
  active: false,
  currentIndex: 0,
  answers: {},
  secondsLeft: 900,
  timerId: null,
  result: null
};

function renderTests(el) {
  if (examState.active) {
    const q = EXAM_QUESTIONS[examState.currentIndex];
    const mins = String(Math.floor(examState.secondsLeft / 60)).padStart(2, '0');
    const secs = String(examState.secondsLeft % 60).padStart(2, '0');

    el.innerHTML = `
      <div class="card">
        <div class="section-header" style="border-bottom:1px solid var(--border-color);padding-bottom:14px;">
          <div>
            <span class="badge badge-blue">Question ${examState.currentIndex + 1} of ${EXAM_QUESTIONS.length}</span>
            <h3 style="margin-top:6px;">Iskandar Comprehensive English Placement & IELTS Exam</h3>
          </div>
          <div style="font-family:monospace;font-size:1.35rem;font-weight:800;color:var(--red);" id="exam-timer">
            <i class="fa-solid fa-stopwatch"></i> ${mins}:${secs}
          </div>
        </div>

        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px;">
          ${EXAM_QUESTIONS.map((_, i) => `
            <button class="btn btn-sm ${i === examState.currentIndex ? 'btn-primary' : examState.answers[i] !== undefined ? 'btn-green' : 'btn-secondary'}"
              style="width:36px;padding:6px 0;" onclick="examState.currentIndex=${i};renderTests(document.getElementById('page-container'))">${i + 1}</button>
          `).join('')}
        </div>

        <h4 style="font-size:1.15rem;margin-bottom:18px;">${q.q}</h4>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:24px;">
          ${q.opts.map((opt, idx) => `
            <button class="btn ${examState.answers[examState.currentIndex] === idx ? 'btn-primary' : 'btn-secondary'}"
              style="justify-content:flex-start;padding:13px 16px;"
              onclick="examState.answers[${examState.currentIndex}]=${idx};renderTests(document.getElementById('page-container'))">
              <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}
            </button>
          `).join('')}
        </div>

        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <button class="btn btn-secondary" ${examState.currentIndex === 0 ? 'disabled' : ''} onclick="examState.currentIndex--;renderTests(document.getElementById('page-container'))">Previous</button>
          <div style="display:flex;gap:10px;">
            ${examState.currentIndex < EXAM_QUESTIONS.length - 1 ? `<button class="btn btn-primary" onclick="examState.currentIndex++;renderTests(document.getElementById('page-container'))">Next Question</button>` : ''}
            <button class="btn btn-green" onclick="submitFullExam()"><i class="fa-solid fa-flag-checkered"></i> Submit Test</button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (examState.result) {
    const r = examState.result;
    el.innerHTML = `
      <div class="card" style="margin-bottom:24px;text-align:center;">
        <span class="badge badge-green-soft">EXAM COMPLETED</span>
        <h2 style="font-size:2rem;margin:10px 0;">Your Score: ${r.score} / ${r.total} (${r.percent}%)</h2>
        <p style="color:var(--text-muted);margin-bottom:18px;">You earned +${r.score * 10} XP! Review your answers below.</p>
        <button class="btn btn-primary" onclick="examState.result=null;renderTests(document.getElementById('page-container'))">Back to Exam Center</button>
      </div>
      <div class="card">
        <h3 style="margin-bottom:14px;">Detailed Answer Review</h3>
        ${EXAM_QUESTIONS.map((q, i) => {
          const userAns = r.answers[i];
          const isCorrect = userAns === q.ans;
          return `
            <div style="padding:12px;border-bottom:1px solid var(--border-color);">
              <div style="font-weight:600;margin-bottom:4px;">${q.q}</div>
              <div style="font-size:0.86rem;color:${isCorrect ? 'var(--green)' : 'var(--red)'};">
                Your Answer: ${userAns !== undefined ? q.opts[userAns] : 'Unanswered'} ${isCorrect ? '✔' : `✘ (Correct: ${q.opts[q.ans]})`}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    return;
  }

  el.innerHTML = `
    <div class="grid-2" style="margin-bottom:24px;">
      <div class="card">
        <span class="badge badge-gold-soft" style="margin-bottom:10px;">OFFICIAL MOCK ASSESSMENT</span>
        <h2 style="margin-bottom:8px;">20-Question Comprehensive English Exam</h2>
        <p style="color:var(--text-muted);margin-bottom:18px;">Covers B1–C1 Grammar, Academic Vocabulary, Conditionals, Inversion, and IELTS Use of English. Time limit: 15 minutes.</p>
        <button class="btn btn-primary" onclick="startFullExam()"><i class="fa-solid fa-play"></i> Start 20-Question Exam</button>
      </div>
      <div class="card">
        <h3 style="margin-bottom:12px;">Exam Rules & Scoring</h3>
        <ul style="padding-left:18px;color:var(--text-muted);display:flex;flex-direction:column;gap:8px;font-size:0.9rem;">
          <li>Navigate freely between all 20 questions using the top number bar.</li>
          <li>Earn <strong>+10 XP</strong> for every correct answer upon submission.</li>
          <li>Instant breakdown of correct and incorrect answers after finishing.</li>
        </ul>
      </div>
    </div>

    <div class="card">
      <h3 style="margin-bottom:14px;">Test History</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Date</th><th>Assessment Name</th><th>Score</th><th>Percentage</th></tr></thead>
          <tbody>
            ${appState.testHistory.map(h => `
              <tr>
                <td>${h.date}</td>
                <td><strong>${h.title}</strong></td>
                <td>${h.score} / ${h.total}</td>
                <td><span class="badge ${h.percent >= 75 ? 'badge-green-soft' : 'badge-gold-soft'}">${h.percent}%</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function startFullExam() {
  examState = { active: true, currentIndex: 0, answers: {}, secondsLeft: 900, timerId: null, result: null };
  examState.timerId = setInterval(() => {
    examState.secondsLeft--;
    const tEl = document.getElementById('exam-timer');
    if (tEl) {
      const m = String(Math.floor(examState.secondsLeft / 60)).padStart(2, '0');
      const s = String(examState.secondsLeft % 60).padStart(2, '0');
      tEl.innerHTML = `<i class="fa-solid fa-stopwatch"></i> ${m}:${s}`;
    }
    if (examState.secondsLeft <= 0) submitFullExam();
  }, 1000);
  renderTests(document.getElementById('page-container'));
}

function submitFullExam() {
  clearInterval(examState.timerId);
  let score = 0;
  EXAM_QUESTIONS.forEach((q, i) => {
    if (examState.answers[i] === q.ans) score++;
  });
  const percent = Math.round((score / EXAM_QUESTIONS.length) * 100);
  const res = {
    date: new Date().toISOString().split('T')[0],
    title: '20-Question Comprehensive English Exam',
    score,
    total: EXAM_QUESTIONS.length,
    percent,
    answers: { ...examState.answers }
  };
  appState.testHistory.unshift(res);
  examState.active = false;
  examState.result = res;
  addXP(score * 10, `Scored ${percent}% on English Exam`);
  renderTests(document.getElementById('page-container'));
}

// ================= 10. ATTENDANCE PAGE =================
function renderAttendance(el) {
  const days = Array.from({ length: 30 }, (_, i) => {
    const d = i + 1;
    const isClassDay = [2, 4, 6, 9, 11, 13, 16, 18, 20, 23, 25, 27].includes(d);
    let status = '';
    if (isClassDay) {
      if (d === 13) status = 'absent';
      else if (d === 20) status = 'late';
      else status = 'present';
    }
    return { day: d, status };
  });

  el.innerHTML = `
    <div class="grid-4" style="margin-bottom:24px;">
      <div class="card kpi-card">
        <div class="kpi-icon" style="background:var(--green-soft);color:var(--green);"><i class="fa-solid fa-user-check"></i></div>
        <div><div class="kpi-label">Present</div><div class="kpi-value">10 Classes</div></div>
      </div>
      <div class="card kpi-card">
        <div class="kpi-icon" style="background:var(--gold-soft);color:#D97706;"><i class="fa-solid fa-clock"></i></div>
        <div><div class="kpi-label">Late</div><div class="kpi-value">1 Class</div></div>
      </div>
      <div class="card kpi-card">
        <div class="kpi-icon" style="background:var(--red-soft);color:var(--red);"><i class="fa-solid fa-user-xmark"></i></div>
        <div><div class="kpi-label">Absent</div><div class="kpi-value">1 Class</div></div>
      </div>
      <div class="card kpi-card">
        <div class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);"><i class="fa-solid fa-percent"></i></div>
        <div><div class="kpi-label">Attendance Rate</div><div class="kpi-value">${appState.currentUser.attendanceRate}%</div></div>
      </div>
    </div>

    <div class="card">
      <div class="section-header">
        <h3>November 2026 — Monthly Attendance Calendar (${appState.currentUser.group})</h3>
        <div style="display:flex;gap:10px;font-size:0.8rem;">
          <span class="badge badge-green-soft">Present</span>
          <span class="badge badge-gold-soft">Late</span>
          <span class="badge badge-red-soft">Absent</span>
        </div>
      </div>
      <div class="calendar-grid">
        ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div class="cal-day-header">${d}</div>`).join('')}
        ${days.map(item => `
          <div class="cal-cell ${item.status ? 'cal-' + item.status : ''}">
            <span>${item.day}</span>
            ${item.status ? `<span style="font-size:0.65rem;text-transform:uppercase;">${item.status}</span>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ================= 11. PROGRESS & ANALYTICS CHARTS =================
function renderProgress(el) {
  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>Learning Analytics & Skill Growth</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Visual breakdown of your weekly study hours, exam scores, vocabulary growth, and speaking history.</p>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:20px;">
      <div class="card">
        <h3 style="margin-bottom:12px;">Weekly Learning Activity (Minutes)</h3>
        <canvas id="chart-weekly-mins" width="460" height="190" style="width:100%;height:190px;"></canvas>
      </div>
      <div class="card">
        <h3 style="margin-bottom:12px;">Monthly Progress & Lesson Completion</h3>
        <canvas id="chart-monthly-prog" width="460" height="190" style="width:100%;height:190px;"></canvas>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin-bottom:12px;">Vocabulary Growth (Mastered Words)</h3>
        <canvas id="chart-vocab-growth" width="460" height="190" style="width:100%;height:190px;"></canvas>
      </div>
      <div class="card">
        <h3 style="margin-bottom:14px;">Speaking & Test Skill Breakdown</h3>
        ${[
          { skill: 'Grammar & Accuracy', pct: 86, color: '' },
          { skill: 'Reading Comprehension', pct: 91, color: 'green' },
          { skill: 'Vocabulary Range', pct: 79, color: 'gold' },
          { skill: 'Speaking Fluency', pct: 74, color: '' }
        ].map(s => `
          <div style="margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:700;margin-bottom:5px;">
              <span>${s.skill}</span><span>${s.pct}%</span>
            </div>
            <div class="progress-track"><div class="progress-fill ${s.color}" style="width:${s.pct}%"></div></div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  drawBarChart('chart-weekly-mins', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [45, 70, 55, 95, 80, 40, 65], '#2563EB');
  drawLineChart('chart-monthly-prog', ['Jul', 'Aug', 'Sep', 'Oct', 'Nov'], [12, 28, 45, 68, 88], '#16A36A');
  drawLineChart('chart-vocab-growth', ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'], [120, 210, 310, 430, 560, 690], '#F5B942');
}

// Lightweight Canvas Chart Renderers
function drawBarChart(canvasId, labels, values, color) {
  const c = document.getElementById(canvasId);
  if (!c) return;
  const ctx = c.getContext('2d');
  const w = c.width, h = c.height;
  ctx.clearRect(0, 0, w, h);
  const max = Math.max(...values) * 1.15;
  const pad = 28;
  const barW = (w - pad * 2) / values.length * 0.55;
  const step = (w - pad * 2) / values.length;

  values.forEach((v, i) => {
    const barH = (v / max) * (h - pad * 2);
    const x = pad + i * step + (step - barW) / 2;
    const y = h - pad - barH;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, 6);
    ctx.fill();

    ctx.fillStyle = '#64748B';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barW / 2, h - 10);
    ctx.fillText(v, x + barW / 2, y - 5);
  });
}

function drawLineChart(canvasId, labels, values, color) {
  const c = document.getElementById(canvasId);
  if (!c) return;
  const ctx = c.getContext('2d');
  const w = c.width, h = c.height;
  ctx.clearRect(0, 0, w, h);
  const max = Math.max(...values) * 1.15;
  const pad = 30;
  const step = (w - pad * 2) / (values.length - 1);

  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  values.forEach((v, i) => {
    const x = pad + i * step;
    const y = h - pad - (v / max) * (h - pad * 2);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  values.forEach((v, i) => {
    const x = pad + i * step;
    const y = h - pad - (v / max) * (h - pad * 2);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#64748B';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x, h - 10);
    ctx.fillText(v, x, y - 9);
  });
}

// ================= 12. LEADERBOARD =================
let lbMode = 'monthly';

function renderLeaderboard(el) {
  const u = appState.currentUser;
  const all = [
    ...LEADERBOARD_PEERS.filter(p => p.id !== u.id),
    { id: u.id, name: u.name + ' (You)', level: u.level, weeklyXp: 680, monthlyXp: u.xp, avatar: u.avatar, badge: appState.activeBadge, isMe: true }
  ].sort((a, b) => (lbMode === 'weekly' ? b.weeklyXp - a.weeklyXp : b.monthlyXp - a.monthlyXp));

  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>Iskandar Academy Student Leaderboard</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Compete with fellow students across Uzbekistan campuses.</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-sm ${lbMode === 'weekly' ? 'btn-primary' : 'btn-secondary'}" onclick="lbMode='weekly';renderLeaderboard(document.getElementById('page-container'))">Weekly Ranking</button>
        <button class="btn btn-sm ${lbMode === 'monthly' ? 'btn-primary' : 'btn-secondary'}" onclick="lbMode='monthly';renderLeaderboard(document.getElementById('page-container'))">Monthly Ranking</button>
      </div>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Rank</th><th>Student</th><th>Level</th><th>Badge</th><th>XP Points</th></tr></thead>
          <tbody>
            ${all.map((s, idx) => {
              const rank = idx + 1;
              const xpVal = lbMode === 'weekly' ? s.weeklyXp : s.monthlyXp;
              const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
              return `
                <tr class="${s.isMe ? 'highlight-row' : ''}">
                  <td style="font-weight:800;font-size:1.05rem;">${medal}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <img src="${s.avatar}" style="width:36px;height:36px;border-radius:50%;" />
                      <div>
                        <div style="font-weight:700;">${s.name}</div>
                        <div style="font-size:0.75rem;color:var(--text-muted);">${s.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>${s.level}</td>
                  <td><span class="badge badge-gold-soft">${s.badge}</span></td>
                  <td style="font-weight:800;color:var(--primary);">${xpVal.toLocaleString()} XP</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ================= 13. REWARDS & ACHIEVEMENTS =================
function renderRewards(el) {
  const u = appState.currentUser;
  const levelNum = Math.floor(u.xp / 500) + 1;
  const nextLevelXp = levelNum * 500;
  const pct = Math.round(((u.xp % 500) / 500) * 100);

  const badges = [
    { title: '14-Day Fire Streak', desc: 'Logged in and practiced 14 days in a row', icon: 'fa-fire', unlocked: true },
    { title: 'Grammar Architect', desc: 'Completed 5+ grammar modules', icon: 'fa-spell-check', unlocked: true },
    { title: 'Essay Virtuoso', desc: 'Submitted homework ahead of deadline', icon: 'fa-pen-nib', unlocked: true },
    { title: 'IELTS Band 8 Contender', desc: 'Score 90%+ on the 20-question mock exam', icon: 'fa-crown', unlocked: u.xp >= 3000 }
  ];

  el.innerHTML = `
    <div class="card" style="margin-bottom:24px;">
      <div class="section-header">
        <div>
          <span class="badge badge-gold-soft">LEVEL ${levelNum} SCHOLAR</span>
          <h2 style="margin-top:6px;">${u.xp.toLocaleString()} Total XP Earned</h2>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700;">Next Level: ${nextLevelXp.toLocaleString()} XP</div>
          <div style="font-size:0.82rem;color:var(--text-muted);">${nextLevelXp - u.xp} XP remaining</div>
        </div>
      </div>
      <div class="progress-track"><div class="progress-fill gold" style="width:${pct}%"></div></div>
    </div>

    <h3 style="margin-bottom:14px;">Achievement Badges</h3>
    <div class="grid-4">
      ${badges.map(b => `
        <div class="card" style="text-align:center;opacity:${b.unlocked ? 1 : 0.5};">
          <div style="width:58px;height:58px;border-radius:50%;background:${b.unlocked ? 'var(--gold-soft)' : 'var(--bg-subtle)'};color:${b.unlocked ? '#D97706' : 'var(--text-muted)'};display:flex;align-items:center;justify-content:center;font-size:1.5rem;margin:0 auto 12px;">
            <i class="fa-solid ${b.icon}"></i>
          </div>
          <h4 style="margin-bottom:4px;">${b.title}</h4>
          <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:10px;">${b.desc}</p>
          <span class="badge ${b.unlocked ? 'badge-green-soft' : 'badge-blue'}">${b.unlocked ? 'Unlocked' : 'Locked'}</span>
        </div>
      `).join('')}
    </div>
  `;
}

// ================= 14. VIRTUAL XP SHOP =================
function renderShop(el) {
  const u = appState.currentUser;
  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>Iskandar Student XP Shop</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Exchange your earned demo XP points for profile themes, badges, and learning perks.</p>
      </div>
      <div class="stat-pill xp-pill" style="font-size:1rem;padding:8px 16px;">
        <i class="fa-solid fa-coins"></i> Balance: ${u.xp.toLocaleString()} XP
      </div>
    </div>

    <div class="grid-3">
      ${SHOP_ITEMS.map(item => {
        const owned = appState.purchasedItems.includes(item.id);
        return `
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <div class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);"><i class="fa-solid ${item.icon}"></i></div>
                <span class="badge badge-gold-soft"><i class="fa-solid fa-coins"></i> ${item.price} XP</span>
              </div>
              <h4 style="margin-bottom:6px;">${item.name}</h4>
              <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:18px;">${item.desc}</p>
            </div>
            <button class="btn ${owned ? 'btn-green' : 'btn-primary'} btn-block" onclick="buyShopItem('${item.id}')">
              ${owned ? (item.type === 'theme' ? 'Apply Theme' : 'Purchased ✔') : `Redeem for ${item.price} XP`}
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function buyShopItem(itemId) {
  const item = SHOP_ITEMS.find(i => i.id === itemId);
  if (!item) return;

  if (appState.purchasedItems.includes(item.id)) {
    if (item.type === 'theme') {
      appState.profileTheme = item.themeValue;
      saveState();
      applyTheme();
      showToast(`Applied ${item.name}!`);
    }
    return;
  }

  if (appState.currentUser.xp < item.price) {
    showToast('Not enough XP points yet! Complete lessons or tests to earn more.');
    return;
  }

  appState.currentUser.xp -= item.price;
  appState.purchasedItems.push(item.id);
  if (item.type === 'theme') {
    appState.profileTheme = item.themeValue;
    applyTheme();
  }
  if (item.type === 'badge') {
    appState.activeBadge = item.badgeName;
  }
  saveState();
  syncHeaderUI();
  showToast(`Redeemed "${item.name}"!`);
  renderShop(document.getElementById('page-container'));
}

// ================= 15. NOTIFICATIONS CENTER =================
function renderNotifications(el) {
  el.innerHTML = `
    <div class="section-header">
      <div>
        <h2>Notification Center</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Updates on homework, live schedules, test scores, and teacher announcements.</p>
      </div>
      <button class="btn btn-secondary btn-sm" onclick="markAllNotificationsRead()">Mark All as Read</button>
    </div>

    <div class="card">
      ${appState.notifications.map(n => `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;padding:16px 0;border-bottom:1px solid var(--border-color);opacity:${n.read ? 0.65 : 1};">
          <div style="display:flex;gap:14px;">
            <div class="kpi-icon" style="width:42px;height:42px;background:var(--primary-soft);color:var(--primary);">
              <i class="fa-solid ${n.type === 'homework' ? 'fa-file-pen' : n.type === 'lesson' ? 'fa-calendar' : n.type === 'test' ? 'fa-square-poll-vertical' : 'fa-trophy'}"></i>
            </div>
            <div>
              <div style="font-weight:700;">${n.title} ${!n.read ? '<span class="badge badge-blue" style="margin-left:6px;">New</span>' : ''}</div>
              <p style="font-size:0.88rem;color:var(--text-muted);margin:3px 0;">${n.text}</p>
              <span style="font-size:0.75rem;color:var(--text-muted);">${n.time}</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function markAllNotificationsRead() {
  appState.notifications.forEach(n => n.read = true);
  saveState();
  syncHeaderUI();
  renderNotifications(document.getElementById('page-container'));
}

// ================= 16. STUDENT PROFILE =================
function renderProfile(el) {
  const u = appState.currentUser;
  el.innerHTML = `
    <div class="grid-2">
      <div class="card">
        <div style="display:flex;align-items:center;gap:18px;margin-bottom:22px;">
          <img src="${u.avatar}" style="width:84px;height:84px;border-radius:50%;border:3px solid var(--primary);" />
          <div>
            <span class="badge badge-blue">${u.id}</span>
            <h2 style="margin:4px 0;">${u.name}</h2>
            <p style="color:var(--text-muted);font-size:0.88rem;">${u.branch}</p>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;background:var(--bg-subtle);padding:16px;border-radius:12px;">
          <div><div style="font-size:0.76rem;color:var(--text-muted);">Phone Number</div><strong>${u.phone}</strong></div>
          <div><div style="font-size:0.76rem;color:var(--text-muted);">English Level</div><strong>${u.level}</strong></div>
          <div><div style="font-size:0.76rem;color:var(--text-muted);">Assigned Group</div><strong>${u.group}</strong></div>
          <div><div style="font-size:0.76rem;color:var(--text-muted);">Main Teacher</div><strong>${u.teacher}</strong></div>
          <div><div style="font-size:0.76rem;color:var(--text-muted);">Enrollment Date</div><strong>${u.enrollmentDate}</strong></div>
          <div><div style="font-size:0.76rem;color:var(--text-muted);">Total XP</div><strong>${u.xp.toLocaleString()} XP</strong></div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom:14px;">Edit Student Profile</h3>
        <form onsubmit="saveProfileChanges(event)">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" id="prof-name" value="${u.name}" required />
          </div>
          <div class="form-group">
            <label>Phone Number</label>
            <input type="text" id="prof-phone" value="${u.phone}" required />
          </div>
          <div class="form-group">
            <label>Campus Branch</label>
            <select id="prof-branch">
              <option ${u.branch.includes('Yunusabad') ? 'selected' : ''}>Tashkent — Yunusabad Campus</option>
              <option ${u.branch.includes('Chilanzar') ? 'selected' : ''}>Tashkent — Chilanzar Campus</option>
              <option ${u.branch.includes('Mirzo') ? 'selected' : ''}>Tashkent — Mirzo Ulugbek Campus</option>
              <option ${u.branch.includes('Samarkand') ? 'selected' : ''}>Samarkand Central Campus</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> Save Profile Changes</button>
        </form>
      </div>
    </div>
  `;
}

function saveProfileChanges(e) {
  e.preventDefault();
  appState.currentUser.name = document.getElementById('prof-name').value.trim();
  appState.currentUser.phone = document.getElementById('prof-phone').value.trim();
  appState.currentUser.branch = document.getElementById('prof-branch').value;
  saveState();
  syncHeaderUI();
  showToast('Student profile updated!');
  renderProfile(document.getElementById('page-container'));
}

// ================= 17. SETTINGS PAGE =================
function renderSettings(el) {
  el.innerHTML = `
    <div class="grid-2">
      <div class="card">
        <h3 style="margin-bottom:16px;">Appearance & Language</h3>
        <div class="form-group">
          <label>Color Mode</label>
          <div style="display:flex;gap:10px;">
            <button class="btn ${appState.theme === 'light' ? 'btn-primary' : 'btn-secondary'}" onclick="appState.theme='light';saveState();applyTheme();renderSettings(document.getElementById('page-container'))">
              <i class="fa-solid fa-sun"></i> Light Mode
            </button>
            <button class="btn ${appState.theme === 'dark' ? 'btn-primary' : 'btn-secondary'}" onclick="appState.theme='dark';saveState();applyTheme();renderSettings(document.getElementById('page-container'))">
              <i class="fa-solid fa-moon"></i> Dark Mode
            </button>
          </div>
        </div>

        <div class="form-group">
          <label>Interface Language</label>
          <select onchange="changeLanguage(this.value)">
            <option value="en" ${appState.lang === 'en' ? 'selected' : ''}>English (International)</option>
            <option value="uz" ${appState.lang === 'uz' ? 'selected' : ''}>O‘zbek tili (Uzbek)</option>
            <option value="ru" ${appState.lang === 'ru' ? 'selected' : ''}>Русский язык (Russian)</option>
          </select>
        </div>

        <div class="form-group">
          <label>Reset Demo Data</label>
          <button class="btn btn-danger btn-sm" onclick="localStorage.removeItem('${STORAGE_KEY}');location.reload();">
            <i class="fa-solid fa-rotate-left"></i> Reset All Demo Progress
          </button>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom:16px;">Notification Preferences</h3>
        <div style="display:flex;flex-direction:column;gap:14px;">
          <label class="checkbox-label">
            <input type="checkbox" ${appState.notifPrefs.homework ? 'checked' : ''} onchange="appState.notifPrefs.homework=this.checked;saveState();showToast('Preferences saved')" />
            <span>Homework deadlines & teacher feedback alerts</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" ${appState.notifPrefs.lessons ? 'checked' : ''} onchange="appState.notifPrefs.lessons=this.checked;saveState();showToast('Preferences saved')" />
            <span>Upcoming group class & speaking club reminders</span>
          </label>
          <label class="checkbox-label">
            <input type="checkbox" ${appState.notifPrefs.announcements ? 'checked' : ''} onchange="appState.notifPrefs.announcements=this.checked;saveState();showToast('Preferences saved')" />
            <span>Iskandar Academy mock exam & event announcements</span>
          </label>
        </div>
      </div>
    </div>
  `;
}

// ================= BOOTSTRAP APPLICATION =================
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  applyTheme();
  if (appState.currentUser) {
    enterApplication();
  }
});