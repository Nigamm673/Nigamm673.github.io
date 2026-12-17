/* ==================================================================
   CERTIFICATIONS
   Add real certificates only. Example:
     { title: 'Machine Learning Specialization', issuer: 'Coursera', date: '2027', url: 'https://...' },
   ================================================================== */

export interface Certification {
  title: string
  issuer: string
  date: string
  url?: string
}

export const certifications: Certification[] = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI & Stanford Online (Coursera)',
    date: 'Dec 2025',
    url: 'https://coursera.org/verify/specialization/2WHQA7AEEFUZ',
  },
  { title: 'Linux Essentials', issuer: 'Cisco Networking Academy', date: 'Dec 2026' },
  { title: 'Introduction to Modern Database Systems (CS403)', issuer: 'Saylor Academy', date: 'June 2026' },
]
