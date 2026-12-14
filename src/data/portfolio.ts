export type Locale = 'en' | 'ar';

export interface EngineeringProject {
  id: string;
  category: 'web_ai' | 'edtech';
  title: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string;
  blueprint: 'sanad' | 'wege' | 'nodes' | 'portfolio';
  linkUrl?: string;
  linkLabel?: string;
}

export interface CertificationItem {
  id: string;
  code: string;
  year: string;
  title: string;
  issuer: string;
  format: string;
  distinction: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  detail: string;
}

export interface EventItem {
  id: string;
  shortLabel: string;
  image: string;
  date: string;
  category: 'delegation' | 'conference' | 'outreach';
  role: string;
  title: string;
  venue: string;
  city: string;
  summary: string;
}

export interface SanadDivision {
  code: string;
  name: string;
  focus: string;
  scope: string;
}

export interface VolunteerOrg {
  id: 'sanad' | 'busss' | 'house';
  name: string;
  role: string;
  period: string;
  organization: string;
  summary: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface DossierVersion {
  id: 'resume' | 'cv';
  label: string;
  filename: string;
  filePath: string;
  subtitle: string;
  highlights: string[];
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    switchLangLabel: string;
  };
  engineering: {
    kicker: string;
    heading: string;
    intro: string;
    filters: {
      all: string;
      web_ai: string;
      edtech: string;
    };
    outcomesLabel: string;
    stackLabel: string;
    projects: EngineeringProject[];
    stackGroupsTitle: string;
    stackGroups: {
      title: string;
      items: string;
    }[];
  };
  credentials: {
    kicker: string;
    heading: string;
    intro: string;
    tabs: {
      certs: string;
      education: string;
      skills: string;
    };
    certifications: CertificationItem[];
    education: EducationItem[];
    competenciesHeading: string;
    competencyGroups: {
      title: string;
      items: string;
    }[];
    languagesHeading: string;
    languages: {
      name: string;
      level: string;
      percent: number;
    }[];
  };
  events: {
    kicker: string;
    heading: string;
    intro: string;
    marqueeCta: string;
    marqueeHint: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    indexToggleOpen: string;
    indexToggleClose: string;
    logHeading: string;
    logCountLabel: string;
    filters: {
      all: string;
      delegation: string;
      conference: string;
      outreach: string;
    };
    items: EventItem[];
  };
  volunteering: {
    kicker: string;
    heading: string;
    intro: string;
    organizations: VolunteerOrg[];
    sanadSubTabs: {
      divisions: string;
      curriculum: string;
      safeguarding: string;
    };
    sanadDivisionsLead: string;
    sanadDivisions: SanadDivision[];
    sanadCurriculumTracks: {
      title: string;
      count: string;
      description: string;
    }[];
    sanadSafeguardingTitle: string;
    sanadSafeguardingSteps: {
      step: string;
      title: string;
      description: string;
    }[];
    sanadFootnote: string;
  };
  contact: {
    heading: string;
    intro: string;
    dossierHeading: string;
    downloadButton: string;
    copyEmail: string;
    copiedEmail: string;
    dossiers: DossierVersion[];
    directLinksHeading: string;
    formHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successMessage: string;
    fallbackSuccessMessage: string;
    errorMessage: string;
    validationError: string;
  };
  footer: {
    note: string;
    backToTop: string;
  };
}

export const portfolioData: Record<Locale, PortfolioContent> = {
  en: {
    meta: {
      title: 'Ahmed Mohamed | Software Systems, Medicine & Public Health Leadership',
      description:
        'Portfolio of Ahmed Mohamed: full-stack & AI digital health builder, fourth-year MBBS student in Cairo, Founder of SANAD Scientific Society, and Technical Lead for Egypt\'s WEGE Program.',
    },
    nav: {
      switchLangLabel: 'العربية',
    },
    engineering: {
      kicker: '01 · Software & Digital Systems',
      heading: 'Software built for real clinical bottlenecks',
      intro:
        'Full-stack web platforms, AI-enabled healthcare workflows, and interactive medical education tools engineered for speed, clarity, and daily institutional use.',
      filters: {
        all: 'All builds',
        web_ai: 'Web & AI systems',
        edtech: 'Medical EdTech',
      },
      outcomesLabel: 'Engineering scope & outcomes',
      stackLabel: 'Architecture & stack',
      projects: [
        {
          id: 'wege',
          category: 'web_ai',
          title: 'WEGE Program Digital & AI Infrastructure',
          role: 'Technical & Operational Lead',
          organization: 'Women Empowerment in GI Endoscopy (Egypt)',
          period: 'Present',
          summary:
            'Architects and operates the full-stack web infrastructure and AI workflow tools supporting senior medical consultants advancing equity in gastrointestinal endoscopy training across Egypt.',
          highlights: [
            'Builds web registration, cohort coordination, and automated operational tooling powering national programs such as WEGE Aswan 2027.',
            'Translates consultant clinical logistics directly into repeatable digital workflows, eliminating manual administrative friction.',
            'Combines Next.js, React, Supabase, and AI automation to scale equitable specialty education nationwide.',
          ],
          metrics: [
            { label: 'Deployment', value: 'National' },
            { label: 'Specialty', value: 'GI Endoscopy' },
            { label: 'Core stack', value: 'Next.js + AI' },
          ],
          stack: 'Next.js, React, TypeScript, Supabase, AI Workflow Automation',
          blueprint: 'wege',
        },
        {
          id: 'sanad-platform',
          category: 'web_ai',
          title: 'SANAD Digital Prevention Platform',
          role: 'Founder & Systems Architect',
          organization: 'SANAD Scientific Society (sanad-buc.help)',
          period: '2026 to Present',
          summary:
            'Designed and shipped the official bilingual digital platform for SANAD Scientific Society, serving a 30,000+ student campus ecosystem across 16 faculties with structured preventive resources.',
          highlights: [
            'Publishes structured pathways for 9 Clinical Awareness Modules and 18 Growth Tracks totaling 126 educational capsules.',
            'Connects students directly to Safe Space peer guidance and verified BUC Psychological Support Unit referral pathways.',
            'Built for lasting institutional handover so future student cohorts can update campaigns without engineering bottlenecks.',
          ],
          metrics: [
            { label: 'Campus reach', value: '30,000+' },
            { label: 'Capsules', value: '126' },
            { label: 'Languages', value: 'EN & AR' },
          ],
          stack: 'Modern Web Architecture, Bilingual RTL/LTR UX, Digital Prevention Publishing',
          blueprint: 'sanad',
          linkUrl: 'https://www.sanad-buc.help/',
          linkLabel: 'Visit sanad-buc.help',
        },
        {
          id: 'nodes',
          category: 'edtech',
          title: 'NODES Medicine IV Interactive Studio (V3)',
          role: 'Creator & Software Engineer',
          organization: 'Independent Medical Education System',
          period: '2026',
          summary:
            'Engineered a fast, self-contained interactive clinical revision studio paired with a Master Monograph and five progressive examinations built for fourth-year MBBS midterm mastery.',
          highlights: [
            'Delivers an interactive client-side studio (V3) engineered for instant active recall across high-yield clinical medicine topics.',
            'Pairs directly with five calibrated practice exams spanning Easy, Medium, and Hard I through Hard III with complete model answers.',
            'Runs zero-dependency in any laptop or mobile browser so medical students can revise reliably even on limited campus connections.',
          ],
          metrics: [
            { label: 'Exam tiers', value: '5 levels' },
            { label: 'Release', value: 'Studio V3' },
            { label: 'Runtime', value: 'Zero-dep web' },
          ],
          stack: 'Interactive HTML/CSS/JS, Assessment Engine Design, Clinical Information Architecture',
          blueprint: 'nodes',
        },
        {
          id: 'portfolio-engine',
          category: 'web_ai',
          title: 'Kinetic Editorial Portfolio Architecture',
          role: 'Designer & Engineer',
          organization: 'Open Static Web System',
          period: '2026',
          summary:
            'Static-first bilingual portfolio combining Astro\'s zero-bloat HTML output and Tailwind v4\'s Rust Oxide compiler with React 19 + Motion kinetic interaction islands.',
          highlights: [
            'Ships custom SVG duotone filters, mouse-tracked depth parallax, a 3D opening hardcover carousel, and a self-sealing correspondence engine.',
            'Auto-detects root domain, GitHub Pages subpath, or custom CNAME inside GitHub Actions for zero-cost automated CI/CD.',
            'Integrates Pageclip serverless form delivery with graceful mailto fallback and full LTR/RTL typography mirroring.',
          ],
          metrics: [
            { label: 'CSS engine', value: 'Rust Oxide' },
            { label: 'Hosting cost', value: '$0 Pages' },
            { label: 'Routes', value: 'EN + AR RTL' },
          ],
          stack: 'Astro 5, React 19, TypeScript, Motion, Tailwind CSS v4, GitHub Actions, Pageclip',
          blueprint: 'portfolio',
        },
      ],
      stackGroupsTitle: 'Core engineering stack',
      stackGroups: [
        {
          title: 'Frontend & Interactive UI',
          items: 'React, Next.js, Astro, TypeScript, Tailwind CSS, Motion, Responsive RTL/LTR Systems',
        },
        {
          title: 'Backend, Data & Forms',
          items: 'Supabase, PostgreSQL, REST Integrations, Pageclip Serverless Workflows',
        },
        {
          title: 'AI & Clinical Automation',
          items: 'AI-Assisted Healthcare Workflows, Clinical Knowledge Synthesis, Operational Tooling',
        },
        {
          title: 'Deployment & Reliability',
          items: 'Git, GitHub Actions CI/CD, GitHub Pages, Static Performance Optimization',
        },
      ],
    },
    credentials: {
      kicker: '02 · Certifications, Experience & Education',
      heading: 'Verified credentials across medicine and global health',
      intro:
        'Cross-border medical education in Russia and Egypt backed by competitively selected international workshops, national trainer recommendations, and institutional research training.',
      tabs: {
        certs: 'Certifications & training',
        education: 'Medical education',
        skills: 'Languages & skills',
      },
      certifications: [
        {
          id: 'precop29',
          code: 'C-PRECOP29-60',
          year: 'Nov 2024',
          title: 'IFMSA Pre-COP29 Workshop: Climate Change & Global Health',
          issuer: 'International Federation of Medical Students\' Associations (IFMSA)',
          format: 'Online · 15 Intensive Hours · 4 to 7 Nov 2024',
          distinction: 'Competitively selected from 190+ global applicants',
          detail:
            'Cross-regional training covering air pollution, climate-mental health, and planetary health with Clean Air Fund, Global Climate and Health Alliance, UNICEF, United for Global Mental Health, GGTC, and Planetary Health Alliance.',
        },
        {
          id: 'tas-scorp',
          code: 'TAS-23/24',
          year: 'Aug 2024',
          title: 'Together Against Stigma (TAS) National Workshop & Project',
          issuer: 'IFMSA-Egypt · Standing Committee on Human Rights & Peace (SCORP)',
          format: 'National Workshop + Graduation Project',
          distinction: 'Officially recommended for IFMSA-Egypt Trainers Pool',
          detail:
            'Completed national mental health stigma reduction curriculum and graduation project, receiving an official National Coordinator Support Letter endorsing entry to the national Trainers Pool.',
        },
        {
          id: 'iom-gbv',
          code: 'IOM-GBV-24',
          year: 'Aug 2024',
          title: 'Human Trafficking Workshop in Collaboration with IOM',
          issuer: 'IFMSA-Egypt (SCORA / SCORP) & International Organization for Migration',
          format: 'Inter-Agency Training · GBV & GE Focus Area',
          distinction: 'Selected National Participant',
          detail:
            'Trained on human rights-based clinical identification, safeguarding, and vulnerable population protection in healthcare environments.',
        },
        {
          id: 'buc-research',
          code: 'BUC-VPR',
          year: '2025',
          title: '1-Month Research & Innovation Training Program',
          issuer: 'Office of the Vice President for Research, Badr University in Cairo',
          format: 'Institutional Research Track · 1 Month',
          distinction: 'Completed University Research Cohort',
          detail:
            'Structured training in clinical research methodology, scientific literature review, report writing, and healthcare innovation design.',
        },
      ],
      education: [
        {
          id: 'buc-mbbs',
          period: '2023 to Present (Expected 2028)',
          degree: 'Bachelor of Medicine, Bachelor of Surgery (MBBS), 4th Year',
          institution: 'Badr University in Cairo (BUC)',
          location: 'Badr City, Cairo, Egypt',
          detail:
            'Advancing through clinical rotations while founding and scaling SANAD Scientific Society, BUSSS (IFMSA-Egypt), and HOUSE-BUC alongside full-stack digital health systems work.',
        },
        {
          id: 'ksmu',
          period: '2022 to 2023',
          degree: 'First-Year Medical Studies',
          institution: 'Kazan State Medical University (KSMU)',
          location: 'Kazan, Russia',
          detail:
            'Completed foundational preclinical medical curriculum in an international cohort, gaining comparative perspective across Eastern European and MENA health systems.',
        },
        {
          id: 'knrtu',
          period: '2021 to 2022',
          degree: 'Preparatory Year for Medical Studies',
          institution: 'Kazan National Research Technological University (KNRTU)',
          location: 'Kazan, Russia',
          detail:
            'Completed intensive Russian academic language training (reaching B2) and foundational natural sciences preparation.',
        },
      ],
      competenciesHeading: 'Core clinical & leadership domains',
      competencyGroups: [
        {
          title: 'Public Health & Preventive Medicine',
          items:
            'Youth NCD and addiction early prevention, mental health stigma reduction, clinical awareness curriculum design, peer health governance, and climate-health literacy.',
        },
        {
          title: 'Institutional Leadership & Partnerships',
          items:
            'Multi-division governance architecture, three-year strategic planning, public speaking, academic and CSR partnerships, and scientific report writing.',
        },
        {
          title: 'Digital Health & Systems Execution',
          items:
            'Full-stack web development (Next.js, React, Astro, Supabase), AI workflow automation, and digital medical education tooling.',
        },
      ],
      languagesHeading: 'Four working languages',
      languages: [
        { name: 'Arabic', level: 'Native', percent: 100 },
        { name: 'English', level: 'Fluent', percent: 94 },
        { name: 'Russian', level: 'B2 Upper-Intermediate', percent: 74 },
        { name: 'French', level: 'Conversational', percent: 48 },
      ],
    },
    events: {
      kicker: '03 · Events, Conferences & Delegations',
      heading: 'On the ground at summits, conferences, and schools',
      intro:
        'Click any card flowing through the tunnel to open its verified brief, drag any row to steer, or filter by track.',
      marqueeCta: 'Inspect active brief',
      marqueeHint: 'Click any card · Drag rows',
      closeLabel: 'Overview',
      prevLabel: 'Prev',
      nextLabel: 'Next',
      indexToggleOpen: 'Full index',
      indexToggleClose: 'Hide index',
      logHeading: 'Verified event & delegation index',
      logCountLabel: 'engagements',
      filters: {
        all: 'All',
        delegation: 'Delegations',
        conference: 'Conferences',
        outreach: 'Outreach',
      },
      items: [
        {
          id: 'auc-esl',
          shortLabel: 'AUC ESL',
          image: 'event-01.webp',
          date: 'Nov 2026',
          category: 'delegation',
          role: 'Official BUC Delegation Representative',
          title: 'Egyptian Student Leaders (ESL) Conference',
          venue: 'The American University in Cairo (AUC)',
          city: 'Cairo, Egypt',
          summary:
            'Represented Badr University in Cairo in national student leadership dialogue, showcasing SANAD Scientific Society\'s campus-wide preventive health architecture.',
        },
        {
          id: 'gef-2026',
          shortLabel: 'GEF 2026',
          image: 'event-02.webp',
          date: '2026',
          category: 'delegation',
          role: 'VVIP Participant',
          title: 'Global Entrepreneurship Festival (GEF 2026)',
          venue: 'Cairo Exhibition & Summit',
          city: 'Cairo, Egypt',
          summary:
            'Connected with founders, digital health builders, and institutional sponsors on scaling youth-led social and healthcare ventures.',
        },
        {
          id: 'sawy-psychiatry',
          shortLabel: 'El Sawy',
          image: 'event-03.webp',
          date: 'Nov 2026',
          category: 'outreach',
          role: 'Delegation Lead',
          title: 'El Sawy Culturewheel Psychiatry Seminar',
          venue: 'El Sawy Culturewheel',
          city: 'Zamalek, Cairo',
          summary:
            'Led student participation in public psychiatry dialogue bridging clinical literacy with accessible cultural community spaces.',
        },
        {
          id: 'iom-gbv-2024',
          shortLabel: 'IOM GBV',
          image: 'event-04.webp',
          date: 'Aug 2024',
          category: 'conference',
          role: 'Selected Participant (IFMSA × IOM)',
          title: 'Human Trafficking & GBV Workshop',
          venue: 'International Organization for Migration (IOM)',
          city: 'Cairo, Egypt',
          summary:
            'Competitively selected for a joint IOM and IFMSA-Egypt specialized workshop on human trafficking protection, gender-based violence response, and medical advocacy.',
        },
        {
          id: 'wmhd-2026',
          shortLabel: 'WMHD BUC',
          image: 'event-05.webp',
          date: 'Oct 2026',
          category: 'conference',
          role: 'Lead Organizer & Speaker',
          title: 'World Mental Health Day Seminar',
          venue: 'Badr University in Cairo (BUC)',
          city: 'Badr City, Egypt',
          summary:
            'Flagship campus-wide mental wellbeing seminar organized under SANAD Scientific Society and BUC Psychological Support Unit.',
        },
        {
          id: 'psych-safety',
          shortLabel: 'Psych Safety',
          image: 'event-06.webp',
          date: '2026',
          category: 'conference',
          role: 'Designer & Facilitator',
          title: 'Organizational Culture & Psychological Safety',
          venue: 'SANAD Scientific Society, BUC',
          city: 'Badr City, Egypt',
          summary:
            'Interactive leadership workshop training student division heads to flag exam pressure early and prevent volunteer burnout.',
        },
        {
          id: 'addiction-seminar',
          shortLabel: 'NCD & Addiction',
          image: 'event-07.webp',
          date: '2026',
          category: 'conference',
          role: 'Program Director',
          title: 'Health & Addiction Awareness Seminar',
          venue: 'Badr University in Cairo (BUC)',
          city: 'Badr City, Egypt',
          summary:
            'Targeted behavioral NCD risks, tobacco use, and addiction prevention across medical and non-medical student cohorts.',
        },
        {
          id: 'precop29-2024',
          shortLabel: 'Pre-COP29',
          image: 'event-08.webp',
          date: 'Nov 2024',
          category: 'delegation',
          role: 'Selected Delegate (190+ Applicants)',
          title: 'IFMSA Pre-COP29 Climate & Global Health',
          venue: 'Online · 15 Intensive Hours (#C-PRECOP29-60)',
          city: 'Global · 4–7 Nov 2024',
          summary:
            'Selected from 190+ global applicants for 15 intensive online hours on air pollution, climate-mental health, and planetary health with UNICEF, GCHA, and Clean Air Fund.',
        },
        {
          id: 'futures-outreach',
          shortLabel: 'Futures School',
          image: 'event-09.webp',
          date: '2026',
          category: 'outreach',
          role: 'Youth Outreach Lead',
          title: 'Futures Language Schools Mental Health Visit',
          venue: 'Futures Language Schools',
          city: 'Cairo, Egypt',
          summary:
            'Extended SANAD\'s preventive mental health literacy beyond campus directly to secondary school students.',
        },
        {
          id: 'antibullying-2025',
          shortLabel: 'Anti-Bullying',
          image: 'event-10.webp',
          date: '2025',
          category: 'conference',
          role: 'Conference Lead (BUSSS / IFMSA-Egypt)',
          title: 'Anti-Bullying Campaign & Conference',
          venue: 'Badr University in Cairo',
          city: 'Badr City, Egypt',
          summary:
            'Campus-wide health equity campaign and conference addressing peer bullying, psychological safety, and student rights.',
        },
        {
          id: 'family-med-2024',
          shortLabel: 'Family Med',
          image: 'event-11.webp',
          date: '2024',
          category: 'conference',
          role: 'Founder & Coordinator (BUSSS)',
          title: 'First Family Medicine Conf. & Orientation',
          venue: 'Badr University in Cairo',
          city: 'Badr City, Egypt',
          summary:
            'Coordinated BUSSS\'s inaugural 2024 Orientation (200 students, 20 faculty staff) and the First Family Medicine Conference.',
        },
        {
          id: 'tas-national-2024',
          shortLabel: 'TAS Egypt',
          image: 'event-12.webp',
          date: '2023/2024',
          category: 'delegation',
          role: 'Recommended to Trainers Pool',
          title: 'IFMSA-Egypt TAS National Workshop',
          venue: 'IFMSA-Egypt National Capacity Building',
          city: 'Egypt',
          summary:
            'Completed national facilitation and training workshop with formal official recommendation to join the IFMSA-Egypt Trainers Pool.',
        },
      ],
    },
    volunteering: {
      kicker: '04 · Student Activities & Volunteering',
      heading: 'Three years of founding lasting student institutions',
      intro:
        'Moving beyond one-off student events by founding structured non-profit societies, rotating peer leadership models, and safe referral ecosystems.',
      organizations: [
        {
          id: 'sanad',
          name: 'SANAD Scientific Society',
          role: 'Founder & Chairman',
          period: '2026 to Present',
          organization: 'BUC School of Humanities & Social Sciences · Psychological Support Unit',
          summary:
            'Registered non-profit student scientific society shifting Egyptian youth health from late reactive crisis care to structured early prevention across 16 faculties and Futures Language Schools.',
          metrics: [
            { label: 'Campus community', value: '30,000+' },
            { label: 'Faculties covered', value: '16' },
            { label: 'Divisions', value: '12' },
            { label: 'Active volunteers', value: '43' },
          ],
          highlights: [
            'Authored the inaugural 25-page 3-Year Strategic Plan (2026 to 2029), internal constitution, and mandatory handover protocols.',
            'Built a cross-faculty co-head rotation system across 12 divisions so volunteers protect study-life balance during exams.',
            'Established non-clinical Listen, Support, Refer booths with a strict 45-minute window and direct clinical handoff.',
          ],
          linkUrl: 'https://www.sanad-buc.help/',
          linkLabel: 'Visit sanad-buc.help',
        },
        {
          id: 'busss',
          name: 'BUSSS (IFMSA-Egypt Local Committee)',
          role: 'Founder & First President',
          period: '2023 to 2025',
          organization: 'Badr University in Cairo · IFMSA-Egypt',
          summary:
            'Founded Badr University\'s official IFMSA-Egypt local committee from scratch, building local officer governance across standing committees (SCOPH, SCORA, SCORP) and representing BUC medical students nationally.',
          metrics: [
            { label: '2024 Orientation', value: '200 students' },
            { label: 'Faculty partners', value: '20' },
            { label: 'Flagship events', value: '3' },
            { label: 'Committees', value: 'IFMSA' },
          ],
          highlights: [
            'Recruited, trained, and supervised the founding board of local officers across public health and medical education.',
            'Coordinated the 2024 Orientation with 200 students and 20 faculty members, First Family Medicine Conference (2024), and Anti-Bullying Conference (2025).',
            'Forged national and international IFMSA advocacy links spanning climate-health, stigma reduction, and IOM partnerships.',
          ],
        },
        {
          id: 'house',
          name: 'HOUSE-BUC Student Club',
          role: 'Founder',
          period: '2024 to 2025',
          organization: 'Badr University in Cairo · ERC Unit & Enactus BUC',
          summary:
            'Created an interdisciplinary student platform bridging clinical sciences with university research, innovation, and entrepreneurship ecosystems.',
          metrics: [
            { label: 'Key partners', value: 'ERC & Enactus' },
            { label: 'Structure', value: 'Cross-faculty' },
            { label: 'Pillars', value: 'Health + Tech' },
            { label: 'Legacy', value: 'Scaled to SANAD' },
          ],
          highlights: [
            'Partnered with the BUC ERC Unit and Enactus BUC to connect medical students with research and social venture mentorship.',
            'Encouraged cross-faculty collaboration between healthcare and non-medical students on community outreach.',
            'Tested the interdisciplinary model that evolved into SANAD Scientific Society\'s 16-faculty architecture.',
          ],
        },
      ],
      sanadSubTabs: {
        divisions: '12 Divisions',
        curriculum: 'Modules & Tracks',
        safeguarding: 'Safeguarding',
      },
      sanadDivisionsLead:
        'Click any of SANAD\'s 12 operational divisions to inspect how distributed student governance keeps prevention running sustainably across exam seasons.',
      sanadDivisions: [
        { code: 'HRD', name: 'Human Resources Division', focus: 'Volunteer recruitment, Wave 2 faculty expansion, and balanced workload tracking across 43 active members.', scope: 'People & retention' },
        { code: 'PRD', name: 'Public Relations Division', focus: 'External outreach, university communications, and institutional representation with partner schools and venues.', scope: 'Stakeholder relations' },
        { code: 'SARD', name: 'Scientific Awareness & Research', focus: 'Evidence-based clinical content review for the 9 Clinical Awareness Modules and youth NCD prevention briefs.', scope: 'Clinical accuracy' },
        { code: 'MTA', name: 'Media, Technology & Arts', focus: 'Bilingual digital storytelling, visual identity, interactive web resources, and campaign production.', scope: 'Digital & media' },
        { code: 'OC', name: 'Organizing Committee', focus: 'On-ground execution of seminars, Safe Space booths, campus logistics, and school outreach visits.', scope: 'Field execution' },
        { code: 'BCEU', name: 'Behavior Change & Empowerment', focus: 'Designs interactive peer interventions shifting habits around stress, sleep, stigma, and tobacco risk.', scope: 'Preventive behavior' },
        { code: 'ERU', name: 'External Relations Unit', focus: 'Cultivates academic, clinical, and corporate CSR partnerships sustaining the 2026 to 2029 roadmap.', scope: 'Alliances & CSR' },
        { code: 'VER', name: 'Volunteer Experience & Recognition', focus: 'Protects student wellbeing through psychological safety check-ins, mentorship, and transparent recognition.', scope: 'Burnout prevention' },
        { code: 'ESSO', name: 'Ethics, Safeguarding & Standards', focus: 'Audits adherence to the internal constitution, code of conduct, and strict non-clinical peer boundaries.', scope: 'Governance' },
        { code: 'GEU', name: 'Growth & Education Unit', focus: 'Delivers the 18 Growth Tracks comprising 126 structured peer-learning capsules across faculties.', scope: '126 capsules' },
        { code: 'FRD', name: 'Fundraising & Resources Division', focus: 'Manages transparent resource planning and sustainable sponsorship pathways for zero-cost student access.', scope: 'Sustainability' },
        { code: 'SEU', name: 'Strategy & Evaluation Unit', focus: 'Tracks post-event metrics, pre/post prevention literacy surveys, and annual handover milestones.', scope: 'Impact & M&E' },
      ],
      sanadCurriculumTracks: [
        {
          title: 'Clinical Awareness Modules',
          count: '9 Modules',
          description: 'Evidence-based preventive modules covering mental wellbeing, addiction awareness, early NCD risk factors, and climate-health literacy.',
        },
        {
          title: 'Structured Growth Tracks',
          count: '18 Tracks · 126 Capsules',
          description: 'Bilingual Arabic and English peer-learning capsules equipping students across 16 faculties with practical study resilience and advocacy tools.',
        },
        {
          title: 'Three-Year Strategic Plan',
          count: '2026 to 2029',
          description: 'A formal 25-page English Strategic Plan, constitution, and handover protocol ensuring SANAD outlives its founding cohort.',
        },
      ],
      sanadSafeguardingTitle: 'The Listen, Support, Refer non-clinical guardrail',
      sanadSafeguardingSteps: [
        {
          step: 'Listen',
          title: 'Zero-stigma peer corner',
          description: 'Students drop into informal Safe Space booths during high-pressure exam weeks without fear of clinical labeling.',
        },
        {
          step: 'Support',
          title: 'Bounded 45-minute window',
          description: 'Trained volunteers offer structured empathy and preventive resources while honoring a strict 45-minute limit and zero informal counseling.',
        },
        {
          step: 'Refer',
          title: 'Direct clinical handoff',
          description: 'Students needing clinical care connect directly to licensed specialists at the BUC Psychological Support Unit under faculty oversight.',
        },
      ],
      sanadFootnote:
        'Operates officially under the BUC School of Humanities & Social Sciences and the BUC Psychological Support Unit.',
    },
    contact: {
      heading: 'Download the dossier or dispatch a note',
      intro:
        'Open to global health fellowships, software and AI digital health collaborations, research partnerships, and youth prevention speaking invitations.',
      dossierHeading: 'Verified curriculum vitae',
      downloadButton: 'Download PDF',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      dossiers: [
        {
          id: 'resume',
          label: 'One-page resume',
          filename: 'Ahmed-Mohamed-Resume-1Page.pdf',
          filePath: 'docs/Ahmed-Mohamed-Resume-1Page.pdf',
          subtitle: 'Concise executive format covering MBBS education, SANAD, WEGE, BUSSS, HOUSE-BUC, and global workshops.',
          highlights: [
            'One-page fellowship-ready layout (MCW 2027 edition)',
            'Verified campus reach (30,000+ peers) and WEGE technical systems leadership',
            'IFMSA Pre-COP29, IOM, TAS Trainers Pool recommendation, and 4 working languages',
          ],
        },
        {
          id: 'cv',
          label: 'Full two-page CV',
          filename: 'Ahmed-Mohamed-CV-Full.pdf',
          filePath: 'docs/Ahmed-Mohamed-CV-Full.pdf',
          subtitle: 'Comprehensive profile aligned with Health Equity, Health Systems Resilience, and Climate-Health pillars.',
          highlights: [
            'Full two-page academic and public health dossier (AFS 2027 edition)',
            'Complete architecture of SANAD\'s 12 divisions, 18 Growth Tracks, and 9 Clinical Modules',
            'Full international medical education history across Kazan, Russia and Cairo, Egypt',
          ],
        },
      ],
      directLinksHeading: 'Direct channels',
      formHeading: 'Send a direct message',
      nameLabel: 'Full name',
      namePlaceholder: 'Dr. Layla Hassan',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@organization.org',
      topicLabel: 'Inquiry focus',
      topics: [
        'Software engineering / digital health collaboration',
        'Global health fellowship or delegation',
        'SANAD partnership or youth health initiative',
        'Conference speaking or workshop invitation',
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Share project context, timeline, or how we might collaborate.',
      submitLabel: 'Send dispatch',
      submittingLabel: 'Sending...',
      successMessage: 'Message delivered. Thank you for reaching out, I will reply shortly.',
      fallbackSuccessMessage: 'Opening your email client with the prepared message to president.busss@gmail.com.',
      errorMessage: 'Unable to reach the form endpoint right now. Please email president.busss@gmail.com directly.',
      validationError: 'Please fill in your name, a valid email address, and a short message.',
    },
    footer: {
      note: 'Built with Astro 5, React 19, Motion, and Tailwind CSS v4 for instant static delivery on GitHub Pages.',
      backToTop: 'Back to top',
    },
  },
  ar: {
    meta: {
      title: 'أحمد محمد | هندسة الأنظمة والطب والصحة العامة والعمل التطوعي',
      description:
        'الموقع الشخصي لأحمد محمد: مطور أنظمة صحة رقمية وذكاء اصطناعي، طالب طب بالسنة الرابعة بالقاهرة، مؤسس جمعية سند العلمية، والقائد التقني لبرنامج WEGE.',
    },
    nav: {
      switchLangLabel: 'English',
    },
    engineering: {
      kicker: '01 · شغل البرمجة والأنظمة الرقمية',
      heading: 'برمجيات مبنية لحل تحديات طبية وتعليمية حقيقية',
      intro:
        'منصات ويب متكاملة، وأتمتة مسارات عمل بالذكاء الاصطناعي، وأدوات تعليم طبي تفاعلية مصممة للسرعة والاعتمادية والاستخدام المؤسسي اليومي.',
      filters: {
        all: 'كل المشاريع',
        web_ai: 'أنظمة الويب والـ AI',
        edtech: 'تكنولوجيا التعليم الطبي',
      },
      outcomesLabel: 'النطاق الهندسي والنتائج',
      stackLabel: 'التقنيات والمعمارية',
      projects: [
        {
          id: 'wege',
          category: 'web_ai',
          title: 'البنية التقنية والذكاء الاصطناعي لبرنامج WEGE',
          role: 'القائد التقني والتشغيلي',
          organization: 'تمكين الطبيبات في مناظير الجهاز الهضمي (مصر)',
          period: 'حالياً',
          summary:
            'تصميم وإدارة البنية الرقمية الكاملة وأدوات الذكاء الاصطناعي التي تدعم كبار استشاريي الجهاز الهضمي في تعزيز العدالة التدريبية الإكلينيكية على مستوى مصر.',
          highlights: [
            'بناء أنظمة التسجيل الرقمي وتنسيق الدفعات وأتمتة العمليات لبرامج وطنية مثل WEGE أسوان 2027.',
            'تحويل المتطلبات التشغيلية للاستشاريين إلى مسارات عمل رقمية متكررة تقلل العبء الإداري بشكل ملموس.',
            'الدمج بين Next.js وReact وSupabase وأتمتة الذكاء الاصطناعي لتوسيع أثر التعليم الطبي التخصصي.',
          ],
          metrics: [
            { label: 'النطاق', value: 'وطني' },
            { label: 'التخصص', value: 'مناظير الهضمي' },
            { label: 'التقنية', value: 'Next.js + AI' },
          ],
          stack: 'Next.js، React، TypeScript، Supabase، أتمتة سير العمل بالذكاء الاصطناعي',
          blueprint: 'wege',
        },
        {
          id: 'sanad-platform',
          category: 'web_ai',
          title: 'المنصة الرقمية لجمعية سند العلمية',
          role: 'المؤسس ومهندس المنظومة',
          organization: 'جمعية سند العلمية (sanad-buc.help)',
          period: '2026 حتى الآن',
          summary:
            'بناء وإطلاق المنصة الرقمية الرسمية ثنائية اللغة لجمعية سند العلمية، لخدمة مجتمع جامعي يتجاوز 30,000 طالب عبر 16 كلية بموارد وقائية منظمة.',
          highlights: [
            'تنظيم ونشر المسارات الرقمية لـ 9 وحدات توعية إكلينيكية و18 مسار نمو تضم 126 كبسولة تعليمية.',
            'ربط الطلاب مباشرة بموارد المساحات الآمنة ومسارات الإحالة الموثّقة لوحدة الدعم النفسي بجامعة بدر.',
            'هيكلة قابلة للتسليم المؤسسي حتى تستطيع الأجيال الطلابية القادمة تطوير المحتوى بسهولة.',
          ],
          metrics: [
            { label: 'المجتمع الجامعي', value: '+30,000' },
            { label: 'كبسولات النمو', value: '126' },
            { label: 'اللغات', value: 'عربي وإنجليزي' },
          ],
          stack: 'تطوير ويب حديث، تجربة مستخدم RTL/LTR، نشر المحتوى الوقائي الرقمي',
          blueprint: 'sanad',
          linkUrl: 'https://www.sanad-buc.help/',
          linkLabel: 'زيارة sanad-buc.help',
        },
        {
          id: 'nodes',
          category: 'edtech',
          title: 'استوديو NODES التفاعلي للباطنة 4 (V3)',
          role: 'المصمم والمطوّر',
          organization: 'منظومة مستقلة للتعليم الطبي',
          period: '2026',
          summary:
            'تطوير بيئة مراجعة إكلينيكية تفاعلية سريعة مع مرجع علمي شامل (Master Monograph) وخمسة اختبارات متدرجة الصعوبة لإتقان امتحانات الباطنة للفرقة الرابعة.',
          highlights: [
            'استوديو تفاعلي يعمل بالكامل في المتصفح (الإصدار V3) لتسريع الاسترجاع النشط ومراجعة النقاط الإكلينيكية الحرجة.',
            'مرتبط بخمسة امتحانات تدريبية متدرجة من السهل والمتوسط إلى ثلاثة مستويات صعبة مع نماذج إجابة مفصلة.',
            'تصميم خفيف بدون اعتماديات خارجية يعمل بسلاسة على أجهزة الطلاب والهواتف حتى مع ضعف الإنترنت.',
          ],
          metrics: [
            { label: 'مستويات الاختبار', value: '5 مستويات' },
            { label: 'الإصدار', value: 'Studio V3' },
            { label: 'التشغيل', value: 'ويب مستقل' },
          ],
          stack: 'هندسة واجهات HTML/CSS/JS التفاعلية، تصميم التقييمات الطبية، التلخيص الإكلينيكي',
          blueprint: 'nodes',
        },
        {
          id: 'portfolio-engine',
          category: 'web_ai',
          title: 'محرك البورتفوليو التحريري الحركي ثنائي اللغة',
          role: 'المصمم والمهندس',
          organization: 'منظومة ويب ثابتة مفتوحة',
          period: '2026',
          summary:
            'بنية ويب ثابتة فائقة السرعة تجمع بين Astro 5 ومحرك Tailwind v4 المبني بـ Rust (Oxide) مع جزر تفاعلية بـ React 19 وMotion.',
          highlights: [
            'تضم فلاتر SVG Duotone مخصصة، وحركة Parallax بالماوس، وكتب 3D قابلة للفتح، ونظام رسائل يكتب ويختم نفسه تلقائياً.',
            'نشر تلقائي مجاني على GitHub Pages عبر GitHub Actions مع اكتشاف ذكي للدومين المخصص أو مسار المستودع.',
            'تكامل مباشر مع Pageclip للرسائل بدون سيرفر مع دعم كامل للغتين العربية والإنجليزية والوضعين الفاتح والداكن.',
          ],
          metrics: [
            { label: 'محرك CSS', value: 'Rust Oxide' },
            { label: 'تكلفة الاستضافة', value: '$0 Pages' },
            { label: 'المسارات', value: 'EN + AR RTL' },
          ],
          stack: 'Astro 5، React 19، TypeScript، Motion، Tailwind CSS v4، GitHub Actions، Pageclip',
          blueprint: 'portfolio',
        },
      ],
      stackGroupsTitle: 'المهارات والأدوات البرمجية',
      stackGroups: [
        {
          title: 'الواجهات والتجربة التفاعلية',
          items: 'React، Next.js، Astro، TypeScript، Tailwind CSS، Motion، أنظمة RTL/LTR متقنة',
        },
        {
          title: 'البيانات والخدمات السحابية',
          items: 'Supabase، PostgreSQL، تكاملات REST API، نماذج Pageclip بدون سيرفر',
        },
        {
          title: 'الذكاء الاصطناعي والأتمتة الصحية',
          items: 'أتمتة مسارات التعليم الطبي بالذكاء الاصطناعي، بناء أدوات المعرفة الإكلينيكية والتشغيل',
        },
        {
          title: 'النشر والاعتمادية',
          items: 'Git، GitHub Actions CI/CD، GitHub Pages، تحسين الأداء والسرعة الثابتة',
        },
      ],
    },
    credentials: {
      kicker: '02 · الشهادات والخبرة والتعليم الطبي',
      heading: 'شهادات موثّقة وتكوين طبي عابر للحدود',
      intro:
        'دراسة طبية بين روسيا ومصر مدعومة بورش دولية تنافسية وتوصيات تدريب وطنية وتدريب مؤسسي في البحث العلمي والابتكار.',
      tabs: {
        certs: 'الشهادات والتدريب',
        education: 'التعليم الطبي',
        skills: 'اللغات والخبرات',
      },
      certifications: [
        {
          id: 'precop29',
          code: 'C-PRECOP29-60',
          year: 'نوفمبر 2024',
          title: 'ورشة IFMSA Pre-COP29: التغير المناخي والصحة العالمية',
          issuer: 'الاتحاد الدولي لجمعيات طلاب الطب (IFMSA)',
          format: 'أونلاين · 15 ساعة مكثفة · 4 إلى 7 نوفمبر 2024',
          distinction: 'اختيار تنافسي من بين أكثر من 190 متقدماً عالمياً',
          detail:
            'تدريب دولي حول تلوث الهواء والصحة النفسية المناخية والصحة الكوكبية بمشاركة UNICEF وClean Air Fund والتحالف العالمي للمناخ والصحة وتحالف الصحة الكوكبية.',
        },
        {
          id: 'tas-scorp',
          code: 'TAS-23/24',
          year: 'أغسطس 2024',
          title: 'الورشة الوطنية ومشروع التخرج: معاً ضد الوصمة (TAS)',
          issuer: 'IFMSA-Egypt · لجنة حقوق الإنسان والسلام (SCORP)',
          format: 'ورشة وطنية + مشروع تخرج عملي',
          distinction: 'توصية رسمية للانضمام لمجموعة مدربي IFMSA-Egypt',
          detail:
            'إتمام البرنامج الوطني لمناهضة وصمة المرض النفسي ومشروع التخرج مع الحصول على خطاب دعم رسمي من المنسق الوطني للترشح كميسّر ومدرب وطني.',
        },
        {
          id: 'iom-gbv',
          code: 'IOM-GBV-24',
          year: 'أغسطس 2024',
          title: 'ورشة مكافحة الاتجار بالبشر بالتعاون مع منظمة الهجرة الدولية (IOM)',
          issuer: 'IFMSA-Egypt (SCORA / SCORP) وIOM',
          format: 'تدريب مشترك · محور الحماية وحقوق الإنسان',
          distinction: 'مشارك مختار على المستوى الوطني',
          detail:
            'تدريب تخصصي حول الاستجابة الصحية القائمة على حقوق الإنسان وحماية الفئات الهشة داخل المنظومة الصحية.',
        },
        {
          id: 'buc-research',
          code: 'BUC-VPR',
          year: '2025',
          title: 'برنامج البحث العلمي والابتكار (لمدة شهر)',
          issuer: 'مكتب نائب رئيس الجامعة للبحث العلمي، جامعة بدر بالقاهرة',
          format: 'تدريب مؤسسي منظم · شهر كامل',
          distinction: 'إتمام دفعة البحث العلمي والابتكار بالجامعة',
          detail:
            'تدريب عملي على منهجية البحث الإكلينيكي، مراجعة الأدبيات العلمية، كتابة التقارير، وتصميم الابتكارات الصحية.',
        },
      ],
      education: [
        {
          id: 'buc-mbbs',
          period: '2023 حتى الآن (التخرج المتوقع 2028)',
          degree: 'بكالوريوس الطب والجراحة (MBBS) · الفرقة الرابعة',
          institution: 'جامعة بدر بالقاهرة (BUC)',
          location: 'مدينة بدر، القاهرة، مصر',
          detail:
            'متابعة التدريب الإكلينيكي والدراسة الطبية بالتوازي مع تأسيس وقيادة جمعية سند العلمية وBUSSS وHOUSE-BUC وبناء أنظمة الصحة الرقمية.',
        },
        {
          id: 'ksmu',
          period: '2022 إلى 2023',
          degree: 'السنة الأولى للدراسات الطبية',
          institution: 'جامعة قازان الطبية الحكومية (KSMU)',
          location: 'قازان، روسيا',
          detail:
            'إتمام العلوم الطبية الأساسية ضمن منهج دولي في روسيا، مما أضاف منظوراً مقارناً بين النظم الصحية والتعليم الطبي.',
        },
        {
          id: 'knrtu',
          period: '2021 إلى 2022',
          degree: 'السنة التحضيرية للدراسات الطبية',
          institution: 'جامعة قازان الوطنية للأبحاث التكنولوجية (KNRTU)',
          location: 'قازان، روسيا',
          detail:
            'دراسة مكثفة للغة الروسية الأكاديمية (حتى مستوى B2) والعلوم التمهيدية المؤهلة لكلية الطب.',
        },
      ],
      competenciesHeading: 'مجالات الخبرة الأساسية',
      competencyGroups: [
        {
          title: 'الصحة العامة والطب الوقائي',
          items:
            'الوقاية المبكرة من الأمراض غير السارية والإدمان، مناهضة وصمة الصحة النفسية، تصميم مناهج التوعية الإكلينيكية، وحوكمة شبكات دعم الأقران.',
        },
        {
          title: 'القيادة المؤسسية وبناء الشراكات',
          items:
            'تصميم الهياكل متعددة الأقسام، التخطيط الاستراتيجي، التحدث أمام الجمهور، الشراكات الأكاديمية والمجتمعية، وكتابة التقارير العلمية.',
        },
        {
          title: 'الصحة الرقمية وتطوير الأنظمة',
          items:
            'تطوير تطبيقات الويب الكاملة (Next.js وReact وAstro وSupabase)، أتمتة سير العمل بالذكاء الاصطناعي، وأدوات التعليم الطبي.',
        },
      ],
      languagesHeading: 'أربع لغات عمل وتواصل',
      languages: [
        { name: 'العربية', level: 'اللغة الأم', percent: 100 },
        { name: 'الإنجليزية', level: 'طلاقة كاملة', percent: 94 },
        { name: 'الروسية', level: 'متقدم متوسط (B2)', percent: 74 },
        { name: 'الفرنسية', level: 'محادثة', percent: 48 },
      ],
    },
    events: {
      kicker: '03 · حضور الإيفينتات والمؤتمرات والوفود',
      heading: 'حضور ميداني في القمم والمؤتمرات والمدارس',
      intro:
        'اضغط مباشرة على أي كارت متحرك داخل النفق لاستعراض ملف الفعالية الموثّق، أو اسحب الصفوف وفلتر حسب المسار.',
      marqueeCta: 'فتح ملف الفعاليات',
      marqueeHint: 'اضغط أي كارت · أو اسحب الصفوف',
      closeLabel: 'الواجهة',
      prevLabel: 'السابق',
      nextLabel: 'التالي',
      indexToggleOpen: 'القائمة الكاملة',
      indexToggleClose: 'إخفاء القائمة',
      logHeading: 'الفهرس الموثّق للفعاليات والوفود',
      logCountLabel: 'فعالية موثّقة',
      filters: {
        all: 'الكل',
        delegation: 'وفود وقمم',
        conference: 'مؤتمرات وورش',
        outreach: 'زيارات مجتمعية',
      },
      items: [
        {
          id: 'auc-esl',
          shortLabel: 'AUC ESL',
          image: 'event-01.webp',
          date: 'نوفمبر 2026',
          category: 'delegation',
          role: 'ممثل وفد جامعة بدر الرسمي',
          title: 'مؤتمر القيادات الطلابية المصرية (ESL)',
          venue: 'الجامعة الأمريكية بالقاهرة (AUC)',
          city: 'القاهرة، مصر',
          summary:
            'تمثيل جامعة بدر في حوار القيادات الطلابية الوطني واستعراض نموذج جمعية سند العلمية للصحة الوقائية داخل الحرم الجامعي.',
        },
        {
          id: 'gef-2026',
          shortLabel: 'GEF 2026',
          image: 'event-02.webp',
          date: '2026',
          category: 'delegation',
          role: 'مشارك VVIP',
          title: 'مهرجان ريادة الأعمال العالمي (GEF 2026)',
          venue: 'القاهرة',
          city: 'القاهرة، مصر',
          summary:
            'التواصل مع مؤسسي الشركات الناشئة ومطوري الصحة الرقمية والشركاء حول استدامة المبادرات الصحية والمجتمعية.',
        },
        {
          id: 'sawy-psychiatry',
          shortLabel: 'ساقية الصاوي',
          image: 'event-03.webp',
          date: 'نوفمبر 2026',
          category: 'outreach',
          role: 'قائد الوفد الطلابي',
          title: 'وفد ندوة الطب النفسي بساقية الصاوي',
          venue: 'ساقية الصاوي الثقافية',
          city: 'الزمالك، القاهرة',
          summary:
            'قيادة وفد طلابي للمشاركة في نقاشات الطب النفسي المجتمعي وربط المعرفة الإكلينيكية بالمساحات الثقافية العامة.',
        },
        {
          id: 'iom-gbv-2024',
          shortLabel: 'ورشة IOM',
          image: 'event-04.webp',
          date: 'أغسطس 2024',
          category: 'conference',
          role: 'مشارك مقبول تنافسياً (IFMSA × IOM)',
          title: 'ورشة مكافحة الاتجار بالبشر و GBV',
          venue: 'المنظمة الدولية للهجرة (IOM)',
          city: 'القاهرة، مصر',
          summary:
            'قبول تنافسي في الورشة المشتركة بين المنظمة الدولية للهجرة و IFMSA-Egypt حول حماية الضحايا ومناصرة الصحة النفسية والحقوقية.',
        },
        {
          id: 'wmhd-2026',
          shortLabel: 'الصحة النفسية',
          image: 'event-05.webp',
          date: 'أكتوبر 2026',
          category: 'conference',
          role: 'المنظم الرئيسي والمتحدث',
          title: 'ندوة اليوم العالمي للصحة النفسية',
          venue: 'جامعة بدر بالقاهرة (BUC)',
          city: 'مدينة بدر، مصر',
          summary:
            'الندوة المركزية السنوية للصحة النفسية بالتعاون مع وحدة الدعم النفسي وكلية الإنسانيات تحت مظلة جمعية سند العلمية.',
        },
        {
          id: 'psych-safety',
          shortLabel: 'الأمان النفسي',
          image: 'event-06.webp',
          date: '2026',
          category: 'conference',
          role: 'المصمم والميسّر',
          title: 'ورشة الثقافة التنظيمية والأمان النفسي',
          venue: 'جمعية سند العلمية، جامعة بدر',
          city: 'مدينة بدر، مصر',
          summary:
            'ورشة تفاعلية لتدريب قيادات الأقسام الطلابية على إدارة ضغط الامتحانات مبكراً والوقاية من الاحتراق التطوعي.',
        },
        {
          id: 'addiction-seminar',
          shortLabel: 'التوعية بالإدمان',
          image: 'event-07.webp',
          date: '2026',
          category: 'conference',
          role: 'مدير البرنامج',
          title: 'ندوة الصحة والتوعية بمخاطر الإدمان',
          venue: 'جامعة بدر بالقاهرة (BUC)',
          city: 'مدينة بدر، مصر',
          summary:
            'تناول عوامل خطورة الأمراض غير السارية والتدخين والإدمان لطلاب الكليات الطبية وغير الطبية بأسلوب علمي عملي.',
        },
        {
          id: 'precop29-2024',
          shortLabel: 'Pre-COP29',
          image: 'event-08.webp',
          date: 'نوفمبر 2024',
          category: 'delegation',
          role: 'مشارك مختار (من +190 متقدم)',
          title: 'ورشة IFMSA Pre-COP29 للمناخ والصحة',
          venue: 'أونلاين · 15 ساعة مكثفة (#C-PRECOP29-60)',
          city: 'دولي · 4–7 نوفمبر 2024',
          summary:
            'اختيار تنافسي ضمن أكثر من 190 متقدماً عالمياً لـ 15 ساعة تدريبية أونلاين حول تلوث الهواء والمناخ والصحة النفسية مع UNICEF و GCHA.',
        },
        {
          id: 'futures-outreach',
          shortLabel: 'مدارس فيوتشر',
          image: 'event-09.webp',
          date: '2026',
          category: 'outreach',
          role: 'قائد التوعية الشبابية',
          title: 'زيارة التوعية النفسية لمدارس فيوتشر',
          venue: 'مدارس فيوتشر للغات',
          city: 'القاهرة، مصر',
          summary:
            'توسيع برامج سند للوعي النفسي الوقائي خارج أسوار الجامعة لتصل مباشرة لطلاب المرحلة الثانوية.',
        },
        {
          id: 'antibullying-2025',
          shortLabel: 'مناهضة التنمر',
          image: 'event-10.webp',
          date: '2025',
          category: 'conference',
          role: 'قائد المؤتمر (BUSSS / IFMSA-Egypt)',
          title: 'حملة ومؤتمر مناهضة التنمر',
          venue: 'جامعة بدر بالقاهرة',
          city: 'مدينة بدر، مصر',
          summary:
            'حملة ومؤتمر جامعي حول العدالة الصحية والأمان النفسي وحماية الطلاب داخل البيئة التعليمية.',
        },
        {
          id: 'family-med-2024',
          shortLabel: 'طب الأسرة',
          image: 'event-11.webp',
          date: '2024',
          category: 'conference',
          role: 'المؤسس والمنسق (BUSSS)',
          title: 'مؤتمر طب الأسرة واليوم التعريفي 2024',
          venue: 'جامعة بدر بالقاهرة',
          city: 'مدينة بدر، مصر',
          summary:
            'تنسيق اليوم التعريفي للجمعية بمشاركة 200 طالب و20 عضو هيئة تدريس، إلى جانب مؤتمر طب الأسرة الأول.',
        },
        {
          id: 'tas-national-2024',
          shortLabel: 'ورشة TAS',
          image: 'event-12.webp',
          date: '2023/2024',
          category: 'delegation',
          role: 'توصية رسمية لـ Trainers Pool',
          title: 'الورشة الوطنية للتدريب (TAS Egypt)',
          venue: 'بناء القدرات الوطنية · IFMSA-Egypt',
          city: 'مصر',
          summary:
            'إتمام الورشة الوطنية للتدريب والتيسير مع الحصول على خطاب توصية رسمي للانضمام لـ IFMSA-Egypt Trainers Pool.',
        },
      ],
    },
    volunteering: {
      kicker: '04 · الأنشطة الطلابية والعمل التطوعي',
      heading: 'ثلاث سنوات من تأسيس كيانات طلابية مستدامة',
      intro:
        'الانتقال من الفعاليات الموسمية العابرة إلى تأسيس جمعيات طلابية رسمية بدستور واضح وقيادة موزعة وبروتوكولات أمان وإحالة حقيقية.',
      organizations: [
        {
          id: 'sanad',
          name: 'جمعية سند العلمية (SANAD)',
          role: 'المؤسس ورئيس مجلس الإدارة',
          period: '2026 حتى الآن',
          organization: 'كلية الإنسانيات والعلوم الاجتماعية · وحدة الدعم النفسي (BUC)',
          summary:
            'جمعية علمية طلابية غير ربحية مسجلة تنقل صحة الشباب من التعامل المتأخر مع الأزمات إلى الوقاية المبكرة عبر 16 كلية ومدارس فيوتشر للغات.',
          metrics: [
            { label: 'المجتمع الجامعي', value: '+30,000' },
            { label: 'الكليات المخدومة', value: '16' },
            { label: 'الأقسام التشغيلية', value: '12' },
            { label: 'المتطوعون النشطون', value: '43' },
          ],
          highlights: [
            'تأليف الخطة الاستراتيجية الثلاثية الأولى (2026 إلى 2029) واللائحة الداخلية وبروتوكولات التسليم الإلزامية للأجيال القادمة.',
            'بناء نظام تناوب قيادي عبر 12 قسماً بحيث يتشارك الرؤساء ونوابهم من كليات مختلفة لحماية التوازن الدراسي أثناء الامتحانات.',
            'إطلاق أكشاك المساحات الآمنة ببروتوكول (اسمع، ادعم، وجّه) وسقف 45 دقيقة مع إحالة مباشرة لوحدة الدعم النفسي.',
          ],
          linkUrl: 'https://www.sanad-buc.help/',
          linkLabel: 'زيارة sanad-buc.help',
        },
        {
          id: 'busss',
          name: 'الجمعية العلمية لطلاب جامعة بدر (BUSSS)',
          role: 'المؤسس وأول رئيس · IFMSA-Egypt',
          period: '2023 إلى 2025',
          organization: 'جامعة بدر بالقاهرة · اللجنة المحلية لـ IFMSA-Egypt',
          summary:
            'تأسيس اللجنة المحلية الرسمية للاتحاد الدولي لجمعيات طلاب الطب في جامعة بدر من الصفر، وبناء لجان الصحة العامة والتعليم الطبي وحقوق الإنسان.',
          metrics: [
            { label: 'اليوم التعريفي 2024', value: '200 طالب' },
            { label: 'أعضاء هيئة التدريس', value: '20' },
            { label: 'فعاليات كبرى', value: '3' },
            { label: 'المظلة الدولية', value: 'IFMSA' },
          ],
          highlights: [
            'تشكيل وتدريب أول مجلس ضباط محلي عبر لجان SCOPH وSCORA وSCORP.',
            'قيادة اليوم التعريفي (200 طالب و20 أستاذاً) ومؤتمر طب الأسرة الأول (2024) ومؤتمر مناهضة التنمر (2025).',
            'بناء جسور شراكة وطنية ودولية لطلاب الطب في قضايا المناخ والصحة النفسية وحقوق الإنسان.',
          ],
        },
        {
          id: 'house',
          name: 'نادي HOUSE-BUC الطلابي',
          role: 'المؤسس',
          period: '2024 إلى 2025',
          organization: 'جامعة بدر بالقاهرة · وحدة ERC وEnactus BUC',
          summary:
            'إنشاء منصة طلابية متعددة التخصصات تربط طلاب الكليات الصحية بمنظومات البحث العلمي والابتكار وريادة الأعمال داخل الجامعة.',
          metrics: [
            { label: 'الشركاء', value: 'ERC وEnactus' },
            { label: 'النموذج', value: 'متعدد الكليات' },
            { label: 'المحور', value: 'صحة وابتكار' },
            { label: 'الامتداد', value: 'نواة سند' },
          ],
          highlights: [
            'شراكات فاعلة مع وحدة ERC وفريق Enactus BUC لربط الطلاب بفرص البحث وريادة الأعمال الصحية.',
            'دمج طلاب الكليات الطبية وغير الطبية في مشاريع توعية وابتكار مجتمعي مشتركة.',
            'وضع الأساس العملي لنموذج العمل العابر للكليات الذي توسع لاحقاً إلى جمعية سند العلمية.',
          ],
        },
      ],
      sanadSubTabs: {
        divisions: 'الأقسام (12)',
        curriculum: 'المناهج والمسارات',
        safeguarding: 'بروتوكول الأمان',
      },
      sanadDivisionsLead:
        'اضغط على أي قسم من أقسام سند الاثني عشر لاستعراض دوره في نموذج الحوكمة الموزعة وحماية المتطوعين من الاحتراق.',
      sanadDivisions: [
        { code: 'HRD', name: 'قسم الموارد البشرية', focus: 'استقطاب المتطوعين والتوسع في الكليات غير الطبية ومتابعة توازن المهام لـ 43 متطوعاً نشطاً.', scope: 'المتطوعون والاستدامة' },
        { code: 'PRD', name: 'قسم العلاقات العامة', focus: 'التواصل المؤسسي مع إدارات الجامعة والمدارس الشريكة والمؤسسات الثقافية والصحية.', scope: 'التواصل والتمثيل' },
        { code: 'SARD', name: 'قسم التوعية العلمية والبحث', focus: 'مراجعة المحتوى الإكلينيكي المبني على الدليل للوحدات التسع ومذكرات الوقاية من الأمراض غير السارية.', scope: 'الدقة العلمية' },
        { code: 'MTA', name: 'قسم الإعلام والتقنية والفنون', focus: 'إنتاج المحتوى التوعوي ثنائي اللغة والهوية البصرية والمنصة الرقمية والمواد التفاعلية.', scope: 'الإعلام والتقنية' },
        { code: 'OC', name: 'لجنة التنظيم الميداني', focus: 'التنفيذ الميداني للندوات وأكشاك المساحات الآمنة ولوجستيات الفعاليات وزيارات المدارس.', scope: 'التنفيذ الميداني' },
        { code: 'BCEU', name: 'وحدة تعديل السلوك والتمكين', focus: 'تصميم تدخلات شبابية عملية تعالج الضغوط الدراسية والنوم والوصمة ومخاطر التدخين.', scope: 'السلوك الوقائي' },
        { code: 'ERU', name: 'وحدة العلاقات الخارجية', focus: 'بناء الشراكات الأكاديمية والطبية والمسؤولية المجتمعية لدعم خطة سند 2026 إلى 2029.', scope: 'الشراكات' },
        { code: 'VER', name: 'تجربة المتطوع والتقدير', focus: 'تعزيز الأمان النفسي والتوازن الدراسي وبرامج التوجيه والتقدير الشفاف للمتطوعين.', scope: 'الوقاية من الاحتراق' },
        { code: 'ESSO', name: 'مكتب الأخلاقيات والأمان والمعايير', focus: 'مراجعة الالتزام بالدستور الداخلي ومدونة السلوك والحدود غير الإكلينيكية لدعم الأقران.', scope: 'الحوكمة والأمان' },
        { code: 'GEU', name: 'وحدة النمو والتعليم', focus: 'إدارة 18 مسار نمو تشمل 126 كبسولة تعليمية منظمة لطلاب الكليات الطبية وغير الطبية.', scope: '126 كبسولة' },
        { code: 'FRD', name: 'قسم التمويل والموارد', focus: 'التخطيط المالي الشفاف ومسارات الرعاية المستدامة لضمان مجانية البرامج لجميع الطلاب.', scope: 'الاستدامة المالية' },
        { code: 'SEU', name: 'وحدة الاستراتيجية والتقييم', focus: 'قياس الأثر قبل وبعد الفعاليات، توثيق التقارير، وضمان سلاسة التسليم للأجيال القادمة.', scope: 'المتابعة والأثر' },
      ],
      sanadCurriculumTracks: [
        {
          title: 'وحدات التوعية الإكلينيكية',
          count: '9 وحدات',
          description: 'مناهج وقائية مبنية على الدليل العلمي تغطي الصحة النفسية والوقاية من الإدمان والأمراض غير السارية والصحة المناخية.',
        },
        {
          title: 'مسارات النمو المنظمة',
          count: '18 مساراً · 126 كبسولة',
          description: 'كبسولات تعليمية ثنائية اللغة تزوّد طلاب 16 كلية بمهارات المرونة الدراسية والتواصل والمناصرة الصحية.',
        },
        {
          title: 'الخطة الاستراتيجية الثلاثية',
          count: '2026 إلى 2029',
          description: 'خطة استراتيجية موثّقة من 25 صفحة ودستور داخلي وبروتوكولات تسليم تضمن استمرار الجمعية بعد تخرج الجيل المؤسس.',
        },
      ],
      sanadSafeguardingTitle: 'بروتوكول (اسمع، ادعم، وجّه) غير الإكلينيكي',
      sanadSafeguardingSteps: [
        {
          step: 'اسمع',
          title: 'مساحة أقران بلا وصمة',
          description: 'يتحدث الطلاب بأريحية في أكشاك المساحات الآمنة خلال مواسم الامتحانات دون الخوف من الوصمة أو التصنيف.',
        },
        {
          step: 'ادعم',
          title: 'سقف زمني منضبط (45 دقيقة)',
          description: 'يقدّم المتطوعون المدربون إنصاتاً منظماً وموارد وقائية مع التزام صارم بحد 45 دقيقة ومنع تقديم استشارات علاجية غير مرخصة.',
        },
        {
          step: 'وجّه',
          title: 'إحالة مباشرة للمختصين',
          description: 'تُربط الحالات التي تحتاج دعماً إكلينيكياً مباشرة بالأخصائيين المرخصين في وحدة الدعم النفسي بالجامعة تحت إشراف أكاديمي.',
        },
      ],
      sanadFootnote:
        'تعمل الجمعية تحت المظلة الرسمية لكلية الإنسانيات والعلوم الاجتماعية ووحدة الدعم النفسي بجامعة بدر بالقاهرة.',
    },
    contact: {
      heading: 'حمّل السيرة الذاتية أو أرسل رسالة مباشرة',
      intro:
        'متاح لتعاونات البرمجة والصحة الرقمية، والزمالات الصحية الدولية، والشراكات البحثية، وفعاليات التوعية الشبابية.',
      dossierHeading: 'السيرة الذاتية الموثّقة',
      downloadButton: 'تحميل PDF',
      copyEmail: 'نسخ البريد',
      copiedEmail: 'تم النسخ',
      dossiers: [
        {
          id: 'resume',
          label: 'سيرة ذاتية (صفحة واحدة)',
          filename: 'Ahmed-Mohamed-Resume-1Page.pdf',
          filePath: 'docs/Ahmed-Mohamed-Resume-1Page.pdf',
          subtitle: 'نسخة تنفيذية مركّزة تغطي الدراسة الطبية وسند وWEGE وBUSSS وHOUSE-BUC والورش الدولية.',
          highlights: [
            'تنسيق مختصر من صفحة واحدة جاهز للزمالات الدولية (إصدار MCW 2027)',
            'أرقام قيادية موثّقة (+30,000 طالب) والقيادة التقنية والتشغيلية لبرنامج WEGE',
            'توثيق ورش IFMSA Pre-COP29 وIOM وتوصية مجموعة المدربين وأربع لغات',
          ],
        },
        {
          id: 'cv',
          label: 'السيرة الكاملة (صفحتان)',
          filename: 'Ahmed-Mohamed-CV-Full.pdf',
          filePath: 'docs/Ahmed-Mohamed-CV-Full.pdf',
          subtitle: 'ملف شامل متوافق مع محاور العدالة الصحية ومرونة النظم الصحية والصحة المناخية.',
          highlights: [
            'سيرة أكاديمية وصحية مفصلة من صفحتين (إصدار AstraZeneca AFS 2027)',
            'تفصيل هيكل الأقسام الـ 12 ومسارات النمو الـ 18 والوحدات الإكلينيكية الـ 9',
            'توثيق كامل للمسار الطبي الدولي بين قازان بروسيا والقاهرة',
          ],
        },
      ],
      directLinksHeading: 'القنوات المباشرة',
      formHeading: 'أرسل رسالة مباشرة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'د. ليلى حسن',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@organization.org',
      topicLabel: 'موضوع التواصل',
      topics: [
        'تعاون برمجي أو أنظمة صحة رقمية وAI',
        'زمالة دولية أو تمثيل مؤتمرات',
        'شراكة مع جمعية سند أو نشاط طلابي',
        'دعوة للتحدث أو تقديم ورشة عمل',
      ],
      messageLabel: 'الرسالة',
      messagePlaceholder: 'شاركني تفاصيل المشروع أو الفرصة وكيف يمكننا التعاون.',
      submitLabel: 'إرسال الرسالة',
      submittingLabel: 'جارٍ الإرسال...',
      successMessage: 'تم إرسال رسالتك بنجاح. شكراً لتواصلك وسأرد عليك في أقرب وقت.',
      fallbackSuccessMessage: 'جارٍ فتح تطبيق البريد الإلكتروني برسالتك الجاهزة إلى president.busss@gmail.com.',
      errorMessage: 'تعذّر الوصول لخدمة النموذج حالياً. يمكنك المراسلة مباشرة على president.busss@gmail.com.',
      validationError: 'يرجى كتابة الاسم وبريد إلكتروني صحيح ورسالة قصيرة.',
    },
    footer: {
      note: 'مبني بـ Astro 5 وReact 19 وMotion وTailwind CSS v4 لأسرع تحميل ثابت على GitHub Pages.',
      backToTop: 'العودة للأعلى',
    },
  },
};
