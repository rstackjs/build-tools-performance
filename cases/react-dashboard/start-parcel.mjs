import { port } from './settings.mjs';

process.argv.push('--port', String(port));
await import('../../shared/parcel-dev.mjs');
