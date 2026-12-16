const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'images', 'placeholders');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function createSvg(title, subtitle, graphicSvg, gradientColors) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stop-color="${gradientColors[0]}"/>
      <stop offset="100%" stop-color="${gradientColors[1]}"/>
    </radialGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f2ece3"/>
      <stop offset="50%" stop-color="#e7e0d3"/>
      <stop offset="100%" stop-color="#d4cbb8"/>
    </linearGradient>
    <linearGradient id="chrome" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="60%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
  </defs>
  
  <rect width="600" height="800" fill="url(#bgGrad)"/>
  <rect x="25" y="25" width="550" height="750" fill="none" stroke="rgba(212,175,55,0.25)" stroke-width="1"/>
  <rect x="35" y="35" width="530" height="730" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
  
  <path d="M25 50 L25 25 L50 25" stroke="url(#gold)" stroke-width="2" fill="none"/>
  <path d="M575 50 L575 25 L550 25" stroke="url(#gold)" stroke-width="2" fill="none"/>
  <path d="M25 750 L25 775 L50 775" stroke="url(#gold)" stroke-width="2" fill="none"/>
  <path d="M575 750 L575 775 L550 775" stroke="url(#gold)" stroke-width="2" fill="none"/>
  
  <g transform="translate(300, 360)">
    ${graphicSvg}
  </g>
  
  <text x="300" y="680" font-family="'Cinzel', serif, sans-serif" font-size="20" font-weight="bold" fill="url(#gold)" text-anchor="middle" letter-spacing="3">${title.toUpperCase()}</text>
  <text x="300" y="710" font-family="'Inter', sans-serif" font-size="12" fill="#94a3b8" text-anchor="middle" letter-spacing="2">${subtitle.toUpperCase()}</text>
  <text x="300" y="740" font-family="'Inter', sans-serif" font-size="10" fill="#475569" text-anchor="middle" letter-spacing="1">LAZER TATTOOS STUDIO ARCHIVE</text>
</svg>`;
}

const lion = createSvg('Apex Lion Portrait', 'Realism • 6.5 Hours', `
  <circle cx="0" cy="0" r="140" fill="none" stroke="rgba(212,175,55,0.2)" stroke-dasharray="4,4"/>
  <polygon points="0,-130 35,-60 110,-40 60,20 80,95 0,65 -80,95 -60,20 -110,-40 -35,-60" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.9"/>
  <path d="M-60,-40 C-30,-70 30,-70 60,-40 C40,-10 20,20 0,60 C-20,20 -40,-10 -60,-40 Z" fill="none" stroke="#ffffff" stroke-width="2.5"/>
  <circle cx="-25" cy="-20" r="6" fill="url(#gold)"/>
  <circle cx="25" cy="-20" r="6" fill="url(#gold)"/>
  <path d="M-15,15 L15,15 L0,30 Z" fill="url(#gold)"/>
  <path d="M-50,20 Q0,50 50,20" stroke="rgba(255,255,255,0.7)" stroke-width="1.5" fill="none"/>
`, ['#281e13', '#08080a']);

const mandala = createSvg('Sacred Mandala Cube', 'Geometric • 5 Hours', `
  <circle cx="0" cy="0" r="150" fill="none" stroke="url(#gold)" stroke-width="1.5" stroke-dasharray="2,6"/>
  <circle cx="0" cy="0" r="120" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1"/>
  <circle cx="0" cy="0" r="80" fill="none" stroke="url(#gold)" stroke-width="1.5"/>
  <polygon points="0,-120 104,60 -104,60" fill="none" stroke="url(#gold)" stroke-width="2"/>
  <polygon points="0,120 104,-60 -104,-60" fill="none" stroke="url(#gold)" stroke-width="2"/>
  <polygon points="0,-80 80,0 0,80 -80,0" fill="none" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="0" cy="0" r="12" fill="url(#gold)"/>
`, ['#142018', '#08080a']);

const botanical = createSvg('Botanical Flora Moon', 'Fine Line • 2.5 Hours', `
  <path d="M0,-120 A120,120 0 0,0 0,120 A100,100 0 0,1 0,-120" fill="none" stroke="url(#gold)" stroke-width="2"/>
  <path d="M-30,100 Q-10,0 40,-90" fill="none" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="40" cy="-90" r="15" fill="none" stroke="#ffffff" stroke-width="1.5"/>
  <circle cx="40" cy="-90" r="6" fill="url(#gold)"/>
`, ['#221319', '#08080a']);

const sculpture = createSvg('Classical Odyssey', 'Black & Grey • 7 Hours', `
  <ellipse cx="0" cy="0" rx="90" ry="130" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
  <path d="M-50,-100 C-30,-120 30,-120 50,-100 C70,-50 60,30 35,90 C15,120 -15,120 -35,90 C-60,30 -70,-50 -50,-100 Z" fill="none" stroke="url(#chrome)" stroke-width="2.5"/>
  <path d="M-15,10 Q0,25 15,10" stroke="url(#gold)" stroke-width="2" fill="none"/>
`, ['#191c24', '#08080a']);

const lettering = createSvg('Gothic Invictus', 'Lettering • 2 Hours', `
  <rect x="-140" y="-80" width="280" height="160" fill="none" stroke="rgba(212,175,55,0.2)" stroke-width="1"/>
  <text x="0" y="20" font-family="'Cinzel', serif, sans-serif" font-size="44" font-weight="bold" fill="url(#gold)" text-anchor="middle" letter-spacing="6">INVICTUS</text>
  <line x1="-120" y1="-40" x2="120" y2="-40" stroke="url(#gold)" stroke-width="1.5"/>
  <line x1="-120" y1="55" x2="120" y2="55" stroke="url(#gold)" stroke-width="1.5"/>
`, ['#181424', '#08080a']);

const compass = createSvg('Celestial Compass', 'Fine Line • 1.5 Hours', `
  <circle cx="0" cy="0" r="130" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
  <circle cx="0" cy="0" r="110" fill="none" stroke="url(#gold)" stroke-width="1.5"/>
  <polygon points="0,-100 15,0 0,-15 -15,0" fill="url(#gold)"/>
  <polygon points="0,100 15,0 0,15 -15,0" fill="url(#chrome)"/>
  <polygon points="100,0 0,15 15,0 0,-15" fill="url(#gold)"/>
  <polygon points="-100,0 0,15 -15,0 0,-15" fill="url(#chrome)"/>
`, ['#121d24', '#08080a']);

const dragon = createSvg('Ryu Mythic Dragon', 'Custom Concept • 12 Hours', `
  <path d="M-80,100 C-100,-20 60,-120 100,-30 C120,40 -20,60 20,110" fill="none" stroke="url(#gold)" stroke-width="3"/>
  <circle cx="95" cy="-35" r="5" fill="#e11d48"/>
  <polygon points="100,-45 130,-50 115,-30" fill="url(#gold)"/>
`, ['#251215', '#08080a']);

const raven = createSvg('Obsidian Raven', 'Black & Grey • 4.5 Hours', `
  <path d="M-90,40 C-60,-80 0,-110 80,-60 C60,-10 30,50 -20,110 C-40,90 -70,80 -90,40 Z" fill="none" stroke="url(#chrome)" stroke-width="2"/>
  <circle cx="20" cy="-60" r="4" fill="#ffffff"/>
`, ['#15161c', '#08080a']);

const wave = createSvg('Horizon Wave', 'Minimal • 1 Hour', `
  <line x1="-120" y1="0" x2="120" y2="0" stroke="rgba(212,175,55,0.4)" stroke-width="1.5"/>
  <circle cx="0" cy="-25" r="30" fill="none" stroke="url(#gold)" stroke-width="2"/>
  <path d="M-100,0 Q-50,-40 0,0 Q50,40 100,0" fill="none" stroke="#ffffff" stroke-width="2"/>
`, ['#12161f', '#08080a']);

fs.writeFileSync(path.join(dir, 'realism-lion.svg'), lion);
fs.writeFileSync(path.join(dir, 'geometric-mandala.svg'), mandala);
fs.writeFileSync(path.join(dir, 'fineline-botanical.svg'), botanical);
fs.writeFileSync(path.join(dir, 'blackgrey-sculpture.svg'), sculpture);
fs.writeFileSync(path.join(dir, 'lettering-gothic.svg'), lettering);
fs.writeFileSync(path.join(dir, 'fineline-compass.svg'), compass);
fs.writeFileSync(path.join(dir, 'custom-dragon.svg'), dragon);
fs.writeFileSync(path.join(dir, 'blackgrey-raven.svg'), raven);
fs.writeFileSync(path.join(dir, 'minimal-wave.svg'), wave);

console.log('Successfully generated all 9 placeholder SVGs');
