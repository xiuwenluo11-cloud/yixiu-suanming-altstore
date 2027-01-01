// Shared UI chrome builder for 一休算命
(function () {
  function wifiSvg() {
    return `
      <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
        <path d="M2.5 5.2C7.8 0.4 16.2 0.4 21.5 5.2" stroke="#E2BF72" stroke-width="2" stroke-linecap="round"/>
        <path d="M5.8 8.6C9.3 5.4 14.7 5.4 18.2 8.6" stroke="#E2BF72" stroke-width="2" stroke-linecap="round"/>
        <path d="M9.1 11.8C10.8 10.2 13.2 10.2 14.9 11.8" stroke="#E2BF72" stroke-width="2" stroke-linecap="round"/>
        <circle cx="12" cy="14.2" r="1.6" fill="#E2BF72"/>
      </svg>
    `;
  }

  function iconPath(id) {
    if (id === 'luopan') {
      // 8-point sculpted gold compass star
      return `
        <g filter="url(#iconBevel)">
          <circle cx="50" cy="50" r="24" fill="none" stroke="url(#goldIcon)" stroke-width="1.6" opacity="0.72"/>
          <polygon points="50,21 54.5,44 79,50 54.5,56 50,79 45.5,56 21,50 45.5,44" fill="url(#goldIcon)" stroke="#3B2410" stroke-width="1"/>
          <polygon points="50,31 52.8,47.2 69,50 52.8,52.8 50,69 47.2,52.8 31,50 47.2,47.2" fill="url(#goldBright)" opacity="0.85"/>
          <polygon points="33,33 47,45 50,50 45,47" fill="url(#goldIcon)"/>
          <polygon points="67,33 55,47 50,50 53,45" fill="url(#goldIcon)"/>
          <polygon points="67,67 53,55 50,50 55,53" fill="url(#goldIcon)"/>
          <polygon points="33,67 45,53 50,50 47,55" fill="url(#goldIcon)"/>
          <circle cx="50" cy="50" r="4.5" fill="url(#goldBright)" stroke="#3B2410" stroke-width="1"/>
          <circle cx="48.8" cy="48.8" r="1.4" fill="#FFF4D0"/>
        </g>
      `;
    }
    if (id === 'qiuqian') {
      // Embossed fortune jar with sticks fanned out
      return `
        <g filter="url(#iconBevel)">
          <!-- Sticks -->
          <g stroke="#2C1A0B" stroke-width="0.7">
            <rect x="33" y="25" width="3.2" height="22" rx="1.2" transform="rotate(-18 34.6 45)" fill="url(#goldBright)"/>
            <rect x="38.5" y="22" width="3.2" height="24" rx="1.2" transform="rotate(-10 40.1 45)" fill="url(#goldIcon)"/>
            <rect x="44" y="20" width="3.2" height="26" rx="1.2" transform="rotate(-3 45.6 45)" fill="url(#goldBright)"/>
            <rect x="50" y="20" width="3.2" height="26" rx="1.2" transform="rotate(4 51.6 45)" fill="url(#goldIcon)"/>
            <rect x="55.5" y="22" width="3.2" height="24" rx="1.2" transform="rotate(11 57.1 45)" fill="url(#goldBright)"/>
            <rect x="61" y="25" width="3.2" height="22" rx="1.2" transform="rotate(19 62.6 45)" fill="url(#goldIcon)"/>
          </g>
          <!-- Jar body -->
          <path d="M32 45 C32 42 68 42 68 45 L64 72 C64 76 36 76 36 72 Z" fill="url(#goldJar)" stroke="#2E1B0C" stroke-width="1.2"/>
          <!-- Top lip -->
          <ellipse cx="50" cy="44.5" rx="18.5" ry="3.8" fill="url(#goldBright)" stroke="#2E1B0C" stroke-width="1"/>
          <ellipse cx="50" cy="44.5" rx="14.5" ry="2.2" fill="#2A180B"/>
          <!-- Cloud emboss on jar -->
          <path d="M40 59 C40 55 45 54 47 56 C49 53 54 53 56 56 C59 55 61 57 60 60 C58 62 42 62 40 59 Z" fill="url(#goldBright)" opacity="0.72" stroke="#4D3316" stroke-width="0.7"/>
          <path d="M36.5 69.5 Q50 73.5 63.5 69.5" fill="none" stroke="#F4DFA8" stroke-width="1.2" opacity="0.8"/>
        </g>
      `;
    }
    if (id === 'guanxiang') {
      // Embossed 3D vintage camera
      return `
        <g filter="url(#iconBevel)">
          <!-- Top viewfinder hump -->
          <path d="M39 36 L42 30 H58 L61 36 Z" fill="url(#goldIcon)" stroke="#2B190A" stroke-width="1.2"/>
          <rect x="31" y="33" width="5.5" height="3" rx="1" fill="url(#goldBright)" stroke="#2B190A" stroke-width="0.8"/>
          <!-- Camera body -->
          <rect x="26" y="36" width="48" height="32" rx="5" fill="url(#goldJar)" stroke="#2B190A" stroke-width="1.3"/>
          <rect x="28.5" y="38.5" width="43" height="27" rx="3.2" fill="none" stroke="#F5E1A8" stroke-width="0.8" opacity="0.5"/>
          <!-- Lens outer ring -->
          <circle cx="50" cy="52" r="12.5" fill="url(#goldBright)" stroke="#2B190A" stroke-width="1.2"/>
          <circle cx="50" cy="52" r="9.2" fill="#2A1A0E" stroke="#C9A45C" stroke-width="1.1"/>
          <circle cx="50" cy="52" r="5.6" fill="url(#goldIcon)" opacity="0.88"/>
          <circle cx="50" cy="52" r="3.4" fill="#1E1208"/>
          <circle cx="47.8" cy="49.5" r="1.6" fill="#FFF3CF" opacity="0.85"/>
          <!-- Flash dot -->
          <circle cx="66.5" cy="42.5" r="2.2" fill="url(#goldBright)" stroke="#2B190A" stroke-width="0.7"/>
        </g>
      `;
    }
    // zhishiku: Embossed 3D open book
    return `
      <g filter="url(#iconBevel)">
        <!-- Outer cover -->
        <path d="M23 36 L49 39 L51 39 L77 36 L79 68 L50 72 L21 68 Z" fill="url(#goldJar)" stroke="#2A180A" stroke-width="1.2"/>
        <!-- Left page -->
        <path d="M26 34 C34 33 44 35 49.5 39.5 L49.5 67.5 C43 64 34 63 25 65 Z" fill="url(#goldBright)" stroke="#3B2410" stroke-width="1.1"/>
        <!-- Right page -->
        <path d="M74 34 C66 33 56 35 50.5 39.5 L50.5 67.5 C57 64 66 63 75 65 Z" fill="url(#goldIcon)" stroke="#3B2410" stroke-width="1.1"/>
        <!-- Spine crease -->
        <line x1="50" y1="39.5" x2="50" y2="68" stroke="#2B190A" stroke-width="1.6"/>
        <!-- Engraved text lines -->
        <g stroke="#5B3D1B" stroke-width="1" opacity="0.65" stroke-linecap="round">
          <path d="M30 42 Q38 41 45 43.5"/>
          <path d="M30 48 Q38 47 45 49.5"/>
          <path d="M30 54 Q38 53 45 55.5"/>
          <path d="M55 43.5 Q62 41 70 42"/>
          <path d="M55 49.5 Q62 47 70 48"/>
          <path d="M55 55.5 Q62 53 70 54"/>
        </g>
      </g>
    `;
  }

  function medallionSvg(id, isActive) {
    const uid = 'm_' + id;
    const faceStops = isActive
      ? `<stop offset="0%" stop-color="#C8402E"/>
         <stop offset="52%" stop-color="#9A261B"/>
         <stop offset="100%" stop-color="#56130D"/>`
      : `<stop offset="0%" stop-color="#4A3520"/>
         <stop offset="55%" stop-color="#2D1F12"/>
         <stop offset="100%" stop-color="#191009"/>`;

    // Subtle engraved dots & cloud ticks on the outer bronze bezel
    let rimMarks = '';
    for (let i = 0; i < 16; i++) {
      const a = (i * 22.5) * Math.PI / 180;
      const x1 = 50 + Math.cos(a) * 41.5;
      const y1 = 50 + Math.sin(a) * 41.5;
      const x2 = 50 + Math.cos(a) * 45.2;
      const y2 = 50 + Math.sin(a) * 45.2;
      rimMarks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#2B1B0D" stroke-width="1.3" opacity="0.55"/>`;
    }

    return `
      <svg width="64" height="64" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="${uid}_rim" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stop-color="#F6E0A4"/>
            <stop offset="28%" stop-color="#C8A054"/>
            <stop offset="68%" stop-color="#7B5B2D"/>
            <stop offset="100%" stop-color="#3E2A14"/>
          </linearGradient>
          <linearGradient id="${uid}_rimInner" x1="85%" y1="90%" x2="15%" y2="10%">
            <stop offset="0%" stop-color="#E5C274"/>
            <stop offset="50%" stop-color="#6A4D24"/>
            <stop offset="100%" stop-color="#24160A"/>
          </linearGradient>
          <radialGradient id="${uid}_face" cx="38%" cy="32%" r="68%">
            ${faceStops}
          </radialGradient>
          <linearGradient id="goldIcon" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stop-color="#F7E3A8"/>
            <stop offset="50%" stop-color="#CDA455"/>
            <stop offset="100%" stop-color="#7A5826"/>
          </linearGradient>
          <linearGradient id="goldBright" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stop-color="#FFF0C2"/>
            <stop offset="55%" stop-color="#DFB86B"/>
            <stop offset="100%" stop-color="#9A7135"/>
          </linearGradient>
          <linearGradient id="goldJar" x1="10%" y1="20%" x2="90%" y2="80%">
            <stop offset="0%" stop-color="#E8C67B"/>
            <stop offset="35%" stop-color="#B88E46"/>
            <stop offset="75%" stop-color="#6E4E22"/>
            <stop offset="100%" stop-color="#4A3214"/>
          </linearGradient>
          <filter id="iconBevel" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="1.2" dy="2" stdDeviation="1.6" flood-color="#000000" flood-opacity="0.72"/>
          </filter>
        </defs>
        <!-- Outer bronze coin rim -->
        <circle cx="50" cy="50" r="48" fill="url(#${uid}_rim)" stroke="#1E1309" stroke-width="1.5"/>
        <!-- Engraved bezel ring -->
        <circle cx="50" cy="50" r="43.5" fill="none" stroke="url(#${uid}_rimInner)" stroke-width="5.2"/>
        ${rimMarks}
        <!-- Inner bright lip -->
        <circle cx="50" cy="50" r="39.5" fill="none" stroke="#E9C77B" stroke-width="1.4" opacity="0.82"/>
        <!-- Recessed face -->
        <circle cx="50" cy="50" r="38" fill="url(#${uid}_face)"/>
        <!-- Subtle recessed inner shadow ring -->
        <circle cx="50" cy="50" r="36.8" fill="none" stroke="#000000" stroke-width="2.4" opacity="0.38"/>
        <!-- Inner hairline ornament -->
        <circle cx="50" cy="50" r="33.5" fill="none" stroke="#E5C072" stroke-width="0.9" stroke-dasharray="3 2.5" opacity="0.48"/>
        <!-- Embossed Icon -->
        ${iconPath(id)}
      </svg>
    `;
  }

  window.mountYixiuChrome = function ({ activeId, cornerSize = 'normal' }) {
    const screen = document.querySelector('.screen');
    if (!screen) return;

    // 1. Four bronze corner ornaments
    ['tl', 'tr', 'bl', 'br'].forEach(pos => {
      const img = document.createElement('img');
      img.src = 'assets/corner-tl.png';
      img.className = 'corner-orn ' + pos + (cornerSize === 'small' ? ' small' : '');
      screen.appendChild(img);
    });

    // 2. Top-right status bar
    const status = document.createElement('div');
    status.className = 'status-bar-right';
    status.innerHTML = `<div class="status-time">19:18</div>${wifiSvg()}`;
    screen.appendChild(status);

    // 3. Right navigation rail (4 bronze medallions)
    const items = [
      { id: 'luopan', label: '罗盘' },
      { id: 'qiuqian', label: '求签' },
      { id: 'guanxiang', label: '拍照观相' },
      { id: 'zhishiku', label: '知识库' },
    ];
    const rail = document.createElement('div');
    rail.className = 'nav-rail';
    rail.innerHTML = items.map(it => {
      const isActive = it.id === activeId;
      return `
        <div class="nav-item ${isActive ? 'active' : ''}">
          <div class="medallion-wrap">${medallionSvg(it.id, isActive)}</div>
          <div class="nav-label ${it.label.length > 2 ? 'long' : ''}">${it.label}</div>
        </div>
      `;
    }).join('');
    screen.appendChild(rail);
  };
})();
