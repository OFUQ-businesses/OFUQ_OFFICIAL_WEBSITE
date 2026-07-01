import eyad from "../assets/eyad.png"

export interface Founder {
  id: string
  nameEn: string
  nameAr: string
  roleEn: string
  roleAr: string
  bioEn: string
  bioAr: string
  img: string
  isCEO?: boolean
}

export const founders: Founder[] = [
  {
    id: '1',
    nameEn: 'Dr. Eyad Ahmed',
    nameAr: 'د. إياد أحمد ',
    roleEn: 'Founder & Chief Executive Officer',
    roleAr: 'المؤسس والرئيس التنفيذي',
    bioEn: 'Visionary technocrat who led three IPOs and built infrastructure portfolios exceeding $40B. Dr. Eyad founded OFUQ on the principle that precision governance creates enduring value.',
    bioAr: 'تقني رؤيوي قاد ثلاث اكتتابات عامة وبنى محافظ بنية تحتية تتجاوز 40 مليار دولار. أسس د. إياد أفق على مبدأ أن الحوكمة الدقيقة تخلق قيمة دائمة.',
    isCEO: true,
    img: eyad
  },
  {
    id: '2',
    nameEn: 'Mahmoud Saeed',
    nameAr: 'محمود سعيد محمود',
    roleEn: 'Co-Founder & Chief technological Officer',
    roleAr: 'الشريك المؤسس والرئيس التقني',
    bioEn: 'Former McKinsey partner with 20 years shaping sovereign wealth strategies across the Gulf. Architect of OFUQ\'s multi-sector investment thesis.',
    bioAr: 'شريك سابق في ماكنزي مع 20 عاماً في تشكيل استراتيجيات الثروة السيادية عبر الخليج. مهندس أطروحة الاستثمار متعددة القطاعات في أفق.',
    img: eyad
  },
  {
    id: '3',
    nameEn: ' Mohamed Ahmed',
    nameAr: 'محمد أحمد',
    roleEn: 'Co-Founder & Chief Marcting Officer',
    roleAr: 'الشريك المؤسس ورئيسة التسويق',
    bioEn: 'MIT-trained engineer and serial entrepreneur. Built two unicorn startups in fintech and healthtech before joining forces to create OFUQ\'s innovation engine.',
    bioAr: 'مهندسة من MIT ورائدة أعمال متسلسلة. بنت شركتين يونيكورن في التكنولوجيا المالية والصحية قبل الانضمام لإنشاء محرك الابتكار في أفق.',
    img: eyad
  },
  {
    id: '4',
    nameEn: 'Yassien Ahmed',
    nameAr: 'ياسين أحمد',
    roleEn: 'Co-Founder & Chief Innovation Officer',
    roleAr: 'الشريك المؤسس ورئيسة الابتكار',
    bioEn: 'MIT-trained engineer and serial entrepreneur. Built two unicorn startups in fintech and healthtech before joining forces to create OFUQ\'s innovation engine.',
    bioAr: 'مهندسة من MIT ورائدة أعمال متسلسلة. بنت شركتين يونيكورن في التكنولوجيا المالية والصحية قبل الانضمام لإنشاء محرك الابتكار في أفق.',
    img: eyad
  },
]
