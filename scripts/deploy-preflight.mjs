const required = [
  'PROJECT_ID',
  'REGION',
  'REPOSITORY',
  'SERVICE',
  'APP_URL',
  'FIREBASE_API_KEY',
  'FIREBASE_AUTH_DOMAIN',
  'FIREBASE_PROJECT_ID',
  'FIREBASE_DATABASE_ID',
  'FIREBASE_STORAGE_BUCKET',
  'FIREBASE_MESSAGING_SENDER_ID',
  'FIREBASE_APP_ID',
];

const missing = required.filter((name) => !process.env[name]?.trim());
if (missing.length > 0) {
  console.error(`Deployment preflight failed. Missing: ${missing.join(', ')}`);
  process.exit(1);
}

const forbiddenProjects = new Set(['demo-mapa-ia', 'idyllic-syntax-8rr5c']);
if (forbiddenProjects.has(process.env.PROJECT_ID) || forbiddenProjects.has(process.env.FIREBASE_PROJECT_ID)) {
  console.error('Deployment preflight failed. The emulator/source AI Studio project cannot be a deployment target.');
  process.exit(1);
}

let appUrl;
try {
  appUrl = new URL(process.env.APP_URL);
} catch {
  console.error('Deployment preflight failed. APP_URL must be a valid URL.');
  process.exit(1);
}

if (appUrl.protocol !== 'https:' && process.env.NODE_ENV === 'production') {
  console.error('Deployment preflight failed. Production APP_URL must use HTTPS.');
  process.exit(1);
}

console.log(`Deployment preflight passed for ${process.env.FIREBASE_PROJECT_ID} in ${process.env.REGION}.`);
