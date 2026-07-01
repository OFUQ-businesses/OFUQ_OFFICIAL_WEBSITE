export interface FieldTeamMember {
  name: string
  nameAr: string
  role: string
  roleAr: string
}

export interface WorkField {
  id: string
  slug: string
  nameEn: string
  nameAr: string
  taglineEn: string
  taglineAr: string
  descriptionEn: string
  descriptionAr: string
  leaderEn: string
  leaderAr: string
  leaderRoleEn: string
  leaderRoleAr: string
  specialEn: string
  specialAr: string
  team: FieldTeamMember[]
  theme: {
    gradient: string
    accent: string
    pattern: string
    icon: string
  }
}

export const workFields: WorkField[] = [
  {
    id: '1', slug: 'advanced-ai',
    nameEn: 'Advanced AI & Machine Learning', nameAr: 'الذكاء الاصطناعي المتقدم',
    taglineEn: 'Neural systems that think at planetary scale', taglineAr: 'أنظمة عصبية تفكر على نطاق كوكبي',
    descriptionEn: 'OFUQ deploys enterprise-grade AI infrastructure across healthcare, logistics, and governance — building models that serve billions with precision and accountability.',
    descriptionAr: 'تنشر أفق بنية تحتية للذكاء الاصطناعي على مستوى المؤسسات عبر الرعاية الصحية واللوجستيات والحوكمة.',
    leaderEn: 'Dr. Layla Al-Mansouri', leaderAr: 'د. ليلى المنصوري',
    leaderRoleEn: 'Chief AI Officer', leaderRoleAr: 'رئيسة الذكاء الاصطناعي',
    specialEn: 'Proprietary Horizon Neural Fabric — a distributed AI mesh spanning 12 data centers with sub-10ms inference globally.',
    specialAr: 'شبكة أفق العصبية الحصرية — شبكة ذكاء اصطناعي موزعة عبر 12 مركز بيانات.',
    team: [
      { name: 'Omar Hassan', nameAr: 'عمر حسن', role: 'ML Architect', roleAr: 'مهندس تعلم آلي' },
      { name: 'Sara Chen', nameAr: 'سارة تشين', role: 'Ethics Lead', roleAr: 'رئيسة الأخلاقيات' },
    ],
    theme: { gradient: 'from-violet-50 to-indigo-100', accent: '#6366F1', pattern: 'circuit', icon: 'Brain' },
  },
  {
    id: '2', slug: 'sustainable-energy',
    nameEn: 'Sustainable Energy', nameAr: 'الطاقة المستدامة',
    taglineEn: 'Powering civilizations without compromise', taglineAr: 'تشغيل حضارات دون مساومة',
    descriptionEn: 'From fusion research to smart grid deployment, OFUQ energy divisions transform how nations generate, store, and distribute power.',
    descriptionAr: 'من أبحاث الاندماج إلى نشر الشبكات الذكية، تحول أقسام الطاقة في أفق كيفية توليد الأمم للطاقة.',
    leaderEn: 'Khalid Al-Rashid', leaderAr: 'خالد الراشد',
    leaderRoleEn: 'Energy Division President', leaderRoleAr: 'رئيس قطاع الطاقة',
    specialEn: 'Horizon Grid Protocol — interoperable energy exchange across 28 national grids.',
    specialAr: 'بروتوكول شبكة الأفق — تبادل طاقة متكامل عبر 28 شبكة وطنية.',
    team: [
      { name: 'Elena Volkov', nameAr: 'إيلينا فولكوف', role: 'Fusion Research', roleAr: 'أبحاث الاندماج' },
      { name: 'Ahmed Nouri', nameAr: 'أحمد نوري', role: 'Grid Operations', roleAr: 'عمليات الشبكة' },
    ],
    theme: { gradient: 'from-amber-50 to-orange-100', accent: '#F59E0B', pattern: 'waves', icon: 'Zap' },
  },
  {
    id: '3', slug: 'digital-finance',
    nameEn: 'Digital Finance & Fintech', nameAr: 'التمويل الرقمي',
    taglineEn: 'Capital flows reimagined for the digital age', taglineAr: 'تدفقات رأس المال معاد تصورها للعصر الرقمي',
    descriptionEn: 'Blockchain infrastructure, digital banking, and institutional trading platforms built with regulatory precision.',
    descriptionAr: 'بنية تحتية للبلوكشين والخدمات المصرفية الرقمية ومنصات التداول المؤسسي.',
    leaderEn: 'Fatima Al-Zahra', leaderAr: 'فاطمة الزهراء',
    leaderRoleEn: 'Chief Financial Technology Officer', leaderRoleAr: 'رئيسة التكنولوجيا المالية',
    specialEn: 'OFUQ Ledger — a permissioned blockchain processing $2B daily with zero downtime since launch.',
    specialAr: 'دفتر أفق — بلوكشين بإذن يعالج ملياري دولار يومياً.',
    team: [
      { name: 'James Wright', nameAr: 'جيمس رايت', role: 'Blockchain Lead', roleAr: 'رئيس البلوكشين' },
      { name: 'Noor Al-Sabah', nameAr: 'نور الصباح', role: 'Compliance', roleAr: 'الامتثال' },
    ],
    theme: { gradient: 'from-emerald-50 to-teal-100', accent: '#10B981', pattern: 'hexagon', icon: 'Landmark' },
  },
  {
    id: '4', slug: 'healthcare-innovation',
    nameEn: 'Healthcare Innovation', nameAr: 'الابتكار في الرعاية الصحية',
    taglineEn: 'Precision medicine for every human', taglineAr: 'طب دقيق لكل إنسان',
    descriptionEn: 'Genomic diagnostics, telemedicine networks, and AI-assisted surgical systems reaching underserved populations.',
    descriptionAr: 'تشخيص جينومي وشبكات الطب عن بعد وأنظمة جراحية بمساعدة الذكاء الاصطناعي.',
    leaderEn: 'Dr. Yasmine Farouk', leaderAr: 'د. ياسمين فاروق',
    leaderRoleEn: 'Healthcare Division CEO', leaderRoleAr: 'رئيسة قطاع الرعاية الصحية',
    specialEn: 'Horizon Health Mesh — connecting 340 hospitals across 22 countries in real-time.',
    specialAr: 'شبكة أفق الصحية — ربط 340 مستشفى عبر 22 دولة في الوقت الفعلي.',
    team: [
      { name: 'Dr. Raj Patel', nameAr: 'د. راج باتيل', role: 'Genomics', roleAr: 'علم الجينوم' },
      { name: 'Mariam Al-Otaibi', nameAr: 'مريم العتيبي', role: 'Telemedicine', roleAr: 'الطب عن بعد' },
    ],
    theme: { gradient: 'from-rose-50 to-pink-100', accent: '#F43F5E', pattern: 'dna', icon: 'HeartPulse' },
  },
  {
    id: '5', slug: 'smart-infrastructure',
    nameEn: 'Smart Infrastructure', nameAr: 'البنية التحتية الذكية',
    taglineEn: 'Cities that breathe, adapt, and endure', taglineAr: 'مدن تتنفس وتتكيف وتدوم',
    descriptionEn: 'IoT-enabled urban systems, smart highways, and resilient water networks for megacities of tomorrow.',
    descriptionAr: 'أنظمة حضرية مفعّلة بإنترنت الأشياء وطرق ذكية وشبكات مياه مرنة.',
    leaderEn: 'Hassan Al-Mutairi', leaderAr: 'حسن المطيري',
    leaderRoleEn: 'Infrastructure Director', leaderRoleAr: 'مدير البنية التحتية',
    specialEn: 'Smart City OS — a unified platform managing 6 megacity deployments.',
    specialAr: 'نظام المدينة الذكية — منصة موحدة تدير 6 مدن ضخمة.',
    team: [
      { name: 'Lisa Bergman', nameAr: 'ليزا بيرغمان', role: 'Urban IoT', roleAr: 'إنترنت الأشياء الحضري' },
      { name: 'Tariq Al-Farsi', nameAr: 'طارق الفارسي', role: 'Civil Engineering', roleAr: 'الهندسة المدنية' },
    ],
    theme: { gradient: 'from-slate-50 to-gray-200', accent: '#64748B', pattern: 'grid', icon: 'Building2' },
  },
  {
    id: '6', slug: 'aerospace-defense',
    nameEn: 'Aerospace & Defense', nameAr: 'الفضاء والدفاع',
    taglineEn: 'Beyond atmosphere, beyond boundaries', taglineAr: 'ما وراء الغلاف الجوي، ما وراء الحدود',
    descriptionEn: 'Satellite constellations, propulsion systems, and defense technologies with dual-use civilian applications.',
    descriptionAr: 'كواكب أقمار صناعية وأنظمة دفع وتقنيات دفاعية بتطبيقات مدنية مزدوجة.',
    leaderEn: 'Gen. (Ret.) Samir Al-Qahtani', leaderAr: 'الفريق (متقاعد) سمير القحطاني',
    leaderRoleEn: 'Aerospace President', leaderRoleAr: 'رئيس قطاع الفضاء',
    specialEn: 'Horizon Starlink Alternative — 180 LEO satellites providing global coverage.',
    specialAr: 'بديل أفق للأقمار — 180 قمراً منخفض المدار يوفر تغطية عالمية.',
    team: [
      { name: 'Dr. Anna Kowalski', nameAr: 'د. آنا كوالسكي', role: 'Propulsion', roleAr: 'الدفع' },
      { name: 'Faisal Al-Dosari', nameAr: 'فيصل الدوسري', role: 'Satellite Ops', roleAr: 'عمليات الأقمار' },
    ],
    theme: { gradient: 'from-blue-50 to-sky-100', accent: '#0EA5E9', pattern: 'orbit', icon: 'Rocket' },
  },
  {
    id: '7', slug: 'agriculture-tech',
    nameEn: 'Agricultural Technology', nameAr: 'التكنولوجيا الزراعية',
    taglineEn: 'Feeding the world with data-driven precision', taglineAr: 'إطعام العالم بدقة قائمة على البيانات',
    descriptionEn: 'Precision farming, vertical agriculture, and supply chain optimization for food security.',
    descriptionAr: 'الزراعة الدقيقة والزراعة العمودية وتحسين سلسلة التوريد للأمن الغذائي.',
    leaderEn: 'Dr. Nadia Al-Harbi', leaderAr: 'د. نادية الحربي',
    leaderRoleEn: 'AgTech Division Head', leaderRoleAr: 'رئيسة قطاع التكنولوجيا الزراعية',
    specialEn: 'Horizon Harvest AI — crop yield optimization across 2.4M hectares.',
    specialAr: 'أفق حصاد الذكاء الاصطناعي — تحسين المحاصيل عبر 2.4 مليون هكتار.',
    team: [
      { name: 'Carlos Mendez', nameAr: 'كارلوس منديز', role: 'Vertical Farms', roleAr: 'المزارع العمودية' },
      { name: 'Huda Al-Shammari', nameAr: 'هدى الشمري', role: 'Soil Science', roleAr: 'علوم التربة' },
    ],
    theme: { gradient: 'from-green-50 to-lime-100', accent: '#84CC16', pattern: 'leaf', icon: 'Sprout' },
  },
  {
    id: '8', slug: 'education-future',
    nameEn: 'Future Education', nameAr: 'تعليم المستقبل',
    taglineEn: 'Learning architectures for the AI era', taglineAr: 'هندسة تعلم لعصر الذكاء الاصطناعي',
    descriptionEn: 'Adaptive learning platforms, VR campuses, and skills certification for the workforce of 2035.',
    descriptionAr: 'منصات تعلم تكيفية وحرم جامعي افتراضي وشهادات مهارات لقوة عاملة 2035.',
    leaderEn: 'Prof. Ibrahim Al-Saleh', leaderAr: 'أ.د. إبراهيم الصالح',
    leaderRoleEn: 'Education Chancellor', leaderRoleAr: 'مستشار التعليم',
    specialEn: 'Horizon Academy — 1.2M learners across 40 accredited programs.',
    specialAr: 'أكاديمية الأفق — 1.2 مليون متعلم عبر 40 برنامجاً معتمداً.',
    team: [
      { name: 'Dr. Mei Lin', nameAr: 'د. مي لين', role: 'EdTech Platform', roleAr: 'منصة التعليم التقني' },
      { name: 'Rashid Al-Mazrouei', nameAr: 'راشد المزروعي', role: 'Curriculum', roleAr: 'المناهج' },
    ],
    theme: { gradient: 'from-yellow-50 to-amber-100', accent: '#EAB308', pattern: 'book', icon: 'GraduationCap' },
  },
  {
    id: '9', slug: 'maritime-logistics',
    nameEn: 'Maritime & Logistics', nameAr: 'البحري واللوجستيات',
    taglineEn: 'Global trade flows, optimized to the second', taglineAr: 'تدفقات التجارة العالمية، محسّنة للثانية',
    descriptionEn: 'Autonomous shipping, port digitization, and supply chain intelligence across major trade corridors.',
    descriptionAr: 'الشحن المستقل ورقمنة الموانئ وذكاء سلسلة التوريد عبر ممرات التجارة الرئيسية.',
    leaderEn: 'Captain Yusuf Al-Bahrani', leaderAr: 'الكابتن يوسف البحراني',
    leaderRoleEn: 'Maritime CEO', leaderRoleAr: 'رئيس القطاع البحري',
    specialEn: 'Horizon Port OS — digitizing 14 major ports with AI berth scheduling.',
    specialAr: 'نظام موانئ الأفق — رقمنة 14 ميناءً رئيسياً بجدولة رصيف بالذكاء الاصطناعي.',
    team: [
      { name: 'Sophie Laurent', nameAr: 'صوفي لوران', role: 'Autonomous Vessels', roleAr: 'السفن المستقلة' },
      { name: 'Bandar Al-Harthy', nameAr: 'بندر الحارثي', role: 'Supply Chain', roleAr: 'سلسلة التوريد' },
    ],
    theme: { gradient: 'from-cyan-50 to-blue-100', accent: '#06B6D4', pattern: 'anchor', icon: 'Ship' },
  },
  {
    id: '10', slug: 'real-estate-development',
    nameEn: 'Real Estate & Development', nameAr: 'العقارات والتطوير',
    taglineEn: 'Spaces that elevate human experience', taglineAr: 'مساحات ترتقي بالتجربة الإنسانية',
    descriptionEn: 'Mixed-use developments, sustainable architecture, and proptech platforms for global urbanization.',
    descriptionAr: 'تطويرات متعددة الاستخدامات وهندسة معمارية مستدامة ومنصات عقارية تقنية.',
    leaderEn: 'Layla Al-Khalifa', leaderAr: 'ليلى الخليفة',
    leaderRoleEn: 'Development President', leaderRoleAr: 'رئيسة التطوير',
    specialEn: 'Horizon Living — 28 premium developments with net-zero certification.',
    specialAr: 'أفق للعيش — 28 تطويراً متميزاً بشهادة صفر انبعاثات.',
    team: [
      { name: 'David Kim', nameAr: 'ديفيد كيم', role: 'Architecture', roleAr: 'الهندسة المعمارية' },
      { name: 'Amira Al-Jabri', nameAr: 'أميرة الجابري', role: 'PropTech', roleAr: 'التقنية العقارية' },
    ],
    theme: { gradient: 'from-stone-50 to-neutral-200', accent: '#A8A29E', pattern: 'building', icon: 'Home' },
  },
  {
    id: '11', slug: 'media-entertainment',
    nameEn: 'Media & Entertainment', nameAr: 'الإعلام والترفيه',
    taglineEn: 'Stories that transcend borders', taglineAr: 'قصص تتجاوز الحدود',
    descriptionEn: 'Streaming platforms, immersive content, and cultural production bridging East and West.',
    descriptionAr: 'منصات بث ومحتوى غامر وإنتاج ثقافي يربط الشرق والغرب.',
    leaderEn: 'Rania Al-Sudairi', leaderAr: 'رانية السديري',
    leaderRoleEn: 'Media Group CEO', leaderRoleAr: 'رئيسة مجموعة الإعلام',
    specialEn: 'Horizon Studios — Academy Award-nominated productions in 8 languages.',
    specialAr: 'استوديوهات الأفق — إنتاجات مرشحة لجائزة الأوسكار بـ 8 لغات.',
    team: [
      { name: 'Marcus Johnson', nameAr: 'ماركوس جونسون', role: 'Content Strategy', roleAr: 'استراتيجية المحتوى' },
      { name: 'Dina Al-Masri', nameAr: 'دينا المصري', role: 'Immersive XR', roleAr: 'الواقع الممتد' },
    ],
    theme: { gradient: 'from-fuchsia-50 to-purple-100', accent: '#D946EF', pattern: 'film', icon: 'Clapperboard' },
  },
  {
    id: '12', slug: 'cybersecurity',
    nameEn: 'Cybersecurity', nameAr: 'الأمن السيبراني',
    taglineEn: 'Digital fortresses for the connected world', taglineAr: 'حصون رقمية للعالم المتصل',
    descriptionEn: 'Threat intelligence, zero-trust architecture, and nation-state grade security operations.',
    descriptionAr: 'استخبارات التهديدات وهندسة الثقة الصفرية وعمليات أمنية بمستوى الدول.',
    leaderEn: 'Col. (Ret.) Waleed Al-Shamsi', leaderAr: 'العقيد (متقاعد) وليد الشامسي',
    leaderRoleEn: 'Chief Security Officer', leaderRoleAr: 'رئيس الأمن',
    specialEn: 'Horizon Shield — protecting $400B in assets across 200 enterprise clients.',
    specialAr: 'درع الأفق — حماية 400 مليار دولار عبر 200 عميل مؤسسي.',
    team: [
      { name: 'Natasha Ivanova', nameAr: 'ناتاشا إيفانوفا', role: 'Threat Intel', roleAr: 'استخبارات التهديدات' },
      { name: 'Khalil Al-Ansari', nameAr: 'خليل الأنصاري', role: 'Zero Trust', roleAr: 'الثقة الصفرية' },
    ],
    theme: { gradient: 'from-red-50 to-rose-100', accent: '#EF4444', pattern: 'shield', icon: 'Shield' },
  },
  {
    id: '13', slug: 'quantum-computing',
    nameEn: 'Quantum Computing', nameAr: 'الحوسبة الكمية',
    taglineEn: 'Computing beyond classical limits', taglineAr: 'حوسبة تتجاوز الحدود الكلاسيكية',
    descriptionEn: 'Quantum processors, cryptography research, and simulation for drug discovery and materials science.',
    descriptionAr: 'معالجات كمية وأبحاث التشفير ومحاكاة لاكتشاف الأدوية وعلوم المواد.',
    leaderEn: 'Dr. Pierre Dubois', leaderAr: 'د. بيير دوبوا',
    leaderRoleEn: 'Quantum Research Director', leaderRoleAr: 'مدير أبحاث الكم',
    specialEn: 'Horizon Qubit — 128-qubit processor with error correction breakthrough.',
    specialAr: 'كيوبت الأفق — معالج 128 كيوبت مع اختراق في تصحيح الأخطاء.',
    team: [
      { name: 'Dr. Aisha Rahman', nameAr: 'د. عائشة رحمن', role: 'Quantum Algorithms', roleAr: 'خوارزميات كمية' },
      { name: 'Viktor Petrov', nameAr: 'فيكتور بيتروف', role: 'Hardware', roleAr: 'الأجهزة' },
    ],
    theme: { gradient: 'from-indigo-50 to-violet-100', accent: '#8B5CF6', pattern: 'quantum', icon: 'Atom' },
  },
  {
    id: '14', slug: 'water-resources',
    nameEn: 'Water Resources', nameAr: 'موارد المياه',
    taglineEn: 'The most precious resource, managed with science', taglineAr: 'أثمن الموارد، تُدار بالعلم',
    descriptionEn: 'Desalination technology, water recycling systems, and aquifer management for arid regions.',
    descriptionAr: 'تقنية تحلية المياه وأنظمة إعادة التدوير وإدارة المياه الجوفية للمناطق الجافة.',
    leaderEn: 'Eng. Salma Al-Ghamdi', leaderAr: 'م. سلمى الغامدي',
    leaderRoleEn: 'Water Division Head', leaderRoleAr: 'رئيسة قطاع المياه',
    specialEn: 'Horizon Aqua — 12 desalination plants producing 2.8M m³/day.',
    specialAr: 'أفق أكوا — 12 محطة تحلية تنتج 2.8 مليون م³/يوم.',
    team: [
      { name: 'Dr. Hans Mueller', nameAr: 'د. هانز مولر', role: 'Desalination Tech', roleAr: 'تقنية التحلية' },
      { name: 'Zainab Al-Fadhli', nameAr: 'زينب الفضلي', role: 'Conservation', roleAr: 'الحفظ' },
    ],
    theme: { gradient: 'from-sky-50 to-cyan-100', accent: '#38BDF8', pattern: 'water', icon: 'Droplets' },
  },
  {
    id: '15', slug: 'mining-minerals',
    nameEn: 'Mining & Critical Minerals', nameAr: 'التعدين والمعادن الحرجة',
    taglineEn: 'Extracting tomorrow\'s materials responsibly', taglineAr: 'استخراج مواد الغد بمسؤولية',
    descriptionEn: 'Sustainable mining operations, rare earth processing, and circular mineral economies.',
    descriptionAr: 'عمليات تعدين مستدامة ومعالجة المعادن النادرة واقتصادات معادنية دائرية.',
    leaderEn: 'Mohammed Al-Ruwaili', leaderAr: 'محمد الرويلي',
    leaderRoleEn: 'Mining Operations CEO', leaderRoleAr: 'رئيس عمليات التعدين',
    specialEn: 'Horizon Extract — carbon-neutral mining across 8 sites on 3 continents.',
    specialAr: 'استخراج الأفق — تعدين محايد للكربون عبر 8 مواقع في 3 قارات.',
    team: [
      { name: 'Angela Torres', nameAr: 'أنجيلا توريس', role: 'Geology', roleAr: 'الجيولوجيا' },
      { name: 'Saeed Al-Malki', nameAr: 'سعيد المالكي', role: 'Processing', roleAr: 'المعالجة' },
    ],
    theme: { gradient: 'from-orange-50 to-yellow-100', accent: '#FB923C', pattern: 'crystal', icon: 'Gem' },
  },
  {
    id: '16', slug: 'telecommunications',
    nameEn: 'Telecommunications', nameAr: 'الاتصالات',
    taglineEn: 'Connecting humanity at the speed of light', taglineAr: 'ربط الإنسانية بسرعة الضوء',
    descriptionEn: '5G/6G infrastructure, submarine cables, and rural connectivity programs.',
    descriptionAr: 'بنية تحتية 5G/6G وكابلات بحرية وبرامج اتصال ريفية.',
    leaderEn: 'Fahad Al-Tamimi', leaderAr: 'فهد التميمي',
    leaderRoleEn: 'Telecom President', leaderRoleAr: 'رئيس الاتصالات',
    specialEn: 'Horizon Connect — 180,000 km of fiber and 4 submarine cable systems.',
    specialAr: 'اتصال الأفق — 180,000 كم من الألياف و4 أنظمة كابلات بحرية.',
    team: [
      { name: 'Yuki Tanaka', nameAr: 'يوكي تاناكا', role: '6G Research', roleAr: 'أبحاث 6G' },
      { name: 'Lama Al-Qasimi', nameAr: 'لمى القاسمي', role: 'Network Ops', roleAr: 'عمليات الشبكة' },
    ],
    theme: { gradient: 'from-teal-50 to-emerald-100', accent: '#14B8A6', pattern: 'signal', icon: 'Radio' },
  },
  {
    id: '17', slug: 'hospitality-tourism',
    nameEn: 'Hospitality & Tourism', nameAr: 'الضيافة والسياحة',
    taglineEn: 'Experiences that define luxury', taglineAr: 'تجارب تحدد الفخامة',
    descriptionEn: 'Ultra-premium resorts, cultural tourism, and experience design across iconic destinations.',
    descriptionAr: 'منتجعات فائقة الفخامة والسياحة الثقافية وتصميم التجارب في وجهات أيقونية.',
    leaderEn: 'Noura Al-Saud', leaderAr: 'نورة آل سعود',
    leaderRoleEn: 'Hospitality Group CEO', leaderRoleAr: 'رئيسة مجموعة الضيافة',
    specialEn: 'Horizon Collection — 42 properties rated among world\'s top 100.',
    specialAr: 'مجموعة الأفق — 42 عقاراً مصنفاً بين أفضل 100 في العالم.',
    team: [
      { name: 'Giuseppe Romano', nameAr: 'جوزيبي رومانو', role: 'Experience Design', roleAr: 'تصميم التجارب' },
      { name: 'Hanan Al-Mutawa', nameAr: 'حنان المطوع', role: 'Cultural Tourism', roleAr: 'السياحة الثقافية' },
    ],
    theme: { gradient: 'from-amber-50 to-yellow-50', accent: '#C9A962', pattern: 'palm', icon: 'Palmtree' },
  },
  {
    id: '18', slug: 'biotechnology',
    nameEn: 'Biotechnology & Life Sciences', nameAr: 'التقنية الحيوية وعلوم الحياة',
    taglineEn: 'Engineering life for human flourishing', taglineAr: 'هندسة الحياة لازدهار الإنسان',
    descriptionEn: 'CRISPR therapies, synthetic biology, and bio-manufacturing for pharmaceuticals and agriculture.',
    descriptionAr: 'علاجات CRISPR وعلم الأحياء الاصطناعي والتصنيع الحيوي للأدوية والزراعة.',
    leaderEn: 'Dr. Leila Benali', leaderAr: 'د. ليلى بنعلي',
    leaderRoleEn: 'Biotech Division President', leaderRoleAr: 'رئيسة قطاع التقنية الحيوية',
    specialEn: 'Horizon BioForge — 3 FDA-approved gene therapies and 12 pipeline candidates.',
    specialAr: 'أفق بيوفورج — 3 علاجات جينية معتمدة من FDA و12 مرشحاً في المسار.',
    team: [
      { name: 'Dr. Kenji Yamamoto', nameAr: 'د. كينجي ياماموتو', role: 'Synthetic Biology', roleAr: 'الأحياء الاصطناعية' },
      { name: 'Rana Al-Kuwari', nameAr: 'رنا الكواري', role: 'Clinical Trials', roleAr: 'التجارب السريرية' },
    ],
    theme: { gradient: 'from-lime-50 to-green-100', accent: '#22C55E', pattern: 'cell', icon: 'Microscope' },
  },
  {
    id: '19', slug: 'automotive-mobility',
    nameEn: 'Automotive & Mobility', nameAr: 'السيارات والتنقل',
    taglineEn: 'Redefining how humanity moves', taglineAr: 'إعادة تعريف كيفية تنقل الإنسانية',
    descriptionEn: 'Electric vehicles, autonomous driving, and urban mobility platforms for smart cities.',
    descriptionAr: 'مركبات كهربائية وقيادة مستقلة ومنصات تنقل حضري للمدن الذكية.',
    leaderEn: 'Adel Al-Hamad', leaderAr: 'عادل الحمد',
    leaderRoleEn: 'Mobility CEO', leaderRoleAr: 'رئيس التنقل',
    specialEn: 'Horizon Drive — Level 4 autonomous fleet across 5 cities.',
    specialAr: 'قيادة الأفق — أسطول مستقل من المستوى 4 عبر 5 مدن.',
    team: [
      { name: 'Ingrid Svensson', nameAr: 'إنغريد سفينسون', role: 'EV Platform', roleAr: 'منصة المركبات الكهربائية' },
      { name: 'Majed Al-Shehri', nameAr: 'ماجد الشهري', role: 'Autonomous Systems', roleAr: 'الأنظمة المستقلة' },
    ],
    theme: { gradient: 'from-zinc-50 to-slate-200', accent: '#71717A', pattern: 'road', icon: 'Car' },
  },
  {
    id: '20', slug: 'space-exploration',
    nameEn: 'Space Exploration', nameAr: 'استكشاف الفضاء',
    taglineEn: 'Humanity\'s next frontier', taglineAr: 'الحدود التالية للإنسانية',
    descriptionEn: 'Lunar missions, space tourism, and orbital manufacturing for the commercial space age.',
    descriptionAr: 'مهمات قمرية وسياحة فضائية وتصنيع مداري لعصر الفضاء التجاري.',
    leaderEn: 'Dr. Amal Al-Qadi', leaderAr: 'د. أمل القاضي',
    leaderRoleEn: 'Space Exploration Director', leaderRoleAr: 'مديرة استكشاف الفضاء',
    specialEn: 'Horizon Lunar — first commercial lunar base module in development.',
    specialAr: 'أفق القمرية — أول وحدة قاعدة قمرية تجارية قيد التطوير.',
    team: [
      { name: 'Cmdr. Alex Rivera', nameAr: 'القائد أليكس ريفيرا', role: 'Mission Planning', roleAr: 'تخطيط المهمات' },
      { name: 'Bushra Al-Naimi', nameAr: 'بشرى النعيمي', role: 'Orbital Manufacturing', roleAr: 'التصنيع المداري' },
    ],
    theme: { gradient: 'from-purple-50 to-indigo-100', accent: '#7C3AED', pattern: 'stars', icon: 'Telescope' },
  },
]

export function getFieldBySlug(slug: string): WorkField | undefined {
  return workFields.find((f) => f.slug === slug)
}
