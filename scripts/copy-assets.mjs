import { cp, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

const avatarShapesSrc = resolve(rootDir, 'src/Avatar/Shapes');
const avatarShapesDist = resolve(rootDir, 'dist/Avatar/Shapes');
const fontsSrc = resolve(rootDir, 'src/assets/fonts');
const fontsDist = resolve(rootDir, 'dist/assets/fonts');

await mkdir(avatarShapesDist, { recursive: true });
await cp(avatarShapesSrc, avatarShapesDist, { recursive: true, force: true });

await mkdir(fontsDist, { recursive: true });
await cp(fontsSrc, fontsDist, { recursive: true, force: true });
