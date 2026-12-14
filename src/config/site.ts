export const siteConfig = {
  name: {
    en: 'Ahmed Mohamed',
    ar: 'أحمد محمد',
  },
  email: 'president.busss@gmail.com',
  location: {
    en: 'Badr City, Cairo, Egypt',
    ar: 'مدينة بدر، القاهرة، مصر',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/ahmed-mohamed-5458b637a',
    sanad: 'https://www.sanad-buc.help/',
    instagram: 'https://www.instagram.com/_i_ahmed_1_mohamed_i_',
    facebook: 'https://www.facebook.com/share/1EDifZ1AbK/',
    // Add your GitHub profile URL once your repo is ready, e.g. 'https://github.com/your-username'
    github: '' as string,
  },
  // Paste your Pageclip site API key from GitHub Student Developer Pack to activate serverless form delivery.
  // Example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6'
  pageclipApiKey: '' as string,
  pageclipFormName: 'contact',
  docs: {
    resumeOnePage: 'docs/Ahmed-Mohamed-Resume-1Page.pdf',
    cvFull: 'docs/Ahmed-Mohamed-CV-Full.pdf',
  },
  portrait: 'images/ahmed-cutout.png',
  ogPortrait: 'images/ahmed-studio-og.jpg',
} as const;
