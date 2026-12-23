import type { ImageMetadata } from 'astro';
import lostFound from '../assets/lf-home.jpg';
import documentCheck from '../assets/document-check.png';
import packetLoss from '../assets/packet-loss.png';
import focusGuard from '../assets/focus-guard.png';
import quietHunter from '../assets/quiet-hunter.jpg';

type Link = { text: string; link: string; href: string };
const gh = 'https://github.com/laminoir';

export const featured: {
  title: string; page: string; image: ImageMetadata; alt: string;
  summary: string; work?: string; stack: string; proof: Link[];
}[] = [
  {
    title: 'BRACU Lost & Found',
    page: '/work/lost-and-found/',
    image: lostFound,
    alt: 'Lost & Found home page with a search box, filters and cards for lost and found items',
    summary: 'Students report lost and found items, and the right owner gets them back. A finder can set a question only the owner could answer, and then their contact details stay hidden until they approve a claim.',
    work: 'I built the React interface, the Express API, the MongoDB models, email verification, password reset, matching, student ratings, tests and deployment.',
    stack: 'React, Node.js, Express, MongoDB',
    proof: [
      { text: 'Browse without an account. Posting needs a BRACU email. The list can take up to a minute to wake up.', link: 'Open the live app', href: 'https://bracu-lost-and-found-03u9.onrender.com' },
      { text: '26 tests, including full API runs against an in-memory database.', link: 'Read the tests', href: `${gh}/bracu-lost-and-found/tree/main/server/test` },
      { text: 'Client, server and setup guide.', link: 'Source code', href: `${gh}/bracu-lost-and-found` },
    ],
  },
  {
    title: 'Packet Loss Tracker',
    page: '/work/packet-loss-tracker/',
    image: packetLoss,
    alt: 'Packet Loss Tracker with a coloured timeline of activities and totals for goodput and packet loss',
    summary: 'Measures a working day like a network link: each switch away from deep work counts as lost packets. Behind it is a small REST API where every user can reach only their own data.',
    work: 'I built the API, the SQLite database, sign-in, the interface and the tests.',
    stack: 'Node.js, Express, SQLite, JavaScript',
    proof: [
      { text: 'A simpler version with no server or account, saved in your browser.', link: 'Try the browser version', href: '/attention-loss/' },
      { text: 'Tests run on every change to the main branch.', link: 'See the test runs', href: `${gh}/packet-loss-tracker/actions/workflows/ci.yml` },
      { text: 'The whole server is under 150 lines.', link: 'Source code', href: `${gh}/packet-loss-tracker` },
    ],
  },
  {
    title: 'Document Intelligence',
    page: '/work/document-intelligence/',
    image: documentCheck,
    alt: 'An invoice with its total highlighted, above a warning that the subtotal plus tax does not equal the total',
    summary: 'Reads invoices from PDFs, scans and spreadsheets, then tests every value before trusting it. Here it caught a total that does not match its own subtotal and tax.',
    work: 'This was a take-home assessment, built with extensive help from Claude Code.',
    stack: 'Python, FastAPI, PostgreSQL, React, OCR, local language model',
    proof: [
      { text: 'Measured on 60 synthetic invoices, with the failures listed.', link: 'Read the evaluation', href: `${gh}/document-intelligence-system/blob/main/docs/EVALUATION.md` },
      { text: 'What AI did in the product and in building it.', link: 'Read the AI disclosure', href: `${gh}/document-intelligence-system/blob/main/docs/AI_USE.md` },
      { text: 'Service, interface and tests.', link: 'Source code', href: `${gh}/document-intelligence-system` },
    ],
  },
];

// Ordered from closest to the user to closest to the machine.
export const smaller: {
  title: string; kind: string; summary: string; stack: string;
  image?: ImageMetadata; alt?: string; code?: string; links: { label: string; href: string }[];
}[] = [
  {
    title: 'Quiet Hunter', kind: 'Installable web app',
    summary: 'Turns a phone microphone into a sound meter and ranks the quietest places you find. Works offline, and audio stays on the phone.',
    stack: 'Web Audio API, service worker',
    image: quietHunter, alt: 'Quiet Hunter sound meter screen',
    links: [{ label: 'Open the app', href: '/quiet-hunter/' }],
  },
  {
    title: 'Focus Guard', kind: 'Computer vision',
    summary: 'Detects a face in the webcam image to track time at the desk. The model runs in the browser and no video is uploaded.',
    stack: 'JavaScript, MediaPipe, WebAssembly',
    image: focusGuard, alt: 'Focus Guard start screen asking to start the camera or try a photo',
    links: [{ label: 'Open the app', href: '/focus-guard/' }],
  },
  {
    title: 'SkyDrift: Infinite', kind: '3D graphics',
    summary: 'A flight game for a computer graphics course: collect gems or fight planes and a boss over endless generated terrain.',
    stack: 'Python, PyOpenGL, GLUT',
    code: 'def draw_infinite_terrain():\n    glBegin(GL_QUADS)\n    if is_day:\n        glColor3f(0.1, 0.4, 0.1)\n    else:\n        glColor3f(0.05, 0.10, 0.05)\n    glVertex3f(-2000, p_y + 4000, 0)\n    glVertex3f(2000, p_y + 4000, 0)',
    links: [{ label: 'Source code', href: `${gh}/3D-game-sky-drift` }],
  },
  {
    title: 'Banking System', kind: '8086 assembly',
    summary: 'Accounts, a login that locks after three wrong attempts, deposits, a daily withdrawal limit and transaction history.',
    stack: '8086 assembly, DOS interrupts',
    code: 'PRINT_MSG MACRO MSG\nMOV AH, 9\nLEA DX, MSG\nINT 21H\nENDM\nNEXT_LINE MACRO\nMOV AH, 2\nMOV DL, 13\nINT 21H',
    links: [{ label: 'Source code', href: `${gh}/Banking-System` }],
  },
];
