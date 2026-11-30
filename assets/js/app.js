/* 티토 모바일 웹 프로토타입 · 화면 엔진
   - 화면은 data.js의 명세(spec)를 블록 단위로 그립니다 (Figma 렌더러와 같은 블록 이름).
   - 주소: #/화면ID, 시트가 열리면 #/화면ID~시트ID. 브라우저 뒤로가기도 앱 뒤로가기와 같게 움직입니다. */
(function () {
  const { icon, owl, logo, heroArt, mapArt, docArt, qr } = window.ART;
  const T = window.TITO;
  const SCR = {};
  T.screens.forEach((s) => (SCR[s.id] = s));
  SCR.DEMO = { id: 'DEMO', name: '시연 시나리오', page: true, top: { t: 'logo', right: [{ label: '처음부터', to: 'A-01' }] }, body: [{ t: 'demo' }] };

  const IMG = { m1: 'assets/img/m1.jpg', m2: 'assets/img/m2.jpg', m3: 'assets/img/m3.jpg', m4: 'assets/img/m4.jpg', p1: 'assets/img/p1.jpg' };
  const TONE = { Brand: 'brand', Success: 'ok', Warning: 'warn', Danger: 'danger', Neutral: 'neutral', Info: 'info' };
  const TABROOT = { home: 'A-02', meetups: 'A-03', mine: 'F-01', my: 'H-02' };
  const TABS = [['home', 'home', '홈'], ['meetups', 'calendar', '밋업'], ['mine', 'ticket', '내 밋업'], ['my', 'user', '마이']];
  const EXPR = { check: 'happy', badge: 'happy', smile: 'happy', clock: 'sleep', mail: 'open', lock: 'open', shield: 'up' };
  const BACKMAP = { 'A-01': 'A-01', 'A-02': 'A-02', 'A-02U': 'A-01', 'A-02N': 'A-02', 'A-03': 'A-02', 'A-03G': 'A-01', 'A-04': 'A-03', 'A-04W': 'A-03', 'A-04G': 'A-03G', 'A-04U': 'A-02U', 'A-05': 'A-03', 'B-01': 'A-01', 'C-01': 'A-02U', 'D-01': 'C-04', 'E-01': 'A-04', 'E-04': 'A-04W', 'F-01': 'A-02', 'F-02': 'F-01', 'G-01': 'F-07', 'H-01': 'A-02', 'H-02': 'A-02', 'I-01': 'H-02' };
  const fallback = (id) => BACKMAP[id] || ({ A: 'A-01', B: 'B-01', C: 'C-01', D: 'H-02', E: 'A-04', F: 'F-01', G: 'F-02', H: 'H-02', I: 'I-01', M: 'DEMO' }[id[0]] || 'A-01');

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nl = (s) => esc(s).replace(/\n/g, '<br>');
  const dto = (t) => (t ? ` data-to="${t}"` : '');
  const sp = (b, t, bt) => `padding-top:${b.pt != null ? b.pt : t}px;padding-bottom:${b.pb != null ? b.pb : bt}px`;
  const badge = (text, tone) => `<span class="badge tone-${TONE[tone] || 'brand'}">${esc(text)}</span>`;
  const btn = (label, style, size, to, extra) => {
    const st = (style || 'Primary').toLowerCase();
    const dis = st === 'disabled';
    return `<button class="btn btn-${st} btn-${(size || 'L').toLowerCase()}"${dis ? ' disabled' : dto(to)}${extra || ''}>${label}</button>`;
  };
  const chev = (size, cls) => icon('chevron-right', size || 20, 1.8, 'chev ' + (cls || ''));
  const avatar = (name, size, color, ink, initial) => `<span class="avatar s${size}" style="${color ? 'background:' + color + ';' : ''}${ink ? 'color:' + ink : ''}">${esc(initial || (name.length > 1 ? name.slice(-2, -1) : name))}</span>`;
  const fmt = (s) => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`; };
  const photo = (key, cls, alt) => `<img class="${cls}" src="${IMG[key]}" alt="${esc(alt || '')}" loading="lazy" decoding="async">`;

  /* ---------------- 블록 ---------------- */
  const mcard = (m) => `<div class="mcard tap"${dto(m.to)} role="link" tabindex="0">${photo(m.img, 'mc-thumb', m.title)}<span class="mc-info"><span class="mc-row">${badge(m.badge, m.tone)}<em>${esc(m.theme)}</em></span><b class="mc-title">${esc(m.title)}</b><span class="mc-meta">${esc(m.meta)}</span>${m.seats ? `<span class="mc-seats ${m.seatTone || 'brand'}">${esc(m.seats)}</span>` : ''}</span></div>`;
  const rcard = (m) => `<div class="rcard tap"${dto(m.to)} role="link" tabindex="0">${photo(m.img, 'rc-thumb', m.title)}<span class="rc-info"><span class="mc-row">${badge(m.badge, m.tone)}<em>${esc(m.theme)}</em></span><b class="mc-title">${esc(m.title)}</b><span class="mc-meta">${esc(m.meta)}</span></span></div>`;
  const stars = (n, size) => { let s = ''; for (let i = 0; i < 5; i++) s += i < n ? `<span class="star on">${icon('star-fill', size, 1.5)}</span>` : `<span class="star">${icon('star', size, 1.5)}</span>`; return s; };
  const review = (r, rail) => `<div class="review ${rail ? 'rail-card' : 'flat'}"><span class="stars">${stars(r.rating, 16)}</span><p>${esc(r.text)}</p><em>${esc(r.who)}</em></div>`;
  const RATE = ['별로였어요', '아쉬웠어요', '보통이었어요', '좋았어요', '최고였어요'];

  const B = {
    title: (b) => `<div class="b-title${b.center ? ' center' : ''}" style="${sp(b, 12, 20)}">${b.kicker ? `<span class="kicker">${esc(b.kicker)}</span>` : ''}<h1 class="t-title">${nl(b.text)}</h1>${b.sub ? `<p class="t-lead">${nl(b.sub)}</p>` : ''}</div>`,
    progress: (b) => { let s = ''; for (let i = 1; i <= b.total; i++) s += `<span class="${i <= b.step ? 'on' : ''}"></span>`; return `<div class="b-progress" role="progressbar" aria-valuenow="${b.step}" aria-valuemax="${b.total}">${s}</div>`; },
    text: (b) => `<div class="px" style="${sp(b, 0, 0)}"><p class="t-${b.st || 'body'}" style="text-align:${b.align || 'left'}">${nl(b.text)}</p></div>`,
    h: (b) => `<div class="b-h" style="${sp(b, 28, 12)}"><h2>${esc(b.text)}</h2>${b.more ? `<button class="more"${dto(b.more.to)}>${esc(b.more.label)}${icon('chevron-right', 16, 1.8)}</button>` : ''}</div>`,
    gap: (b) => `<div style="height:${b.h || 16}px"></div>`,
    band: (b) => `<div class="band" style="height:${b.h || 10}px"></div>`,
    line: (b) => `<div class="px" style="${sp(b, 0, 0)}"><hr class="line"></div>`,
    input: (b) => `<div class="b-field px" style="${sp(b, 8, 12)}"><label class="f-label">${esc(b.label)}</label><div class="field${b.disabled ? ' disabled' : ''}"><input type="${b.type || 'text'}" value="${esc(b.value || '')}" placeholder="${esc(b.ph || '')}"${b.disabled ? ' disabled' : ''} autocomplete="off" spellcheck="false" aria-label="${esc(b.label)}">${b.right ? `<button class="f-right" data-act="reveal">${esc(b.right)}</button>` : ''}</div>${b.help ? `<p class="f-help${b.domain ? ' ok' : ''}">${b.domain ? icon('check', 14, 2.6) : ''}${esc(b.help)}</p>` : ''}</div>`,
    textarea: (b) => { const v = b.value || ''; return `<div class="b-field px" style="${sp(b, 8, 12)}"><label class="f-label">${esc(b.label)}</label><div class="field area" style="min-height:${b.h || 128}px"><textarea maxlength="${b.max || 100}" rows="3" aria-label="${esc(b.label)}" data-act="count">${esc(v)}</textarea><span class="count"><b>${v.length}</b>/${b.max || 100}</span></div>${b.help ? `<p class="f-help">${esc(b.help)}</p>` : ''}</div>`; },
    chips: (b) => {
      const on = b.allOn ? b.items.map((_, i) => i) : (b.on || []);
      const chips = b.items.map((it, i) => `<button class="chip${on.indexOf(i) >= 0 ? ' on' : ''}"${b.to ? dto(b.to[i]) : ''}>${esc(it)}</button>`).join('');
      const attrs = `data-chips${b.single ? ' data-single' : ''}${b.max ? ` data-max="${b.max}"` : ''}${b.static ? ' data-static' : ''}`;
      if (b.scroll) return `<div class="b-chips scroll" style="${sp(b, 4, 8)}"><div class="chips row" ${attrs}>${chips}</div></div>`;
      return `<div class="b-chips px" style="${sp(b, 8, 12)}">${b.label ? `<label class="f-label">${esc(b.label)}</label>` : ''}<div class="chips wrap" ${attrs}>${chips}</div></div>`;
    },
    seg: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="seg" role="tablist">${b.items.map((it, i) => `<button class="seg-i${i === b.on ? ' on' : ''}" role="tab" aria-selected="${i === b.on}"${i !== b.on && b.to && b.to[i] ? dto(b.to[i]) + ' data-dir="tab"' : ''}>${esc(it)}</button>`).join('')}</div></div>`,
    list: (b) => {
      const rows = b.items.map((it) => {
        const tog = it.right === 'toggle-on' || it.right === 'toggle-off';
        const right = tog ? `<button class="toggle${it.right === 'toggle-on' ? ' on' : ''}" role="switch" aria-checked="${it.right === 'toggle-on'}" data-act="toggle" aria-label="${esc(it.title)}"><i></i></button>` : (it.right === 'none' ? '' : chev(20));
        return `<div class="lrow${b.lines ? ' lined' : ''}${it.to ? ' tap' : ''}"${dto(it.to)}${it.to ? ' role="link" tabindex="0"' : ''}>${it.icon ? `<span class="lr-ic${it.danger ? ' danger' : ''}">${icon(it.icon, 22, 1.8)}</span>` : ''}<span class="lr-tx"><b${it.danger ? ' class="danger"' : ''}>${esc(it.title)}</b>${it.sub ? `<em>${esc(it.sub)}</em>` : ''}</span>${it.badge ? badge(it.badge[0], it.badge[1]) : ''}${it.value ? `<span class="lr-val">${esc(it.value)}</span>` : ''}${right}</div>`;
      }).join('');
      return b.card ? `<div class="px" style="${sp(b, 8, 8)}"><div class="card list-card">${rows}</div></div>` : `<div class="list" style="${sp(b, 0, 0)}">${rows}</div>`;
    },
    meetups: (b) => b.layout === 'rail' ? `<div class="rail" style="padding:4px 24px 16px">${b.items.map(rcard).join('')}</div>` : `<div class="mlist px" style="${sp(b, 4, 8)}">${b.items.map(mcard).join('')}</div>`,
    banner: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="banner tone-${TONE[b.tone] || 'brand'}${b.to ? ' tap' : ''}"${dto(b.to)}>${b.icon ? icon(b.icon, 24, 2) : ''}<span class="bn-tx"><b>${esc(b.title)}</b>${b.text ? `<em>${esc(b.text)}</em>` : ''}</span>${b.to ? icon('chevron-right', 18, 1.8) : ''}</div></div>`,
    options: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="options" data-options role="radiogroup">${b.items.map((it, i) => {
      const on = i === b.on; const to = b.to && b.to[i];
      return `<div class="opt${on ? ' on' : ''}${to ? ' nav' : ''}"${to ? dto(to) : ' data-act="opt"'} role="${to ? 'link' : 'radio'}" aria-checked="${on}" tabindex="0">${it.icon ? `<span class="opt-ic">${icon(it.icon, 24, 1.8)}</span>` : ''}<span class="opt-tx"><span class="opt-title"><b>${esc(it.title)}</b>${it.tag ? badge(it.tag, 'Brand') : ''}</span>${it.sub ? `<em>${esc(it.sub)}</em>` : ''}</span>${b.noRadio ? chev(20) : '<span class="radio"></span>'}</div>`;
    }).join('')}</div></div>`,
    checks: (b) => {
      const on = b.on || []; const allOn = b.items.every((_, i) => on.indexOf(i) >= 0);
      const cb = (v) => `<span class="cbox${v ? ' on' : ''}">${icon('check', 16, 2.6)}</span>`;
      return `<div class="px" style="${sp(b, 8, 8)}"><div class="checks" data-checks>${b.all ? `<button class="check-all" data-act="check-all">${cb(allOn)}<b>${esc(b.all)}</b></button>` : ''}${b.items.map((it, i) => `<div class="check-row"><button class="check-i" data-act="check">${cb(on.indexOf(i) >= 0)}<span>${it.req === true ? '<i>(필수)</i> ' : it.req === false ? '<i class="opt-l">(선택)</i> ' : ''}${esc(it.label)}</span></button>${it.link ? '<button class="link-s" data-to="T-DOC">보기</button>' : ''}</div>`).join('')}</div></div>`;
    },
    steps: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="steps">${b.items.map((it, i) => `<div class="step ${it.state}"><span class="st-rail"><span class="st-dot">${it.state === 'done' ? icon('check', 12, 3) : ''}</span>${i < b.items.length - 1 ? `<span class="st-line${it.state === 'done' ? ' done' : ''}"></span>` : ''}</span><span class="st-tx"><b>${esc(it.title)}</b>${it.sub ? `<em>${esc(it.sub)}</em>` : ''}</span></div>`).join('')}</div></div>`,
    kv: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="kv${b.card ? ' kv-card' : ''}${b.left ? ' left' : ''}">${b.items.map((p) => `<div class="kv-row"><span>${esc(p[0])}</span><b>${esc(p[1])}</b></div>`).join('')}</div></div>`,
    infos: (b) => `<div class="px infos" style="${sp(b, 8, 8)}">${b.items.map((p) => `<div class="info">${icon(p[0], 20, 1.8)}<span>${esc(p[1])}</span></div>`).join('')}</div>`,
    image: (b) => `<div class="px" style="${sp(b, 0, 0)}">${b.art === 'document' ? docArt() : photo(b.img, 'img-block', '')}</div>`,
    result: (b) => `<div class="b-result" style="padding:${b.pt != null ? b.pt : 56}px 24px 24px">${owl({ eyes: EXPR[b.icon] || 'happy', size: 100 })}<h1 class="t-title">${nl(b.title)}</h1>${b.text ? `<p class="t-lead">${nl(b.text)}</p>` : ''}</div>`,
    otp: (b) => { let box = ''; for (let i = 0; i < 6; i++) box += '<span class="otp-box"></span>'; return `<div class="px" style="${sp(b, 12, 12)}"><div class="otp" data-otp><label class="otp-boxes">${box}<input class="otp-input" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="${esc((b.code || '482193').slice(0, b.filled || 0))}" aria-label="인증 코드 6자리"></label><div class="otp-row"><span class="otp-timer" data-countdown="${b.timer || 161}" data-prefix="남은 시간 ">남은 시간 ${fmt(b.timer || 161)}</span><button class="otp-resend" data-act="otp-resend">코드 다시 받기</button></div></div></div>`; },
    upload: (b) => `<div class="b-field px" style="${sp(b, 8, 12)}">${b.label ? `<label class="f-label">${esc(b.label)}</label>` : ''}<div class="upload" data-upload data-name="${esc(b.file ? b.file[0] : '')}" data-meta="${esc(b.file ? b.file[1] : '')}">${b.file ? uploadFile(b.file) : uploadZone()}</div></div>`,
    members: (b) => {
      const rows = b.items.map((m) => `<div class="mrow${m.to && !m.action ? ' tap' : ''}"${m.action ? '' : dto(m.to)}>${avatar(m.name, 40, m.color, m.ink)}<span class="mr-tx"><span class="mr-name"><b>${esc(m.name)}</b>${m.me ? badge('나', 'Neutral') : ''}${m.action && m.field ? badge(m.field, m.warn ? 'Warning' : 'Neutral') : ''}</span><em>${esc(m.org)}</em></span>${m.field && !m.action ? badge(m.field, m.warn ? 'Warning' : 'Neutral') : ''}${m.action ? btn(m.action[0], m.action[1], 'S', m.action[2]) : (m.to ? icon('chevron-right', 18, 1.8, 'chev') : '')}</div>`).join('');
      return b.card ? `<div class="px" style="${sp(b, 8, 8)}"><div class="card members-card">${rows}</div></div>` : `<div class="members">${rows}</div>`;
    },
    reviews: (b) => b.rail ? `<div class="rail" style="padding:4px 24px 16px">${b.items.map((r) => review(r, true)).join('')}</div>` : `<div class="px reviews" style="${sp(b, 4, 8)}">${b.items.map((r) => review(r, false)).join('')}</div>`,
    stats: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="stats">${b.items.map((s) => `<div class="stat"><b>${esc(s[0])}</b><em>${esc(s[1])}</em></div>`).join('')}</div></div>`,
    faq: (b) => `<div class="px faq" style="${sp(b, 0, 8)}">${b.items.map((q, i) => `<div class="faq-i${i === b.open ? ' open' : ''}"><button class="faq-q" data-act="faq" aria-expanded="${i === b.open}"><b>${esc(q[0])}</b>${icon('chevron-down', 20, 1.8)}</button>${q[1] ? `<p class="faq-a">${esc(q[1])}</p>` : ''}</div>`).join('')}</div>`,
    buttons: (b) => `<div class="px btn-col" style="${sp(b, 8, 8)}">${b.items.map((x) => btn(x.label, x.style, x.size || 'L', x.to)).join('')}</div>`,
    qr: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="card qr-card"><span class="qr-box">${qr()}</span><b class="qr-code">${esc(b.code)}</b><em>${esc(b.caption)}</em></div></div>`,
    rating: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="rating" data-rating="${b.value}"><span class="rate-stars">${[1, 2, 3, 4, 5].map((v) => `<button class="rate-s${v <= b.value ? ' on' : ''}" data-act="rate" data-v="${v}" aria-label="${v}점">${icon(v <= b.value ? 'star-fill' : 'star', 40, 1.4)}</button>`).join('')}</span><em class="rate-label">${RATE[b.value - 1]}</em></div></div>`,
    notice: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="notice">${b.title ? `<b>${esc(b.title)}</b>` : ''}<ul>${b.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul></div></div>`,
    search: (b) => `<div class="px" style="${sp(b, 4, 8)}"><label class="search">${icon('search', 20, 1.8)}<input type="search" placeholder="${esc(b.ph)}" aria-label="${esc(b.ph)}"></label></div>`,
    timeline: (b) => `<div class="px timeline" style="${sp(b, 0, 8)}">${b.items.map((it) => `<div class="tl"><span class="tl-time">${esc(it[0])}</span><span class="tl-tx"><b>${esc(it[1])}</b>${it[2] ? `<em>${esc(it[2])}</em>` : ''}</span></div>`).join('')}</div>`,
    summary: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="summary${b.to ? ' tap' : ''}"${dto(b.to)}>${photo(b.img, 'sm-thumb', b.title)}<span class="sm-tx">${b.badge ? `<span>${badge(b.badge[0], b.badge[1])}</span>` : ''}<b>${esc(b.title)}</b><em>${esc(b.meta)}</em></span>${b.to ? icon('chevron-right', 18, 1.8, 'chev') : ''}</div></div>`,
    notif: (b) => b.groups.map((g) => `<p class="notif-label">${esc(g.label)}</p>${g.items.map((it) => `<div class="notif${it.unread ? ' unread' : ''} tap"${dto(it.to)} role="link" tabindex="0"><span class="nt-ic">${icon(it.icon, 20, 1.8)}</span><span class="nt-tx"><b>${esc(it.title)}</b><em>${esc(it.text)}</em><small>${esc(it.time)}</small></span>${it.unread ? '<i class="nt-dot"></i>' : ''}</div>`).join('')}`).join(''),
    countdown: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="countdown"><em>${esc(b.label)}</em><b data-countdown="${b.seconds}">${fmt(b.seconds)}</b>${b.sub ? `<small>${esc(b.sub)}</small>` : ''}</div></div>`,
    price: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="price">${b.rows.map((p) => `<div class="pr-row"><span>${esc(p[0])}</span><b>${esc(p[1])}</b></div>`).join('')}${b.total ? `<div class="pr-total"><span>${esc(b.total[0])}</span><b>${esc(b.total[1])}</b></div>` : ''}</div></div>`,
    map: (b) => `<div class="px" style="${sp(b, 8, 8)}">${mapArt()}<div class="map-addr"><span><b>${esc(b.place)}</b><em>${esc(b.address)}</em></span>${btn('복사', 'Tertiary', 'S', 'T-COPY')}</div></div>`,
    feature3: (b) => `<div class="px features" style="${sp(b, 8, 8)}">${b.items.map((it) => `<div class="feat"><span class="feat-ic">${icon(it.icon, 24, 2)}</span><span><b>${esc(it.title)}</b><em>${esc(it.text)}</em></span></div>`).join('')}</div>`,
    howto: (b) => `<div class="px howto" style="${sp(b, 8, 8)}">${b.items.map((it, i) => `<div class="how"><span class="how-rail"><span class="how-n">${i + 1}</span>${i < b.items.length - 1 ? '<span class="how-line"></span>' : ''}</span><span class="how-tx"><b>${esc(it[0])}</b><em>${esc(it[1])}</em></span></div>`).join('')}</div>`,
    footer: () => `<footer class="foot">${logo()}<p>문의 hello@tito.kr · 카카오톡 채널 티토</p><p class="m">이용약관 · 개인정보 처리방침</p><p class="s">티토 · 대전광역시 유성구</p><button class="foot-demo" data-to="DEMO">${icon('play', 14, 2)}시연 시나리오 보기</button></footer>`,
    hero: (b) => `<div class="hero"><span class="kicker">${esc(b.kicker)}</span><h1 class="t-big">${nl(b.title)}</h1><p class="t-lead">${nl(b.sub)}</p><div class="hero-btns">${b.buttons.map((x) => btn(x.label, x.style, 'M', x.to)).join('')}</div>${heroArt()}</div>`,
    mhead: (b) => `<div class="mhead">${photo(b.img, 'mh-cover', b.title)}<div class="mh-head"><span class="badges">${b.badges.map((x) => badge(x[0], x[1])).join('')}</span><h1 class="t-title">${esc(b.title)}</h1></div></div>`,
    profile: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="card profile"><div class="pf-top">${avatar(b.name, 56, b.color, b.ink, b.initial)}<span><span class="pf-name"><b>${esc(b.name)}</b>${b.verified ? icon('badge', 20, 2) : ''}</span><em>${esc(b.org)}</em></span></div><div class="pf-tags">${(b.fields || []).map((x) => badge(x, 'Brand')).join('')}${(b.keywords || []).map((x) => badge(x, 'Neutral')).join('')}</div>${b.bio ? `<p>${esc(b.bio)}</p>` : ''}</div></div>`,
    connect: (b) => `<div class="connects">${b.items.map((m) => `<div class="mrow">${avatar(m.name, 40, m.color, m.ink)}<span class="mr-tx"><span class="mr-name"><b>${esc(m.name)}</b></span><em>${esc(m.org)}</em></span>${connectBtn(m.state, m.to)}</div>`).join('')}</div>`,
    'card-next': (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="card next${b.to ? ' tap' : ''}${b.muted ? ' muted' : ''}"${dto(b.to)}${b.to ? ' role="link" tabindex="0"' : ''}><div class="nx-top">${badge(b.status[0], b.status[1])}<b class="nx-d">${esc(b.dday)}</b></div><b class="nx-title">${esc(b.title)}</b><em class="nx-meta">${esc(b.meta)}</em>${b.note ? `<span class="nx-note">${icon(b.noteIcon || 'users', 18, 1.8)}<span>${esc(b.note)}</span></span>` : ''}</div></div>`,
    status: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="status"><div class="stt-row">${icon(b.icon || 'check', 22, 2.2)}<b>${esc(b.title)}</b>${b.right ? `<b class="stt-r">${esc(b.right)}</b>` : ''}</div>${b.text ? `<p>${esc(b.text)}</p>` : ''}</div></div>`,
    tiles: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="tiles">${b.items.map((it) => `<div class="tile${it.to ? ' tap' : ''}"${dto(it.to)}>${icon(it.icon, 24, 2)}<b>${esc(it.title)}</b>${it.count ? `<strong>${esc(it.count)}</strong>` : ''}</div>`).join('')}</div></div>`,
    custom: (b) => C[b.k] ? C[b.k](b) : '',
    mail: (b, spec) => mailView(spec.mail),
    demo: () => demoView()
  };
  const uploadFile = (f) => `<div class="up-file">${'<span class="up-ic">' + icon('file', 22, 1.8) + '</span>'}<span class="up-tx"><b>${esc(f[0])}</b><em>${esc(f[1])}</em></span><button class="up-x" data-act="up-remove" aria-label="파일 지우기">${icon('x', 20, 1.8)}</button></div>`;
  const uploadZone = () => `<button class="up-zone" data-act="up-add">${icon('upload', 28, 1.8)}<b>파일 첨부하기</b><em>이미지 또는 PDF, 10MB까지</em></button>`;
  const connectBtn = (state, to) => ({
    send: btn('요청 보내기', 'Primary', 'S', null, ` data-act="connect" data-state="send"`),
    sent: btn('요청함', 'Disabled', 'S'),
    accept: btn('수락하기', 'Primary', 'S', null, ` data-act="connect" data-state="accept"`),
    connected: btn('연결됨', 'Secondary', 'S', to || 'H-04')
  }[state]);

  const C = {
    start: (b) => `<div class="b-start" style="padding-top:${b.pt != null ? b.pt : 96}px">${owl({ eyes: 'open', size: 110 })}<h1 class="t-title">다른 연구실, 같은 테이블</h1><p class="t-lead">대전의 검증된 연구자들과 테마별 소그룹으로 만나요</p></div>`,
    social: (b) => `<div class="social">${'<button class="btn btn-kakao btn-l"' + dto(b.kakao) + '>' + icon('kakao', 20) + '카카오로 시작하기</button>'}${btn('이메일로 시작하기', 'Tertiary', 'L', b.email)}<p class="login-row">이미 계정이 있어요 <button class="link-strong"${dto(b.login)}>이메일로 로그인</button></p><p class="terms">시작하면 이용약관과 개인정보 처리방침에 동의하게 돼요</p></div>`,
    link: (b) => `<div class="b-link${b.center ? ' center' : ''}" style="${sp(b, 8, 8)}"><button class="text-link"${dto(b.to)}>${esc(b.text)}${icon('chevron-right', 16, 1.8)}</button></div>`,
    resend: (b) => `<div class="b-link center" style="${sp(b, 8, 8)}"><button class="text-link" data-act="resend" data-left="59" disabled>메일 다시 보내기 (59초 뒤)</button></div>`,
    rules: (b) => `<div class="px rules" style="${sp(b, 4, 8)}">${b.items.map((it) => `<span class="rule${it[1] ? ' ok' : ''}">${icon('check', 16, 2.4)}${esc(it[0])}</span>`).join('')}</div>`,
    mehead: (b) => `<div class="px" style="${sp(b, 8, 8)}"><div class="card mehead tap"${dto(b.to)} role="link" tabindex="0">${avatar(b.name, 56, null, null, '서')}<span class="me-tx"><span class="me-name"><b>${esc(b.name)}</b>${badge('인증 연구자', 'Brand')}</span><em>${esc(b.sub)}</em></span>${chev(20)}</div></div>`,
    sheetTitle: (b) => `<div class="sheet-title"><h2>${esc(b.text)}</h2>${b.sub ? `<p>${esc(b.sub)}</p>` : ''}</div>`
  };

  const mailView = (m) => `<div class="mailbox">
    <div class="mail-head"><span class="mail-from">${owl({ size: 40 })}</span><span class="mh-tx"><b>티토</b><em>받는 사람 seoyun.kim@gmail.com</em></span><small>${esc(m.time)}</small></div>
    <h2 class="mail-subj">[티토] ${esc(m.title)}</h2>
    <div class="mail-card">${logo()}<h1>${esc(m.title)}</h1><p>${esc(m.text)}</p>
      ${m.code ? `<div class="mail-code">${esc(m.code)}</div>` : ''}
      ${m.kv ? `<div class="mail-kv">${m.kv.map((p) => `<div><span>${esc(p[0])}</span><b>${esc(p[1])}</b></div>`).join('')}</div>` : ''}
      ${m.cta ? btn(m.cta[0], 'Primary', 'L', m.cta[1]) : ''}
      ${m.note ? `<p class="mail-note">${esc(m.note)}</p>` : ''}
    </div>
    <p class="mail-foot">이 메일은 티토 서비스 이용에 꼭 필요한 안내라 수신 설정과 관계없이 보내 드려요.<br><b>문의 hello@tito.kr · 대전광역시 유성구 · 수신 설정</b></p>
  </div>`;

  const demoView = () => `<div class="demo">
    <div class="demo-head">${owl({ eyes: 'happy', size: 84 })}<h1 class="t-title">티토 시연 시나리오</h1><p class="t-lead">심사용 모바일 웹 프로토타입이에요. 버튼과 카드를 누르면 실제 서비스처럼 넘어가요.</p></div>
    <div class="demo-list">${T.scenarios.map((s) => `<div class="demo-i tap" data-to="${s.to}" data-reset role="link" tabindex="0"><span class="demo-n">${s.n}</span><span><b>${esc(s.title)}</b><em>${esc(s.sub)}</em></span>${chev(20)}</div>`).join('')}</div>
    <h2 class="demo-h">알림 메일 10종</h2>
    <div class="demo-mails">${T.mails.map((m) => `<button class="chip" data-to="${m.id}" data-reset>${esc(m.name)}</button>`).join('')}</div>
    <p class="demo-note">사람, 밋업, 후기, 숫자는 모두 예시예요.</p>
  </div>`;

  /* ---------------- 화면 틀 ---------------- */
  function topbar(t, bg) {
    if (!t || t.t === 'none') return '';
    const right = (t.right || []).map((r) => r.label
      ? `<button class="tb-text"${dto(r.to)}>${esc(r.label)}</button>`
      : `<button class="icon-btn"${dto(r.to)} aria-label="${{ bell: '알림', share: '공유', settings: '설정' }[r.i] || r.i}">${icon({ settings: 'sliders' }[r.i] || r.i, 24, 1.9)}${r.dot ? '<i class="dot"></i>' : ''}</button>`).join('');
    if (t.t === 'logo' || t.t === 'title') return `<header class="topbar lead" style="background:${bg}"><span class="tb-lead">${t.t === 'logo' ? `<button class="logo-btn" data-to="${t.home || ''}" aria-label="티토">${logo()}</button>` : `<h1>${esc(t.title)}</h1>`}</span><span class="tb-right">${right}</span></header>`;
    const lb = t.t === 'plain' ? '' : `<button class="icon-btn" data-to="${t.back || 'BACK'}" aria-label="${t.t === 'back' ? '뒤로' : '닫기'}">${icon(t.t === 'back' ? 'chevron-left' : 'x', 24, 1.9)}</button>`;
    return `<header class="topbar" style="background:${bg}"><span class="tb-side">${lb}</span><h1 class="tb-title">${esc(t.title || '')}</h1><span class="tb-side right">${right}</span></header>`;
  }
  const tabbar = (sel) => `<nav class="tabbar">${TABS.map(([k, ic, label]) => `<button class="tab${k === sel ? ' on' : ''}"${k === sel ? ' aria-current="page"' : ` data-to="${TABROOT[k]}" data-dir="tab"`}>${icon(ic, 24, k === sel ? 2.1 : 1.8)}<span>${label}</span></button>`).join('')}</nav>`;
  const ctabar = (c) => `<div class="cta">${c.note ? `<p class="cta-note">${esc(c.note)}</p>` : ''}<div class="cta-btns">${c.secondary ? btn(c.secondary.label, c.secondary.style || 'Tertiary', 'L', c.secondary.to) : ''}${btn(c.label, c.disabled ? 'Disabled' : c.style || 'Primary', 'L', c.to)}</div></div>`;
  const body = (spec) => spec.body.map((b) => (B[b.t] ? B[b.t](b, spec) : '')).join('');

  function screenHTML(spec) {
    const bg = spec.page ? 'var(--g100)' : 'var(--g0)';
    const bottom = spec.tab ? tabbar(spec.tab) : spec.cta ? ctabar(spec.cta) : spec.bottom ? `<div class="bottom-blocks">${spec.bottom.map((b) => B[b.t](b, spec)).join('')}</div>` : '';
    return `${topbar(spec.top, bg)}<main class="body" style="background:${bg}">${body(spec)}<div class="body-end"></div></main>${bottom}`;
  }

  /* ---------------- 라우터 ---------------- */
  const app = document.getElementById('app');
  const cur = { base: null, ov: null, el: null, sheetEl: null };
  /* 주소는 #A-04, 시트가 열리면 #A-04G--A-06 (글자, 숫자, 하이픈만 써서 어디에 올려도 링크가 깨지지 않게).
     이동 기록은 stack에 직접 들고, 브라우저 기록은 쓸 수 있을 때만 따라 맞춘다 (샌드박스 안에서도 뒤로가기가 되도록). */
  let N = 0, ROOT = 0, HIST = true;
  const stack = [];
  const parse = (h) => { let raw = ''; try { raw = decodeURIComponent(h || ''); } catch (e) { raw = h || ''; } const m = raw.replace(/^#\/?/, '').split(/--|~/); const base = SCR[m[0]] && !SCR[m[0]].sheet ? m[0] : 'A-01'; const ov = m[1] && SCR[m[1]] && SCR[m[1]].sheet ? m[1] : null; return { base, ov }; };
  const url = (base, ov) => '#' + base + (ov ? '--' + ov : '');
  const hist = (fn, state, u) => { if (!HIST) return; try { history[fn](state, '', u); } catch (e) { HIST = false; } };
  const record = (base, ov) => { N++; stack.length = N; stack[N] = { base, ov }; hist('pushState', { n: N }, url(base, ov)); };
  const stepBack = () => { if (HIST) { history.back(); return; } N--; const e = stack[N]; apply(e.base, e.ov, 'back'); };

  function go(target, opts) {
    opts = opts || {};
    if (!target) return;
    if (target === 'BACK') return back();
    if (target === 'CLOSE') return closeSheet();
    if (target.indexOf('T-') === 0) return toast(T.toasts[target] || '완료했어요');
    const s = SCR[target]; if (!s) return toast('준비 중인 화면이에요');
    if (s.sheet) { record(cur.base, target); apply(cur.base, target, 'sheet'); return; }
    record(target, null); if (opts.reset) ROOT = N;
    apply(target, null, opts.dir || 'fwd');
  }
  function back() {
    if (cur.ov) return closeSheet();
    if (N > ROOT) return stepBack();
    const f = fallback(cur.base); if (f === cur.base) return;
    stack[N] = { base: f, ov: null }; hist('replaceState', { n: N }, url(f)); apply(f, null, 'back');
  }
  function closeSheet() {
    if (!cur.ov) return;
    const prev = stack[N - 1];
    if (N > ROOT && prev && prev.base === cur.base && !prev.ov) return stepBack();
    stack[N] = { base: cur.base, ov: null }; hist('replaceState', { n: N }, url(cur.base)); apply(cur.base, null, 'none');
  }
  window.addEventListener('popstate', (e) => {
    const n = e.state && e.state.n;
    if (typeof n === 'number' && stack[n]) { const dir = n < N ? 'back' : 'fwd'; N = n; if (N < ROOT) ROOT = N; apply(stack[n].base, stack[n].ov, dir); return; }
    const { base, ov } = parse(location.hash); N++; stack.length = N; stack[N] = { base, ov }; hist('replaceState', { n: N }, url(base, ov)); apply(base, ov, 'fwd');
  });

  function apply(base, ov, dir) {
    if (base !== cur.base) renderScreen(base, dir);
    if (ov !== cur.ov) { if (ov) showSheet(ov); else hideSheet(); }
    document.dispatchEvent(new CustomEvent('tito:route', { detail: { base, ov } }));
  }

  function renderScreen(id, dir) {
    const spec = SCR[id];
    const el = document.createElement('section');
    el.className = 'screen' + (spec.page ? ' page' : '');
    el.dataset.id = id;
    el.setAttribute('aria-label', spec.name);
    el.innerHTML = screenHTML(spec);
    const old = cur.el;
    if (old && cur.sheetEl) hideSheet(true);
    app.appendChild(el);
    if (old) {
      const anim = dir === 'tab' || dir === 'none' ? '' : dir === 'back' ? 'in-back' : 'in-fwd';
      if (anim) { el.classList.add(anim); old.classList.add('out'); setTimeout(() => el.classList.remove(anim), 260); }
      setTimeout(() => old.remove(), anim ? 240 : 0);
    }
    cur.el = el; cur.base = id;
    hydrate(el);
    document.title = `${spec.name} · 티토`;
  }

  function showSheet(id) {
    if (cur.sheetEl) hideSheet(true);
    const spec = SCR[id];
    const layer = document.createElement('div');
    layer.className = 'sheet-layer';
    layer.innerHTML = `<div class="dim" data-to="CLOSE"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(spec.name)}"><span class="handle"></span>${body(spec)}${spec.cta ? ctabar(spec.cta) : ''}</div>`;
    app.appendChild(layer);
    void layer.offsetWidth; layer.classList.add('open');
    cur.sheetEl = layer; cur.ov = id;
    hydrate(layer);
  }
  function hideSheet(instant) {
    const layer = cur.sheetEl; cur.sheetEl = null; cur.ov = null;
    if (!layer) return;
    if (instant) { layer.remove(); return; }
    layer.classList.remove('open'); setTimeout(() => layer.remove(), 260);
  }

  let toastTimer = null;
  function toast(text) {
    let t = app.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); app.appendChild(t); }
    t.innerHTML = icon('check', 18, 2.4) + `<span>${esc(text)}</span>`;
    t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1600);
  }

  /* ---------------- 살아 있는 요소 ---------------- */
  function hydrate(root) {
    root.querySelectorAll('[data-countdown]').forEach((el) => startCountdown(el, +el.dataset.countdown));
    root.querySelectorAll('[data-otp]').forEach((o) => syncOtp(o));
    root.querySelectorAll('[data-act="resend"]').forEach((b) => startResend(b));
    root.querySelectorAll('textarea[data-act="count"]').forEach((ta) => autosize(ta));
    scaleArt(root);
  }
  function syncOtp(o) {
    const v = o.querySelector('.otp-input').value.replace(/\D/g, '').slice(0, 6);
    o.querySelectorAll('.otp-box').forEach((bx, i) => { bx.textContent = v[i] || ''; bx.classList.toggle('active', i === Math.min(v.length, 5) && v.length < 6); bx.classList.toggle('filled', !!v[i]); });
    o.classList.toggle('done', v.length === 6);
  }
  function startResend(b) {
    let left = +b.dataset.left; b.disabled = true; const token = {}; b._cd = token;
    const id = setInterval(() => { if (b._cd !== token || !document.body.contains(b)) return clearInterval(id); left--; if (left <= 0) { clearInterval(id); b.disabled = false; b.innerHTML = '메일 다시 보내기' + icon('chevron-right', 16, 1.8); } else b.textContent = `메일 다시 보내기 (${left}초 뒤)`; }, 1000);
  }
  function autosize(ta) { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; }
  function scaleArt(root) {
    (root || app).querySelectorAll('.art').forEach((a) => {
      const w = +a.dataset.w, h = +a.dataset.h, cw = a.clientWidth || w; const s = cw / w;
      a.style.height = h * s + 'px'; a.firstElementChild.style.transform = `scale(${s})`;
    });
  }
  new ResizeObserver(() => scaleArt(app)).observe(app);

  /* ---------------- 입력 처리 ---------------- */
  app.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]');
    const nav = e.target.closest('[data-to]');
    if (act && (!nav || act.contains(nav) || nav.contains(act) === false || act === nav)) {
      if (handleAct(act, e)) return;
    }
    const chip = e.target.closest('.chip');
    if (chip && !chip.dataset.to && chip.closest('[data-chips]')) return toggleChip(chip);
    if (nav) {
      e.preventDefault();
      const t = nav.dataset.to; if (!t) return;
      go(t, { dir: nav.dataset.dir, reset: nav.hasAttribute('data-reset') });
    }
  });
  document.addEventListener('touchstart', () => {}, { passive: true }); /* iOS Safari가 :active 눌림 효과를 보여 주도록 */
  app.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="link"],[role="radio"]')) { e.preventDefault(); e.target.click(); } });
  app.addEventListener('input', (e) => {
    const ta = e.target.closest('textarea[data-act="count"]');
    if (ta) { const c = ta.parentElement.querySelector('.count b'); if (c) c.textContent = ta.value.length; autosize(ta); }
    const ot = e.target.closest('.otp-input');
    if (ot) { ot.value = ot.value.replace(/\D/g, '').slice(0, 6); syncOtp(ot.closest('[data-otp]')); }
  });

  function handleAct(el, e) {
    const a = el.dataset.act;
    if (a === 'toggle') { const on = !el.classList.contains('on'); el.classList.toggle('on', on); el.setAttribute('aria-checked', on); return true; }
    if (a === 'reveal') { const inp = el.parentElement.querySelector('input'); const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; el.textContent = show ? '숨기기' : '보기'; return true; }
    if (a === 'opt') { const g = el.closest('[data-options]'); g.querySelectorAll('.opt').forEach((o) => { o.classList.toggle('on', o === el); o.setAttribute('aria-checked', o === el); }); return true; }
    if (a === 'check') { const box = el.querySelector('.cbox'); box.classList.toggle('on'); syncAll(el.closest('[data-checks]')); return true; }
    if (a === 'check-all') { const g = el.closest('[data-checks]'); const on = !el.querySelector('.cbox').classList.contains('on'); g.querySelectorAll('.cbox').forEach((b) => b.classList.toggle('on', on)); return true; }
    if (a === 'faq') { const it = el.closest('.faq-i'); const open = !it.classList.contains('open'); it.classList.toggle('open', open); el.setAttribute('aria-expanded', open); if (open && !it.querySelector('.faq-a')) it.insertAdjacentHTML('beforeend', '<p class="faq-a">자세한 내용은 도움말에서 볼 수 있어요.</p>'); return true; }
    if (a === 'rate') { const v = +el.dataset.v; const r = el.closest('.rating'); r.querySelectorAll('.rate-s').forEach((s) => { const on = +s.dataset.v <= v; s.classList.toggle('on', on); s.innerHTML = icon(on ? 'star-fill' : 'star', 40, 1.4); }); r.querySelector('.rate-label').textContent = RATE[v - 1]; return true; }
    if (a === 'otp-resend') { const o = el.closest('[data-otp]'); o.querySelector('.otp-input').value = ''; syncOtp(o); const tm = o.querySelector('.otp-timer'); toast('코드를 다시 보냈어요'); o.querySelector('.otp-input').focus(); startCountdown(tm, 180); return true; }
    if (a === 'resend') { if (el.disabled) return true; toast(T.toasts['T-RESEND']); el.dataset.left = 59; el.textContent = '메일 다시 보내기 (59초 뒤)'; startResend(el); return true; }
    if (a === 'up-remove') { const u = el.closest('[data-upload]'); u.innerHTML = uploadZone(); return true; }
    if (a === 'up-add') { const u = el.closest('[data-upload]'); u.innerHTML = uploadFile([u.dataset.name || '재학증명서_김서윤.pdf', u.dataset.meta || '482KB · PDF']); toast(T.toasts['T-FILE']); return true; }
    if (a === 'connect') { const st = el.dataset.state; if (st === 'send') { el.outerHTML = btn('요청함', 'Disabled', 'S'); toast(T.toasts['T-REQ']); } else if (st === 'accept') { el.outerHTML = btn('연결됨', 'Secondary', 'S', 'H-04'); toast(T.toasts['T-ACC']); } return true; }
    return false;
  }
  /* 타이머는 요소마다 하나만 돈다: 다시 시작하면 이전 타이머는 스스로 멈춘다 */
  function startCountdown(el, sec) {
    const pre = el.dataset.prefix || ''; const token = {}; el._cd = token; let left = sec; el.textContent = pre + fmt(left);
    const id = setInterval(() => { if (el._cd !== token || !document.body.contains(el)) return clearInterval(id); left = Math.max(0, left - 1); el.textContent = pre + fmt(left); if (!left) clearInterval(id); }, 1000);
  }
  function syncAll(g) { const all = g.querySelector('.check-all .cbox'); if (!all) return; const items = [...g.querySelectorAll('.check-i .cbox')]; all.classList.toggle('on', items.every((b) => b.classList.contains('on'))); }
  function toggleChip(chip) {
    const g = chip.closest('[data-chips]'); if (g.hasAttribute('data-static')) return;
    if (g.hasAttribute('data-single')) { g.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c === chip)); return; }
    const max = +g.dataset.max || 0; const on = g.querySelectorAll('.chip.on').length;
    if (!chip.classList.contains('on') && max && on >= max) { toast(`최대 ${max}개까지 고를 수 있어요`); return; }
    chip.classList.toggle('on');
  }

  /* ---------------- 시작 ---------------- */
  window.TITO_APP = { go, back, routes: Object.keys(SCR), specs: SCR, current: () => Object.assign({}, cur, { el: undefined, sheetEl: undefined }), screenHTML, sheetHTML: (spec) => `<span class="handle"></span>${body(spec)}${spec.cta ? ctabar(spec.cta) : ''}`, hydrate };
  const start = parse(location.hash);
  stack[0] = { base: start.base, ov: null };
  hist('replaceState', { n: 0 }, url(start.base, null));
  apply(start.base, null, 'none');
  if (start.ov) go(start.ov);
})();
