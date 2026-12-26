//  This is the only file you need to edit to change the site.

// The first site. The project apps, their pictures and the CV live there, so this house stays small.
export const SITE = 'https://fearlessturtle.github.io';

export const me = {
  name: 'Milena Larissa Ünal',
  intro:
    'I build software, from neural signal analysis to sports games. This is my house: come in, look around, or go skating on the lake.',

  // The CV, the pictures and the projects are on the first site.
  cvUrl: SITE + '/cv.pdf',

  // Leave a value empty to hide it.
  links: [
    { label: 'GitHub', url: 'https://github.com/fearlessturtle' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/milena-larissa-%C3%BCnal-876092424' },
    { label: 'Email', url: 'mailto:milenalarissaunal@gmail.com' },
  ],
};

// To add a project, copy one block and change it. It appears in the list and as a picture
// over the desk (there is room for three).
//
//   id        the address of the project: .../house/#id (a-z, 0-9 and -)
//   color     the colour of its picture
//   app       a page that opens inside the site (optional)
//   images    pictures for the panel (optional)
export const projects = [
  {
    id: 'neuroscope',
    title: 'NeuroScope',
    kind: 'Research software',
    color: '#2f6bff',
    app: SITE + '/neuroscope/index.html',
    summary: 'Records, analyses and visualizes neural signals.',
    text: [
      'NeuroScope opens recordings from the Cortical Labs CL1, Open Ephys, Mentalab Explore, EDF, CSV and NumPy, and treats them all the same way: signal cleaning, spectra, spikes, bursts, connectivity and interactive 3D views.',
      'You can explore the results inside a 3D laboratory, with Pixel the cat as your guide.',
    ],
    points: [
      'A case study on public EEG from 30 people found the expected rise in alpha power with closed eyes in all 30, by a median of 8.8 dB.',
      'Six learning experiments on simulated networks, each with a control group.',
      'Every recording is marked as synthetic, simulated, recorded or of unknown origin.',
    ],
    tech: ['Python', 'Streamlit', '3D', 'Signal processing'],
    images: [
      { src: SITE + '/images/neuroscope-world.webp', alt: 'The NeuroScope 3D laboratory, with Pixel the cat over an electrode array' },
      { src: SITE + '/images/neuroscope-teach.webp', alt: 'A simulated network plays the double-slit game' },
      { src: SITE + '/images/neuroscope-dashboard.webp', alt: 'The NeuroScope dashboard with a synthetic recording' },
    ],
    links: [{ label: 'See the code', url: 'https://github.com/fearlessturtle/NeuroScope' }],
  },
  {
    id: 'sports-manager',
    app: SITE + '/sports-manager/index.html',
    title: 'Sports Manager',
    kind: 'Team project',
    color: '#b9ecdc',
    summary: 'A manager game for football and basketball teams.',
    text: [
      'Pick a team, train it, choose the tactics and play through a league. The fixtures, the matches and the standings are all simulated.',
    ],
    points: [
      'Football and basketball run on the same core, so another sport can be added beside them.',
      'Save a season and come back to it later.',
    ],
    tech: ['Java', 'JavaFX', 'JUnit'],
    images: [],
    links: [{ label: 'See the code', url: 'https://github.com/fearlessturtle/216project' }],
  },
  {
    id: 'exam-scheduler',
    app: SITE + '/exam-scheduler/index.html',
    title: 'Exam Scheduler',
    kind: 'Team project',
    color: '#c9bbf7',
    summary: 'Finds an exam timetable in which nobody has two exams at once.',
    text: [
      'A desktop app that imports students, courses and classrooms, then searches for a timetable that respects every rule. It treats the timetable as a constraint satisfaction problem and solves it by backtracking.',
    ],
    points: [
      'No student sits two exams at the same time.',
      'No classroom hosts two exams at once, or more students than it has seats.',
      'Shows the result by calendar, classroom, course or student.',
    ],
    tech: ['Java', 'JavaFX', 'SQLite', 'Constraint solving'],
    images: [],
    links: [{ label: 'See the code', url: 'https://github.com/haxala1r/se302' }],
  },
  {
    id: 'conscious-machine',
    app: SITE + '/player-piano/',
    title: 'The Conscious Machine',
    kind: 'Interdisciplinary research and creative technology',
    color: '#5b1220',
    summary: 'Can a machine dream? A clockwork girl plays the piano in the dark.',
    text: [
      'An interactive piece about artificial intelligence, consciousness and music. Listen to her, ask her something, or sit down and play yourself.',
      'It asks whether a machine can ever feel what it does, or only behave as if it did. It is a question, not an answer.',
    ],
    points: [
      'Reads theories of mind side by side, the disputed ones too, and lists its sources.',
      'Punch your name into a paper roll and hear how it sounds.',
      'In English and Turkish.',
    ],
    tech: ['JavaScript', 'three.js', 'Blender', 'Web Audio', 'MIDI'],
    images: [{ src: SITE + '/images/conscious-machine.webp', alt: 'A clockwork girl in a white lace gown plays an old piano by candlelight' }],
    links: [{ label: 'See the code', url: 'https://github.com/fearlessturtle/player-piano' }],
  },
];

// The songs of the music player. They play in YouTube's own player,
// and the songs made by the browser follow them.
//   file      the name on the screen of the music player
//   youtube   the letters after watch?v= in the address of the video
export const songs = [
  { artist: 'Britney Spears', title: 'Gimme More', file: 'gimme_more.mp4', youtube: 'elueA2rofoo' },
  { artist: 'Britney Spears', title: 'Criminal', file: 'criminal.mp4', youtube: 's6b33PTbGxk' },
  { artist: 'Britney Spears', title: 'Oops!... I Did It Again', file: 'oops_i_did_it_again.mp4', youtube: 'CduA0TULnow' },
  { artist: 'Britney Spears', title: '...Baby One More Time', file: 'baby_one_more_time.mp4', youtube: 'C-u5WLJ9Yk4' },
  { artist: 'Kirill Richter', title: 'In Memoriam', file: 'in_memoriam.mp4', youtube: 'XWC4u5TlF-E' }, // she skates to this one
];

// The song in the headphones on the desk.
export const song = { artist: 'sombr', title: 'undressed', youtube: 'CtRn6eqVnvY', start: 124 };
