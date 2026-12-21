// Old URLs (pre-WordPress site + WP leftovers) that still get traffic, from the Redirection 404 log
const R: Record<string, string> = {
  pinguecula: '/pinguecula/', 'dry-eye': '/dry-eye/', 'cystoid-macular-edema': '/cystoid-macular-edema/',
  cataracts: '/cataracts-and-cataracts-surgery/', 'diabetic-retinopathy': '/diabetic-retinopathy/', glaucoma: '/glaucoma/',
  'iridocorneal-endothelial-syndrome': '/iridocorneal-endothelial-syndrome/', blepharitis: '/blepharitis/',
  conjunctivitis: '/conjunctivitis/', 'flashes-floaters': '/flashes-and-floaters/', 'herpes-zoster': '/herpes-zoster-shingles/',
  keratoconus: '/keratoconus/', 'macular-degeneration': '/macular-degeneration/', 'refractive-errors': '/refractive-errors/',
  'thyroid-eye-disease': '/thyroid-eye-disease/', cornea: '/overview-of-the-cornea/',
  'corneal-abrasions': '/corneal-abrasions-and-recurrent-corneal-erosions/', 'corneal-dystrophies': '/overview-of-corneal-dystrophies/',
  'fuchs-dystrophy': '/fuchs-endothelial-dystrophy/', 'lattice-dystrophy': '/lattice-dystrophy/',
  'map-dot-fingerprint-dystrophy': '/map-dot-fingerprint-dystrophy/', pterygium: '/pterygium/',
  'stevens-johnson-syndrome': '/stevens-johnson-syndrome/', 'corneal-ulcers': '/corneal-ulcers/', 'ocular-herpes': '/ocular-herpes/',
  stye: '/stye/', styes: '/stye/',
};
const FILES: Record<string, string> = {
  'Thyroid-Eye-Disease': '/thyroid-eye-disease/', Blepharitis: '/blepharitis/',
  'Corneal-Abrasions-and-Recurrent-Corneal-Erosions': '/corneal-abrasions-and-recurrent-corneal-erosions/',
  'Corneal-Ulcers': '/corneal-ulcers/', Glaucoma: '/glaucoma/', Keratoconus: '/keratoconus/', Pinguecula: '/pinguecula/', Styes: '/stye/',
};
const EXACT: Record<string, string> = {
  '/resources': '/patient-resources/', '/resources/': '/patient-resources/', '/resources/index.php': '/patient-resources/',
  '/about': '/about-our-doctors/', '/about/': '/about-our-doctors/', '/about-us': '/about-our-doctors/', '/about-us/': '/about-our-doctors/',
  '/about/duncan.php': '/about-our-doctors/', '/doctors': '/about-our-doctors/', '/doctors/': '/about-our-doctors/',
  '/about/staff.php': '/about-our-staff/', '/about/staff': '/about-our-staff/',
  '/contact-us': '/contact/', '/contact-us/': '/contact/', '/do-you-accept-medicare/': '/faq/do-you-accept-medicare/',
  '/index.php': '/', '/home': '/',
};
export function legacyRedirect(path: string): string | null {
  if (EXACT[path]) return EXACT[path];
  let m = path.match(/^\/resources\/([\w-]+)\.php$/i);
  if (m && R[m[1].toLowerCase()]) return R[m[1].toLowerCase()];
  m = path.match(/^\/files\/([\w-]+)\.pdf$/i);
  if (m && FILES[m[1]]) return FILES[m[1]];
  if (/^\/contact\/tel:/.test(path)) return '/contact/';
  return null;
}
