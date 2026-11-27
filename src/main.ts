import { initFederation } from '@angular-architects/native-federation';

// Tanpa manifest: remote tidak memuat remote lain, tapi tetap perlu init agar shared deps ter-resolve.
initFederation()
  .catch((err) => console.error(err))
  .then(() => import('./bootstrap'))
  .catch((err) => console.error(err));
