/* Creation Culture — site behaviour.
   Views: home (#), team (#team), give (#give). Chrome: layers panel, version history, pen tool, intro. */
{
  // ---------- Config (set before launch) ----------
  const CONTACT_EMAIL = 'pvacala@creationculturementor.com';
  const DONATE_URL = 'https://www.paypal.com/donate/?hosted_button_id=XHCVRV2LMLGNW';
  const VOLUNTEER_URL = 'https://forms.gle/JSqWvftTEdietxTM9';
  const CONSULT_URL = 'https://forms.gle/rXrc7zgRyjgJFLUb9';
  const SOCIAL = [['Instagram', 'https://www.instagram.com/creationculturementor/'], ['LinkedIn', 'https://www.linkedin.com/company/112631959']];
  const MENTOR_ENDPOINT = '';   // POST JSON {name,email,discipline,reason}. Empty = show the success state only.
  const PLAY_INTRO = true;
  const STUDENTS_SERVED = 33;   // total students served to date
  const DONATION = { raised: null, goal: null };   // 2027 programming year, in dollars. Leave null until the numbers are confirmed.

  // ---------- Helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const html = document.documentElement;
  const motionOK = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isNarrow = () => innerWidth < 860;
  const two = i => String(i + 1).padStart(2, '0');
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const ic = (d, s = 16, w = 1.5) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    chev: ic('<path d="m6 9 6 6 6-6"/>', 14, 2),
    page: ic('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'),
    frame: ic('<path d="M22 6H2"/><path d="M22 18H2"/><path d="M6 2v20"/><path d="M18 2v20"/>'),
    part: ic('<path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"/>'),
    tick: '<path d="M20 6 9 17l-5-5"/>',
    eye: ic('<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>'),
    eyeOff: ic('<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>'),
    cursor: ic('<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>', 20),
    pen: ic('<path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18z"/><path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/>', 20),
    undo: ic('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>', 20),
    trash: ic('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>', 20),
    left: ic('<path d="m15 18-6-6 6-6"/>', 16, 2), right: ic('<path d="m9 18 6-6-6-6"/>', 16, 2), x: ic('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 18, 2),
    img: ic('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>', 28)
  };
  const STAR = c => `<svg viewBox="0 0 100 100"><polygon points="50,10 61,37 90,39 68,58 75,86 50,71 25,86 32,58 10,39 39,37" fill="${c}" stroke="${c}" stroke-width="14" stroke-linejoin="round"/></svg>`;
  const RINGS = c => `<svg viewBox="0 0 150 104" fill="none"><circle cx="52" cy="52" r="40" stroke="${c}" stroke-width="16"/><circle cx="98" cy="52" r="40" stroke="${c}" stroke-width="16"/></svg>`;
  const SPARK = c => `<svg viewBox="0 0 100 100"><path d="M50 4C56 34 66 44 96 50C66 56 56 66 50 96C44 66 34 56 4 50C34 44 44 34 50 4Z" fill="${c}"/></svg>`;
  // Placeholder for a photo or logo. Replace with <img src alt> when the client supplies it.
  const P = {
    magazines: ['class-magazines.jpg', 'Students standing around a table, flipping through magazines for a collage exercise'],
    screen: ['mentor-at-screen.jpg', 'A mentor points at a monitor while a student works at the computer beside them'],
    presenting: ['student-presenting.jpg', 'A student stands in class holding up a printed sheet of sports app design references'],
    figma: ['figma-screens.jpg', 'Two students seen from behind, comparing a printout with app screens on a monitor'],
    board: ['mentor-wireframe-board.jpg', 'A mentor holds up an app wireframe board worksheet in front of a class'],
    sketch: ['wireframe-sketch.jpg', 'Hands drawing a welcome screen on an app wireframe board with markers'],
    drawing: ['student-drawing.jpg', 'A student leans over a worksheet with a pencil while others work at the same table'],
    fittied: ['work-fittied.jpg', 'Two phone mockups of Fittied, a red and black fashion-sharing app'],
    sparkup: ['work-sparkup.jpg', 'Two phone mockups of SparkUp, a career discovery app, on an orange background']
  };
  const IMG = {
    'home-hero': P.magazines, 'home-cta': P.presenting,
    'prog-0-0': P.sketch, 'prog-0-1': P.board, 'prog-0-2': P.drawing,
    'prog-1-0': P.fittied, 'prog-1-1': P.figma, 'prog-1-2': P.screen,
    'prog-2-0': P.sparkup, 'prog-2-1': P.presenting, 'prog-2-2': P.magazines,
    'pipe-0': P.drawing, 'pipe-2': P.figma,
    'work-0': P.sparkup, 'work-1': P.fittied, 'work-2': P.sketch, 'work-3': P.figma,
    'about-mentor': P.screen, 'give-hero': P.board,
    'reel-0': P.presenting, 'reel-1': P.magazines, 'reel-2': P.drawing
  };
  // Mock-up of the Creation Culture certificate, drawn in the page so it uses the brand fonts. Swap for a photo or the real design later.
  const CERT = `<svg class="cert" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mock-up of a Creation Culture certificate of completion in graphic design">
    <defs><linearGradient id="cert-rb" x1="0" x2="1"><stop offset="0" stop-color="#F4F7B4"/><stop offset=".3" stop-color="#C6FFFF"/><stop offset=".56" stop-color="#C8FFE6"/><stop offset=".82" stop-color="#F7F4A8"/><stop offset="1" stop-color="#FFF0EC"/></linearGradient></defs>
    <rect width="400" height="300" fill="#0039A4"/>
    <g transform="translate(200 150) rotate(-4) scale(1.13) translate(-203 -150)">
      <rect x="58" y="44" width="300" height="222" rx="10" fill="#0BFFFF"/>
      <rect x="48" y="34" width="300" height="222" rx="10" fill="#fff" stroke="#000" stroke-width="3"/>
      <rect x="49.5" y="35.5" width="297" height="30" rx="8" fill="url(#cert-rb)"/>
      <path d="M49.5 65.5h297" stroke="#000" stroke-width="1.5"/>
      <image href="assets/cc-logo.svg" x="60" y="41" width="24" height="19"/>
      <text x="92" y="55" font-family="'HardBlock',sans-serif" font-size="11" fill="#000">CREATION CULTURE</text>
      <text x="336" y="54" text-anchor="end" font-family="'MomoTrustSans',sans-serif" font-size="7.5" fill="#000">Mentorship Studio</text>
      <text x="64" y="106" font-family="'HardBlock',sans-serif" font-size="34" fill="#000">CERTIFICATE</text>
      <text x="64" y="124" font-family="'Momo Trust Display','MomoTrustSans',sans-serif" font-size="12" fill="#000">of completion in Graphic Design</text>
      <text x="64" y="152" font-family="'MomoTrustSans',sans-serif" font-size="8" fill="#3a4252">Awarded to</text>
      <text x="64" y="174" font-family="'Momo Trust Display','MomoTrustSans',sans-serif" font-size="18" fill="#0039A4">Your name here</text>
      <path d="M64 181h180" stroke="#000" stroke-width="1.5"/>
      <text x="64" y="196" font-family="'MomoTrustSans',sans-serif" font-size="7.5" fill="#000">for finishing the Intro Class track.</text>
      <path d="M64 232h84M164 232h60" stroke="#000" stroke-width="1"/>
      <text x="64" y="243" font-family="'MomoTrustSans',sans-serif" font-size="7" fill="#3a4252">Program Director</text>
      <text x="164" y="243" font-family="'MomoTrustSans',sans-serif" font-size="7" fill="#3a4252">Date</text>
      <circle cx="298" cy="204" r="34" fill="#0039A4" stroke="#000" stroke-width="2"/>
      <polygon transform="translate(298 204) scale(.5) translate(-50 -48)" points="50,10 61,37 90,39 68,58 75,86 50,71 25,86 32,58 10,39 39,37" fill="#0BFFFF" stroke="#0BFFFF" stroke-width="10" stroke-linejoin="round"/>
    </g>
  </svg>`;
  // Mock-up for the last step: an intern badge and a scholarship award letter. Swap for a real photo later.
  const INTERN = `<svg class="cert" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mock-up of an intern badge beside a scholarship award letter">
    <rect width="400" height="300" fill="#5EFFB6"/>
    <g transform="rotate(5 280 160)">
      <rect x="196" y="58" width="176" height="214" rx="8" fill="#000"/>
      <rect x="188" y="50" width="176" height="214" rx="8" fill="#fff" stroke="#000" stroke-width="3"/>
      <text x="204" y="84" font-family="'HardBlock',sans-serif" font-size="19" fill="#000">SCHOLARSHIP</text>
      <text x="204" y="100" font-family="'Momo Trust Display','MomoTrustSans',sans-serif" font-size="11" fill="#000">Award letter</text>
      <path d="M204 110h144" stroke="#000" stroke-width="1.5"/>
      <text x="204" y="128" font-family="'MomoTrustSans',sans-serif" font-size="8" fill="#3a4252">Awarded to</text>
      <text x="204" y="145" font-family="'Momo Trust Display','MomoTrustSans',sans-serif" font-size="14" fill="#0039A4">Your name here</text>
      <text x="204" y="164" font-family="'MomoTrustSans',sans-serif" font-size="8" fill="#000">to continue your design education.</text>
      <g fill="#d9dde4"><rect x="204" y="178" width="144" height="5" rx="2.5"/><rect x="204" y="190" width="128" height="5" rx="2.5"/><rect x="204" y="202" width="96" height="5" rx="2.5"/></g>
      <circle cx="326" cy="232" r="20" fill="#0BFFFF" stroke="#000" stroke-width="2"/>
      <path d="m316 232 7 7 13-14" fill="none" stroke="#000" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g transform="rotate(-7 120 170)">
      <rect x="107" y="-30" width="22" height="112" fill="#000"/>
      <rect x="54" y="80" width="150" height="196" rx="14" fill="#0039A4"/>
      <rect x="46" y="72" width="150" height="196" rx="14" fill="#fff" stroke="#000" stroke-width="3"/>
      <rect x="101" y="82" width="40" height="9" rx="4.5" fill="#5EFFB6" stroke="#000" stroke-width="2"/>
      <path d="M47.5 104h147v34h-147z" fill="#000"/>
      <image href="assets/cc-logo-cyan.svg" x="58" y="111" width="25" height="20"/>
      <text x="90" y="126" font-family="'HardBlock',sans-serif" font-size="10.5" fill="#fff">CREATION CULTURE</text>
      <text x="60" y="178" font-family="'HardBlock',sans-serif" font-size="34" fill="#000">INTERN</text>
      <text x="60" y="200" font-family="'Momo Trust Display','MomoTrustSans',sans-serif" font-size="14" fill="#0039A4">Your name here</text>
      <path d="M60 208h122" stroke="#000" stroke-width="1.5"/>
      <text x="60" y="224" font-family="'MomoTrustSans',sans-serif" font-size="8.5" fill="#000">Partner studio placement</text>
      <rect x="60" y="238" width="62" height="18" rx="5" fill="#0BFFFF" stroke="#000" stroke-width="1.5"/>
      <text x="91" y="250.500" text-anchor="middle" font-family="'Momo Trust Display','MomoTrustSans',sans-serif" font-size="9" fill="#000">Design</text>
    </g>
  </svg>`;
  // Mock-ups for steps one and three, in the same drawn style: a class checklist and a portfolio window.
  const INTRO = `<svg class="cert" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mock-up of an intro class checklist with a pencil">
    <rect width="400" height="300" fill="#0BFFFF"/>
    <g transform="rotate(-4 180 150)">
      <rect x="62" y="40" width="216" height="236" rx="10" fill="#0039A4"/>
      <rect x="54" y="32" width="216" height="236" rx="10" fill="#fff" stroke="#000" stroke-width="3"/>
      <text x="72" y="76" font-family="'HardBlock',sans-serif" font-size="27" fill="#000">INTRO CLASS</text>
      <text x="72" y="94" font-family="'Momo Trust Display','MomoTrustSans',sans-serif" font-size="11" fill="#000">Eight-week studio class</text>
      <path d="M72 106h180" stroke="#000" stroke-width="1.5"/>
      ${['Drawing', 'Typography', 'Layout', 'Design software'].map((t, i) => `<rect x="72" y="${120 + i * 32}" width="16" height="16" rx="4" fill="${i < 2 ? '#5EFFB6' : '#fff'}" stroke="#000" stroke-width="2"/>${i < 2 ? `<path d="m75.5 ${128.5 + i * 32} 3.5 3.5 6-7" fill="none" stroke="#000" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>` : ''}<text x="98" y="${133 + i * 32}" font-family="'MomoTrustSans',sans-serif" font-size="13" fill="#000">${t}</text><path d="M72 ${144 + i * 32}h180" stroke="#d9dde4" stroke-width="1"/>`).join('')}
      <text x="72" y="256" font-family="'MomoTrustSans',sans-serif" font-size="8" fill="#3a4252">No portfolio or experience needed</text>
    </g>
    <g transform="rotate(24 320 150)" stroke="#000" stroke-width="3" stroke-linejoin="round">
      <rect x="309" y="52" width="24" height="20" rx="5" fill="#5EFFB6"/>
      <rect x="309" y="72" width="24" height="132" fill="#0039A4"/>
      <path d="M309 204h24l-12 34z" fill="#fff"/>
      <path d="M317 227h8l-4 11z" fill="#000"/>
    </g>
  </svg>`;
  const ACCEL = `<svg class="cert" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mock-up of a student portfolio window with three project briefs">
    <rect width="400" height="300" fill="#000"/>
    <g transform="rotate(3 200 150)">
      <rect x="62" y="48" width="276" height="206" rx="12" fill="#0BFFFF"/>
      <rect x="52" y="38" width="276" height="206" rx="12" fill="#fff" stroke="#000" stroke-width="3"/>
      <path d="M53.500 64h273" stroke="#000" stroke-width="1.500"/>
      <circle cx="68" cy="51" r="4" fill="#0039A4"/><circle cx="82" cy="51" r="4" fill="#0BFFFF" stroke="#000"/><circle cx="96" cy="51" r="4" fill="#5EFFB6" stroke="#000"/>
      <text x="70" y="98" font-family="'HardBlock',sans-serif" font-size="25" fill="#000">PORTFOLIO</text>
      <text x="310" y="96" text-anchor="end" font-family="'Momo Trust Display','MomoTrustSans',sans-serif" font-size="11" fill="#0039A4">Your name here</text>
      ${['#0039A4', '#0BFFFF', '#5EFFB6'].map((c, i) => `<rect x="${70 + i * 82}" y="112" width="74" height="62" rx="8" fill="${c}" stroke="#000" stroke-width="2"/><text x="${70 + i * 82}" y="188" font-family="'MomoTrustSans',sans-serif" font-size="8.500" fill="#000">Brief 0${i + 1}</text>`).join('')}
      <rect x="70" y="204" width="170" height="24" rx="8" fill="#000"/>
      <text x="155" y="220" text-anchor="middle" font-family="'Momo Trust Display','MomoTrustSans',sans-serif" font-size="9.500" fill="#fff">Ready for internship applications</text>
    </g>
    <g transform="translate(-22 -4) rotate(-9 318 226)">
      <rect x="270" y="190" width="104" height="74" fill="#F4F7B4" stroke="#000" stroke-width="2.500"/>
      <text x="280" y="216" font-family="'HardBlock',sans-serif" font-size="14" fill="#000">REAL BRIEF</text>
      <text x="280" y="234" font-family="'MomoTrustSans',sans-serif" font-size="9" fill="#000">Small cohort</text>
      <text x="280" y="248" font-family="'MomoTrustSans',sans-serif" font-size="9" fill="#000">Mentor critique</text>
    </g>
  </svg>`;
  // Design Challenges tab: brief, critique, showcase. Drawn so the tab does not reuse the accelerator's photos.
  const svgMock = (label, body) => `<svg class="cert" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${body}</svg>`;
  const T = { b: `font-family="'HardBlock',sans-serif"`, d: `font-family="'Momo Trust Display','MomoTrustSans',sans-serif"`, s: `font-family="'MomoTrustSans',sans-serif"` };
  const CH_BRIEF = svgMock('Mock-up of a design challenge brief pinned to a board', `
    <rect width="400" height="300" fill="#F4F7B4"/>
    <g transform="rotate(-3 200 150)">
      <rect x="80" y="46" width="256" height="222" rx="8" fill="#000"/>
      <rect x="70" y="36" width="256" height="222" rx="8" fill="#fff" stroke="#000" stroke-width="3"/>
      <rect x="88" y="56" width="74" height="20" rx="6" fill="#0BFFFF" stroke="#000" stroke-width="1.500"/>
      <text x="125" y="70" text-anchor="middle" ${T.d} font-size="10" fill="#000">Open brief</text>
      <text x="88" y="112" ${T.b} font-size="30" fill="#000">DESIGN</text>
      <text x="88" y="142" ${T.b} font-size="30" fill="#000">CHALLENGE</text>
      <path d="M88 156h220" stroke="#000" stroke-width="1.500"/>
      <text x="88" y="176" ${T.s} font-size="10" fill="#000">Set by a mentor or partner studio</text>
      <g fill="#d9dde4"><rect x="88" y="190" width="220" height="6" rx="3"/><rect x="88" y="204" width="190" height="6" rx="3"/><rect x="88" y="218" width="140" height="6" rx="3"/></g>
      <text x="88" y="246" ${T.s} font-size="8.500" fill="#3a4252">Short. Open to every student.</text>
    </g>
    <circle cx="206" cy="34" r="11" fill="#0039A4" stroke="#000" stroke-width="3"/>`);
  const CH_CRIT = svgMock('Mock-up of a student design with two critique notes', `
    <rect width="400" height="300" fill="#0039A4"/>
    <g transform="rotate(3 150 160)">
      <rect x="52" y="62" width="176" height="190" rx="8" fill="#fff" stroke="#000" stroke-width="3"/>
      <rect x="68" y="78" width="144" height="92" rx="6" fill="#5EFFB6" stroke="#000" stroke-width="2"/>
      <circle cx="108" cy="124" r="22" fill="#0BFFFF" stroke="#000" stroke-width="2"/><rect x="140" y="104" width="56" height="40" rx="6" fill="#fff" stroke="#000" stroke-width="2"/>
      <g fill="#d9dde4"><rect x="68" y="184" width="144" height="6" rx="3"/><rect x="68" y="198" width="110" height="6" rx="3"/></g>
      <text x="68" y="236" ${T.s} font-size="9" fill="#3a4252">Student submission</text>
    </g>
    <g stroke="#000" stroke-width="3" stroke-linejoin="round">
      <path d="M232 40h136a8 8 0 0 1 8 8v62a8 8 0 0 1-8 8h-98l-22 20v-20h-16a8 8 0 0 1-8-8V48a8 8 0 0 1 8-8z" fill="#0BFFFF"/>
      <path d="M256 158h118a8 8 0 0 1 8 8v64a8 8 0 0 1-8 8h-20v20l-22-20h-76a8 8 0 0 1-8-8v-64a8 8 0 0 1 8-8z" fill="#fff"/>
    </g>
    <text x="242" y="72" ${T.b} font-size="20" fill="#000">CRITIQUE</text>
    <g fill="#000" opacity=".8"><rect x="242" y="84" width="118" height="5" rx="2.500"/><rect x="242" y="96" width="86" height="5" rx="2.500"/></g>
    <text x="264" y="186" ${T.d} font-size="12" fill="#000">From a mentor</text>
    <g fill="#d9dde4"><rect x="264" y="198" width="104" height="5" rx="2.500"/><rect x="264" y="210" width="72" height="5" rx="2.500"/></g>`);
  const CH_SHOW = svgMock('Mock-up of three framed student pieces, the middle one marked as shown to partners', `
    <rect width="400" height="300" fill="#5EFFB6"/>
    <path d="M0 232h400" stroke="#000" stroke-width="3"/>
    <g stroke="#000" stroke-width="3">
      <rect x="34" y="84" width="92" height="116" fill="#fff"/><rect x="46" y="96" width="68" height="92" fill="#0BFFFF" stroke-width="2"/>
      <rect x="274" y="84" width="92" height="116" fill="#fff"/><rect x="286" y="96" width="68" height="92" fill="#F4F7B4" stroke-width="2"/>
      <rect x="140" y="48" width="120" height="160" fill="#000" stroke="none"/><rect x="132" y="40" width="120" height="160" fill="#fff"/><rect x="146" y="54" width="92" height="132" fill="#0039A4" stroke-width="2"/>
    </g>
    <polygon transform="translate(192 120) scale(.62) translate(-50 -48)" points="50,10 61,37 90,39 68,58 75,86 50,71 25,86 32,58 10,39 39,37" fill="#0BFFFF" stroke="#0BFFFF" stroke-width="10" stroke-linejoin="round"/>
    <rect x="98" y="246" width="204" height="30" rx="8" fill="#000"/>
    <text x="200" y="266" text-anchor="middle" ${T.b} font-size="14" fill="#fff">SHOWN TO PARTNERS</text>`);
  const MOCK = { 'pipe-0': INTRO, 'pipe-1': CERT, 'pipe-2': ACCEL, 'pipe-3': INTERN, 'prog-2-0': CH_BRIEF, 'prog-2-1': CH_CRIT, 'prog-2-2': CH_SHOW };
  // Photo or logo slot. With no image for the key it shows a labelled placeholder.
  // Earlier versions of the site (Sketch, Wireframe, Draft) were made before the photos existed, so they show placeholders.
  const imgOn = () => S.hist == null || S.hist === 3;
  const slot = (label, key) => !imgOn() ? `<div class="slot" data-slot>${I.img}<span>${label}</span></div>` : MOCK[key] ? MOCK[key] : IMG[key] ? `<img src="img/${IMG[key][0]}" alt="${IMG[key][1]}" loading="lazy" decoding="async">` : `<div class="slot" data-slot>${I.img}<span>${label}</span></div>`;
  const fig = (label, cls = '', attr = '', key) => `<figure class="fig ${cls}" ${attr}>${slot(label, key)}</figure>`;
  const ext = 'target="_blank" rel="noopener"';
  const words = t => t.split(' ').map((w, i) => `<span class="hw" style="--w:${i}"><span>${w}</span></span>`).join(' ');
  const go = (page, layer, extra = '') => `data-act="go" data-page="${page}"${layer ? ` data-layer-to="${layer}"` : ''} ${extra}`;

  // ---------- Content ----------
  const PAGES = [['home', 'Program Pipeline', 'What we teach and how students move through it'], ['about', 'Our Team', 'Mentors and our annual report'], ['give', 'Give Back', 'Ways to support our students']];
  const HASH = { home: '', about: 'team', give: 'give' };
  const FIRST = { home: 'cover', about: 'about', give: 'give' };
  const TREE = {
    home: [['cover', 'Welcome'], ['start', 'Start here'], ['programs', 'Programs'], ['pipeline', 'How the program works'], ['p1', 'Step 1: Intro Class', 1], ['p2', 'Step 2: Certification', 1], ['p3', 'Step 3: Accelerator', 1], ['p4', 'Step 4: Internship', 1], ['work', 'Student work'], ['voices', 'Student voices'], ['vote', 'Student vote'], ['partners', 'Partners'], ['involved', 'Get involved'], ['footer', 'Contact and links']],
    about: [['about', 'About us'], ['mentors', 'Mentors'], ['mentor', 'Become a mentor'], ['report', 'Annual report'], ['footer', 'Contact and links']],
    give: [['give', 'Give back'], ['ways', 'Ways to give'], ['studio', 'Hire the studio'], ['footer', 'Contact and links']]
  };
  const SWATCHES = [['CC DARK BLUE', '#0039A4', '#ffffff'], ['CC CYAN', '#0BFFFF', '#000000'], ['CC MINT', '#5EFFB6', '#000000']];
  const PATHS = [
    ['Students and parents', 'See the four steps from a first class to a first internship, and how to apply.', 'How the program works', 'home', 'pipeline'],
    ['Designers', 'Teach a class, review student work or create a design challenge.', 'Become a mentor', 'about', 'mentor'],
    ['Funders and partners', 'See the ways to support a student or a program, and ask for our annual report.', 'Ways to give back', 'give', 'ways']
  ];
  const TABS = [
    { title: 'Intro Classes', body: 'Eight-week studio classes covering the fundamentals: drawing, typography, layout and the software working designers use every day. Classes are free, and no portfolio or experience is needed.', cta: 'Apply to the intro program' },
    { title: 'Accelerator — Internship Tracks', body: 'For students who have finished an intro class. Small cohorts work on real briefs with a mentor and leave with a portfolio ready for internship applications.', cta: 'Apply to the accelerator' },
    { title: 'Design Challenges', body: 'Short, open briefs set by mentors and partner studios. Students submit work, get a critique, and the strongest pieces are shown to our partners.', cta: 'Join the next challenge' }
  ];
  const TAB_IMGS = ['Student work', 'Image from class', 'Image from class'];
  const PIPE = [
    { title: 'Intro Class', body: 'Students learn the fundamentals in a studio class led by working designers.', img: 'Image from Intro class', cta: true },
    { title: 'Certification', body: 'Finish the intro track and earn a Creation Culture certificate that shows what you can make.', img: 'Certification image (student with certification pic)', cta: true },
    { title: 'Accelerator', body: 'Real briefs in a small cohort. You leave with a portfolio built for internship applications.', img: 'Image from accelerator class', cta: true },
    { title: 'Internship / Scholarship', body: 'Placements with partner studios, plus scholarships for students continuing their education.', img: 'Image of students in internship / scholarship given', cta: false }
  ];
  // Sample totals. Real totals need a backend.
  const VOTE = [['car', 'Car Design/Wrap'], ['social', 'Social Media'], ['way', 'Wayfinding Design']];
  const VOTE_COLORS = ['#0039A4', '#000000', '#ffffff'];
  const VOTE_ENDPOINT = '';   // POST JSON {name, choice}. Empty = votes are kept on this device only (localStorage "cc-votes-v2").
  const MENTORS = [
    { name: 'Paolo Vacala', role: 'Founder, Program Director, Mentor', work: 'UX/UI Designer for Games', link: 'https://linkedin.com/in/paolo-vacala-371a54202' },
    { name: 'Marquiese Garrett', role: 'Program Director, Mentor', work: 'AVELA Instructor, Student UW', link: 'https://www.linkedin.com/in/marquiese/' },
    { name: 'Tyne Bechtoldt', role: 'Design Program Lead, Mentor', work: 'Product Designer, User Experience', link: 'https://www.linkedin.com/in/tyne-bechtoldt/' },
    { name: 'Francis Kamara', role: 'Graphic Design Mentor', work: 'Designer, Illustrator for Print & Apparel', link: 'https://www.linkedin.com/in/francis-kamara-71544b22/' },
    { name: 'Roger Starkweather', role: 'Advisory Board', work: 'Founder & CEO, ANEW Brand Design Studio', link: 'https://linkedin.com/in/rogerstarkweather', board: true }
  ];
  const PARTNERS = [['YouthForce', 'Boys & Girls Clubs of King County. Host of our in-person mentorship cohorts.'], ['Urban League', 'of Metropolitan Seattle']];
  const WORK = [
    ['SparkUp', 'Pavlo S.', 'A mobile app that helps high schoolers explore career and job opportunities. Designed in a virtual 1:1 mentorship. Pavlo plans to keep developing it and study graphic design.'],
    ['Fittied', 'Loyan and team', 'A mobile app for fashion enthusiasts to share styles. Designed in an in-person cohort with the Boys & Girls Club. Loyan plans to keep developing it and study graphic design.'],
    ['Welcome screen wireframe', 'Class workshop', 'A first screen drawn by hand on the app wireframe board.'],
    ['App screens in progress', 'Class workshop', 'Turning printed references into screens in the design tool.']
  ];
  const DISCIPLINES = ['Graphic / Publishing', '3D / Motion', 'UX / UI / Product', 'Print / Apparel', 'Games / Entertainment', 'Other'];
  const WAYS = [
    ['Donate', 'Give any amount, once or monthly, through PayPal.', 'Donate with PayPal', 'ext', DONATE_URL],
    ['Give Mentor Time', 'Lead a class, run a critique or create a design challenge. A few hours a month goes a long way.', 'Become a mentor', 'mentor'],
    ['Volunteer', 'Help at an event, support a classroom, or share your design and career experience with students.', 'Sign up to volunteer', 'ext', VOLUNTEER_URL],
    ['Host an Intern', 'Bring an accelerator graduate into your studio for a summer placement.', 'Host an intern', 'mail'],
    ["Sponsor a Student", "Cover one student's materials, software and certification for a full program year.", 'Sponsor a student', 'mail'],
    ['Fund a Program', 'Underwrite a full class or challenge and put your name on the work it produces.', 'Fund a program', 'mail']
  ];
  // one call-to-action per way: an outside link, the mentor form, or an email
  const wayLink = ([, , cta, kind, url], cls, hist) => kind === 'ext' ? `<a class="${cls}" href="${url}" ${ext}>${cta}</a>` : kind === 'mentor' ? `<button type="button" class="${cls}" ${hist ? `data-act="hgo" data-page="about" data-hash="mentor"` : `data-act="go" data-page="about" data-layer-to="mentor"`}>${cta}</button>` : `<a class="${cls}" href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(cta)}">${cta}</a>`;
  const FOOT = [
    ['Program Pipeline', [['Intro Class', 'home', 'p1'], ['Accelerator', 'home', 'p3'], ['Design Challenges', 'home', 'programs'], ['Student Pipeline', 'home', 'pipeline']]],
    ['Our Team', [['Our Mentors', 'about', 'mentors'], ['Become a Mentor', 'about', 'mentor']]],
    ['Give Back', [['Donate', 'give', 'ways'], ['Volunteer', 'give', 'ways'], ['Give Mentor Time', 'give', 'ways'], ['Host an Intern', 'give', 'ways'], ['Sponsor a Student', 'give', 'ways'], ['Fund a Program', 'give', 'ways']]]
  ];
  const DECOR = [['star', '#0BFFFF', 96, -14], ['rings', '#0039A4', 150, 10], ['spark', '#5EFFB6', 88, 0], ['star', '#000000', 70, 18], ['rings', '#5EFFB6', 130, -8], ['star', '#0039A4', 110, -20], ['spark', '#0BFFFF', 100, 12], ['star', '#5EFFB6', 84, 8], ['rings', '#000000', 120, 14], ['spark', '#0039A4', 76, 0], ['star', '#0BFFFF', 120, 22], ['rings', '#0BFFFF', 140, -12], ['star', '#000000', 64, -10], ['spark', '#5EFFB6', 96, 6]];
  const VERSIONS = [[null, 'Current', 'The live site'], [3, 'Final', 'Internship / Scholarship'], [2, 'Draft', 'Accelerator'], [1, 'Wireframe', 'Certification'], [0, 'Sketch', 'Intro Class']];
  const INK = [['Black', '#000000'], ['Blue', '#0039A4'], ['Cyan', '#0BFFFF'], ['Mint', '#5EFFB6'], ['White', '#FFFFFF']];
  const QUOTES = [
    ['It made me educated in the topic, and eager to learn more.', 'Boys & Girls Club student'],
    ['Helped me go beyond what I expected', 'Pavlo S., high school senior'],
    ['I learned how I could design things myself.', 'Boys & Girls Club student']
  ];
  // A note is left out on the page that already says the same thing in its own content.
  const SIDE_SKIP = { home: ['impact', 'q1', 'q2', 'q3'], about: ['impact'], give: [] };   // asks stay on every page
  // Notes panel. kind: ask | highlight | comment. "on" pins a note to a section: [page, layer, label].
  const SIDE = [
    { id: 'reel', kind: 'highlight', tint: '#ffffff', cls: 'reel-note', title: 'Mentorship highlights', reel: ['Presenting app design references', 'Pulling references from magazines', 'Working an idea out on paper'], on: ['about', 'mentors', 'Mentors'] },
    { id: 'impact', kind: 'highlight', tint: '#5EFFB6', label: 'Impact', stat: [STUDENTS_SERVED, 'Total students served'] },
    { id: 'goal', kind: 'ask', tint: '#0039A4', cls: 'on-blue', title: 'Help us reach our donation goal for the 2027 programming year.', meter: true, href: ['Donate', DONATE_URL], on: ['give', 'ways', 'Ways to give'] },
    { id: 'mentor', kind: 'ask', tint: '#0BFFFF', title: 'Working designer? Give a few hours a month as a mentor.', cta: ['Become a mentor', 'about', 'mentor'] },
    { id: 'volunteer', kind: 'ask', tint: '#F4F7B4', title: 'Help at an event or in a classroom.', href: ['Sign up to volunteer', VOLUNTEER_URL] },
    ...QUOTES.map(([quote, by], i) => ({ id: 'q' + (i + 1), kind: 'comment', tint: i === 1 ? '#C8FFE6' : '#ffffff', quote, by }))
  ];
  const SIDE_KIND = { ask: 'Ask', highlight: 'Highlight reel', comment: 'Student voice' };
  const DOCK = 1180;   // the notes panel docks beside the canvas from this width; below it, it slides over
  const mailto = subject => `mailto:${CONTACT_EMAIL}${subject ? '?subject=' + encodeURIComponent(subject) : ''}`;

  // ---------- State ----------
  const pageFromHash = () => ({ team: 'about', give: 'give' })[location.hash.slice(1)] || 'home';
  const S = { page: pageFromHash(), panel: 'layers', pagesOpen: true, kidsOpen: true, hidden: {}, hist: null, notes: true, tool: 'move', inkC: 2, tab: 0, votes: store.get('cc-votes-v2', []), voted: null, mentorSent: false, layer: null, unlocked: 0, big: false, side: innerWidth >= DOCK, sideFilter: 'all', sideW: 312 };
  S.layer = FIRST[S.page];
  let ink = store.get('cc-sketch-v1', {}), ready = false, jumpUntil = 0, pipe = null, hsegs = null, htip = null, inkSvg = null, cur = null, curG = null, buildT = 0, playT = 0, vtId = 0;
  const main = $('#main'), panel = $('#panel'), side = $('#side');

  // ---------- Live site markup ----------
  // Tally of every submitted vote. Percentages are rounded so they always add up to 100.
  const voteCalc = () => {
    const counts = VOTE.map(([k]) => S.votes.filter(v => v.k === k).length), total = counts.reduce((a, b) => a + b, 0);
    const exact = counts.map(c => (total ? c / total * 100 : 0)), pct = exact.map(Math.floor);
    let left = total ? 100 - pct.reduce((a, b) => a + b, 0) : 0;
    exact.map((e, i) => [e - pct[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { pct[i]++; left--; } });
    const rows = VOTE.map(([k, label], i) => ({ k, label, count: counts[i], pct: pct[i], frac: total ? counts[i] / total : 0, color: VOTE_COLORS[i] }));
    return { total, rows, lead: total ? rows.reduce((a, b) => (a.count >= b.count ? a : b)) : null };
  };
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  // The form: pick a class, put your name down, submit. After that the bars show and the form locks until "Next student".
  function voteForm() {
    const v = voteCalc(), done = S.voted;
    return `<form class="vote-form" id="voteForm">
        <div class="opts" role="radiogroup" aria-label="Class options">${v.rows.map(r => `<label class="opt${done && done.k === r.k ? ' mine' : ''}${done ? ' locked' : ''}"><span class="bar" data-p="${done ? r.frac : 0}"></span><input type="radio" name="k" value="${r.k}" required ${done ? 'disabled' : ''} ${done && done.k === r.k ? 'checked' : ''}><span class="box"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${I.tick}</svg></span><span class="lbl">${r.label}</span><span class="pct" data-pct="${r.pct}">${done ? r.pct + '%' : ''}</span></label>`).join('')}</div>
        <div class="vote-row">
          <label class="field">Your name<input class="input" name="name" required maxlength="40" autocomplete="off" ${done ? `disabled value="${esc(done.name)}"` : ''}></label>
          ${done ? `<button type="button" class="btn btn-primary" data-act="vote-next">Next student</button>` : `<button type="submit" class="btn btn-primary">Submit vote</button>`}
        </div>
      </form>
      <p class="vote-privacy">Your name stays on this device. It is not sent anywhere.</p>
      <p class="vote-note" role="status">${done ? `Thanks, ${esc(done.name)}. ${v.total} ${v.total === 1 ? 'vote' : 'votes'} so far.` : v.total ? `${v.total} ${v.total === 1 ? 'vote' : 'votes'} so far. Pick a class and put your name down.` : 'Pick a class and put your name down to cast the first vote.'}</p>`;
  }

  const footer = () => `
    <footer class="sec" data-layer="footer">
      <span class="flabel">Contact and links</span>
      <div class="board black foot rv">
        <div class="foot-sw" role="img" aria-label="Creation Culture colors">${SWATCHES.map(([n, h]) => `<div><i style="background:${h}"></i><span><span>${n}</span><span>${h}</span></span></div>`).join('')}</div>
        <div class="foot-cols">${FOOT.map(([t, links]) => `<div class="foot-col"><b>${t}</b><div>${links.map(([l, p, ly]) => `<button type="button" ${go(p, ly)}>${l}</button>`).join('')}</div></div>`).join('')}</div>
        <div class="foot-base">
          <div class="foot-brand">
            <img src="assets/cc-logo-white.svg" alt="Creation Culture logo">
            <div class="foot-word"><span>Creation</span><span>Culture</span></div>
            <div class="foot-legal"><span>Washington State nonprofit corporation, 501(c)(3). EIN 41-3289250</span><span>© ${new Date().getFullYear()} Creation Culture. Photos © Denny Nguyen</span></div>
          </div>
          <div class="foot-contact"><a href="${mailto()}">${CONTACT_EMAIL}</a><span class="foot-links">${SOCIAL.map(([l, u]) => `<a href="${u}" ${ext}>${l}</a>`).join('')}<a href="${DONATE_URL}" ${ext}>Donate</a></span></div>
        </div>
      </div>
    </footer>`;

  const home = () => {
    const v = voteCalc();
    return `
    <section class="sec" data-layer="cover">
      <span class="flabel">Welcome</span>
      <div class="board stack">
        <h1 class="d1 rv-words">${words('Build your creative future')}</h1>
        <div class="cover-row">
          <div class="cover-copy rv">
            <p class="lead">Creation Culture is a nonprofit mentorship studio where young artists learn design from the people who do it for a living.</p>
            <ul class="facts"><li>Free for every student</li><li>Partners in Seattle and King County</li><li>${STUDENTS_SERVED} students served</li></ul>
            <div><a href="#" class="btn btn-primary" ${go('home', 'pipeline')}>See how the program works</a></div>
          </div>
          <div class="cover-art rv">
            <svg class="cover-rings spin-sway" aria-hidden="true" viewBox="0 0 150 104" fill="none"><circle cx="52" cy="52" r="40" stroke="#000" stroke-width="16"/><circle cx="98" cy="52" r="40" stroke="#000" stroke-width="16"/></svg>
            <svg class="cover-star spin-cw" style="--dur:32s" aria-hidden="true" viewBox="0 0 100 100"><polygon points="50,10 61,37 90,39 68,58 75,86 50,71 25,86 32,58 10,39 39,37" fill="#000" stroke="#000" stroke-width="14" stroke-linejoin="round"/></svg>
            ${fig('Image from class', '', '', 'home-hero')}
          </div>
        </div>
        <div class="swatches" role="img" aria-label="Creation Culture brand colors">
          <div class="swatch-grid">${SWATCHES.map(([n, h, fg], i) => `<div class="swatch rv" style="background:${h};color:${fg}"><b><span>${n}</span><span>0${i + 1}</span></b><span>HEX ${h.slice(1)}</span></div>`).join('')}</div>
          <div class="swatch-rainbow rv">CC RAINBOW</div>
        </div>
      </div>
    </section>

    <section class="sec" data-layer="start">
      <span class="flabel">Start here</span>
      <div class="board rainbow start rv">
        <h2>Find what you need</h2>
        <div class="cols3">${PATHS.map(([who, what, cta, p, ly]) => `<div class="path rv"><h3 class="h3">${who}</h3><p>${what}</p><button type="button" class="tlink" ${go(p, ly)}>${cta}</button></div>`).join('')}</div>
      </div>
    </section>

    <section class="sec" data-layer="programs">
      <span class="flabel">Programs</span>
      <div class="board black stack rv">
        <h2 class="d2">Programs</h2>
        <div class="tabs" role="tablist" aria-label="Programs">${TABS.map((t, i) => `<button type="button" class="tab" role="tab" id="tab-${i}" aria-controls="tabpanel" aria-selected="${i === S.tab}" tabindex="${i === S.tab ? 0 : -1}" data-act="tab" data-i="${i}"><span class="num">${two(i)}</span><span class="ttl">${t.title}</span></button>`).join('')}</div>
        <div id="tabpanel" role="tabpanel" aria-labelledby="tab-${S.tab}" class="stack" style="display:flex;flex-direction:column;gap:clamp(32px,4cqw,56px)">${tabPanel()}</div>
      </div>
    </section>

    <section class="sec sec-pipe" data-layer="pipeline">
      <div class="pipe-head rv"><h2>How the program works</h2><p>Students move through four steps. Each step builds on the one before it.</p></div>
      <div class="pipe">
        <div class="pipe-svg" id="pipeSvg" aria-hidden="true"></div>
        ${PIPE.map((p, i) => `
        <div class="step" data-layer="p${i + 1}">
          <span class="flabel end">Step ${i + 1} of 4</span>
          <article class="board step-card" data-card>
            <div class="step-copy rv">
              <span class="step-num">${two(i)}</span>
              <h3 class="h3">${p.title}</h3>
              <p>${p.body}</p>
            </div>
            ${fig(p.img, 'rv', '', 'pipe-' + i)}
          </article>
        </div>`).join('')}
      </div>
      <div class="pipe-end rv"><p>Ready to start? Applications are in Programs.</p><a href="#" class="btn btn-primary" ${go('home', 'programs')}>Apply to a program</a></div>
    </section>

    <section class="sec" data-layer="work">
      <span class="flabel">Student work</span>
      <div class="board stack rv">
        <div class="head-row"><h2 class="d2">Student work</h2><p>Projects made in our classes and the accelerator.</p></div>
        <div class="work">${WORK.map(([t, by, d], i) => `<figure class="rv"><div class="fig">${slot('Student project', 'work-' + i)}</div><figcaption><span>${t}</span><span>${by}</span>${d ? `<small>${d}</small>` : ''}</figcaption></figure>`).join('')}</div>
      </div>
    </section>

    <section class="sec" data-layer="voices">
      <span class="flabel">Student voices</span>
      <div class="board rainbow voices rv">
        <h2>In their words</h2>
        <div class="cols3">${QUOTES.map(([q, by]) => `<figure class="voice rv"><blockquote>\u201c${q}\u201d</blockquote><figcaption>${by}</figcaption></figure>`).join('')}</div>
      </div>
    </section>

    <section class="sec" data-layer="vote">
      <span class="flabel">Student vote</span>
      <div class="board cyan split rv">
        <div class="vote-copy">
          <h2 class="d2">What class should we teach next?</h2>
          <div id="voteBox">${voteForm()}</div>
        </div>
        <div class="pie-wrap">
          <div class="pie" id="pie" role="img" aria-label="Vote results wheel"><div class="pie-hole"><b id="piePct"></b><span id="pieLead"></span></div></div>
          <ul class="pie-key" id="pieKey"></ul>
        </div>
      </div>
    </section>

    <section class="sec" data-layer="partners">
      <span class="flabel">Partners</span>
      <div class="board stack rv">
        <div class="head-row"><h2 class="d2">Partners &amp; schools</h2><p>The studios, schools and companies that host our interns, visit our classes and fund the work.</p></div>
        <div class="partners">${PARTNERS.map(([n, sub]) => `<div class="partner rv"><b>${n}</b>${sub ? `<span>${sub}</span>` : ''}</div>`).join('')}</div>
      </div>
    </section>

    <section class="sec" data-layer="involved">
      <span class="flabel">Get involved</span>
      <div class="board blue split rv">
        <div class="inv-copy">
          <h2>Partner with us</h2>
          <p class="lead">Become a partner, sponsor a program, or host an intern.</p>
          <div style="padding-top:12px"><a href="${mailto()}" class="btn btn-cyan btn-xl">Contact Us</a></div>
          <p class="contact-line">${CONTACT_EMAIL}</p>
        </div>
        ${fig('Image from class', '', '', 'home-cta')}
      </div>
    </section>`;
  };
  function tabPanel() {
    const t = TABS[S.tab];
    return `<div class="tab-body"><p>${t.body}</p><a href="${mailto(t.cta)}&body=${encodeURIComponent('Name:\nSchool and grade:\nProgram: ' + t.title + '\nA little about you:\n')}" class="btn btn-cyan">${t.cta}</a></div>
      <div class="cols3 tabpanel-imgs">${TAB_IMGS.map((l, j) => fig(l, 'on-dark', '', `prog-${S.tab}-${j}`)).join('')}</div>`;
  }
  const mentorForm = () => S.mentorSent
    ? `<div class="thanks" role="status"><b>Thanks, we got it.</b><span>Someone from the team will reach out within a week.</span></div>`
    : `<form class="mentor" id="mentorForm">
        <label class="field">Name<input class="input" name="name" autocomplete="name" required></label>
        <label class="field">Email<input class="input" name="email" type="email" autocomplete="email" required></label>
        <label class="field">Design discipline<select class="input" name="discipline">${DISCIPLINES.map(d => `<option>${d}</option>`).join('')}</select></label>
        <label class="field">Reason for wanting to be a mentor<textarea class="input" name="reason" rows="4"></textarea></label>
        <div style="padding-top:10px"><button type="submit" class="btn btn-primary" style="padding:16px 56px">Submit</button></div>
      </form>`;

  const about = () => `
    <section class="sec" data-layer="about">
      <span class="flabel">About us</span>
      <div class="board about-head">
        <h1 class="d1 rv-words">${words('About us')}</h1>
        <div class="about-copy rv"><p class="lead">Our mission is to expand access to graphic design mentorship, creative tools, and career opportunities for youth.</p><p>We are a nonprofit graphic design mentorship studio. Our mentors are working designers, animators and makers. They teach the classes, review the work and open doors to the industry.</p><p class="stat"><b>${STUDENTS_SERVED}</b><span>Total students served</span></p></div>
      </div>
    </section>
    <section class="cards" data-layer="mentors">${MENTORS.map((m, i) => `
      <div class="card-wrap rv"><span class="flabel">${m.board ? 'Advisory board' : 'Mentor ' + two(i)}</span>
        <article class="card person">${IMG['mentor-' + i] ? `<img class="avatar" src="img/${IMG['mentor-' + i][0]}" alt="${IMG['mentor-' + i][1]}">` : `<span class="avatar" aria-hidden="true" style="background:${['#0BFFFF', '#5EFFB6', '#0039A4', '#000000', '#F4F7B4'][i % 5]};color:${i % 5 === 2 || i % 5 === 3 ? '#fff' : '#000'}">${m.name.split(' ').map(w => w[0]).join('')}</span>`}<div class="person-txt"><h3 class="h3">${m.name}</h3><span class="role">${m.role}</span><span class="role sub">${m.work}</span><a class="card-link" href="${m.link}" ${ext} aria-label="${m.name} on LinkedIn">LinkedIn</a></div></article>
      </div>`).join('')}
    </section>
    <section class="sec" data-layer="mentor">
      <span class="flabel">Become a mentor</span>
      <div class="board split top rv">
        <div class="mentor-copy">
          <div class="intro-txt"><h2 class="d2">Become a mentor</h2><p>Teach a class, run a portfolio review or create a design challenge. Tell us what you do and we'll find the right fit.</p></div>
          <div id="mentorSlot">${mentorForm()}</div>
        </div>
        ${fig('Image from class', '', '', 'about-mentor')}
      </div>
    </section>
    <section class="sec" data-layer="report">
      <span class="flabel">Annual report</span>
      <div class="board blue split rv">
        <figure class="fig report-fig report-cover" role="img" aria-label="Annual report cover"><span>Creation Culture</span><b>Annual<br>Report</b><i>In progress</i></figure>
        <div class="report-copy">
          <h2 class="d2">Annual report</h2>
          <p>Where the money went, what students made, and who made it possible. This year's report is being put together. Ask and we'll send it when it's ready.</p>
          <div style="padding-top:10px"><a href="${mailto('Annual report request')}" class="btn btn-cyan">Request the report</a></div>
        </div>
      </div>
    </section>`;

  const give = () => `
    <section class="sec" data-layer="give">
      <span class="flabel">Give back</span>
      <div class="board blue stack">
        <h1 class="d1 rv-words">${words('Give back')}</h1>
        <div class="give-row">
          <div class="give-copy rv"><p class="lead">Classes are free for every student. Your time, your studio and your support keep them that way.</p><div><a class="btn btn-cyan" href="${DONATE_URL}" ${ext}>Donate</a></div></div>
          ${fig('Image from class', 'rv', '', 'give-hero')}
        </div>
      </div>
    </section>
    <section class="cards tight" data-layer="ways">${WAYS.map((w, i) => { const [t, b] = w; return `
      <div class="card-wrap rv"><span class="flabel">Way ${two(i)}</span>
        <article class="card way"><span class="num">${two(i)}</span><h3 class="h3">${t}</h3><p>${b}</p>
          ${wayLink(w, 'tlink ink-black')}
        </article>
      </div>`; }).join('')}
    </section>
    <section class="sec" data-layer="studio">
      <span class="flabel">Hire the studio</span>
      <div class="board rainbow studio rv">
        <div><h2>Work with our studio</h2><p>We offer branding, marketing and digital design services through teams of professional designers and rising creatives.</p></div>
        <a class="btn btn-primary" href="${CONSULT_URL}" ${ext}>Request a consultation</a>
      </div>
    </section>`;

  const live = () => `
    <div class="col" id="col">
      <div class="decor" aria-hidden="true">${DECOR.map(([kind, c, size, rot], i) => `<div data-decor data-ar="${kind === 'rings' ? 0.69 : 1}" style="--s:${size}px;--rot:${rot}deg"><div class="${kind === 'rings' ? 'spin-sway' : i % 2 ? 'spin-cw' : 'spin-ccw'}" style="--dur:${kind === 'rings' ? 5 + i * 0.4 : 26 + i * 3}s">${kind === 'star' ? STAR(c) : kind === 'rings' ? RINGS(c) : SPARK(c)}</div></div>`).join('')}</div>
      ${S.page === 'home' ? home() : S.page === 'about' ? about() : give()}
      ${footer()}
    </div>`;

  // ---------- Version history view ----------
  const X = 'linear-gradient(to top right,transparent calc(50% - 1px),currentColor calc(50% - 1px),currentColor calc(50% + 1px),transparent calc(50% + 1px)),linear-gradient(to bottom right,transparent calc(50% - 1px),currentColor calc(50% - 1px),currentColor calc(50% + 1px),transparent calc(50% + 1px))';
  const HAND = "'Caveat',cursive", SANS = "'MomoTrustSans',sans-serif", BLOCK = "'HardBlock',sans-serif", DISP = "'Momo Trust Display','MomoTrustSans',sans-serif";
  const V = [
    { '--desk': '#ffffff', '--frame-line': '#0039A4', '--line': '#0039A4', '--ink': '#0039A4', '--fd': HAND, '--fh': HAND, '--fb': HAND, '--tt': 'none', '--dlh': '1', '--dw': '700', '--fill-blue': '#ffffff', '--on-blue': '#0039A4', '--body-on': 'transparent', '--body-c': 'transparent', '--greek': 'linear-gradient(transparent 44%,#0039A4 44%,#0039A4 54%,transparent 54%)', '--fill-cyan': '#ffffff', '--btn-bg': '#ffffff', '--btn-fg': '#0039A4', '--fig-bg': '#ffffff', '--xbox': X, '--img-op': '0', '--rough': 'none', '--rad': '255px 15px 225px 15px/15px 225px 15px 255px', '--wob': '1', '--grid': 'linear-gradient(rgba(0,57,164,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(0,57,164,.12) 1px,transparent 1px)', '--grid-size': '24px 24px', '--pop': '0', '--num': '#0039A4', '--fill-black': '#ffffff', '--on-black': '#0039A4', '--fsa': '0.5' },
    { '--desk': '#ffffff', '--frame-line': '#000000', '--line': '#000000', '--ink': '#000000', '--fd': SANS, '--fh': SANS, '--fb': SANS, '--tt': 'none', '--dlh': '1.02', '--dw': '700', '--fill-blue': '#e9ebef', '--on-blue': '#000000', '--body-on': '#000000', '--body-c': '#000000', '--greek': 'none', '--fill-cyan': '#e9ebef', '--btn-bg': '#ffffff', '--btn-fg': '#000000', '--fig-bg': '#f4f5f7', '--xbox': X, '--img-op': '0', '--rough': 'none', '--rad': '0', '--wob': '0', '--grid': 'none', '--grid-size': 'auto', '--pop': '0', '--num': '#000000', '--fill-black': '#e9ebef', '--on-black': '#000000', '--fsa': 'none' },
    { '--desk': '#e9ebef', '--frame-line': 'transparent', '--line': '#000000', '--ink': '#000000', '--fd': BLOCK, '--fh': DISP, '--fb': SANS, '--tt': 'uppercase', '--dlh': '.88', '--dw': '400', '--fill-blue': '#0039A4', '--on-blue': '#ffffff', '--body-on': '#ffffff', '--body-c': '#000000', '--greek': 'none', '--fill-cyan': '#0BFFFF', '--btn-bg': '#000000', '--btn-fg': '#ffffff', '--fig-bg': '#f4f5f7', '--xbox': 'none', '--img-op': '1', '--rough': 'none', '--rad': '0', '--wob': '0', '--grid': 'repeating-linear-gradient(90deg,rgba(11,255,255,.2) 0,rgba(11,255,255,.2) 6.3%,transparent 6.3%,transparent 8.333%)', '--grid-size': 'auto', '--pop': '0', '--num': '#0BFFFF', '--fill-black': '#000000', '--on-black': '#ffffff', '--fsa': 'none' }
  ];
  V[3] = Object.assign({}, V[2], { '--grid': 'none', '--pop': '1' });
  const VNAMES = ['Sketch', 'Wireframe', 'Draft', 'Final'], TILT = [-1.4, 1, -0.8, 1.6];
  const NOTES = {
    hero: [['Art director', 'Get the idea down first. Boxes and scribbles are fine.'], ['Art director', 'Structure works. Headline first, image second.'], ['Photo', 'Need a real class photo here. Faces, hands, work on the table.'], ['Art director', 'Approved. Headline reads from across the room.']],
    programs: [['Copy', 'Three programs. One line each for now.'], ['Type', 'Tabs need a clear active state.'], ['Art director', 'Thick bar under the active tab. Keep the button black.'], ['Copy', 'Approved. Copy is final.']],
    pipeline: [['Art director', 'Four steps, drawn four ways. Show the growth.'], ['Type', 'Numbers should be the loudest thing on each card.'], ['Motion', 'Final card gets the cyan shadow. The others stay flat.'], ['Art director', 'Approved. This is the heart of the site.']],
    vote: [['Copy', 'Ask students one question. Keep it quick.'], ['Dev', 'Choice and name, then submit. The wheel updates after.'], ['Art director', 'Mint for your pick, cyan for the rest.'], ['Dev', 'Approved. Results animate in.']],
    partners: [['Art director', 'Logo wall. Partner names until the files arrive.'], ['Photo', 'Even cells. Logos centered, same visual weight.'], ['Photo', 'Collect one-color logos from every partner.'], ['Art director', 'Waiting on logo files.']],
    cta: [['Copy', 'End on an ask.'], ['Type', 'One headline, one button. Nothing else competes.'], ['Art director', 'Full cyan panel. Loudest block on the page.'], ['Art director', 'Approved.']],
    about: [['Copy', 'Who teaches here? Say it plainly.'], ['Type', 'Giant title, short intro beside it.'], ['Type', 'HardBlock at full size. Let it fill the width.'], ['Art director', 'Approved.']],
    mentors: [['Photo', 'Four portraits. Same crop.'], ['Type', 'Name first, then discipline tags.'], ['Photo', 'Shoot portraits on one background. Duotone in blue.'], ['Art director', 'Waiting on portraits and names.']],
    mentor: [['Copy', 'Short form. Four fields.'], ['Dev', 'Labels above fields. Big tap targets.'], ['Art director', 'Mint confirmation after submit.'], ['Dev', 'Approved. Form tested.']],
    report: [['Art director', 'Cover on the left, download on the right.'], ['Copy', 'Say what is inside in one sentence.'], ['Photo', 'Need the real report cover.'], ['Art director', 'Waiting on the PDF.']],
    give: [['Copy', 'Lead with: classes are free.'], ['Type', 'Same title scale as About.'], ['Photo', 'Photo of a mentor working with a student.'], ['Art director', 'Approved.']],
    ways: [['Art director', 'Four cards, four asks.'], ['Type', 'Number, title, line, button. Same order on every card.'], ['Art director', 'Blue panel to echo the pipeline.'], ['Copy', 'Approved. Each button says what it does.']],
    gallery: [['Photo', 'Three photos from class.'], ['Photo', 'Same ratio, even gaps.'], ['Photo', 'Pick three that show work in progress.'], ['Photo', 'Waiting on final selects.']],
    footer: [['Copy', 'Links, legal line, contact.'], ['Dev', 'Three link columns matching the nav.'], ['Copy', 'Need EIN, email and phone.'], ['Copy', 'Waiting on legal text and contact details.']]
  };
  const ROLE_BG = { 'Art director': '#5EFFB6', Type: '#0BFFFF', Motion: '#0BFFFF', Photo: '#ffffff', Copy: '#ffffff', Dev: '#ffffff' };
  const NOTE_ROT = [2, -1.5, 1.2, -2.2, 1.8, -1];
  let noteN = 0;
  const vnote = key => { if (!S.notes) return ''; const [who, text] = NOTES[key][S.hist]; return `<aside class="vnote" data-note aria-label="Art team note" style="background:${ROLE_BG[who]};--r:${NOTE_ROT[noteN++ % 6]}deg"><b>${who}</b><span>${text}</span></aside>`; };
  const vfig = (label, t = 0, style = '', key) => `<figure class="vfig" style="--t:${t};${style}">${slot(label, key)}<i></i><i></i><i></i><i></i></figure>`;
  const hgo = (page, hash) => `data-act="hgo" data-page="${page}"${hash ? ` data-hash="${hash}"` : ''}`;

  const histHome = v => {
    const brand = [['#000000', 'Black'], ['#0039A4', 'Blue'], ['#0BFFFF', 'Cyan'], ['#5EFFB6', 'Mint'], ['#FFFFFF', 'White']];
    const pal = v === 0 ? brand.map(() => ['#ffffff', '?']) : v === 1 ? ['#000000', '#6b7280', '#b9bec8', '#e9ebef', '#ffffff'].map(b => [b, '']) : brand.map(([b, n]) => [b, n + ' ' + b]);
    const t = TABS[S.tab], vc = voteCalc(), rows = vc.rows, total = vc.total, lead = vc.lead;
    return `
    <section class="vf col" data-frame>${vnote('hero')}
      <div style="display:flex;flex-direction:column;gap:14px">
        ${S.notes ? `<span class="vspec"><span>${['Headline: hand lettered for now. Three lines max.', 'H1 / placeholder sans / bold', 'H1 / HardBlock / caps / 0.88 leading', 'H1 / HardBlock / caps / 0.88 leading / approved'][v]}</span></span>` : ''}
        <h1 class="vd xl">Build your creative future</h1>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:40px clamp(32px,5cqw,72px);align-items:flex-end">
        <div style="flex:1 1 280px;max-width:420px;display:flex;flex-direction:column;gap:24px;align-items:flex-start">
          <p class="vlead">Creation Culture pairs young artists with working designers, from a first class to a first internship.</p>
          <div style="display:flex;gap:16px 24px;flex-wrap:wrap;align-items:center">
            <button type="button" class="vbtn" ${hgo('give')}>Give Back</button>
            <a href="#" ${hgo('home', 'pipeline')} style="font-family:var(--fh);font-size:17px;color:var(--ink);padding:12px 0">See the pipeline</a>
          </div>
        </div>
        <div class="vhero-art"><div aria-hidden="true"></div><div aria-hidden="true"></div>${vfig('Image from class', -1, 'aspect-ratio:16/10', 'home-hero')}</div>
      </div>
      ${S.notes ? `<div class="vpal"><span>${['Palette: not chosen yet.', 'Palette: greys only until the layout is signed off.', 'Palette: brand colors applied.', 'Palette: approved.'][v]}</span><div>${pal.map(([b, l]) => `<span><i style="background:${b}"></i><span>${l}</span></span>`).join('')}</div></div>` : ''}
    </section>

    <section class="vf col" data-frame>${vnote('programs')}
      <h2 class="vd">Programs</h2>
      <div class="vtabs" role="tablist" aria-label="Programs">${TABS.map((tb, i) => `<button type="button" role="tab" aria-selected="${i === S.tab}" data-act="tab" data-i="${i}"><small>${two(i)}</small><span>${tb.title}</span></button>`).join('')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:24px 56px;align-items:flex-end"><p class="vbody" style="flex:1 1 360px;max-width:56ch;font-size:19px">${t.body}</p><a href="${mailto(t.cta)}" class="vbtn" style="flex:none">${t.cta}</a></div>
      <div class="vgrid">${TAB_IMGS.map((l, j) => vfig(l, TILT[j], '', `prog-${S.tab}-${j}`)).join('')}</div>
    </section>

    <section class="vf col blue" id="pipeline" data-frame>${vnote('pipeline')}
      <div class="head-row"><h2 class="vd" style="flex:1 1 420px">From first class to first job</h2><p class="vbody on" style="flex:0 1 380px">Four steps, each one opening the next. Students can join at the start or step in where their experience fits.</p></div>
      <div class="vpipe">${PIPE.map((p, i) => `
        <article class="vcard" data-v="${i}">
          <div class="vcard-top"><span>Version ${i + 1}: ${VNAMES[i]}</span><button type="button" data-act="ver" data-v="${i}">${v === i ? 'Site is at this version' : 'View the site at this version'}</button></div>
          <div class="vcard-in"><div><span class="vnum">${two(i)}</span><h3 class="vh3">${p.title}</h3><p style="font-size:18px;line-height:1.45;text-wrap:pretty">${p.body}</p></div>${vfig(p.img, 0, '', 'pipe-' + i)}</div>
          ${p.cta ? `<a href="${mailto('Apply: ' + p.title)}" class="vbtn c" style="align-self:flex-start">Apply to this program</a>` : ''}
        </article>`).join('')}
      </div>
    </section>

    <section class="vf two top" data-frame>${vnote('vote')}
      <div style="display:flex;flex-direction:column;gap:16px"><h2 class="vh2">What class should we teach next?</h2><p style="font-size:18px;max-width:40ch">${total ? 'Here is how students have answered so far. Voting is open on the current version.' : 'No votes yet. Voting is open on the current version.'}</p></div>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${rows.map((r, i) => `<div class="vopt" style="--t:${TILT[i] * 0.5};--p:${r.frac}"><span class="bar"></span><span class="lbl">${r.label}</span><span class="pct">${total ? r.pct + '%' : ''}</span></div>`).join('')}
        ${lead ? `<p style="margin-top:4px;font-size:16px">${lead.pct}% of voters want ${lead.label}. ${total} ${total === 1 ? 'vote' : 'votes'} so far.</p>` : ''}
      </div>
    </section>

    <section class="vf col" data-frame>${vnote('partners')}
      <div style="display:flex;flex-direction:column;gap:16px;max-width:640px"><h2 class="vh2">Partners, Schools, &amp; Internships</h2><p class="vbody">The studios, schools and companies that host our interns, open their doors for site visits and fund our classes.</p></div>
      <div class="vlogos">${PARTNERS.map(([n, sub]) => `<div class="vlogo"><b>${n}</b>${sub ? `<span>${sub}</span>` : ''}</div>`).join('')}</div>
    </section>

    <section class="vf two cyan" data-frame>${vnote('cta')}
      <div style="display:flex;flex-direction:column;gap:20px;align-items:flex-start">
        <h2 class="vd">Become a partner</h2>
        <p class="vlead" style="max-width:30ch">Sponsor a program, host an intern, or bring your studio into the classroom.</p>
        <p class="vbody" style="max-width:46ch">Every partnership is built around what your team can offer. Tell us a little about yours and we'll set up a call.</p>
        <a href="${mailto()}" class="vbtn flat" style="margin-top:8px;font-size:18px;padding:16px 40px">Contact Us</a>
      </div>
      ${vfig('Image from class', 1.2, 'background-color:#fff', 'home-cta')}
    </section>`;
  };
  const histAbout = () => `
    <section class="vf" data-frame style="display:flex;flex-wrap:wrap;gap:24px 56px;align-items:flex-end">${vnote('about')}
      <h1 class="vd" style="flex:1 1 360px;font-size:clamp(60px,10cqw,156px)">About Us</h1>
      <p class="vlead" style="flex:0 1 400px">Our mentors are working designers, animators and makers. They teach the classes, review the work and open doors to the industry.</p>
    </section>
    <section class="vf vgrid" data-frame style="gap:40px clamp(16px,2cqw,24px)">${vnote('mentors')}
      ${MENTORS.map((m, i) => `<article class="vtilt" style="--t:${TILT[i % 4]};display:flex;flex-direction:column;gap:16px">${vfig('Portrait of ' + m.name, 0, 'aspect-ratio:4/5', 'mentor-' + i)}<h3 class="vh3" style="font-size:26px">${m.name}</h3><div style="display:flex;flex-wrap:wrap;gap:8px">${[m.role, m.work].map(t => `<span class="vtag">${t}</span>`).join('')}</div></article>`).join('')}
    </section>
    <section class="vf two top" id="mentor" data-frame>${vnote('mentor')}
      <div style="display:flex;flex-direction:column;gap:22px">
        <h2 class="vd">Become a mentor</h2>
        <p class="vbody" style="max-width:48ch">Teach a class, run a portfolio review or create a design challenge. Tell us what you do and we'll find the right fit.</p>
        ${S.mentorSent ? `<div class="vthanks" role="status"><span style="font-family:var(--fh);font-size:26px">Thanks, we got it.</span><span style="font-size:17px">Someone from the team will reach out within a week.</span></div>` : `
        <form class="vform" id="mentorForm">
          <label>Name<input name="name" required placeholder="First and last name"></label>
          <label>Email<input name="email" type="email" required placeholder="you@studio.com"></label>
          <label>Design discipline<select name="discipline">${DISCIPLINES.map(d => `<option>${d}</option>`).join('')}</select></label>
          <label>Reason for wanting to be a mentor<textarea name="reason" rows="4" placeholder="A few sentences is plenty"></textarea></label>
          <button type="submit" class="vbtn" style="align-self:flex-start;margin-top:8px;font-size:18px;padding:14px 56px">Submit</button>
        </form>`}
      </div>
      ${vfig('Image from class', 1, 'aspect-ratio:4/5', 'about-mentor')}
    </section>
    <section class="vf two" data-frame style="grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))">${vnote('report')}
      ${vfig('Report cover', -1.4, 'aspect-ratio:3/4;max-width:340px;width:100%')}
      <div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
        <span style="font-size:16px">2026 / PDF</span>
        <h2 class="vh2" style="font-size:clamp(28px,2.8cqw,40px);line-height:1.12">A year of classes, challenges and first internships.</h2>
        <p class="vbody">Where the money went, what students made, and who made it possible.</p>
        <a href="${mailto('Annual report request')}" class="vbtn" style="margin-top:8px">Request the report</a>
      </div>
    </section>`;
  const histGive = () => `
    <section class="vf two" data-frame>${vnote('give')}
      <div style="display:flex;flex-direction:column;gap:24px;align-items:flex-start">
        <h1 class="vd" style="font-size:clamp(60px,9cqw,148px)">Give Back</h1>
        <p class="vlead" style="max-width:30ch">Classes are free for every student. Your time, your studio and your support keep them that way.</p>
        <a href="#" ${hgo('give', 'ways')} class="vbtn">Ways to give</a>
      </div>
      ${vfig('Image from class', 1.2, '', 'give-hero')}
    </section>
    <section class="vf col blue" id="ways" data-frame>${vnote('ways')}
      <h2 class="vd">Four ways to help</h2>
      <div class="vgrid">${WAYS.map((w, i) => { const [t, b] = w; return `<article class="vway" style="--t:${TILT[i % 4]}"><span class="n">${two(i)}</span><h3 class="vh3" style="font-size:26px">${t}</h3><p class="vbody on" style="flex:1;font-size:17px">${b}</p>${wayLink(w, 'vbtn c vsm', true)}</article>`; }).join('')}</div>
    </section>
`;
  const hist = () => {
    noteN = 0; const v = S.hist;
    return `<div class="vh${S.notes ? ' notes' : ''}" id="vh"><div class="vh-main"><div class="vh-col" id="vhcol"><div class="vh-pen" id="vhpen" aria-hidden="true"></div>
      ${S.page === 'home' ? histHome(v) : S.page === 'about' ? histAbout() : histGive()}
      <footer class="vf col black" data-frame style="gap:clamp(40px,5cqw,64px)">${vnote('footer')}
        <div class="vfoot-cols">
          <div><span class="vd" style="font-size:clamp(36px,3.6cqw,52px);line-height:.9">Creation Culture</span><span style="font-family:var(--fh);font-size:18px">mentorship studio</span></div>
          ${[['Program Pipeline', [['Intro Class', 'home', 'pipeline'], ['Accelerator', 'home', 'pipeline'], ['Design Challenges', 'home', 'pipeline'], ['Student Pipeline', 'home', 'pipeline']]], ['Our Team', [['Our Mentors', 'about'], ['Become a Mentor', 'about', 'mentor']]], FOOT[2]].map(([t, links]) => `<div><span style="font-family:var(--fh);font-size:22px">${t}</span><div class="links">${links.map(([l, p, h]) => `<button type="button" ${hgo(p, h)}>${l}</button>`).join('')}</div></div>`).join('')}
        </div>
        <div class="vfoot-base"><div><span>Creation Culture is a 501(c)(3) nonprofit organization. Contributions are tax-deductible to the extent allowed by law. Washington State nonprofit corporation. EIN 41-3289250</span><span>© ${new Date().getFullYear()} Creation Culture. Photos © Denny Nguyen</span></div><div><a href="${mailto()}">${CONTACT_EMAIL}</a><span>${SOCIAL.map(([l, u]) => `<a href="${u}" ${ext}>${l}</a>`).join(' · ')}</span></div></div>
      </footer>
    </div></div></div>`;
  };
  function applyVersion() {
    const root = $('#vh'); if (!root) return;
    Object.entries(V[S.hist]).forEach(([k, val]) => root.style.setProperty(k, val));
    // Pipeline cards keep their own version whatever the site is set to; their copy always stays readable.
    $$('[data-v]', root).forEach(el => { if (el.tagName !== 'ARTICLE') return; Object.entries(V[+el.dataset.v]).forEach(([k, val]) => el.style.setProperty(k, val)); el.style.setProperty('--greek', 'none'); });
  }

  // ---------- Panel, nav, toolbar ----------
  function renderPanel() {
    const fk = document.activeElement && panel.contains(document.activeElement) ? document.activeElement.dataset.fk : null;
    const tabs = `<div class="ptabs" role="tablist" aria-label="Panel">${[['layers', 'Layers'], ['versions', 'Versions']].map(([k, l]) => `<button type="button" role="tab" aria-selected="${S.panel === k}" data-act="panel" data-k="${k}" data-fk="pt-${k}">${l}</button>`).join('')}</div>`;
    let body;
    if (S.panel === 'layers') {
      const rows = TREE[S.page].filter(([, , depth]) => !depth || S.kidsOpen).map(([id, label, depth]) => {
        const hidden = !!S.hidden[id], kids = id === 'pipeline', stage = depth ? +id.slice(1) : 0;
        return `<div class="row${S.layer === id && S.hist == null ? ' on' : ''}${hidden ? ' off' : ''}" data-row="${id}">
          ${kids ? `<button type="button" class="row-kids" data-act="kids" data-fk="kids" aria-expanded="${S.kidsOpen}" aria-label="Show or hide the four steps"><span class="chev${S.kidsOpen ? '' : ' shut'}">${I.chev}</span></button>` : ''}
          <button type="button" class="row-main${depth ? ' kid' : kids ? ' parent' : ''}" ${go(S.page, id)} data-fk="row-${id}">${depth ? I.part : I.frame}<span class="row-label">${label}</span>${depth ? `<svg class="tick${stage <= S.unlocked ? ' on' : ''}" data-stage="${stage}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I.tick}</svg>` : ''}</button>
          <button type="button" class="row-eye" data-act="eye" data-id="${id}" data-fk="eye-${id}" aria-pressed="${hidden}" aria-label="${hidden ? 'Show' : 'Hide'} ${label}" title="${hidden ? 'Show' : 'Hide'} ${label}">${hidden ? I.eyeOff : I.eye}</button>
        </div>`;
      }).join('');
      body = `<div class="pgroup">
          <button type="button" class="phead" data-act="pages" data-fk="pages" aria-expanded="${S.pagesOpen}"><span class="chev${S.pagesOpen ? '' : ' shut'}">${I.chev}</span><span style="flex:1">Pages</span><span class="n">3</span></button>
          ${S.pagesOpen ? PAGES.map(([k, l, hint]) => `<div class="row${S.page === k ? ' on' : ''}"><button type="button" class="row-main" ${go(k)} data-fk="pg-${k}" title="${hint}" ${S.page === k ? 'aria-current="page"' : ''}>${I.page}<span class="row-label">${l}</span></button></div>`).join('') : ''}
        </div>
        <div class="pgroup grow"><span class="plabel">Layers</span>${rows}</div>
        ${S.page === 'home' ? '<p class="phint">Click a layer to jump to it. The eye hides or shows that section. A tick marks each program step you have read.</p>' : ''}`;
    } else {
      body = `<div class="pgroup grow"><span class="plabel">Version history</span>${VERSIONS.map(([i, l, step]) => `<button type="button" class="vrow" data-act="ver" data-v="${i}" data-fk="v-${i}" aria-pressed="${S.hist === i}"><span class="vdot"></span><span class="vtxt"><b>${l}</b><span>${step}</span></span></button>`).join('')}</div>
        <div class="pfoot"><button type="button" class="pf-cyan" data-act="replay" data-fk="replay">Replay history</button><button type="button" class="pf-line" data-act="notes" data-fk="notes" aria-pressed="${S.notes}">Art team notes: ${S.notes ? 'on' : 'off'}</button></div>`;
    }
    panel.innerHTML = tabs + body;
    if (fk) { const el = $(`[data-fk="${fk}"]`, panel); if (el) el.focus({ preventScroll: true }); }
  }
  function renderChrome() {
    $('#crumb').textContent = PAGES.find(p => p[0] === S.page)[1];
    document.title = `${PAGES.find(p => p[0] === S.page)[1]} — Creation Culture`;
    const vb = $('#verBtn'), on = S.hist != null;
    vb.classList.toggle('on', on); vb.setAttribute('aria-pressed', S.panel === 'versions' || on);
    $('#bigBtn').textContent = S.big ? 'A−' : 'A+'; $('#bigBtn').setAttribute('aria-pressed', S.big);
    main.classList.toggle('big', S.big);
    document.body.classList.toggle('hist', on); document.body.dataset.ver = on ? S.hist : '';
    $('#mnav').innerHTML = PAGES.map(([k, l]) => `<button type="button" ${go(k)} ${S.page === k ? 'aria-current="page"' : ''}>${l}</button>`).join('');
    document.body.classList.toggle('side-open', S.side); $('#sideBtn').setAttribute('aria-pressed', S.side); $('#sideCount').textContent = sideAt().length;
    const mv = $('#mver'); mv.hidden = !on;
    mv.innerHTML = VERSIONS.map(([i, l]) => `<button type="button" data-act="ver" data-v="${i}" aria-pressed="${S.hist === i}">${l}</button>`).join('');
  }
  function renderTools() {
    const pen = S.tool === 'pen', n = (ink[S.page] || []).length;
    $('#tools').innerHTML = `
      <button type="button" class="tool ${pen ? 'plain' : 'sel-white'}" data-act="tool" data-k="move" aria-pressed="${!pen}" aria-label="Browse the site" title="Browse">${I.cursor}</button>
      <button type="button" class="tool ${pen ? 'sel-cyan' : 'plain'}" data-act="tool" data-k="pen" aria-pressed="${pen}" aria-label="${pen ? 'Drawing. Press Escape to stop' : 'Draw on this page'}" title="${pen ? 'Drawing. Press Esc to stop' : 'Draw on this page'}">${I.pen}${pen ? '<span>Press Esc to stop</span>' : ''}</button>
      ${pen ? `<div class="tool-group" role="group" aria-label="Pen color">${INK.map(([name, hex], i) => `<button type="button" class="swatch-btn" data-act="ink" data-i="${i}" aria-pressed="${S.inkC === i}" aria-label="${name}" title="${name}" style="background:${hex}"></button>`).join('')}</div>` : ''}
      ${n ? `<div class="tool-group tight"><button type="button" class="tool plain" data-act="undo" aria-label="Undo last line" title="Undo">${I.undo}</button><button type="button" class="tool plain" data-act="clear" aria-label="Erase all drawing on this page" title="Erase all">${I.trash}</button></div>` : ''}`;
    $('#ink').classList.toggle('on', pen);
    $('#inkStatus').textContent = pen ? 'Pen tool on. Links are paused while you draw. Press Escape to go back to browsing.' : '';
  }

  // ---------- Notes panel ----------
  const money = n => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  function noteCard(n) {
    const has = DONATION.raised != null && DONATION.goal > 0;
    return `<div class="note-wrap"><span class="flabel">${n.label || SIDE_KIND[n.kind]}</span><article class="note ${n.cls || ''}" style="background:${n.tint}">
      ${n.stat ? `<div class="note-stat"><b data-count="${n.stat[0]}">${n.stat[0]}</b><span>${n.stat[1]}</span></div>` : ''}${n.title ? `<h3>${n.title}</h3>` : ''}${n.quote ? `<blockquote>“${n.quote}”</blockquote>` : ''}${n.body ? `<p>${n.body}</p>` : ''}${n.by ? `<span class="note-by">${n.by}</span>` : ''}
      ${n.meter ? `<div class="meter"><div class="meter-track"><i data-fill="${has ? Math.min(1, DONATION.raised / DONATION.goal) : 0}"></i></div><span>${has ? `${money(DONATION.raised)} raised of ${money(DONATION.goal)}` : '[Amount raised] of [goal]'}</span></div>` : ''}
      ${n.reel ? `<div class="reel-wrap"><div class="reel" id="reel-${n.id}" tabindex="0" role="group" aria-label="${n.title}">${n.reel.map((c, ri) => `<figure><div class="reel-fig">${slot('Clip or photo', 'reel-' + ri)}</div><figcaption>${c}</figcaption></figure>`).join('')}</div>
        <div class="reel-nav"><button type="button" data-act="reel" data-id="${n.id}" data-d="-1" aria-label="Previous highlight">${I.left}</button><button type="button" data-act="reel" data-id="${n.id}" data-d="1" aria-label="Next highlight">${I.right}</button></div></div>` : ''}
      ${n.cta || n.on || n.href ? `<div class="note-foot">${n.href ? `<a class="btn btn-primary note-btn" href="${n.href[1]}" ${ext}>${n.href[0]}</a>` : ''}${n.cta ? `<button type="button" class="btn btn-primary note-btn" ${go(n.cta[1], n.cta[2])}>${n.cta[0]}</button>` : ''}${n.on ? `<button type="button" class="note-on" ${go(n.on[0], n.on[1])}>On: ${n.on[2]}</button>` : ''}</div>` : ''}
    </article></div>`;
  }
  // The notes column follows the version being viewed: early versions have fewer notes and no photos.
  const sideAt = () => (S.hist == null || S.hist === 3 ? SIDE : S.hist === 2 ? SIDE.filter(n => ['reel', 'impact', 'goal', 'mentor'].includes(n.id)) : SIDE.filter(n => ['reel', 'goal'].includes(n.id))).filter(n => !SIDE_SKIP[S.page].includes(n.id));
  function renderSide(focusFilter) {
    const list = sideAt().filter(n => S.sideFilter === 'all' || n.kind === S.sideFilter);
    side.innerHTML = `<div class="side-grip" role="separator" aria-orientation="vertical" tabindex="0" aria-label="Resize notes. Arrow keys resize, Home resets" aria-valuemin="${SIDE_MIN}" aria-valuemax="${sideMax()}" aria-valuenow="${S.sideW}" title="Drag to resize the notes"></div><div class="side-head" title="Drag to resize the notes"><h2>Notes</h2><span class="n">${sideAt().length}</span><button type="button" class="side-x" data-act="side" aria-label="Close notes" title="Close notes">${I.x}</button></div>
      <div class="side-filter" role="group" aria-label="Show">${[['all', 'All'], ['ask', 'Asks'], ['highlight', 'Highlights'], ['comment', 'Voices']].map(([k, l]) => `<button type="button" data-act="sfilter" data-k="${k}" aria-pressed="${S.sideFilter === k}">${l}</button>`).join('')}</div>
      <div class="side-list">${list.map(noteCard).join('') || '<p class="side-empty">Nothing here yet.</p>'}</div>`;
    if (focusFilter) { const b = $('.side-filter [aria-pressed=true]', side); if (b) b.focus({ preventScroll: true }); }
    animateSide(!!focusFilter);
  }
  let sideSeen = false;
  function animateSide(quick) {
    const fills = $$('.meter-track i', side);
    if (!ready || !S.side) return;
    if (motionOK() && quick) $('.side-list', side).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'cubic-bezier(0.23,1,0.32,1)' });
    else if (motionOK()) $$('.note-wrap', side).forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 250, delay: Math.min(i, 5) * 40, easing: 'cubic-bezier(0.23,1,0.32,1)', fill: 'backwards' }));
    if (motionOK() && !sideSeen) $$('[data-count]', side).forEach(el => { const n = +el.dataset.count, t0 = performance.now(); const tick = now => { const u = Math.min(1, (now - t0) / 500); el.textContent = Math.round(n * (1 - Math.pow(1 - u, 3))); if (u < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    if ($('[data-count]', side)) sideSeen = true;
    if (quick) { fills.forEach(f => { f.style.transition = 'none'; f.style.transform = `scaleX(${f.dataset.fill})`; }); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => fills.forEach(f => { f.style.transform = `scaleX(${f.dataset.fill})`; })));
  }

  // Resizing: dragging the grip or the Notes bar widens the column and scales its contents; the canvas gives up the room.
  // Moving the pointer back over the page returns the notes to their base width so the page is the main thing again.
  const SIDE_MIN = 312, canvasEl = main.parentElement;
  function sideMax() { return Math.max(SIDE_MIN, Math.min(900, innerWidth - (isNarrow() ? 0 : 272) - 380)); }
  function setSideW(w) {
    S.sideW = Math.round(Math.max(SIDE_MIN, Math.min(sideMax(), w)));
    side.style.setProperty('--side-w', S.sideW + 'px'); side.style.setProperty('--sz', (S.sideW / SIDE_MIN).toFixed(3));
    const g = $('.side-grip', side); if (g) g.setAttribute('aria-valuenow', S.sideW);
  }
  let drag = null, backT = 0;
  side.addEventListener('pointerdown', e => {
    if (innerWidth < DOCK || e.button) return;
    const t = e.target.closest('.side-grip, .side-head'); if (!t || e.target.closest('button')) return;
    e.preventDefault(); drag = { x: e.clientX, w: S.sideW, id: e.pointerId, t };
    try { t.setPointerCapture(e.pointerId); } catch (x) {}
    document.body.classList.add('side-drag');
  });
  side.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; setSideW(drag.w + (drag.x - e.clientX)); syncRuler(); });
  const dragEnd = e => { if (!drag || (e.pointerId != null && e.pointerId !== drag.id)) return; drag = null; document.body.classList.remove('side-drag'); afterLayout(); };
  side.addEventListener('pointerup', dragEnd); side.addEventListener('pointercancel', dragEnd);
  side.addEventListener('keydown', e => {
    if (!e.target.classList.contains('side-grip')) return;
    const d = { ArrowLeft: 32, ArrowRight: -32 }[e.key];
    if (d || e.key === 'Home') { e.preventDefault(); document.body.classList.add('side-keys'); setSideW(d ? S.sideW + d : SIDE_MIN); syncRuler(); requestAnimationFrame(() => document.body.classList.remove('side-keys')); }
  });
  canvasEl.addEventListener('pointerenter', () => { clearTimeout(backT); if (drag || S.sideW <= SIDE_MIN) return; backT = setTimeout(() => { if (!drag) setSideW(SIDE_MIN); }, 140); });
  canvasEl.addEventListener('pointerleave', () => clearTimeout(backT));
  side.addEventListener('transitionend', e => { if (e.target === side && e.propertyName === 'flex-basis') afterLayout(); });
  addEventListener('resize', () => { if (S.sideW > sideMax()) setSideW(S.sideW); });

  function toggleSide(open) { S.side = open; renderChrome(); if (open) animateSide(); }

  // ---------- Main render ----------
  function renderMain() {
    main.innerHTML = S.hist != null ? hist() : live();
    if (S.hist != null) applyVersion();
    pieCur = voteCalc().rows.map(r => r.frac); updateVote(false);
    applyHidden(); afterLayout(); renderInk(); observe();
  }
  function applyHidden() { $$('[data-layer]', main).forEach(el => { el.hidden = !!S.hidden[el.dataset.layer]; }); }
  // The top ruler carries on across the notes column; this keeps its ticks in step with the canvas ruler.
  // It also lines the top of the notes column up with the top of the first artboard on the page.
  function syncRuler() {
    side.style.setProperty('--rx', (20 - main.parentElement.clientWidth) + 'px');
    const first = $$('.board, .vf', main).find(el => el.offsetHeight > 0);
    if (first) side.style.setProperty('--side-top', Math.round(first.getBoundingClientRect().top - main.getBoundingClientRect().top) + 'px');
  }
  function afterLayout() { syncRuler(); layoutDecor(); clearTimeout(buildT); buildT = setTimeout(() => { layoutDecor(); buildPen(); }, 80); }

  // Scroll reveals: each block fades up once as it enters the viewport; blocks arriving together are staggered.
  const io = new IntersectionObserver(entries => {
    let n = 0;
    entries.forEach(e => {
      if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
      if (el.classList.contains('rv-words')) { el.classList.add('in'); return; }
      el.style.transitionDelay = Math.min(n++, 5) * 40 + 'ms'; el.classList.add('in');
      el.addEventListener('transitionend', function done(ev) { if (ev.target !== el || ev.propertyName !== 'transform') return; el.removeEventListener('transitionend', done); el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; });
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  function observe() {
    const els = $$('.rv:not(.in),.rv-words:not(.in)', main);
    if (!html.classList.contains('motion')) return;
    if (ready) els.forEach(el => io.observe(el));
  }

  // Brand shapes on the open grid: two per gap between sections, straddling the gap so none is hidden or clipped.
  // Larger text is a 1.2x zoom on the canvas. Positions measured on screen are divided by it before being used inside the canvas.
  const Z = () => (S.big ? 1.2 : 1);
  function layoutDecor() {
    const col = $('#col'); if (!col) return;
    const z = Z(), cr = col.getBoundingClientRect(), W = cr.width / z, els = $$('[data-decor]', col);
    const kids = Array.from(col.children).filter(el => /^(SECTION|FOOTER)$/.test(el.tagName) && !el.hidden).map(el => el.getBoundingClientRect()).filter(r => r.height > 0);
    const ends = []; for (let i = 1; i < kids.length; i++) ends.push((kids[i - 1].bottom - cr.top) / z);
    const xs = [0.07, 0.72, 0.3, 0.86, 0.14, 0.6, 0.4, 0.8, 0.04, 0.66, 0.24, 0.9, 0.1, 0.56];
    els.forEach((el, j) => {
      const end = ends[Math.floor(j / 2)];
      if (end == null) { el.style.opacity = 0; el.style.top = el.style.left = '0px'; return; }
      const w = parseFloat(getComputedStyle(el).width) || 80, h = w * (+el.dataset.ar || 1);
      el.style.top = Math.round(end - h * (j % 2 ? 0.62 : 0.52)) + 'px';
      el.style.left = Math.round(Math.min(W - w * 0.8, Math.max(-w * 0.2, W * xs[j % xs.length]))) + 'px';
      el.style.opacity = 1;
    });
  }

  // ---------- Pen paths ----------
  const NS = 'http://www.w3.org/2000/svg';
  const E = (n, a, parent) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (parent) parent.appendChild(e); return e; };
  function buildPen() { if (S.hist != null) buildHistPen(); else buildPipe(); }

  // Live site: one thin bezier per gap between pipeline steps, drawn by a pen tip as the page scrolls.
  function buildPipe() {
    if (pipe && pipe.raf) cancelAnimationFrame(pipe.raf); pipe = null;
    const host = $('#pipeSvg'); if (!host) return;
    const cont = host.parentElement, cards = $$('[data-card]', cont).filter(c => c.offsetHeight > 0), anim = motionOK(); host.innerHTML = '';
    const z = Z(), cr = cont.getBoundingClientRect(), segs = [];
    const svg = E('svg', { width: cr.width / z, height: cr.height / z, fill: 'none' }); svg.style.cssText = 'position:absolute;left:0;top:0;overflow:visible';
    for (let i = 1; i < cards.length; i++) {
      const a = cards[i - 1].getBoundingClientRect(), c = cards[i].getBoundingClientRect();
      const x1 = (a.left - cr.left) / z + 48, y1 = (a.bottom - cr.top) / z, x2 = (c.left - cr.left) / z + 48, y2 = (c.top - cr.top) / z, k = (y2 - y1) * 0.55;
      const p = E('path', { d: `M${x1} ${y1} C${x1} ${y1 + k} ${x2} ${y2 - k} ${x2} ${y2}`, stroke: '#0039A4', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, svg), len = p.getTotalLength();
      p.style.strokeDasharray = len + ' ' + (len + 80); p.style.strokeDashoffset = anim ? len : 0; if (anim) p.style.visibility = 'hidden';
      segs.push({ p, len, y1, y2, pts: [[x1, y1], [x2, y2]] });
    }
    const sq = pt => { const r = E('rect', { x: pt[0] - 6, y: pt[1] - 6, width: 12, height: 12, fill: '#ffffff', stroke: '#000000', 'stroke-width': 2 }, svg); if (anim) { r.style.opacity = 0; r.style.transition = 'opacity 200ms cubic-bezier(0.23,1,0.32,1)'; } return r; };
    segs.forEach(s => { s.a = sq(s.pts[0]); s.c = sq(s.pts[1]); });
    const tip = E('g', { stroke: '#000000', 'stroke-width': 1.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', fill: '#ffffff' }, svg);
    E('path', { d: 'm18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18z' }, tip);
    E('path', { d: 'M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z' }, tip);
    E('path', { d: 'm2.3 2.3 7.286 7.286' }, tip); E('circle', { cx: 11, cy: 11, r: 2 }, tip);
    tip.style.opacity = 0; tip.style.transition = 'opacity 200ms cubic-bezier(0.23,1,0.32,1)';
    host.appendChild(svg);
    if (anim) { pipe = { cont, segs, tip, cur: null, target: 0, raf: 0 }; updatePipe(); }
  }
  // Scroll sets a target; the drawing eases toward it, forward or backward.
  function updatePipe() {
    const P = pipe; if (!P || !P.cont.isConnected) return;
    P.target = (innerHeight * 0.6 - P.cont.getBoundingClientRect().top) / Z();
    if (P.cur === null) { P.cur = P.target; drawPipe(P.cur); return; }
    if (!P.raf) P.raf = requestAnimationFrame(stepPipe);
  }
  function stepPipe() {
    const P = pipe; if (!P) return; P.raf = 0;
    const diff = P.target - P.cur; P.cur = Math.abs(diff) < 0.5 ? P.target : P.cur + diff * 0.14;
    drawPipe(P.cur); if (P.cur !== P.target) P.raf = requestAnimationFrame(stepPipe);
  }
  function drawPipe(ty) {
    const P = pipe; let tipPt = null;
    P.segs.forEach(s => {
      let L = 0;
      if (ty >= s.y2) L = s.len;
      else if (ty > s.y1) { let lo = 0, hi = s.len; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (s.p.getPointAtLength(m).y < ty) lo = m; else hi = m; } L = lo; }
      s.p.style.strokeDashoffset = s.len - L; s.p.style.visibility = L > 0.5 ? 'visible' : 'hidden';
      s.a.style.opacity = ty >= s.y1 ? 1 : 0; s.c.style.opacity = L >= s.len - 0.5 ? 1 : 0;
      if (ty >= s.y1) tipPt = L < s.len - 0.5 ? s.p.getPointAtLength(L) : null;
    });
    if (tipPt) { P.tip.style.opacity = 1; P.tip.setAttribute('transform', `translate(${tipPt.x - 3} ${tipPt.y - 3}) scale(1.5)`); } else P.tip.style.opacity = 0;
  }
  // Version view: one bezier per gap between frames, with anchors and handles.
  function buildHistPen() {
    const host = $('#vhpen'), col = $('#vhcol'); hsegs = null; if (!host || !col) return;
    host.innerHTML = ''; if (isNarrow()) return;
    const z = Z(), cr = col.getBoundingClientRect(), W = cr.width / z, frames = $$('[data-frame]', col);
    const svg = E('svg', { width: W, height: cr.height / z, fill: 'none' }, host); svg.style.cssText = 'position:absolute;left:0;top:0;overflow:visible';
    hsegs = [];
    for (let i = 1; i < frames.length; i++) {
      const a = frames[i - 1].getBoundingClientRect(), b = frames[i].getBoundingClientRect(), s = i % 2 ? 1 : -1;
      const x1 = W * (0.5 - s * 0.16), y1 = (a.bottom - cr.top) / z, x2 = W * (0.5 + s * 0.16), y2 = (b.top - cr.top) / z, k = (y2 - y1) * 0.7, g = E('g', {}, svg);
      const h = [E('line', { x1, y1, x2: x1, y2: y1 + k * 0.6, stroke: '#0039A4', 'stroke-width': 1 }, g), E('circle', { cx: x1, cy: y1 + k * 0.6, r: 3.5, fill: '#fff', stroke: '#0039A4', 'stroke-width': 1.5 }, g),
        E('line', { x1: x2, y1: y2, x2, y2: y2 - k * 0.6, stroke: '#0039A4', 'stroke-width': 1 }, g), E('circle', { cx: x2, cy: y2 - k * 0.6, r: 3.5, fill: '#fff', stroke: '#0039A4', 'stroke-width': 1.5 }, g)];
      const path = E('path', { d: `M${x1} ${y1} C${x1} ${y1 + k} ${x2} ${y2 - k} ${x2} ${y2}`, stroke: '#0039A4', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
      const sq = (x, y) => E('rect', { x: x - 6, y: y - 6, width: 12, height: 12, fill: '#fff', stroke: '#0039A4', 'stroke-width': 2 }, g);
      const len = path.getTotalLength(); path.style.strokeDasharray = len;
      hsegs.push({ path, len, y1, y2, h, a: sq(x1, y1), b: sq(x2, y2) });
    }
    htip = E('path', { d: 'M0 0 L11 4 L4 11 Z', fill: '#000', stroke: '#fff', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, svg);
    updateHistPen();
  }
  function updateHistPen() {
    const col = $('#vhcol'); if (!col || !hsegs || !hsegs.length) return;
    const ty = (innerHeight * 0.72 - col.getBoundingClientRect().top) / Z(), anim = motionOK(); let tip = null;
    hsegs.forEach(s => {
      const p = anim ? Math.min(1, Math.max(0, (ty - s.y1) / (s.y2 - s.y1))) : 1;
      s.path.style.strokeDashoffset = s.len * (1 - p);
      s.a.style.opacity = p > 0 ? 1 : 0; s.b.style.opacity = p >= 1 ? 1 : 0;
      s.h[0].style.opacity = s.h[1].style.opacity = p > 0 ? 1 : 0; s.h[2].style.opacity = s.h[3].style.opacity = p >= 1 ? 1 : 0;
      if (p > 0 && p < 1) tip = s.path.getPointAtLength(s.len * p);
    });
    htip.style.opacity = tip ? 1 : 0; if (tip) htip.setAttribute('transform', `translate(${tip.x} ${tip.y})`);
  }

  // ---------- Scroll: layer highlight, step ticks, pen path ----------
  function onScroll() {
    if (S.hist != null) { updateHistPen(); return; }
    updatePipe();
    const probe = innerHeight * 0.4; let layer = null;
    // A jump from the panel holds its target until the scroll settles, so the highlight does not run through every row on the way.
    if (!(jumpUntil && Date.now() < jumpUntil)) {
      $$('[data-layer]', main).forEach(el => { const r = el.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) layer = el.dataset.layer; });
      // Between two pipeline steps, stay on the step just passed instead of flipping back to the parent row.
      if (layer === 'pipeline') $$('.step', main).forEach(el => { if (!el.hidden && el.getBoundingClientRect().top <= probe) layer = el.dataset.layer; });
    }
    let unlocked = S.unlocked;
    $$('[data-card]', main).forEach((el, i) => { if (el.offsetHeight && el.getBoundingClientRect().top < innerHeight * 0.75) unlocked = Math.max(unlocked, i + 1); });
    if (layer && layer !== S.layer) { S.layer = layer; markLayer(); }
    if (unlocked !== S.unlocked) { S.unlocked = unlocked; $$('.tick', panel).forEach(t => t.classList.toggle('on', +t.dataset.stage <= unlocked)); }
  }
  function markLayer() { $$('[data-row]', panel).forEach(r => r.classList.toggle('on', r.dataset.row === S.layer && S.hist == null)); const on = $('[data-row].on', panel); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', behavior: 'auto' }); }
  let sraf = 0;
  addEventListener('scroll', () => { if (sraf) return; sraf = requestAnimationFrame(() => { sraf = 0; onScroll(); }); }, { passive: true, capture: true });
  addEventListener('scrollend', () => { jumpUntil = 0; });

  // ---------- Navigation ----------
  function navigate(page, layer) {
    const changed = page !== S.page;
    jumpUntil = Date.now() + 1400;
    if (S.hist != null) { S.page = page; syncHash(); renderChrome(); renderPanel(); renderSide(); renderMain(); scrollTo({ top: 0, behavior: 'instant' }); return; }
    S.page = page; S.layer = layer || (changed ? FIRST[page] : S.layer);
    if (changed) { syncHash(); renderChrome(); renderPanel(); renderSide(); renderMain(); renderTools(); }
    else markLayer();
    const el = layer && $(`[data-layer="${layer}"]`, main);
    if (el && el.hidden) { S.hidden[layer] = false; applyHidden(); renderPanel(); afterLayout(); }
    const top = el ? el.getBoundingClientRect().top + scrollY - 76 : 0;
    scrollTo({ top, behavior: changed || !motionOK() ? 'instant' : 'smooth' });
    if (changed) { markLayer(); const h = $('h1', main); if (h) { h.tabIndex = -1; } }
  }
  function syncHash() { const h = HASH[S.page]; if (location.hash.slice(1) !== h) { try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) { location.hash = h; } } }
  addEventListener('hashchange', () => { const p = pageFromHash(); if (p !== S.page) navigate(p); });

  // Version control: swap the live site for the same site at an earlier version, wiped in with a View Transition.
  function setHist(v, keep) {
    if (!keep) clearTimeout(playT);
    const curV = S.hist; if (v === curV) return;
    const swap = () => { const toggled = (curV == null) !== (v == null); S.hist = v; renderChrome(); renderPanel(); renderSide(); renderMain(); if (toggled) scrollTo({ top: 0, behavior: 'instant' }); };
    if (!document.startViewTransition || !motionOK()) { swap(); return; }
    const rank = x => (x == null ? 4 : x);
    html.dataset.vdir = rank(v) > rank(curV) ? 'fwd' : 'back'; html.dataset.vt = '1';
    const id = ++vtId, done = () => { if (vtId === id) delete html.dataset.vt; animateNotes(); };
    try { document.startViewTransition(swap).finished.then(done, done); } catch (e) { done(); swap(); }
  }
  function animateNotes() { if (!motionOK()) return; $$('[data-note]', main).forEach((el, i) => { const r = `rotate(${el.style.getPropertyValue('--r')})`; el.animate([{ transform: r + ' scale(.92)', opacity: 0 }, { transform: r + ' scale(1)', opacity: 1 }], { duration: 200, delay: (i % 6) * 40, easing: 'cubic-bezier(0.23,1,0.32,1)', fill: 'backwards' }); }); }
  function replay() {
    clearTimeout(playT);
    if (!motionOK()) { setHist(3, true); return; }
    setHist(0, true);
    const step = i => { playT = setTimeout(() => { setHist(i, true); if (i < 3) step(i + 1); }, 900); };
    step(1);
  }

  // ---------- Small interactions ----------
  function selectTab(i, focus) {
    if (i === S.tab) return; S.tab = i;
    if (S.hist != null) { renderMain(); return; }
    $$('.tab', main).forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; if (focus && j === i) t.focus(); });
    const p = $('#tabpanel'); p.setAttribute('aria-labelledby', 'tab-' + i); p.innerHTML = tabPanel();
    if (motionOK() && !focus) {
      p.firstElementChild.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'cubic-bezier(0.23,1,0.32,1)' });
      $$('.fig', p).forEach((f, j) => f.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 250, delay: 40 + j * 40, easing: 'cubic-bezier(0.23,1,0.32,1)', fill: 'backwards' }));
    }
  }
  // Results wheel: one slice per class, eased from wherever it is to the new split each time a vote lands.
  let pieCur = VOTE.map(() => 0), pieRaf = 0;
  function drawPie(fr) {
    const el = $('#pie', main); if (!el) return;
    let acc = 0; const stops = fr.map((f, i) => { const a = acc * 100; acc += f; return `${VOTE_COLORS[i]} ${a.toFixed(2)}% ${(acc * 100).toFixed(2)}%`; });
    el.style.background = acc > 0.001 ? `conic-gradient(${stops.join(',')})` : '#ffffff';
  }
  function updateVote(animate) {
    const v = voteCalc(), el = $('#pie', main); if (!el) return;
    const to = v.rows.map(r => r.frac), from = pieCur.slice(), dur = animate && motionOK() ? 500 : 0, t0 = performance.now(), fromPct = animate ? parseInt($('#piePct', main).textContent, 10) || 0 : 0;
    $('#pieLead', main).textContent = v.lead ? v.lead.label : 'No votes yet';
    $('#pieKey', main).innerHTML = v.rows.map(r => `<li><i style="background:${r.color}"></i><span>${r.label}</span><b>${v.total ? r.pct + '%' : ''}</b></li>`).join('');
    cancelAnimationFrame(pieRaf);
    const step = now => {
      const u = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - u, 3);
      pieCur = to.map((x, i) => from[i] + (x - from[i]) * e); drawPie(pieCur);
      $('#piePct', main).textContent = v.lead ? Math.round(fromPct + (v.lead.pct - fromPct) * e) + '%' : '';
      if (u < 1) pieRaf = requestAnimationFrame(step);
    };
    step(t0);
    // bars and their percentages (only shown once this student has submitted)
    $$('#voteBox .bar', main).forEach(b => { const p = +b.dataset.p; if (animate) requestAnimationFrame(() => requestAnimationFrame(() => { b.style.transform = `scaleX(${p})`; })); else b.style.transform = `scaleX(${p})`; });
  }
  function submitVote(form) {
    const data = new FormData(form), name = String(data.get('name') || '').trim().slice(0, 40), k = data.get('k');
    if (!name || !VOTE.some(o => o[0] === k)) return;
    S.votes.push({ name, k, t: Date.now() }); store.set('cc-votes-v2', S.votes); S.voted = { name, k };
    if (VOTE_ENDPOINT) fetch(VOTE_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, choice: k }) }).catch(() => {});
    $('#voteBox', main).innerHTML = voteForm(); updateVote(true);
    const next = $('[data-act="vote-next"]', main); if (next) next.focus({ preventScroll: true });
  }
  function nextVoter() { S.voted = null; $('#voteBox', main).innerHTML = voteForm(); updateVote(false); const first = $('#voteBox input[type=radio]', main); if (first) first.focus({ preventScroll: true }); }
  async function submitMentor(form) {
    if (MENTOR_ENDPOINT) {
      const btn = $('[type=submit]', form); btn.disabled = true;
      try { const r = await fetch(MENTOR_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) }); if (!r.ok) throw 0; }
      catch (e) { btn.disabled = false; btn.textContent = 'Could not send. Try again'; return; }
    }
    S.mentorSent = true;
    if (S.hist != null) { renderMain(); return; }
    const host = $('#mentorSlot'); host.innerHTML = mentorForm();
    if (motionOK()) host.firstElementChild.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(0.23,1,0.32,1)' });
  }

  // ---------- Visitor sketches: strokes are stored per page in page coordinates and redrawn into one SVG ----------
  const inkHost = $('#ink');
  function drawStroke(s) {
    const p = s.p, g = E('g', {});
    let d = 'M' + p[0][0] + ' ' + p[0][1];
    for (let i = 1; i < p.length - 1; i++) d += ' Q' + p[i][0] + ' ' + p[i][1] + ' ' + (p[i][0] + p[i + 1][0]) / 2 + ' ' + (p[i][1] + p[i + 1][1]) / 2;
    const z = p[p.length - 1]; d += ' L' + z[0] + ' ' + (z[1] + (p.length < 2 ? 0.1 : 0));
    [[s.c === '#000000' ? '#ffffff' : '#000000', 11], [s.c, 6]].forEach(([c, w]) => E('path', { d, stroke: c, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g));
    if (p.length > 3) [p[0], z].forEach(q => E('rect', { x: q[0] - 5, y: q[1] - 5, width: 10, height: 10, fill: '#ffffff', stroke: '#000000', 'stroke-width': 2 }, g));
    inkSvg.appendChild(g); return g;
  }
  function renderInk() { inkHost.innerHTML = ''; inkSvg = E('svg', {}, inkHost); cur = null; (ink[S.page] || []).forEach(drawStroke); }
  const inkPt = e => { const r = inkHost.getBoundingClientRect(); return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)]; };
  inkHost.addEventListener('pointerdown', e => { if (S.tool !== 'pen' || e.button) return; try { inkHost.setPointerCapture(e.pointerId); } catch (x) {} cur = { c: INK[S.inkC][1] === '#FFFFFF' ? '#FFFFFF' : INK[S.inkC][1], p: [inkPt(e)] }; curG = drawStroke(cur); });
  inkHost.addEventListener('pointermove', e => { if (!cur) return; const q = inkPt(e), l = cur.p[cur.p.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1]) < 4) return; cur.p.push(q); curG.remove(); curG = drawStroke(cur); });
  const inkUp = () => { if (!cur) return; (ink[S.page] = ink[S.page] || []).push(cur); cur = null; store.set('cc-sketch-v1', ink); renderTools(); };
  inkHost.addEventListener('pointerup', inkUp); inkHost.addEventListener('pointercancel', inkUp);
  function inkEdit(all) { if (all) delete ink[S.page]; else (ink[S.page] || []).pop(); store.set('cc-sketch-v1', ink); renderInk(); renderTools(); }

  // ---------- Events ----------
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act, d = el.dataset;
    if (el.tagName === 'A') e.preventDefault();
    if (a === 'go') { if (S.side && innerWidth < DOCK && el.closest('#side')) toggleSide(false); navigate(d.page, d.layerTo); }
    else if (a === 'side') toggleSide(!S.side);
    else if (a === 'sfilter') { S.sideFilter = d.k; renderSide(true); }
    else if (a === 'reel') { const r = $('#reel-' + d.id); r.scrollBy({ left: +d.d * r.clientWidth * 0.86, behavior: motionOK() ? 'smooth' : 'auto' }); }
    else if (a === 'hgo') { const changed = d.page !== S.page; if (changed) { S.page = d.page; syncHash(); renderChrome(); renderPanel(); renderSide(); renderMain(); } const t = d.hash && document.getElementById(d.hash); scrollTo({ top: t ? t.getBoundingClientRect().top + scrollY - 72 : 0, behavior: changed || !motionOK() ? 'instant' : 'smooth' }); }
    else if (a === 'panel') { S.panel = d.k; renderPanel(); renderChrome(); }
    else if (a === 'pages') { S.pagesOpen = !S.pagesOpen; renderPanel(); }
    else if (a === 'kids') { S.kidsOpen = !S.kidsOpen; renderPanel(); }
    else if (a === 'eye') { S.hidden[d.id] = !S.hidden[d.id]; applyHidden(); renderPanel(); afterLayout(); }
    else if (a === 'ver') setHist(d.v === 'null' ? null : +d.v);
    else if (a === 'replay') replay();
    else if (a === 'notes') { S.notes = !S.notes; renderPanel(); if (S.hist != null) { renderMain(); animateNotes(); } }
    else if (a === 'versions') { if (isNarrow()) setHist(S.hist != null ? null : 3); else { S.panel = S.panel === 'versions' ? 'layers' : 'versions'; renderPanel(); renderChrome(); } }
    else if (a === 'big') { S.big = !S.big; renderChrome(); pipe = null; afterLayout(); requestAnimationFrame(() => { layoutDecor(); buildPen(); onScroll(); }); }
    else if (a === 'tab') selectTab(+d.i);
    else if (a === 'vote-next') nextVoter();
    else if (a === 'tool') { S.tool = d.k; renderTools(); }
    else if (a === 'ink') { S.inkC = +d.i; renderTools(); }
    else if (a === 'undo') inkEdit(false);
    else if (a === 'clear') inkEdit(true);
  });
  document.addEventListener('submit', e => { if (e.target.id === 'mentorForm') { e.preventDefault(); submitMentor(e.target); } else if (e.target.id === 'voteForm') { e.preventDefault(); submitVote(e.target); } });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && S.tool === 'pen') { S.tool = 'move'; renderTools(); }
    else if (e.key === 'Escape' && S.side && innerWidth < DOCK) { toggleSide(false); $('#sideBtn').focus(); }
    const tab = e.target.closest && e.target.closest('.tab');
    if (tab && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); selectTab((S.tab + (e.key === 'ArrowRight' ? 1 : 2)) % 3, true); }
  });
  let rz = 0, wasNarrow = isNarrow();
  new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { if (isNarrow() !== wasNarrow) { wasNarrow = isNarrow(); if (wasNarrow && S.tool === 'pen') { S.tool = 'move'; renderTools(); } } syncRuler(); layoutDecor(); buildPen(); }, 100); }).observe(main);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(afterLayout);
  [300, 1200, 3000].forEach(t => setTimeout(layoutDecor, t));

  // ---------- Intro ----------
  function start() { if (ready) return; ready = true; observe(); animateSide(); }
  function runIntro() {
    const el = $('#intro');
    let seen = false; try { seen = sessionStorage.getItem('cc-intro') === '1'; sessionStorage.setItem('cc-intro', '1'); } catch (e) {}
    if (!PLAY_INTRO || !motionOK() || seen) { el.style.display = 'none'; start(); return; }
    const cv = $('canvas', el), logo = $('img', el), ctx = cv.getContext('2d'), TAU = Math.PI * 2;
    const IN = 1300, HOLD = 700, OUT = 1000, cols = ['#0BFFFF', '#5EFFB6', '#0039A4', '#ffffff'];
    let W, H, R, D, t0 = performance.now(), raf = 0, cleared = false;
    const size = () => {
      const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      R = Math.max(72, Math.min(W, H) * 0.17); D = Math.hypot(W, H) / 2 + 40;
      logo.style.width = logo.style.maxHeight = Math.round(R * 1.15) + 'px';
    };
    const P = Array.from({ length: 150 }, (_, i) => ({ a: Math.random() * TAU, far: 0.55 + Math.random() * 0.6, turns: 1.4 + Math.random() * 1.4, c: cols[i % 4], w: 2 + Math.random() * 4, d: Math.random() * 0.25 }));
    const c01 = x => Math.min(1, Math.max(0, x)), eio = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), eo = t => 1 - Math.pow(1 - t, 3);
    const pos = (p, k, spin) => { const e = eio(c01(k)), r = p.far * D + (R - p.far * D) * e, a = p.a + p.turns * TAU * e + spin; return [W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r]; };
    const skip = () => { const t = performance.now() - t0; if (t < IN + HOLD) t0 -= IN + HOLD - t; };
    const end = () => { cancelAnimationFrame(raf); el.style.display = 'none'; html.style.overflow = ''; removeEventListener('resize', size); removeEventListener('keydown', skip); start(); };
    const frame = now => {
      const t = now - t0; if (t >= IN + HOLD + OUT) return end();
      const out = t > IN + HOLD, u = out ? (t - IN - HOLD) / OUT : 0, spin = t * 0.0006, hole = R + (D - R) * eio(u);
      if (out && u > 0.25) start();   // page content starts arriving while the ring opens
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, W, H);
      if (out) { ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(W / 2, H / 2, hole, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
      ctx.lineCap = 'round'; ctx.globalAlpha = out ? 1 - u : 1;
      P.forEach(p => {
        const k = out ? 1 - c01(u / (1 - p.d)) : c01((t / IN - p.d) / (1 - p.d));
        const a = pos(p, k, spin), b = pos(p, k + (out ? 0.05 : -0.05), spin);
        ctx.strokeStyle = p.c; ctx.lineWidth = p.w; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(a[0], a[1]); ctx.stroke();
      });
      const ring = out ? 1 - u : c01((t - IN * 0.7) / (IN * 0.3));
      if (ring > 0) { ctx.globalAlpha = ring; ctx.strokeStyle = '#0BFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(W / 2, H / 2, out ? hole : R, 0, TAU); ctx.stroke(); }
      const li = c01((t - IN * 0.8) / 260), lo = c01(u / 0.3);
      logo.style.opacity = out ? 1 - lo : li; logo.style.transform = `scale(${out ? 1 + 0.06 * eo(lo) : 0.92 + 0.08 * eo(li)})`;
      if (!cleared) { cleared = true; el.style.background = 'transparent'; }
      raf = requestAnimationFrame(frame);
    };
    size(); html.style.overflow = 'hidden';
    addEventListener('resize', size); addEventListener('keydown', skip); el.addEventListener('click', skip);
    raf = requestAnimationFrame(frame);
    setTimeout(() => { if (!ready) end(); }, IN + HOLD + OUT + 1500);   // safety: never leave the page covered
  }

  // ---------- Boot ----------
  if (motionOK()) html.classList.add('motion');
  renderChrome(); renderPanel(); renderSide(); renderMain(); renderTools(); runIntro();
}
