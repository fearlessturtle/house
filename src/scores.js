// The pieces for the piano. All of them are old enough to belong to everybody.
// One token is one step: 'E5' a note, 'C4+E4' a chord, '-' silence, ':3' how many steps it lasts.
const twice = (s) => `${s} ${s}`, bars = (...b) => b.join(' ');
const eliseR = 'E5 D#5 E5 B4 D5 C5 A4:2 - C4 E4 A4 B4:2 - E4 G#4 B4 C5:2 - E4 E5 D#5 E5 D#5 E5 B4 D5 C5 A4:2 - C4 E4 A4 B4:2 - E4 C5 B4', eliseL = '-:6 A2 E3 A3 -:3 E2 E3 G#3 -:3 A2 E3 A3 -:3 -:6 A2 E3 A3 -:3 E2 E3 G#3 -:3';
const tri = (a, n = 1) => Array(n).fill(a).join(' ');
const canonBass = 'D2:2 A2:2 D3:2 F#3:2 A1:2 E2:2 A2:2 C#3:2 B1:2 F#2:2 B2:2 D3:2 F#1:2 C#2:2 F#2:2 A2:2 G1:2 D2:2 G2:2 B2:2 D2:2 A2:2 D3:2 F#3:2 G1:2 D2:2 G2:2 B2:2 A1:2 E2:2 A2:2 C#3:2';
const G = 'G2:2 B3+D4:2 D2:2 B3+D4:2', C = 'C3:2 C4+E4:2 G2:2 C4+E4:2', D = 'D2:2 C4+F#4:2 A2:2 C4+F#4:2', gy = 'G2 B3+D4+F#4:2 D2 A3+C#4+F#4:2';

export const scores = [
  { id: 'elise', title: 'Für Elise', by: 'Beethoven', step: 0.2, loud: 0.62,
    right: bars('E5 D#5', eliseR, 'A4:2 - - E5 D#5', eliseR, 'A4:2 - B4 C5 D5 E5:3 G4 F5 E5 D5:3 F4 E5 D5 C5:3 E4 D5 C5 B4:2 E4 E5 - E5 E6 - D#5 E5 - D#5 E5 D#5 E5 D#5 E5 D#5', eliseR, 'A4:6'),
    left: bars('-:2', eliseL, 'A2 E3 A3 -:3', eliseL, 'A2 E3 A3 -:3 C3 G3 C4 -:3 G2 G3 B3 -:3 A2 E3 A3 -:3 E2 E3 -:4 -:6 -:6', eliseL, 'A2+E3+A3:6') },
  { id: 'moonlight', title: 'Moonlight Sonata', by: 'Beethoven', step: 0.36, loud: 0.42,
    right: bars(tri('G#3 C#4 E4', 8), tri('A3 C#4 E4', 2), tri('A3 D4 F#4', 2), 'G#3 C4 F#4 G#3 C#4 E4 G#3 C#4 D#4 F#3 C4 D#4', 'E3 G#3 C#4', tri('G#3 C#4 E4', 2), 'G#3+G#4 C#4 G#4', 'G#3+G#4 D#4 F#4', tri('G#3 D#4 F#4', 2), 'G#3+G#4 D#4 G#4', 'G#3+G#4 C#4 E4', tri('G#3 C#4 E4', 3), 'A3+A4 C#4 E4 A3 C#4 E4 G#3+G#4 B3 E4 G#3 B3 E4 A3+F#4 B3 D#4 A3 B3 D#4 A3+B4 B3 D#4 A3 B3 D#4', 'G#3+E4 B3 E4', tri('G#3 B3 E4', 2), 'G#3+B3+E4:4'),
    left: 'C#2+C#3:12 B1+B2:12 A1+A2:6 F#1+F#2:6 G#1+G#2:6 G#1+G#2:6 C#2+C#3:12 C2+C3:12 C#2+C#3:12 A1+A2:6 E2+E3:6 B1+B2:6 B1+B2:6 E2+E3:13' },
  { id: 'gymnopedie', title: 'Gymnopédie No. 1', by: 'Satie', step: 0.78, loud: 0.42,
    right: '-:12 - F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 F#4:9 -:3 - F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 C#5:3 F#5:3 E4:9 D4+F#4:3',
    left: bars(gy, gy, gy, gy, gy, gy, gy, gy, 'F#2 A3+C#4+F#4:2 B2 B3+D4+F#4:2 E2 G3+B3+E4:2 E2 B3+D4+G4:2 A1 G3+C#4+E4:2 D2+A2:3') },
  { id: 'canon', title: 'Canon in D', by: 'Pachelbel', step: 0.17, loud: 0.52,
    right: 'F#5:8 E5:8 D5:8 C#5:8 B4:8 A4:8 B4:8 C#5:8 D5+F#5:8 C#5+E5:8 B4+D5:8 A4+C#5:8 G4+B4:8 F#4+A4:8 G4+B4:8 A4+C#5:8 D5:4 F#5:4 A5:4 G5:4 F#5:4 D5:4 F#5:4 E5:4 D5:4 B4:4 D5:4 A5:4 G5:4 B5:4 A5:4 G5:4 A5:2 F#5 G5 A5:2 F#5 G5 A5 A4 B4 C#5 D5 E5 F#5 G5 F#5:2 D5 E5 F#5:2 F#4 G4 A4 B4 A4 G4 A4 F#4 G4 A4 G4:2 B4 A4 G4:2 F#4 E4 F#4 E4 D4 E4 F#4 G4 A4 B4 G4:2 B4 A4 B4:2 C#5 D5 A4 B4 C#5 D5 E5 F#5 G5 A5 F#5+A5+D6:12',
    left: bars(twice(canonBass), twice(canonBass), 'D2+A2+D3:12') },
  { id: 'jingle', title: 'Jingle Bells', by: 'Pierpont', step: 0.17, loud: 0.6,
    right: 'B4:2 B4:2 B4:4 B4:2 B4:2 B4:4 B4:2 D5:2 G4:3 A4 B4:8 C5:2 C5:2 C5:3 C5 C5:2 B4:2 B4:2 B4 B4 B4:2 A4:2 A4:2 B4:2 A4:4 D5:4 B4:2 B4:2 B4:4 B4:2 B4:2 B4:4 B4:2 D5:2 G4:3 A4 B4:8 C5:2 C5:2 C5:3 C5 C5:2 B4:2 B4:2 B4 B4 D5:2 D5:2 C5:2 A4:2 G4+B4+D5+G5:8',
    left: bars(G, G, G, G, C, G, 'A2:2 C#4+E4:2 E2:2 C#4+E4:2', D, G, G, G, G, C, G, D, 'G2+D3+G3:8') },
];
