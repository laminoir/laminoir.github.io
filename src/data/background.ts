const gh = 'https://github.com/laminoir';
const lost = '/work/lost-and-found/';
const doc = '/work/document-intelligence/';
const tracker = '/work/packet-loss-tracker/';
const focus = '/focus-guard/';
const quiet = '/quiet-hunter/';
const sky = `${gh}/3D-game-sky-drift`;
const bank = `${gh}/Banking-System`;

// "project" is a public project that uses the skill; its box becomes a link.
// "assisted" marks skills whose only public project was built with heavy AI help.
export const skills: { area: string; items: { name: string; project?: string; assisted?: boolean }[] }[] = [
  { area: 'Frontend', items: [
    { name: 'HTML', project: lost }, { name: 'CSS', project: lost }, { name: 'JavaScript', project: lost },
    { name: 'React', project: lost }, { name: 'Next.js' }, { name: 'Bootstrap' }, { name: 'Tailwind CSS' },
    { name: 'Browser APIs', project: quiet },
  ] },
  { area: 'Backend', items: [
    { name: 'Node.js', project: lost }, { name: 'Express', project: lost }, { name: 'FastAPI', project: doc, assisted: true },
    { name: 'REST APIs', project: tracker }, { name: 'JWT sign-in', project: lost }, { name: 'Password hashing', project: tracker },
  ] },
  { area: 'Databases', items: [
    { name: 'MongoDB', project: lost }, { name: 'Mongoose', project: lost }, { name: 'PostgreSQL', project: doc, assisted: true },
    { name: 'MySQL' }, { name: 'MariaDB' }, { name: 'SQLite', project: tracker },
  ] },
  { area: 'Languages', items: [
    { name: 'JavaScript', project: tracker }, { name: 'TypeScript', project: doc, assisted: true }, { name: 'Python', project: sky },
    { name: 'C' }, { name: 'Assembly (8086)', project: bank },
  ] },
  { area: 'Tools', items: [
    { name: 'Git', project: `${gh}/bracu-lost-and-found/commits/main` }, { name: 'GitHub', project: gh },
    { name: 'GitHub Actions (CI)', project: `${gh}/bracu-lost-and-found/actions/workflows/ci.yml` },
    { name: 'Docker', project: doc, assisted: true }, { name: 'Render', project: lost }, { name: 'Vercel' },
    { name: 'Automated testing', project: `${gh}/bracu-lost-and-found/tree/main/server/test` },
  ] },
  { area: 'AI', items: [
    { name: 'Face detection (MediaPipe)', project: focus }, { name: 'OCR', project: doc, assisted: true },
    { name: 'Local language models', project: doc, assisted: true },
  ] },
  { area: 'Design', items: [{ name: 'Figma' }, { name: 'Canva' }, { name: 'Illustrator' }, { name: 'Photoshop' }] },
];

export const experience: { role: string; place: string; when: string; text?: string }[] = [
  { role: 'Student Counsellor & Admissions Officer, internship', place: 'Study First Info Ltd., Banani, Dhaka', when: 'Dec 2026 – present' },
  { role: 'Private tutor', place: 'Caretutors', when: 'May 2024 – Aug 2026', text: 'Taught computer science, maths and physics to O and A Level students, and all subjects at junior level. Rated 4.9 on the platform.' },
  { role: 'Member', place: 'BRAC University Adventure Club and Cultural Club', when: 'Activities' },
];
