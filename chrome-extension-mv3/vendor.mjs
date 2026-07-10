// Copies the published packages from node_modules into vendor/ so the
// extension is fully self-contained (MV3 requirement).
import { cpSync, mkdirSync } from 'fs';
mkdirSync('vendor', { recursive: true });
cpSync('node_modules/@forcecalendar/core/core', 'vendor/core', { recursive: true });
cpSync('node_modules/@forcecalendar/interface/dist', 'vendor/interface', { recursive: true });
console.log('vendored core + interface');
