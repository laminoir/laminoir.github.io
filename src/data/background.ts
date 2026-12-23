const gh = 'https://github.com/laminoir';
const lost = { label: 'Lost & Found', href: '/work/lost-and-found/' };
const doc = { label: 'Document Intelligence', href: '/work/document-intelligence/' };
const tracker = { label: 'Packet Loss Tracker', href: '/work/packet-loss-tracker/' };
const focus = { label: 'Focus Guard', href: '/focus-guard/' };
const quiet = { label: 'Quiet Hunter', href: '/quiet-hunter/' };
const sky = { label: 'SkyDrift', href: `${gh}/3D-game-sky-drift` };
const bank = { label: 'Banking System', href: `${gh}/Banking-System` };

// Rule for this table: a skill goes in only if a public project shows it.
// "assisted" marks skills whose only proof so far was built with heavy AI help.
export const skills: { area: string; items: { name: string; where: { label: string; href: string }[]; assisted?: boolean }[] }[] = [
  { area: 'Languages', items: [
    { name: 'JavaScript', where: [lost, tracker, quiet] },
    { name: 'Python', where: [sky, doc] },
    { name: '8086 assembly', where: [bank] },
    { name: 'TypeScript', where: [doc], assisted: true },
  ] },
  { area: 'Frontend', items: [
    { name: 'React', where: [lost, doc] },
    { name: 'HTML and CSS', where: [lost, quiet] },
    { name: 'Browser APIs: audio, camera, offline', where: [quiet, focus] },
  ] },
  { area: 'Backend', items: [
    { name: 'Node.js, Express and REST APIs', where: [lost, tracker] },
    { name: 'JWT sign-in', where: [lost] },
    { name: 'Password hashing: bcrypt, scrypt', where: [lost, tracker] },
    { name: 'FastAPI', where: [doc], assisted: true },
  ] },
  { area: 'Databases', items: [
    { name: 'MongoDB and Mongoose', where: [lost] },
    { name: 'SQLite', where: [tracker] },
    { name: 'PostgreSQL', where: [doc], assisted: true },
  ] },
  { area: 'Tools', items: [
    { name: 'Git and pull requests', where: [lost] },
    { name: 'Automated tests and GitHub Actions', where: [lost, tracker] },
    { name: 'Deployment on Render', where: [lost] },
    { name: 'Docker', where: [doc], assisted: true },
  ] },
  { area: 'AI', items: [
    { name: 'Face detection with MediaPipe', where: [focus] },
    { name: 'OCR and local language models', where: [doc], assisted: true },
  ] },
];

export const experience: { role: string; place: string; when: string; text?: string }[] = [
  { role: 'Student Counsellor & Admissions Officer, internship', place: 'Study First Info Ltd., Banani, Dhaka', when: 'Dec 2026 – present' },
  { role: 'Private tutor', place: 'Caretutors', when: 'May 2024 – Aug 2026', text: 'Taught computer science, maths and physics to O and A Level students, and all subjects at junior level. Rated 4.9 on the platform.' },
  { role: 'Member', place: 'BRAC University Adventure Club and Cultural Club', when: 'Activities' },
];
