/* 티토 아이콘, 올빼미 로고·마스코트, 그래픽 (Figma 03 페이지와 같은 도형) */
(function () {
  const ICONS = {
    'chevron-left': '<path d="M15 18l-6-6 6-6"/>', 'chevron-right': '<path d="M9 18l6-6-6-6"/>', 'chevron-down': '<path d="M6 9l6 6 6-6"/>', 'chevron-up': '<path d="M18 15l-6-6-6 6"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>', check: '<path d="M20 6L9 17l-5-5"/>',
    home: '<path d="M3.5 10.5L12 3.5l8.5 7V20a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M16 3v4M8 3v4M3.5 10.5h17"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21v-.5a6.5 6.5 0 0 1 6.5-6.5h2a6.5 6.5 0 0 1 6.5 6.5v.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20.5v-.5a5.5 5.5 0 0 1 5.5-5.5h2a5.5 5.5 0 0 1 5.5 5.5v.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.6a5.5 5.5 0 0 1 3 4.9v1"/>',
    bell: '<path d="M18 8.5a6 6 0 0 0-12 0c0 6.5-2.5 8.5-2.5 8.5h17S18 15 18 8.5z"/><path d="M13.7 20.5a2 2 0 0 1-3.4 0"/>',
    'map-pin': '<path d="M19.5 10c0 5.8-7.5 11.5-7.5 11.5S4.5 15.8 4.5 10a7.5 7.5 0 0 1 15 0z"/><circle cx="12" cy="10" r="2.8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
    'star-fill': '<path fill="currentColor" d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5l-4.5-4.5"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7.5l8.5 6 8.5-6"/>',
    lock: '<rect x="4" y="10.5" width="16" height="10.5" rx="2.5"/><path d="M8 10.5v-3a4 4 0 0 1 8 0v3"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    upload: '<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    shield: '<path d="M12 21.5s7.5-3.5 7.5-9.5V5.5L12 2.5l-7.5 3V12c0 6 7.5 9.5 7.5 9.5z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    badge: '<path d="M12 2.8l2.3 1.7 2.9-.1.9 2.7 2.3 1.7-.9 2.7.9 2.7-2.3 1.7-.9 2.7-2.9-.1L12 21.2l-2.3-1.7-2.9.1-.9-2.7-2.3-1.7.9-2.7-.9-2.7 2.3-1.7.9-2.7 2.9.1z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    logout: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H4"/>',
    message: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5z"/>',
    link: '<path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.5 1.5"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.5-1.5"/>',
    edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4.5M12 8h.01"/>', alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V13M12 16.5h.01"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    building: '<path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
    shuffle: '<path d="M16 3.5h4.5V8M3.5 20.5l17-17M20.5 16v4.5H16M14.5 14.5l6 6M3.5 3.5l5 5"/>',
    share: '<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5L3.5 9M3.5 4v5h5M4 13a8 8 0 0 0 14.6 4.5l1.9-2.5M20.5 20v-5h-5"/>',
    ticket: '<path d="M3 8.5V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.5a2.5 2.5 0 0 0 0-5z"/><path d="M14 5v2M14 11v2M14 17v2"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
    kakao: '<path fill="currentColor" stroke="none" d="M12 3.5C7 3.5 3 6.7 3 10.6c0 2.5 1.7 4.7 4.2 6l-1 3.9c-.1.4.3.6.6.4l4.5-3h.7c5 0 9-3.2 9-7.3S17 3.5 12 3.5z"/>',
    image: '<rect x="3" y="3.5" width="18" height="17" rx="2.5"/><circle cx="8.5" cy="9" r="1.8"/><path d="M21 15.5l-5-5-9.5 10"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>'
  };
  const icon = (name, size, sw, cls) => `<svg class="ic ${cls || ''}" width="${size || 24}" height="${size || 24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  /* 올빼미: 몸 보라, 눈 흰 원, 노란 부리와 발. eyes: open | happy | up | sleep */
  const owl = (opt) => {
    const o = Object.assign({ eyes: 'open', body: '#6D4EFF', belly: '#8E75FF', patch: '#FFFFFF', pupil: '#1F1640', beak: '#FFC23D', size: 96 }, opt || {});
    let e = '';
    if (o.eyes === 'open') e = `<circle cx="45" cy="64" r="10.5" fill="${o.pupil}"/><circle cx="83" cy="64" r="10.5" fill="${o.pupil}"/><circle cx="48.5" cy="60" r="3.6" fill="#fff"/><circle cx="86.5" cy="60" r="3.6" fill="#fff"/>`;
    if (o.eyes === 'happy') e = `<path d="M36 66 Q45 56 54 66" stroke="${o.pupil}" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M74 66 Q83 56 92 66" stroke="${o.pupil}" stroke-width="5.5" stroke-linecap="round" fill="none"/>`;
    if (o.eyes === 'up') e = `<circle cx="47" cy="59" r="10" fill="${o.pupil}"/><circle cx="85" cy="59" r="10" fill="${o.pupil}"/><circle cx="50" cy="55.5" r="3.4" fill="#fff"/><circle cx="88" cy="55.5" r="3.4" fill="#fff"/>`;
    if (o.eyes === 'sleep') e = `<path d="M35 64 Q45 70 55 64" stroke="${o.pupil}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M73 64 Q83 70 93 64" stroke="${o.pupil}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    return `<svg class="owl" width="${o.size}" height="${o.size}" viewBox="0 0 128 128" fill="none" aria-hidden="true"><path d="M24 12 C 33 19, 44 26, 54 28.5 C 60 30, 68 30, 74 28.5 C 84 26, 95 19, 104 12 C 112 27, 117 44, 117 64 C 117 96, 93 119, 64 119 C 35 119, 11 96, 11 64 C 11 44, 16 27, 24 12 Z" fill="${o.body}"/><ellipse cx="64" cy="101" rx="27" ry="15" fill="${o.belly}"/><circle cx="45" cy="64" r="19.5" fill="${o.patch}"/><circle cx="83" cy="64" r="19.5" fill="${o.patch}"/>${e}<path d="M58.5 78 L69.5 78 L64 87 Z" fill="${o.beak}" stroke="${o.beak}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="54" cy="119.5" rx="6.5" ry="3.2" fill="${o.beak}"/><ellipse cx="74" cy="119.5" rx="6.5" ry="3.2" fill="${o.beak}"/></svg>`;
  };
  const logo = (cls) => `<span class="logo ${cls || ''}">${owl({ size: 30 })}<span class="logo-word">티토</span></span>`;

  const MEMBERS = [['서', '김서윤', '생명과학 · KAIST', '#EDE7FF', '#5B3BF0'], ['도', '박도현', 'AI 반도체 · ETRI', '#E3F0FF', '#1B64DA'], ['하', '이하린', '환경공학 · 충남대', '#E2F6EC', '#0A8B60'], ['민', '정민재', '양자 센서 · KRISS', '#FFF1E0', '#C25E00']];
  /* 히어로: 342 × 236 기준 좌표 */
  const heroArt = () => `<div class="art art-hero" data-w="342" data-h="236"><div class="art-inner" style="width:342px;height:236px">
    <div class="ht-card" style="left:18px;top:20px;width:196px">
      <div class="ht-head"><i></i>B 테이블</div>
      ${MEMBERS.map((m) => `<div class="ht-row"><span class="ht-av" style="background:${m[3]};color:${m[4]}">${m[0]}</span><span><b>${m[1]}</b><em>${m[2]}</em></span></div>`).join('')}
    </div>
    <div class="ht-pill" style="right:14px;top:20px">${icon('calendar', 16, 2.2)}12월 4일 · 궁동</div>
    <div class="ht-pill" style="right:22px;top:64px">${icon('message', 16, 2.2)}3분 연구 소개</div>
    <div class="ht-owl" style="right:12px;bottom:-4px">${owl({ eyes: 'happy', size: 115 })}</div>
  </div></div>`;

  const mapArt = () => `<div class="art art-map" data-w="342" data-h="150"><div class="art-inner" style="width:342px;height:150px">
    <span class="mp" style="left:210px;top:-12px;width:120px;height:70px;background:#DDF2E5;border-radius:18px"></span>
    <span class="mp" style="left:-30px;top:118px;width:420px;height:26px;background:#DCE8FB;border-radius:13px;transform:rotate(-8deg)"></span>
    <span class="mp road" style="left:0;top:46px;width:342px;height:12px"></span><span class="mp road" style="left:0;top:96px;width:342px;height:9px"></span>
    <span class="mp road" style="left:70px;top:0;width:11px;height:150px"></span><span class="mp road" style="left:168px;top:0;width:14px;height:150px"></span><span class="mp road" style="left:280px;top:0;width:9px;height:150px"></span>
    <span class="mp blk" style="left:12px;top:10px;width:48px;height:28px"></span><span class="mp blk" style="left:92px;top:8px;width:66px;height:30px"></span><span class="mp blk" style="left:192px;top:62px;width:80px;height:26px"></span>
    <span class="mp blk" style="left:12px;top:60px;width:48px;height:28px"></span><span class="mp blk" style="left:92px;top:62px;width:64px;height:26px"></span><span class="mp blk" style="left:296px;top:60px;width:40px;height:28px"></span>
    <div class="mp-pin" style="left:171px;top:30px"><span class="mp-label">카페 랩노트</span><span class="mp-dot"></span></div>
  </div></div>`;

  const docArt = () => `<div class="art art-doc" data-w="342" data-h="300"><div class="art-inner" style="width:342px;height:300px">
    <div class="doc-paper"><b class="doc-title">재 학 증 명 서</b>
      <div class="doc-row"><span>성명</span><b>최유나</b></div><div class="doc-row"><span>소속</span><b>KAIST 기계공학과</b></div><div class="doc-row"><span>과정</span><b>석사과정</b></div><div class="doc-row"><span>발급일</span><b>2026. 11. 30.</b></div>
      <i style="width:160px"></i><i style="width:186px"></i><i style="width:140px"></i><i style="width:176px"></i><i style="width:120px"></i>
    </div><span class="doc-stamp"></span>
  </div></div>`;

  /* Figma와 같은 규칙으로 만든 21×21 예시 QR 무늬 */
  const qr = () => {
    let seed = 7, cells = '';
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
      const fin = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13); let on;
      if (fin) { const lx = x > 13 ? x - 14 : x, ly = y > 13 ? y - 14 : y; on = (lx === 0 || lx === 6 || ly === 0 || ly === 6) || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4); }
      else { seed = (seed * 9301 + 49297) % 233280; on = seed / 233280 > 0.52; }
      if (on) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    return `<svg viewBox="0 0 21 21" width="164" height="164" shape-rendering="crispEdges" fill="#191F28" aria-label="체크인 QR 코드">${cells}</svg>`;
  };

  window.ART = { icon, owl, logo, heroArt, mapArt, docArt, qr };
})();
