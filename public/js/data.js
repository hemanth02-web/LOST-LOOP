/* LostLoop: UI constants (icons and tints). Allowed values are enforced on the server;
   a test checks that these ids match server/constants.js. */
(function (w) {
  'use strict';
  var CATEGORIES = [
    { id: 'id',          label: 'ID & Cards',  icon: '🪪', tint: '#dbe7ff' },
    { id: 'books',       label: 'Books',       icon: '📚', tint: '#ffe9c7' },
    { id: 'bags',        label: 'Bags',        icon: '🎒', tint: '#ffd9d9' },
    { id: 'keys',        label: 'Keys',        icon: '🔑', tint: '#fff3b8' },
    { id: 'electronics', label: 'Electronics', icon: '🎧', tint: '#d8d4ff' },
    { id: 'clothing',    label: 'Clothing',    icon: '🧥', tint: '#d4f1e4' },
    { id: 'accessories', label: 'Accessories', icon: '⌚', tint: '#f9d9f0' },
    { id: 'wallets',     label: 'Wallets & Purses', icon: '👛', tint: '#f3e1d2' },
    { id: 'stationery',  label: 'Stationery',  icon: '✏️', tint: '#fde2cf' },
    { id: 'sports',      label: 'Sports Gear', icon: '⚽', tint: '#d6f0d0' },
    { id: 'documents',   label: 'Documents & Files', icon: '📄', tint: '#e2ecf5' },
    { id: 'lab',         label: 'Lab Gear',    icon: '🥼', tint: '#d5eef2' },
    { id: 'umbrellas',   label: 'Umbrellas',   icon: '☂️', tint: '#e6dcf7' },
    { id: 'other',       label: 'Other',       icon: '📦', tint: '#e3e8f0' }
  ];
  /* Buildings of the RV University Mysuru campus (official plan by YV Architects).
     x,y are positions on the schematic campus map (viewBox 0 0 1000 680). */
  var LOCATIONS = [
    { id: 'Administrative Block', short: 'Admin Block', x: 470, y: 585, icon: '🏛️' },
    { id: 'Auditorium', short: 'Auditorium', x: 605, y: 500, icon: '🎭' },
    { id: 'Sports Complex', short: 'Sports Complex', x: 440, y: 438, icon: '🏀' },
    { id: 'Stadium', short: 'Stadium', x: 385, y: 285, icon: '🏟️' },
    { id: 'South Café & Pavilion', short: 'South Café', x: 215, y: 425, icon: '☕' },
    { id: 'Library', short: 'Library', x: 605, y: 150, icon: '📚' },
    { id: 'North Café', short: 'North Café', x: 700, y: 92, icon: '☕' },
    { id: 'School of Engineering', short: 'Engineering', x: 770, y: 238, icon: '⚙️' },
    { id: 'School of Pure & Applied Sciences', short: 'Pure & Applied Sci.', x: 655, y: 345, icon: '🔬' },
    { id: 'School of Business', short: 'Business', x: 505, y: 78, icon: '💼' },
    { id: 'School of Management', short: 'Management', x: 590, y: 52, icon: '📊' },
    { id: 'School of Allied Health Sciences', short: 'Allied Health', x: 815, y: 95, icon: '🩺' },
    { id: 'School of Pharmacy', short: 'Pharmacy', x: 920, y: 190, icon: '💊' },
    { id: "Boys' Hostel", short: "Boys' Hostel", x: 235, y: 128, icon: '🛏️' },
    { id: "Girls' Hostel", short: "Girls' Hostel", x: 415, y: 88, icon: '🛏️' },
    { id: 'Faculty Housing', short: 'Faculty Housing', x: 92, y: 330, icon: '🏠' },
    { id: 'Guest House', short: 'Guest House', x: 835, y: 590, icon: '🏨' },
    { id: 'Post Office', short: 'Post Office', x: 735, y: 480, icon: '📮' },
    { id: 'Main Gate & Parking', short: 'Main Gate & Parking', x: 640, y: 600, icon: '🚌' }
  ];

  /* Schematic plan of the RV University Mysuru campus, traced from the official campus render
     (YV Architects). Building positions are approximate and not to scale. */
  var CAMPUS_SVG =
    '<defs>' +
      '<pattern id="lgrass" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#dcefd2"/><circle cx="6" cy="7" r="1.3" fill="#c8e4bb"/><circle cx="17" cy="17" r="1.3" fill="#c8e4bb"/></pattern>' +
      '<pattern id="lfuture" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#e8f1df"/><line x1="0" y1="0" x2="0" y2="10" stroke="#cfdcc2" stroke-width="3"/></pattern>' +
      '<filter id="lshadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="2" dy="3" stdDeviation="2.5" flood-color="#0b1530" flood-opacity=".22"/></filter>' +
    '</defs>' +
    '<rect width="1000" height="680" rx="18" fill="url(#lgrass)"/>' +
    /* future expansion areas */
    '<path d="M30 500 L320 505 L345 660 L30 660 Z" fill="url(#lfuture)" stroke="#a9c49a" stroke-width="2" stroke-dasharray="7 6"/>' +
    '<text x="170" y="590" text-anchor="middle" font-size="13" font-weight="700" fill="#6f8f62">FUTURE EXPANSION</text>' +
    '<path d="M905 545 L990 545 L990 665 L905 665 Z" fill="url(#lfuture)" stroke="#a9c49a" stroke-width="2" stroke-dasharray="7 6"/>' +
    '<text x="947" y="610" text-anchor="middle" font-size="11" font-weight="700" fill="#6f8f62">FUTURE</text><text x="947" y="624" text-anchor="middle" font-size="11" font-weight="700" fill="#6f8f62">EXPANSION</text>' +
    /* trees */
    [[60,140],[110,190],[40,230],[130,470],[890,330],[930,380],[960,300],[860,400],[300,470],[540,410],[760,400],[820,350],[360,150],[700,160],[880,90],[960,90],[60,60],[120,40]].map(function (t) { return '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="13" fill="#a9d39a"/><circle cx="' + (t[0] + 4) + '" cy="' + (t[1] - 4) + '" r="7" fill="#bfe0b1"/>'; }).join('') +
    /* roads */
    '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M690 700 L1010 470" stroke="#b9b4a6" stroke-width="34"/><path d="M690 700 L1010 470" stroke="#f4f1e8" stroke-width="2" stroke-dasharray="14 12"/>' +
      '<g stroke="#e6e1d4" stroke-width="20">' +
        '<ellipse cx="400" cy="335" rx="262" ry="192"/>' +
        '<path d="M662 330 L700 330 L700 305"/><path d="M560 170 L560 150 M560 210 L560 175"/><path d="M640 600 C600 590 540 540 470 525"/>' +
        '<path d="M640 600 L690 625 L745 662"/><path d="M150 330 L120 330"/><path d="M400 143 L400 120"/>' +
      '</g>' +
    '</g>' +
    /* entrance plaza */
    '<circle cx="640" cy="598" r="30" fill="#e8e3d6" stroke="#d6d0c0" stroke-width="2"/><line x1="640" y1="598" x2="640" y2="572" stroke="#7a7a7a" stroke-width="2"/><path d="M640 572 L656 577 L640 582 Z" fill="#f58b2a"/>' +
    '<g filter="url(#lshadow)">' +
      /* faculty housing */
      '<rect x="55" y="270" width="74" height="120" rx="6" fill="#ececee" stroke="#c9c9cf"/><rect x="67" y="282" width="50" height="96" rx="3" fill="#f7f7f8"/>' +
      /* boys hostel */
      '<rect x="150" y="70" width="52" height="118" rx="5" fill="#e3956f"/><rect x="208" y="58" width="52" height="124" rx="5" fill="#e3956f"/><rect x="266" y="68" width="52" height="112" rx="5" fill="#e3956f"/>' +
      '<rect x="158" y="78" width="36" height="102" rx="3" fill="#f2c2a8"/><rect x="216" y="66" width="36" height="108" rx="3" fill="#f2c2a8"/><rect x="274" y="76" width="36" height="96" rx="3" fill="#f2c2a8"/>' +
      /* girls hostel */
      '<rect x="355" y="42" width="120" height="88" rx="6" fill="#e3956f"/><rect x="365" y="52" width="100" height="68" rx="3" fill="#f2c2a8"/>' +
      /* business, management, library */
      '<rect x="478" y="48" width="58" height="58" rx="6" fill="#f3f1ec" stroke="#cfc8b8"/>' +
      '<rect x="558" y="22" width="66" height="54" rx="6" fill="#f3f1ec" stroke="#cfc8b8"/>' +
      '<rect x="566" y="118" width="80" height="62" rx="8" fill="#eef3f7" stroke="#b8c6d3"/><rect x="578" y="128" width="56" height="10" rx="3" fill="#9fc1dd"/>' +
      /* overhead tank + north cafe */
      '<circle cx="700" cy="92" r="28" fill="#a4563c"/><circle cx="700" cy="92" r="20" fill="#f3e8e0"/><circle cx="700" cy="92" r="11" fill="#a4563c"/>' +
      /* allied health, pharmacy, engineering */
      '<rect x="768" y="60" width="98" height="66" rx="6" fill="#f3f1ec" stroke="#cfc8b8"/>' +
      '<rect x="882" y="145" width="80" height="92" rx="6" fill="#f3f1ec" stroke="#cfc8b8"/>' +
      '<rect x="690" y="178" width="172" height="122" rx="8" fill="#f3f1ec" stroke="#cfc8b8"/><rect x="740" y="210" width="70" height="56" rx="4" fill="#dcefd2"/>' +
      /* pure & applied sciences (curved block) */
      '<path d="M600 318 Q640 300 690 330 L712 372 Q665 392 620 372 Z" fill="#f3f1ec" stroke="#cfc8b8"/>' +
      /* stadium */
      '<ellipse cx="385" cy="285" rx="150" ry="88" fill="#d98a72"/><ellipse cx="385" cy="285" rx="124" ry="66" fill="#79c36f"/>' +
      '<rect x="310" y="250" width="150" height="70" fill="none" stroke="#e9f6e4" stroke-width="2"/><line x1="385" y1="250" x2="385" y2="320" stroke="#e9f6e4" stroke-width="2"/><circle cx="385" cy="285" r="12" fill="none" stroke="#e9f6e4" stroke-width="2"/>' +
      /* south cafe + pavilion */
      '<rect x="183" y="402" width="64" height="44" rx="8" fill="#f6e3c3" stroke="#d9bf95"/>' +
      /* sports complex */
      '<rect x="382" y="400" width="118" height="78" rx="6" fill="#4b4f57"/><rect x="392" y="410" width="98" height="58" rx="4" fill="#5d626b"/>' +
      /* auditorium */
      '<circle cx="605" cy="500" r="60" fill="#6b5a4e"/><circle cx="605" cy="500" r="44" fill="#7c6a5d"/><circle cx="605" cy="500" r="20" fill="#8b796b"/>' +
      /* post office */
      '<rect x="708" y="458" width="56" height="40" rx="6" fill="#f3f1ec" stroke="#cfc8b8"/>' +
      /* administrative block */
      '<rect x="420" y="548" width="102" height="74" rx="6" fill="#dcd0bb" stroke="#bfae92"/><rect x="434" y="560" width="74" height="50" rx="3" fill="#e9e0cf"/>' +
      /* bus parking */
      '<g fill="#f2c94c" stroke="#d4a72c">' + [0, 1, 2, 3, 4].map(function (i) { return '<rect x="' + (520 + i * 14) + '" y="630" width="10" height="24" rx="2"/>'; }).join('') + '</g>' +
      /* guest house */
      '<rect x="800" y="560" width="76" height="54" rx="8" fill="#f3f1ec" stroke="#cfc8b8"/><ellipse cx="838" cy="635" rx="26" ry="12" fill="#9fd3e6"/>' +
    '</g>' +
    /* north arrow + note */
    '<g transform="translate(958 40)"><circle r="20" fill="#fff" stroke="#cfc8b8"/><path d="M0 -14 L7 6 L0 2 L-7 6 Z" fill="#0b1530"/><text y="16" text-anchor="middle" font-size="9" font-weight="700" fill="#0b1530">N</text></g>' +
    '<text x="20" y="672" font-size="11" fill="#5a6a88">Schematic based on the official RV University Mysuru campus plan (YV Architects). Approximate, not to scale.</text>';

  var ROLES = ['Student', 'Faculty', 'Staff'];
  var THEME = 'lostloop.theme';
  var Prefs = {
    getTheme: function () { try { return localStorage.getItem(THEME); } catch (e) { return null; } },
    setTheme: function (t) { try { localStorage.setItem(THEME, t); } catch (e) { /* ignore */ } }
  };
  w.LL = { CATEGORIES: CATEGORIES, LOCATIONS: LOCATIONS, CAMPUS_SVG: CAMPUS_SVG, ROLES: ROLES, Prefs: Prefs };
})(window);
