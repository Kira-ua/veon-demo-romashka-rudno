// Prepares the photo sources in src/assets/img from the client's files: crops and one light, even treatment
// (neutral balance, slightly lifted shadows). Run by hand when a source photo changes: node scripts/prepare-images.mjs
import sharp from 'sharp';

const from = '../audit/client-images/';
const to = 'src/assets/img/';
const save = (img, name) => img.webp({ quality: 92 }).toFile(`${to}${name}.webp`);
const open = (name, lift = 1.03) => sharp(`${from}${name}.webp`).modulate({ brightness: lift });

await save(open('areas_hair-2', 1.02), 'hall');
await save(open('areas_hair-2', 1.02).extract({ left: 0, top: 78, width: 900, height: 720 }), 'hall-wide');
await save(open('laser_machine', 1), 'laser-machine');
await save(open('areas_manicure-2', 1.07).extract({ left: 0, top: 0, width: 900, height: 1125 }), 'manicure');
// The certificates on the shelves carry people's names: the frame starts below them.
await save(open('areas_laser-2', 1.03).extract({ left: 150, top: 385, width: 591, height: 788 }), 'laser-room');
await save(open('areas_pedicure-2', 1.09).extract({ left: 0, top: 60, width: 855, height: 1140 }), 'pedicure');

const faces = { 'romaniia-2': 230, khrystyna: 255, 'mariana-lashes': 222, 'oksana-2': 248, 'mariana-nails-3': 222, 'olena-2': 235 };
for (const [name, x] of Object.entries(faces)) {
  await save(open(`masters_${name}`).extract({ left: Math.min(60, Math.max(0, x - 210)), top: 0, width: 420, height: 420 }), `master-${name.replace(/-\d$/, '')}`);
}
