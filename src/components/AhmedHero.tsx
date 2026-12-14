import Elias from '@/components/ui/elias-author-hero';
import type { EliasBook, EliasLetter, EliasNavItem, EliasSocialLink } from '@/components/ui/elias-author-hero';
import type { Locale } from '@/data/portfolio';
import { siteConfig } from '@/config/site';

interface AhmedHeroProps {
  locale: Locale;
  baseUrl: string;
  switchLangUrl: string;
  homeUrl: string;
}

const HERO_BOOKS: Record<Locale, EliasBook[]> = {
  en: [
    {
      label: 'Software & AI',
      title: 'WEGE Digital Egypt',
      coverLines: ['WEGE', 'CLINICAL', 'SYSTEMS', 'EGYPT'],
      topics: ['Next.js & AI', 'GI Endoscopy'],
      art: 'lamp',
      colors: { cover: '#dce6fb', type: '#0a0f1d', spine: '#1b4dff' },
      chapter: '01 · Engineering',
      chapterTitle: 'Training Equity at Scale',
      text: 'Full-stack web infrastructure and AI workflow tools built for senior medical consultants advancing GI endoscopy training across Egypt.',
      href: '#engineering',
    },
    {
      label: 'Student Society',
      title: 'SANAD 2026–2029',
      coverLines: ['SANAD', '2026–29', 'STRATEGY', 'PLAN'],
      topics: ['30,000+ Peers', '12 Divisions'],
      art: 'sunrise',
      colors: { cover: '#d7efe8', type: '#0a0f1d', spine: '#0f766e' },
      chapter: '04 · Volunteering',
      chapterTitle: 'Listen, Support, Refer',
      text: 'Registered non-profit scientific society across 16 faculties at Badr University in Cairo shifting youth health to early prevention.',
      href: '#volunteering',
    },
    {
      label: 'Medical EdTech',
      title: 'NODES Medicine IV',
      coverLines: ['NODES', 'MEDICINE IV', 'CLINICAL', 'STUDIO V3'],
      topics: ['5 Exam Tiers', 'Monograph'],
      art: 'days',
      colors: { cover: '#0e172a', type: '#f0f4fc', spine: '#4b7bff' },
      chapter: '01 · EdTech',
      chapterTitle: 'Active Recall Engine',
      text: 'Zero-dependency interactive clinical revision studio paired with a Master Monograph and five progressive examinations for MBBS Year 4.',
      href: '#engineering',
    },
    {
      label: 'Credentials',
      title: 'Pre-COP29 & IFMSA',
      coverLines: ['CLIMATE', '& GLOBAL', 'HEALTH', 'CERT #60'],
      topics: ['190+ Global', 'Kazan → Cairo'],
      art: 'path',
      colors: { cover: '#d7edf0', type: '#0a0f1d', spine: '#0e7490' },
      chapter: '02 · Credentials',
      chapterTitle: 'Planetary Health Equity',
      text: 'Selected from 190+ global applicants for IFMSA Pre-COP29 alongside IOM Human Trafficking and IFMSA-Egypt Trainers Pool endorsement.',
      href: '#credentials',
    },
  ],
  ar: [
    {
      label: 'شغل البرمجة والـ AI',
      title: 'برنامج WEGE مصر',
      coverLines: ['برنامج', 'WEGE', 'الأنظمة', 'الرقمية'],
      topics: ['Next.js وAI', 'مناظير الهضمي'],
      art: 'lamp',
      colors: { cover: '#dce6fb', type: '#0a0f1d', spine: '#1b4dff' },
      chapter: '01 · البرمجة',
      chapterTitle: 'عدالة التدريب الإكلينيكي',
      text: 'بناء أنظمة الويب والذكاء الاصطناعي لدعم كبار الاستشاريين في تمكين الطبيبات بمناظير الجهاز الهضمي على مستوى مصر.',
      href: '#engineering',
    },
    {
      label: 'العمل التطوعي',
      title: 'خطة سند 2026–2029',
      coverLines: ['جمعية سند', 'الخطة', 'الاستراتيجية', '2026–2029'],
      topics: ['+30,000 طالب', '12 قسماً'],
      art: 'sunrise',
      colors: { cover: '#d7efe8', type: '#0a0f1d', spine: '#0f766e' },
      chapter: '04 · التطوع',
      chapterTitle: 'اسمع، ادعم، وجّه',
      text: 'جمعية علمية طلابية مسجلة تخدم 16 كلية بجامعة بدر بالقاهرة وتنقل صحة الشباب من الأزمات إلى الوقاية المبكرة.',
      href: '#volunteering',
    },
    {
      label: 'التعليم الطبي',
      title: 'NODES الباطنة 4',
      coverLines: ['NODES', 'الباطنة 4', 'استوديو', 'تفاعلي'],
      topics: ['5 امتحانات', 'الإصدار V3'],
      art: 'days',
      colors: { cover: '#0e172a', type: '#f0f4fc', spine: '#4b7bff' },
      chapter: '01 · البرمجة',
      chapterTitle: 'محرك المراجعة النشطة',
      text: 'استوديو مراجعة إكلينيكية تفاعلي مع مرجع شامل وخمسة امتحانات تدريبية متدرجة الصعوبة لطلاب الفرقة الرابعة طب بشري.',
      href: '#engineering',
    },
    {
      label: 'الشهادات الدولية',
      title: 'Pre-COP29 وIFMSA',
      coverLines: ['المناخ', 'والصحة', 'العالمية', 'Pre-COP29'],
      topics: ['+190 متقدماً', 'قازان ← القاهرة'],
      art: 'path',
      colors: { cover: '#d7edf0', type: '#0a0f1d', spine: '#0e7490' },
      chapter: '02 · الشهادات',
      chapterTitle: 'العدالة الصحية المناخية',
      text: 'اختيار تنافسي من بين 190+ متقدماً عالمياً لورشة IFMSA Pre-COP29 إلى جانب ورش IOM وتوصية مجموعة مدربي IFMSA-Egypt.',
      href: '#credentials',
    },
  ],
};

const HERO_LETTERS: Record<Locale, EliasLetter> = {
  en: {
    eyebrow: 'Dispatch to tomorrow',
    greeting: 'Dear tomorrow,',
    stamp: 'Seal & Send',
    postmark: 'CAIRO',
    seal: 'AM',
    sealing: 'Sealed for tomorrow',
    counter: 'Note',
    messages: [
      'Pair every clinical insight with fast, reliable software so doctors and students spend their energy on people, not paperwork.',
      'Clinics should never be the first room where a student learns that burnout, stress, or addiction can be prevented early.',
      'Reach the remaining 6 non-medical faculties at BUC so every peer has a trained, stigma-free bridge to licensed care.',
      'Build student institutions with clear constitutions and honest handoffs so the work outlives every founder.',
    ],
  },
  ar: {
    eyebrow: 'رسالة إلى الغد',
    greeting: 'إلى الغد،',
    stamp: 'اختم وأرسل',
    postmark: 'CAIRO',
    seal: 'أم',
    sealing: 'مختومة للغد',
    counter: 'رسالة',
    messages: [
      'دمج الفهم الإكلينيكي ببرمجيات سريعة وموثوقة ليتفرغ الأطباء والطلاب للأثر الإنساني بدلاً من الإجراءات المرهقة.',
      'لا ينبغي أن تكون العيادة هي المكان الأول الذي يسمع فيه الطالب أن الاحتراق النفسي أو الإدمان يمكن الوقاية منه مبكراً.',
      'الوصول إلى الكليات الست غير الطبية المتبقية في جامعة بدر ليملك كل طالب جسراً آمناً وبلا وصمة نحو الدعم المختص.',
      'بناء كيانات طلابية بدستور واضح وتسليم صادق حتى يستمر الأثر ويتسع بعد تخرج الجيل المؤسس.',
    ],
  },
};

export default function AhmedHero({
  locale,
  baseUrl,
  switchLangUrl,
  homeUrl,
}: AhmedHeroProps) {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const portraitSrc = `${normalizedBase}${siteConfig.portrait}`;

  const navLinks: { left: EliasNavItem[]; right: EliasNavItem[] } =
    locale === 'ar'
      ? {
          left: [
            { label: 'البرمجة', href: '#engineering', active: true },
            { label: 'الشهادات', href: '#credentials' },
          ],
          right: [
            { label: 'الفعاليات', href: '#events' },
            { label: 'التطوع', href: '#volunteering' },
          ],
        }
      : {
          left: [
            { label: 'Code', href: '#engineering', active: true },
            { label: 'Credentials', href: '#credentials' },
          ],
          right: [
            { label: 'Events', href: '#events' },
            { label: 'Volunteering', href: '#volunteering' },
          ],
        };

  const socials: EliasSocialLink[] = [
    { label: 'LinkedIn', href: siteConfig.links.linkedin },
    { label: 'SANAD', href: siteConfig.links.sanad },
    { label: 'Instagram', href: siteConfig.links.instagram },
    ...(siteConfig.links.github
      ? [{ label: 'GitHub', href: siteConfig.links.github }]
      : []),
    { label: 'Email', href: `mailto:${siteConfig.email}` },
  ];

  return (
    <Elias
      locale={locale}
      brand={{ name: locale === 'ar' ? 'أحمد' : 'AHMED', href: homeUrl }}
      navLinks={navLinks}
      navCta={{ label: locale === 'ar' ? 'تواصل' : 'Contact', href: '#contact' }}
      navStatus={
        locale === 'ar'
          ? { label: 'القاهرة', detail: 'طب · برمجة · تطوع' }
          : { label: 'Cairo', detail: 'MBBS · Software · Health' }
      }
      langSwitch={{
        label: locale === 'ar' ? 'EN' : 'عربي',
        href: switchLangUrl,
      }}
      showThemeToggle
      name={
        locale === 'ar'
          ? { first: 'أحمد', last: 'محمد' }
          : { first: 'Ahmed', last: 'Mohamed' }
      }
      intro={
        locale === 'ar'
          ? {
              roles: ['برمجة', 'طب بشري', 'عمل تطوعي'],
              headline: ['هندسة البرمجيات', 'تلتقي بالطب', 'والأثر المجتمعي.'],
              description:
                'طالب طب بالسنة الرابعة في القاهرة، مطور أنظمة ويب وAI لبرنامج WEGE، ومؤسس جمعية سند العلمية (+30,000 طالب).',
            }
          : {
              roles: ['Code', 'Medicine', 'Health'],
              headline: ['Software systems', 'built for real', 'clinical impact.'],
              description:
                'Fourth-year medical student in Cairo building web & AI systems for WEGE Egypt and chairing SANAD Scientific Society (30,000+ peers).',
            }
      }
      portrait={{
        src: portraitSrc,
        alt: locale === 'ar' ? 'بورتريه استوديو لأحمد محمد' : 'Editorial studio portrait of Ahmed Mohamed',
        width: 794,
        height: 1022,
      }}
      books={HERO_BOOKS[locale]}
      bookCard={{
        href: '#engineering',
        open: locale === 'ar' ? 'افتح' : 'Open',
        close: locale === 'ar' ? 'أغلق وانتقل للتالي' : 'Close and show next',
        folio: '01',
      }}
      letter={HERO_LETTERS[locale]}
      socialLinks={socials}
      motion={{
        cursor: {
          readLabel: locale === 'ar' ? 'افتح' : 'Open',
        },
      }}
    />
  );
}
