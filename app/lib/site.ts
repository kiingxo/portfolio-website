export const SITE = {
  name: 'Israel Soyombo',
  role: 'Senior Software Engineer',
  location: 'Manchester, UK',
  email: 'israelsoyombo@gmail.com',
  phone: '+44 7827 822553',
  phoneHref: 'tel:+447827822553',
  github: 'https://github.com/kiingxo',
  githubHandle: 'kiingxo',
  linkedin: 'https://www.linkedin.com/in/israel-soyombo-423041177',
  cv: '/Israel_Soyombo_CV.pdf',
  cvFilename: 'Israel_Soyombo_CV.pdf',
} as const

export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']
