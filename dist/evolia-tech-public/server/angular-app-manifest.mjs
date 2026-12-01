
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "preload": [
      "chunk-AQZGGVC3.js",
      "chunk-XKVAGG3C.js",
      "chunk-VTGCSEUU.js",
      "chunk-DFO5LSDU.js",
      "chunk-LYN7DE2N.js",
      "chunk-Q5YEGQPF.js",
      "chunk-X7FGW7P2.js",
      "chunk-MT3UPYGC.js"
    ],
    "route": "/"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AQZGGVC3.js",
      "chunk-XKVAGG3C.js",
      "chunk-VTGCSEUU.js",
      "chunk-DFO5LSDU.js",
      "chunk-LYN7DE2N.js",
      "chunk-Q5YEGQPF.js",
      "chunk-X7FGW7P2.js",
      "chunk-MT3UPYGC.js"
    ],
    "route": "/portfolio"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/liko-auto"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/association-mahol-diaspora"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/for-you-media-africa"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/soprano-vesinet"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/amore-mio"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/stella"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/celebrate-congo"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/presidentielles-cameroun"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/presidentielles-senegal"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/parti-politique-purs"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/elites-voyages"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/portfolio/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AQZGGVC3.js",
      "chunk-XKVAGG3C.js",
      "chunk-VTGCSEUU.js",
      "chunk-DFO5LSDU.js",
      "chunk-LYN7DE2N.js",
      "chunk-Q5YEGQPF.js",
      "chunk-X7FGW7P2.js",
      "chunk-MT3UPYGC.js"
    ],
    "redirectTo": "/portfolio",
    "route": "/realisations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AQZGGVC3.js",
      "chunk-XKVAGG3C.js",
      "chunk-VTGCSEUU.js",
      "chunk-DFO5LSDU.js",
      "chunk-LYN7DE2N.js",
      "chunk-Q5YEGQPF.js",
      "chunk-X7FGW7P2.js",
      "chunk-MT3UPYGC.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AQZGGVC3.js",
      "chunk-XKVAGG3C.js",
      "chunk-VTGCSEUU.js",
      "chunk-DFO5LSDU.js",
      "chunk-LYN7DE2N.js",
      "chunk-Q5YEGQPF.js",
      "chunk-X7FGW7P2.js",
      "chunk-MT3UPYGC.js"
    ],
    "route": "/about"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AQZGGVC3.js",
      "chunk-XKVAGG3C.js",
      "chunk-VTGCSEUU.js",
      "chunk-DFO5LSDU.js",
      "chunk-LYN7DE2N.js",
      "chunk-Q5YEGQPF.js",
      "chunk-X7FGW7P2.js",
      "chunk-MT3UPYGC.js"
    ],
    "route": "/mentions-legales"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AQZGGVC3.js",
      "chunk-XKVAGG3C.js",
      "chunk-VTGCSEUU.js",
      "chunk-DFO5LSDU.js",
      "chunk-LYN7DE2N.js",
      "chunk-Q5YEGQPF.js",
      "chunk-X7FGW7P2.js",
      "chunk-MT3UPYGC.js"
    ],
    "route": "/politique-de-confidentialite"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U7P7BHEN.js"
    ],
    "route": "/estimation-projet"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 6543, hash: '28c0044fd56cd1becd94576c19e2ea2b704797d7a74089a31a946a6079a5545c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 6143, hash: '8c84e2ef8a5002ff98ae5c1ac93808df19c426ba0e922998ef05df2327afe55f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'portfolio/index.html': {size: 108224, hash: '894fd8df0de8f4129769bb0246ce8a85085d43d2522b52fafc06943fa1741259', text: () => import('./assets-chunks/portfolio_index_html.mjs').then(m => m.default)},
    'index.html': {size: 93746, hash: '741eeba31f9301ca90ffcc2cf4a70151337ecc5b8d4621f5142cc73af1c5b6c1', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'portfolio/for-you-media-africa/index.html': {size: 107498, hash: '07664c67fcf15d77b61d3197af47249a889c2c4d064059a98f7a079b3d4669b2', text: () => import('./assets-chunks/portfolio_for-you-media-africa_index_html.mjs').then(m => m.default)},
    'portfolio/parti-politique-purs/index.html': {size: 56248, hash: 'bebe5af9f8be298831bbdc61f881d7f3b5bab3d2337d8fa557671660c4ed74cc', text: () => import('./assets-chunks/portfolio_parti-politique-purs_index_html.mjs').then(m => m.default)},
    'portfolio/presidentielles-cameroun/index.html': {size: 56294, hash: 'b3b29883c490838f8314f2b765d77bb284ff2d65ea69163f75b4b0265d972a17', text: () => import('./assets-chunks/portfolio_presidentielles-cameroun_index_html.mjs').then(m => m.default)},
    'portfolio/stella/index.html': {size: 105864, hash: '70146a9d88ca46ddffe934ec718f705d80cbe3b2a5caff5aabffd1b938fef7d8', text: () => import('./assets-chunks/portfolio_stella_index_html.mjs').then(m => m.default)},
    'mentions-legales/index.html': {size: 83616, hash: 'f1745a23730752810060d4fe78b214d8225e4707959275b6841d4c982e010bad', text: () => import('./assets-chunks/mentions-legales_index_html.mjs').then(m => m.default)},
    'estimation-projet/index.html': {size: 64945, hash: 'b448266954b742cc3ea5a49923780496827afd9a634c6e932b890eefe779399b', text: () => import('./assets-chunks/estimation-projet_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 98381, hash: '7adb72e8606a7773dbbb005a1daca6cdb48e578c55a88358efb7a89d6b8c3bb5', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'portfolio/presidentielles-senegal/index.html': {size: 56404, hash: 'bb05e4068133290dceca12a4ad9c3226e7d097ffa1d4c955d5f4131695b7a180', text: () => import('./assets-chunks/portfolio_presidentielles-senegal_index_html.mjs').then(m => m.default)},
    'portfolio/amore-mio/index.html': {size: 96186, hash: '2f458b01bb613284073bb3a2cffa5f10f79a2274d566bf10ba4b5e94e536eee4', text: () => import('./assets-chunks/portfolio_amore-mio_index_html.mjs').then(m => m.default)},
    'portfolio/association-mahol-diaspora/index.html': {size: 109795, hash: '22731180138d8180e204e139c26e6fcfe4038c9b019cf5827609a2b11a7ed51e', text: () => import('./assets-chunks/portfolio_association-mahol-diaspora_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 149397, hash: 'f0489a03f4266668f3b94d83c9bdbfc556395fc4d89239378377bff05c6f980d', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'portfolio/celebrate-congo/index.html': {size: 100108, hash: 'c0e0b4f87884b25071f677435b06cca5644b07ede530243460b01ddcc8eb1e25', text: () => import('./assets-chunks/portfolio_celebrate-congo_index_html.mjs').then(m => m.default)},
    'portfolio/liko-auto/index.html': {size: 113642, hash: 'd0750eb159e5b1eb3aca4e2ff10a5e4ee4358d5a0a05cc1f0404ffb02aad594f', text: () => import('./assets-chunks/portfolio_liko-auto_index_html.mjs').then(m => m.default)},
    'portfolio/elites-voyages/index.html': {size: 56379, hash: 'c7aa599591673a42938410583c8daa183e0ba4feb230fbe7872f265099571bcb', text: () => import('./assets-chunks/portfolio_elites-voyages_index_html.mjs').then(m => m.default)},
    'politique-de-confidentialite/index.html': {size: 85013, hash: '766109f48dd2ebda560317041291b860a497cd96abcd5b839504d83ab839614b', text: () => import('./assets-chunks/politique-de-confidentialite_index_html.mjs').then(m => m.default)},
    'portfolio/soprano-vesinet/index.html': {size: 100116, hash: '89e8140187b6eec62611fbc47a88614f165be08e750b4c30a062ce59139e5131', text: () => import('./assets-chunks/portfolio_soprano-vesinet_index_html.mjs').then(m => m.default)},
    'styles-2BCGEXHC.css': {size: 6431, hash: 'zPL0/4K4avc', text: () => import('./assets-chunks/styles-2BCGEXHC_css.mjs').then(m => m.default)}
  },
};
