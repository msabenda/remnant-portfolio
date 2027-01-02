import { assetPath } from './paths';
export type TimelineItem = {
  title: string;
  organization: string;
  date: string;
  description: string;
  href?: string;
  /** Certificates: issuer credential ID, shown when there is no verify link yet. */
  credentialId?: string;
  /** Certificates: issuer logo or badge in public/certs (square, ~160px). */
  logo?: string;
  demo?: boolean;
};

export type GalleryItem = {
  src?: string;
  alt: string;
  title: string;
  context: string;
  group: 'Neurotech Africa' | 'Speaking engagements' | 'APICon Tanzania' | 'Training and Events attended' | 'Tanzania Cybersecurity Community' | 'DIT–CEBOT Horizons Alliance' | 'DIT Cybersecurity Club' | 'Zone Labs at DIT' | 'TCRA Cyberchampions 2026' | 'Cyber Champions 2026';
  date?: string;
  href?: string;
  format?: 'wide' | 'standard' | 'square' | 'portrait';
  demo?: boolean;
};

// Replace or remove these demo entries when the real information is available.
export const awards: TimelineItem[] = [
  { title: '22nd nationally · TCRA Cyberchampions', organization: 'TCRA Cyberchampions', date: '2026', description: 'Recognized among the national Top 50 winners.', logo: assetPath('/orgs/tcra.webp') },
  { title: '3rd Place · Cyber Premium League', organization: 'Sanifu', date: '2026', description: 'Led Cyber Club DIT to third place nationally among 20 university teams.', logo: assetPath('/orgs/sanifu.webp') },
  { title: 'Best Student Award', organization: 'Dar es Salaam Institute of Technology', date: '2025/2026', description: 'Recognized as the best student for the 2025/2026 academic year, the second consecutive year.', logo: assetPath('/orgs/dit.webp') },
  { title: 'Best Student Award', organization: 'Dar es Salaam Institute of Technology', date: '2024/2025', description: 'Recognized as the best student for the academic year.', logo: assetPath('/orgs/dit.webp') },
  { title: '1st Winner · Artificial Intelligence Training (TOT)', organization: 'Data Safari', date: 'Aug 2025', description: 'Earned first-place recognition during the Data Safari AI Training of Trainers programme.', logo: assetPath('/certs/datasafari.webp') },
];

export const events: TimelineItem[] = [
  { title: 'Community Lead', organization: 'APICon Tanzania', date: '2026 · In progress', description: 'Building APICon 2026 as a practical meeting point for developers, security practitioners, product teams, and technology leaders.', logo: assetPath('/orgs/apicon-tanzania.webp') },
  { title: 'Ambassador', organization: 'Zone Labs at DIT', date: 'Present', description: 'Representing Zone Labs within the DIT community and connecting students with cybersecurity learning, practical opportunities, and industry engagement.', logo: assetPath('/orgs/zone-labs.webp') },
];

export const education: TimelineItem[] = [
  { title: 'Bachelor of Engineering · Computer Engineering & Cybersecurity', organization: 'Dar es Salaam Institute of Technology (DIT)', date: 'Expected October 2027', description: 'Best Student Award recipient for the 2024/2025 and 2025/2026 academic years.', logo: assetPath('/orgs/dit.webp') },
];

export const certificates: TimelineItem[] = [
  { title: 'API Security Certified Professional (ASCP)', organization: 'APIsec University', date: 'Dec 2026 – Dec 2029', description: 'Professional-level API security certification.', credentialId: 'afa6b4df-5d36-4b18-8cb5-44deea298eff', logo: assetPath('/certs/apisec-university.webp') },
  { title: 'Certified AI Red Team Analyst', organization: 'CyberWarFare Labs', date: 'Oct 2026 – Jan 2029', description: 'Offensive security certification for red-teaming AI and LLM-powered systems.', credentialId: '6acca9cb03911c6e37d2176c', logo: assetPath('/certs/cyberwarfare-labs.webp') },
  { title: 'Certified API Red Team Analyst (CARTA)', organization: 'CyberWarFare Labs', date: 'Apr 2026 – Apr 2029', description: 'Professional certification in offensive API security assessment and red-team methodology.', credentialId: '69e99ab4fd9a4d31bda4ae84', logo: assetPath('/certs/cyberwarfare-labs.webp') },
  { title: 'API Security Certified Associate (ASCA)', organization: 'Wallarm', date: 'Apr 2026 – Apr 2029', description: 'API security certification covering discovery, common vulnerabilities, testing, and defense.', credentialId: 'zqrtlgcg3q', logo: assetPath('/certs/wallarm-asca.webp') },
  { title: 'Jr Penetration Tester', organization: 'TryHackMe', date: 'Dec 2025 – Dec 2028', description: 'Hands-on junior penetration testing certificate.', credentialId: 'THM-4CYJRQOQA4', logo: assetPath('/certs/tryhackme.webp') },
  { title: 'API Penetration Testing', organization: 'APIsec University', date: 'Oct 2025', description: 'Professional API penetration-testing training.', logo: assetPath('/certs/apisec-university.webp') },
  { title: 'Certificate of Participation · H4K-IT Cybersecurity Bootcamp', organization: 'H4K-IT Cybersecurity Community', date: 'Aug 2025', description: 'Completed Cohort 3 of the hands-on H4K-IT cybersecurity bootcamp.', logo: assetPath('/certs/h4k-it.webp') },
  { title: 'Artificial Intelligence Training', organization: 'Data Safari', date: 'Aug 2025', description: 'Data Safari for AI Wizards artificial intelligence training programme.', logo: assetPath('/certs/datasafari.webp') },
];

export const languages = [
  { name: 'Kiswahili', level: 'Native' },
  { name: 'English', level: 'C2 · Proficient' },
] as const;

export const keySkills = [
  'Developer Advocacy', 'Developer Experience (DX)', 'API Security', 'Agentic AI Security',
  'AI Security', 'API Integrations', 'Technical Documentation', 'Vulnerability Assessment', 'API Penetration Testing',
  'Secure API Design', 'Cybersecurity Strategy', 'Linux Server Hardening',
  'Windows Server Hardening', 'Web Application Security', 'Leadership',
  'Team Development', 'Communication', 'Teamwork',
] as const;

// Add real files to public/gallery, then set src to /gallery/your-file.jpg.
export const gallery: GalleryItem[] = [
  { src: assetPath('/gallery/developer-advocate-snippe.webp'), alt: 'Msambili Ndaga in a Neurotech Africa shirt standing with arms crossed in front of the Neurotech office glass wall', title: 'Developer Advocate at Neurotech Africa', context: 'Developer Advocate · Snippe and Ghala developer experience', group: 'Neurotech Africa', format: 'portrait' },
  { src: assetPath('/gallery/speaker-aws.webp'), alt: 'Msambili Ndaga speaking with a microphone in front of the AWS Student Builder Group banner at Dar es Salaam Institute of Technology', title: 'Speaking at AWS Student Builder Group', context: 'Speaker · Learn, build, connect with student builders', group: 'Speaking engagements', format: 'wide' },
  { src: assetPath('/gallery/speaker-gdg.webp'), alt: 'Msambili Ndaga presenting a live demo from a podium at the Confucius Institute during a Google Developer Groups event', title: 'Speaking at Google Developer Groups', context: 'Speaker · Live technical demo for the developer community', group: 'Speaking engagements' },
  { src: assetPath('/gallery/eng-ndaga.webp'), alt: 'Msambili Ndaga smiling while leading a session in a classroom next to a projector screen and flip chart', title: 'Leading a technical session', context: 'Trainer · Hands-on session with students', group: 'Speaking engagements' },
  { src: assetPath('/gallery/dit-owasp-dubai-chapter.webp'), alt: 'Msambili Ndaga with Dar es Salaam Institute of Technology students and staff alongside a guest from the OWASP Dubai Chapter', title: 'DIT × OWASP Dubai Chapter', context: 'Community collaboration · Connecting DIT with the global OWASP community', group: 'DIT Cybersecurity Club', format: 'wide' },
  { src: assetPath('/gallery/apicon-all.webp'), alt: 'APICon Tanzania 2026 attendees and organisers in a group photograph in front of the API Conference 2026 backdrop', title: 'API Conference 2026', context: 'Community Lead · Bringing the API community together', group: 'APICon Tanzania', date: '2026', format: 'wide' },
  { src: assetPath('/gallery/apicon-speaking1.webp'), alt: 'Msambili Ndaga speaking on stage at APICon 2026 while presenting an API security risk quiz', title: 'Speaking at APICon 2026', context: 'Speaker · Interactive API security risk session', group: 'APICon Tanzania', date: '2026' },
  { src: assetPath('/gallery/apisec-speaking.webp'), alt: 'Msambili Ndaga presenting the APIsec University certification path at APICon 2026', title: 'APIsec certification path', context: 'Speaker · Guiding attendees from foundation to hands-on API hacking', group: 'APICon Tanzania', date: '2026' },
  { src: assetPath('/gallery/cybersecurity-community-tanzania.webp'), alt: 'Msambili Ndaga engaging with cybersecurity professionals and community members in Tanzania', title: 'Tanzania Cybersecurity Community Zone CTF', context: 'Knowledge exchange · Professional community engagement', group: 'Tanzania Cybersecurity Community', format: 'wide' },
  { src: assetPath('/gallery/zone-labs-dit-ambassador.webp'), alt: 'Msambili Ndaga receiving a Zone Labs shirt while representing Zone Labs at Dar es Salaam Institute of Technology', title: 'CTF Zone Labs Ambassador at DIT', context: 'CTF advocacy · Student and industry engagement', group: 'Zone Labs at DIT', format: 'wide' },
  { src: assetPath('/gallery/data-safari-ai-wizards.webp'), alt: 'Msambili Ndaga receiving a certificate during Data Safari AI Wizards training', title: 'Data Safari for AI Wizards', context: 'Artificial intelligence training and recognition', group: 'Training and Events attended', format: 'portrait' },
  { src: assetPath('/gallery/google-devfest-1.webp'), alt: 'Msambili Ndaga attending Google DevFest 2026 with the developer community', title: 'Google DevFest 2026', context: 'Active community member · Connecting with developers', group: 'Training and Events attended', date: '2026' },
  { src: assetPath('/gallery/developer-training-session.webp'), alt: 'Msambili Ndaga teaching students during a technical training session', title: 'Teaching the next generation', context: 'Student training · Technical education', group: 'DIT Cybersecurity Club' },
  { src: assetPath('/gallery/dit-cybersecurity-summit-2026.webp'), alt: 'Msambili Ndaga hosting the DIT Cybersecurity Summit 2026', title: 'Hosting Cybersecurity Summit 2026', context: 'Event host · DIT Cybersecurity Club', group: 'DIT Cybersecurity Club', date: '2026' },
  { src: assetPath('/gallery/dit-cebot-horizons-alliance.webp'), alt: 'Msambili Ndaga with members of the DIT–CEBOT Horizons Alliance', title: 'Governance and institutional leadership', context: 'Governance Artifacts Fellow · Deputy Chief of Staff', group: 'DIT–CEBOT Horizons Alliance' },
  { src: assetPath('/gallery/dit-cyber-club-1.webp'), alt: 'Msambili Ndaga speaking at a DIT cybersecurity club event', title: 'Sharing practical security knowledge', context: 'Cybersecurity education', group: 'DIT Cybersecurity Club' },
  { src: assetPath('/gallery/dit-cyber-club-2.webp'), alt: 'Msambili Ndaga greeting a guest during a DIT cybersecurity club event', title: 'Connecting students with Industry Leaders', context: 'Community and mentorship', group: 'DIT Cybersecurity Club' },
  { src: assetPath('/gallery/dit-cyber-club-3.webp'), alt: 'DIT cybersecurity club members and guests in a group photograph', title: 'Connecting students with Cybersecurity Professionals', context: 'Leadership and collaboration', group: 'DIT Cybersecurity Club' },
  { src: assetPath('/gallery/tcra-cyberchampions-2026-1.webp'), alt: 'Msambili Ndaga receiving a Cyberchampions certificate at TCRA', title: 'TCRA Cyberchampions recognition', context: 'Certificate presentation', group: 'TCRA Cyberchampions 2026', date: '2026' },
  { src: assetPath('/gallery/tcra-cyberchampions-2026-2.webp'), alt: 'TCRA Cyberchampions participants and officials in a group photograph', title: 'TCRA Cyberchampions Final 2026', context: 'National cybersecurity programme', group: 'TCRA Cyberchampions 2026', date: '2026', format: 'square' },
  { src: assetPath('/gallery/cyber-champions-2026-1.webp'), alt: 'Cyber Champions 2026 award recipients on stage', title: 'Cyber Champions 2nd run awards', context: 'National recognition', group: 'Cyber Champions 2026', date: '2026', href: 'https://www.instagram.com/reel/DY9ewjPMqpk/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==' },
  { src: assetPath('/gallery/cyber-champions-2026-2.webp'), alt: 'Cyber Champions 2026 team holding an award cheque on stage', title: 'Celebrating the team result (WARRIORS DIT)', context: 'Competition achievement', group: 'Cyber Champions 2026', date: '2026', href: 'https://www.instagram.com/p/DXBW8LMiAQC/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==' },
];
