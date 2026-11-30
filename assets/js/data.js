/* 티토 모바일 웹 프로토타입 · 화면 데이터
   Figma 04 디자인 페이지와 같은 화면 명세(spec)입니다. 사람, 밋업, 후기, 숫자는 모두 예시입니다. */
(function () {
  const wt = (o, to) => Object.assign({}, o, { to });

  const M1 = { title: 'AI가 바꾸는 실험실', theme: 'AI × 실험과학', meta: '12월 4일 (목) 19:30 · 궁동', seats: '24명 중 5자리 남음', badge: '모집 중', tone: 'Brand', to: 'A-04', img: 'm1' };
  const M2 = { title: '논문 밖의 문장, 연구자의 글쓰기', theme: '글쓰기', meta: '12월 11일 (목) 19:30 · 봉명동', seats: '2자리 남음', seatTone: 'danger', badge: '마감 임박', tone: 'Danger', to: 'A-04', img: 'm2' };
  const M3 = { title: '에너지와 기후, 같은 문제 다른 시선', theme: '에너지 · 환경', meta: '12월 18일 (목) 19:30 · 도룡동', seats: '정원 마감 · 대기 3명', seatTone: 'sub', badge: '대기 가능', tone: 'Warning', to: 'A-04W', img: 'm3' };
  const M4 = { title: '박사 뒤의 길: 학계, 출연연, 기업 연구소', theme: '커리어', meta: '1월 8일 (목) 19:30 · 궁동', seats: '12월 20일 모집 시작', seatTone: 'sub', badge: '공개 예정', tone: 'Neutral', to: 'A-04', img: 'm4' };
  const P1 = { title: '첫 티토: 분야를 넘는 3분 연구 소개', theme: '오픈 테마', meta: '11월 21일 (금) 19:00 · 궁동', seats: '후기 12개 · 평균 4.8', seatTone: 'sub', badge: '지난 밋업', tone: 'Neutral', to: 'A-05', img: 'p1' };

  const R = [
    { rating: 5, text: '실험하는 분들의 고민을 들으니 제 모델이 왜 현장에서 안 쓰이는지 알겠더라고요. 다음 달에도 가요.', who: '출연연 · 연구원 · AI · 첫 티토' },
    { rating: 5, text: '3분 소개가 생각보다 재밌었어요. 다른 분야 사람에게 내 연구를 설명하는 연습이 됐어요.', who: '대학원 · 박사과정 · 화학 · 첫 티토' },
    { rating: 4, text: '테이블이 잘 섞여 있어서 대화가 끊기지 않았어요. 장소가 조금 좁았던 건 아쉬워요.', who: '기업 연구소 · 연구원 · 배터리 · 첫 티토' }
  ];

  const MEM = [
    { name: '김서윤', org: 'KAIST · 박사과정', field: '생명과학', me: true, color: '#EDE7FF', ink: '#5B3BF0' },
    { name: '박도현', org: 'ETRI · 선임연구원', field: 'AI 반도체', to: 'D-06', color: '#E3F0FF', ink: '#1B64DA' },
    { name: '이하린', org: '충남대 · 박사후연구원', field: '환경공학', to: 'D-06', color: '#E2F6EC', ink: '#0A8B60' },
    { name: '정민재', org: 'KRISS · 연구원', field: '양자 센서', to: 'D-06', color: '#FFF1E0', ink: '#C25E00' },
    { name: '오세린', org: 'KRIBB · 연구원', field: '합성생물학', to: 'D-06', color: '#FDE8F0', ink: '#C2255C' }
  ];

  const info1 = [['calendar', '12월 4일 (목) 19:30 ~ 21:30'], ['map-pin', '유성구 궁동 · 정확한 장소는 확정 뒤 안내'], ['users', '정원 24명 · 4~6명씩 테이블'], ['ticket', '참가비 15,000원 · 음료 포함']];
  const info3 = [['calendar', '12월 18일 (목) 19:30 ~ 21:30'], ['map-pin', '유성구 도룡동 · 정확한 장소는 확정 뒤 안내'], ['users', '정원 24명 · 지금 대기 3명'], ['ticket', '참가비 15,000원 · 음료 포함']];
  const agenda = [['19:30', '입장과 이름표 받기'], ['19:40', '3분 연구 소개', '테이블마다 한 사람씩 돌아가며'], ['20:20', '테마 대화', '대화 카드 세 장으로 이어 가요'], ['21:00', '자리 섞어 자유 네트워킹'], ['21:30', '마무리']];

  const detail = (m, badges, infos) => {
    const w3 = m.img === 'm3';
    return [
      { t: 'mhead', img: m.img, title: m.title, badges },
      { t: 'infos', items: infos, pt: 4, pb: 20 },
      { t: 'band' }, { t: 'h', text: '이런 대화를 나눠요' },
      { t: 'text', text: w3 ? '에너지를 만드는 사람, 기후를 재는 사람, 정책을 연구하는 사람이 한 테이블에서 같은 문제를 각자의 언어로 이야기해요.' : 'AI가 실험 설계와 분석을 어떻게 바꾸고 있는지, 실험하는 사람과 모델을 만드는 사람이 한 테이블에서 이야기해요. 서로의 연구실에서 실제로 쓰는 도구와 막히는 지점을 나눠요.', pb: 4 },
      { t: 'chips', items: w3 ? ['탄소 중립', '배터리', '기후 모델', '정책'] : ['실험 자동화', '데이터 분석', '연구 도구', '협업'], pt: 8, pb: 20, static: true },
      { t: 'band' }, { t: 'h', text: '진행 순서' }, { t: 'timeline', items: agenda, pb: 16 },
      { t: 'band' }, { t: 'h', text: '이런 분께 추천해요' },
      { t: 'notice', items: w3 ? ['에너지, 환경, 기후를 서로 다른 각도에서 연구하는 분', '정책과 기술 사이를 오가는 분', '다른 분야와 공동연구를 찾는 분'] : ['실험 데이터를 다루며 AI 도입을 고민하는 분', '모델을 만들지만 현장 데이터가 궁금한 분', '다른 분야 연구자와 공동연구 씨앗을 찾는 분'], pb: 16 },
      { t: 'band' }, { t: 'h', text: '참가자 후기', more: { label: '12개 모두 보기', to: 'A-05' } },
      { t: 'reviews', rail: true, items: R },
      { t: 'band' }, { t: 'h', text: '꼭 확인해 주세요' },
      { t: 'notice', items: ['정확한 장소는 참가가 확정되면 알려 드려요.', 'D-3까지 취소하면 전액, D-2부터 D-1까지는 50%를 환불해요. 당일 취소와 불참은 환불되지 않아요.', '함께할 그룹은 D-2 오후 6시에 공개돼요.'] }
    ];
  };
  const shareTop = { t: 'back', right: [{ i: 'share', to: 'T-SHARE' }] };
  const B1 = [['모집 중', 'Brand'], ['AI × 실험과학', 'Neutral']];

  const POS = ['석사과정', '박사과정', '박사후연구원', '연구원', '교수'];
  const FIELDS = ['생명과학', '화학·소재', '물리·천문', '전기·전자', '기계·항공', '컴퓨터·AI', '수학·통계', '에너지·환경', '의학·보건', '인문·사회'];

  const AP = [
    { t: 'textarea', label: '이번 밋업에서 나누고 싶은 연구 이야기', value: '크라이오전자현미경 데이터 분석을 AI로 줄여 본 경험', max: 100, h: 104 },
    { t: 'chips', label: '참여 목적 (여러 개)', items: ['다른 분야 연구자 만나기', '공동연구 기회', '진로·커리어 이야기', '연구 고민 나누기'], on: [0, 1] },
    { t: 'h', text: '그룹 배정 선호', pt: 16, pb: 4 },
    { t: 'options', items: [{ title: '다른 분야와 섞이고 싶어요' }, { title: '비슷한 분야와 깊게 이야기할래요' }, { title: '상관없어요' }], on: 0 },
    { t: 'checks', items: [{ label: '같은 그룹에 표시 이름, 기관, 분야가 보여요', req: true }, { label: '환불 규정을 확인했어요', req: true, link: true }], on: [0, 1], pt: 16 }
  ];

  const S = [];
  /* ---------- A 둘러보기 ---------- */
  S.push(
    { id: 'A-01', name: '랜딩', top: { t: 'logo', right: [{ label: '시작하기', to: 'B-01' }] }, body: [
      { t: 'hero', kicker: '대전 연구자 학술 네트워킹', title: '다른 연구실,\n같은 테이블', sub: '검증된 연구자들과 연구 테마별 소그룹으로 만나 분야를 넘는 대화를 나눠요.', buttons: [{ label: '밋업 둘러보기', to: 'A-03G' }, { label: '시작하기', style: 'Tertiary', to: 'B-01' }] },
      { t: 'band' }, { t: 'h', text: '티토는 이런 곳이에요' },
      { t: 'feature3', items: [{ icon: 'shield', title: '검증된 연구자만', text: '기관 이메일이나 증빙 서류로 확인한 연구자만 참여해요.' }, { icon: 'users', title: '테마별 4~6명 테이블', text: '분야가 고루 섞이도록 운영진이 그룹을 짜요.' }, { icon: 'link', title: '행사 뒤에도 이어지는 관계', text: '서로 동의하면 명함을 교환해요.' }], pb: 20 },
      { t: 'band' }, { t: 'h', text: '이렇게 진행돼요' },
      { t: 'howto', items: [['연구자 인증', '기관 이메일이면 1분이면 끝나요'], ['밋업 신청', '관심 테마를 골라 신청해요'], ['그룹 공개', '이틀 전에 함께할 테이블을 알려 드려요'], ['대화와 연결', '3분 연구 소개로 시작해 명함을 나눠요']], pb: 12 },
      { t: 'band' }, { t: 'h', text: '다가오는 밋업', more: { label: '전체', to: 'A-03G' } },
      { t: 'meetups', items: [wt(M1, 'A-04G'), wt(M2, 'A-04G')] },
      { t: 'h', text: '참가자 후기', more: { label: '더보기', to: 'A-05' } },
      { t: 'reviews', rail: true, items: R },
      { t: 'h', text: '자주 묻는 질문' },
      { t: 'faq', items: [['누가 참여할 수 있나요?', '대학원생, 박사후연구원, 대학·출연연·기업 연구소 연구원, 교수라면 누구나 참여할 수 있어요.'], ['혼자 가도 괜찮을까요?', '대부분 혼자 와요. 3분 연구 소개와 대화 카드로 자연스럽게 시작해요.'], ['참가비는 얼마인가요?', '밋업마다 다르고 보통 15,000원이에요. 음료가 포함돼요.'], ['소개팅이나 친목 모임인가요?', '아니요. 연구 테마로 대화하는 학술 네트워킹 밋업이에요.']], open: 0, pb: 24 },
      { t: 'footer' }] },
    { id: 'A-02', name: '홈', page: true, top: { t: 'logo', right: [{ i: 'bell', to: 'H-01', dot: true }] }, tab: 'home', body: [
      { t: 'title', text: '서윤 님, 반가워요', sub: '이번 달에도 좋은 대화가 기다리고 있어요', pt: 8, pb: 8 },
      { t: 'card-next', status: ['참가 확정', 'Success'], dday: 'D-5', title: 'AI가 바꾸는 실험실', meta: '12월 4일 (목) 19:30 · 궁동', note: '함께할 테이블은 12월 2일 18시에 공개돼요', to: 'F-03' },
      { t: 'h', text: '이번 달 밋업', more: { label: '전체 보기', to: 'A-03' } },
      { t: 'meetups', layout: 'rail', items: [M2, M3, M4] },
      { t: 'h', text: '관심 테마로 찾아보기', pt: 8 },
      { t: 'chips', scroll: true, items: ['AI × 실험과학', '글쓰기', '에너지 · 환경', '커리어', '바이오', '반도체'], to: ['A-03', 'A-03', 'A-03', 'A-03', 'A-03', 'A-03'] },
      { t: 'h', text: '최근 후기', more: { label: '더보기', to: 'A-05' } },
      { t: 'reviews', rail: true, items: R }] },
    { id: 'A-02U', name: '홈 · 인증 전', page: true, top: { t: 'logo', right: [{ i: 'bell', to: 'H-01' }] }, tab: 'home', body: [
      { t: 'title', text: '서윤 님, 반가워요', sub: '연구자 인증을 마치면 밋업을 신청할 수 있어요', pt: 8, pb: 8 },
      { t: 'banner', tone: 'Brand', icon: 'shield', title: '연구자 인증을 마쳐 주세요', text: '기관 이메일이면 1분이면 끝나요', to: 'C-01' },
      { t: 'h', text: '이번 달 밋업', more: { label: '전체 보기', to: 'A-03' } },
      { t: 'meetups', layout: 'rail', items: [wt(M1, 'A-04U'), wt(M2, 'A-04U'), wt(M3, 'A-04U')] },
      { t: 'h', text: '최근 후기', more: { label: '더보기', to: 'A-05' } },
      { t: 'reviews', rail: true, items: R }] },
    { id: 'A-02N', name: '홈 · 첫 방문', page: true, top: { t: 'logo', right: [{ i: 'bell', to: 'H-01' }] }, tab: 'home', body: [
      { t: 'title', text: '서윤 님, 환영해요', sub: '연구자 인증을 마쳤어요. 첫 밋업을 골라 보세요', pt: 8, pb: 8 },
      { t: 'banner', tone: 'Success', icon: 'badge', title: '인증 연구자가 됐어요', text: 'KAIST · 2027년 11월 20일까지 유지돼요' },
      { t: 'h', text: '모집 중인 밋업', more: { label: '전체 보기', to: 'A-03' } },
      { t: 'meetups', items: [M1, M2] },
      { t: 'h', text: '최근 후기', more: { label: '더보기', to: 'A-05' } },
      { t: 'reviews', rail: true, items: R }] },
    { id: 'A-03', name: '밋업 목록', page: true, top: { t: 'title', title: '밋업', right: [{ i: 'bell', to: 'H-01' }] }, tab: 'meetups', body: [
      { t: 'chips', scroll: true, single: true, items: ['전체', '모집 중', '이번 주', 'AI × 실험과학', '글쓰기', '커리어'], on: [0], pt: 4, pb: 4 },
      { t: 'h', text: '12월', pt: 12 }, { t: 'meetups', items: [M1, M2, M3] },
      { t: 'h', text: '1월', pt: 20 }, { t: 'meetups', items: [M4] },
      { t: 'h', text: '지난 밋업', pt: 20 }, { t: 'meetups', items: [P1] }] },
    { id: 'A-03G', name: '밋업 목록 · 게스트', page: true, top: { t: 'back', title: '밋업', right: [{ label: '시작하기', to: 'B-01' }] }, body: [
      { t: 'chips', scroll: true, single: true, items: ['전체', '모집 중', '이번 주', 'AI × 실험과학', '글쓰기', '커리어'], on: [0], pt: 4, pb: 4 },
      { t: 'h', text: '12월', pt: 12 }, { t: 'meetups', items: [wt(M1, 'A-04G'), wt(M2, 'A-04G'), wt(M3, 'A-04G')] },
      { t: 'h', text: '1월', pt: 20 }, { t: 'meetups', items: [wt(M4, 'A-04G')] }] },
    { id: 'A-04', name: '밋업 상세', top: shareTop, cta: { label: '신청하기', to: 'E-01', note: '24명 중 5자리 남았어요' }, body: detail(M1, B1, info1) },
    { id: 'A-04G', name: '밋업 상세 · 게스트', top: shareTop, cta: { label: '신청하기', to: 'A-06', note: '24명 중 5자리 남았어요' }, body: detail(M1, B1, info1) },
    { id: 'A-04U', name: '밋업 상세 · 인증 전', top: shareTop, cta: { label: '신청하기', to: 'A-07', note: '24명 중 5자리 남았어요' }, body: detail(M1, B1, info1) },
    { id: 'A-04W', name: '밋업 상세 · 대기 가능', top: shareTop, cta: { label: '대기 신청하기', to: 'E-04', note: '정원이 찼어요 · 지금 대기 3명' }, body: detail(M3, [['대기 가능', 'Warning'], ['에너지 · 환경', 'Neutral']], info3) },
    { id: 'A-05', name: '밋업 후기', top: { t: 'back', title: '참가자 후기' }, body: [
      { t: 'stats', items: [['4.8', '평균 만족도'], ['12개', '후기'], ['92%', '다시 올래요']], pt: 12 },
      { t: 'chips', scroll: true, single: true, items: ['전체', '오픈 테마', 'AI × 실험과학', '글쓰기'], on: [0], pt: 8 },
      { t: 'reviews', items: R.concat([{ rating: 5, text: '혼자 갔는데 진행이 자연스러워서 어색할 틈이 없었어요.', who: '대학원 · 석사과정 · 기계 · 첫 티토' }]) }] },
    { id: 'A-06', name: '로그인 안내 시트', sheet: true, body: [{ t: 'result', icon: 'lock', title: '로그인하고 신청을 이어가세요', text: '티토는 연구자 인증을 마친 분들만 참여해요. 로그인하면 보던 밋업으로 돌아와요.', pt: 20 }], cta: { label: '로그인하고 계속하기', to: 'B-01', secondary: { label: '닫기', to: 'CLOSE' } } },
    { id: 'A-07', name: '인증 안내 시트', sheet: true, body: [{ t: 'result', icon: 'shield', title: '연구자 인증 뒤 신청할 수 있어요', text: '기관 이메일이면 1분, 증빙 서류는 1~2 영업일이 걸려요. 인증을 마치면 보던 밋업으로 돌아와요.', pt: 20 }], cta: { label: '인증하러 가기', to: 'C-01', secondary: { label: '나중에', to: 'CLOSE' } } }
  );

  /* ---------- B 가입·로그인 ---------- */
  S.push(
    { id: 'B-01', name: '시작하기', top: { t: 'close' }, body: [{ t: 'custom', k: 'start', pt: 112 }], bottom: [{ t: 'custom', k: 'social', kakao: 'B-06', email: 'B-03', login: 'B-02' }] },
    { id: 'B-02', name: '이메일 로그인', top: { t: 'back' }, cta: { label: '로그인', to: 'A-02' }, body: [
      { t: 'title', text: '이메일로 로그인' },
      { t: 'input', label: '이메일', value: 'seoyun.kim@gmail.com', type: 'email' },
      { t: 'input', label: '비밀번호', value: 'tito2026!!', type: 'password', right: '보기' },
      { t: 'custom', k: 'link', text: '비밀번호를 잊었어요', to: 'B-09' }] },
    { id: 'B-03', name: '이메일 입력', top: { t: 'close' }, cta: { label: '인증 코드 받기', to: 'B-04' }, body: [
      { t: 'progress', step: 1, total: 4 }, { t: 'title', text: '이메일을 알려 주세요', sub: '개인 이메일도 괜찮아요. 연구자 인증은 다음 단계에서 따로 해요.' },
      { t: 'input', label: '이메일', value: 'seoyun.kim@gmail.com', type: 'email' }] },
    { id: 'B-04', name: '이메일 인증 코드', top: { t: 'back' }, cta: { label: '확인', to: 'B-05' }, body: [
      { t: 'progress', step: 2, total: 4 }, { t: 'title', text: '메일로 받은 코드 6자리를\n입력해 주세요', sub: 'seoyun.kim@gmail.com' },
      { t: 'otp', filled: 3, timer: 161, code: '482193' }] },
    { id: 'B-05', name: '비밀번호 설정', top: { t: 'back' }, cta: { label: '다음', to: 'B-06' }, body: [
      { t: 'progress', step: 3, total: 4 }, { t: 'title', text: '비밀번호를 정해 주세요' },
      { t: 'input', label: '비밀번호', value: 'tito2026!!', type: 'password', right: '보기' },
      { t: 'input', label: '비밀번호 확인', value: 'tito2026!!', type: 'password', pb: 4 },
      { t: 'custom', k: 'rules', items: [['8자 이상', true], ['영문과 숫자 포함', true], ['두 번 똑같이 입력', true]] }] },
    { id: 'B-06', name: '약관 동의', top: { t: 'back' }, cta: { label: '동의하고 계속하기', to: 'B-07' }, body: [
      { t: 'progress', step: 4, total: 4 }, { t: 'title', text: '티토 이용을 위해\n동의해 주세요' },
      { t: 'checks', all: '모두 동의해요', items: [{ label: '서비스 이용약관', req: true, link: true }, { label: '개인정보 수집과 이용', req: true, link: true }, { label: '만 19세 이상이에요', req: true }, { label: '새 밋업 소식 메일 받기', req: false }], on: [0, 1, 2, 3] }] },
    { id: 'B-07', name: '기본 정보', top: { t: 'back' }, cta: { label: '가입 완료', to: 'B-08' }, body: [
      { t: 'title', text: '어떻게 불러 드릴까요?' },
      { t: 'input', label: '실명', value: '김서윤', help: '체크인 명단 확인에만 쓰고, 다른 참가자에게는 보이지 않아요.' },
      { t: 'input', label: '표시 이름', value: '서윤', help: '같은 그룹 사람들에게 보이는 이름이에요.' }] },
    { id: 'B-08', name: '가입 완료', top: { t: 'none' }, cta: { label: '연구자 인증하기', to: 'C-01', secondary: { label: '둘러볼게요', to: 'A-02U' } }, body: [
      { t: 'result', icon: 'smile', title: '반가워요, 서윤 님', text: '연구자 인증을 마치면 밋업을 신청할 수 있어요.', pt: 72 },
      { t: 'gap', h: 12 },
      { t: 'feature3', items: [{ icon: 'calendar', title: '밋업 신청과 대기', text: '관심 테마 밋업에 신청하고, 자리가 없으면 대기할 수 있어요.' }, { icon: 'users', title: '그룹 미리 보기', text: '이틀 전에 함께할 테이블 멤버를 알려 드려요.' }, { icon: 'link', title: '명함 교환', text: '밋업이 끝나면 서로 동의한 사람과 연락처를 나눠요.' }] }] },
    { id: 'B-09', name: '비밀번호 찾기', top: { t: 'back' }, cta: { label: '재설정 메일 받기', to: 'B-10' }, body: [
      { t: 'title', text: '가입한 이메일을 알려 주세요', sub: '비밀번호를 다시 정할 수 있는 링크를 보내 드려요.' },
      { t: 'input', label: '이메일', value: 'seoyun.kim@gmail.com', type: 'email' }] },
    { id: 'B-10', name: '메일 발송 완료', top: { t: 'close', back: 'B-02' }, cta: { label: '로그인으로 돌아가기', to: 'B-02' }, body: [
      { t: 'result', icon: 'mail', title: '메일을 보냈어요', text: 'seoyun.kim@gmail.com으로 보낸 링크를 30분 안에 눌러 주세요. 메일이 안 보이면 스팸함도 확인해 주세요.', pt: 96 },
      { t: 'custom', k: 'resend', pt: 16 }] }
  );

  /* ---------- C 연구자 인증 ---------- */
  S.push(
    { id: 'C-01', name: '인증 방법 선택', top: { t: 'close' }, body: [
      { t: 'title', text: '연구자임을 확인할게요', sub: '티토는 검증된 연구자만 모이는 밋업이에요. 한 번 인증하면 1년 동안 유지돼요.' },
      { t: 'options', noRadio: true, items: [{ icon: 'mail', title: '기관 이메일로 인증', sub: 'ac.kr, re.kr 같은 기관 메일로 바로 끝나요', tag: '1분' }, { icon: 'file', title: '증빙 서류로 인증', sub: '재학·재직·학위 증명서나 연구원증을 올려 주세요', tag: '1~2 영업일' }], to: ['C-02', 'C-05'] },
      { t: 'h', text: '이런 분이 참여할 수 있어요', pt: 28 },
      { t: 'notice', items: ['대학원생 (석사과정, 박사과정, 수료)', '박사후연구원, 연구교수', '대학·출연연·기업 연구소 연구원', '교수'] }] },
    { id: 'C-02', name: '기관 이메일', top: { t: 'back' }, cta: { label: '인증 코드 받기', to: 'C-03' }, body: [
      { t: 'title', text: '기관 이메일을 입력해 주세요', sub: '코드를 보내 드릴게요. 받은 코드만 확인하면 끝나요.' },
      { t: 'input', label: '기관 이메일', value: 'seoyun@kaist.ac.kr', type: 'email', help: 'KAIST 메일이에요', domain: true },
      { t: 'banner', tone: 'Info', icon: 'building', title: '지원하는 기관', text: 'KAIST, 충남대, ETRI, KRISS, KRIBB 등 대전의 대학과 출연연, 기업 연구소' },
      { t: 'custom', k: 'link', text: '기관 메일이 없나요? 서류로 인증하기', to: 'C-05' }] },
    { id: 'C-03', name: '인증 코드', top: { t: 'back' }, cta: { label: '확인', to: 'C-04' }, body: [
      { t: 'title', text: '기관 메일로 받은 코드를\n입력해 주세요', sub: 'seoyun@kaist.ac.kr' },
      { t: 'otp', filled: 4, timer: 132, code: '731905' }] },
    { id: 'C-04', name: '인증 완료', top: { t: 'none' }, cta: { label: '프로필 만들기', to: 'D-01', secondary: { label: '나중에', to: 'A-02N' } }, body: [
      { t: 'result', icon: 'badge', title: '연구자 인증을 마쳤어요', text: '이제 밋업을 신청할 수 있어요.', pt: 72 },
      { t: 'kv', card: true, items: [['기관', 'KAIST'], ['방법', '기관 이메일'], ['유효기간', '2027년 11월 20일까지']], pt: 16 },
      { t: 'text', text: '프로필을 완성하면 다른 분야가 고루 섞이도록 그룹을 짜 드려요.', st: 'sub', pt: 8, align: 'center' }] },
    { id: 'C-05', name: '증빙 서류', top: { t: 'back' }, cta: { label: '제출하기', to: 'C-06' }, body: [
      { t: 'title', text: '증빙 서류를 올려 주세요', sub: '운영진이 1~2 영업일 안에 확인해요.' },
      { t: 'input', label: '소속 기관', value: 'KAIST 생명과학과' },
      { t: 'chips', label: '과정·직위', single: true, items: POS, on: [1] },
      { t: 'chips', label: '서류 종류', single: true, items: ['재학증명서', '재직증명서', '학위증명서', '연구원증'], on: [0] },
      { t: 'upload', label: '파일', file: ['재학증명서_김서윤.pdf', '482KB · PDF'] },
      { t: 'notice', items: ['주민등록번호 뒷자리는 가리고 올려 주세요.', '서류는 심사가 끝나고 30일이 지나면 삭제돼요.'] }] },
    { id: 'C-06', name: '심사 중', top: { t: 'none' }, cta: { label: '프로필 먼저 만들기', to: 'D-01', secondary: { label: '홈으로', to: 'A-02U' } }, body: [
      { t: 'result', icon: 'clock', title: '서류를 확인하고 있어요', text: '1~2 영업일 안에 결과를 메일로 알려 드릴게요.', pt: 72 },
      { t: 'steps', items: [{ title: '제출 완료', sub: '11월 20일 (금) 15:20', state: 'done' }, { title: '운영진 심사', sub: '11월 23일 (월)까지', state: 'now' }, { title: '결과 안내', sub: '메일과 알림으로 보내 드려요', state: 'todo' }], pt: 24 }] },
    { id: 'C-07', name: '반려', top: { t: 'back' }, cta: { label: '다시 제출하기', to: 'C-05' }, body: [
      { t: 'title', text: '서류를 다시 확인해 주세요' },
      { t: 'banner', tone: 'Danger', icon: 'alert', title: '반려 사유', text: '서류에서 소속 기관명을 확인할 수 없어요. 기관명이 보이도록 전체 페이지를 올려 주세요.' },
      { t: 'h', text: '이렇게 올려 주세요', pt: 20 },
      { t: 'notice', items: ['발급일이 3개월 안인 서류', '이름과 기관명이 모두 보이는 전체 페이지', '주민등록번호 뒷자리는 가리기'] },
      { t: 'kv', card: true, items: [['제출한 서류', '재학증명서'], ['제출일', '11월 19일 (목)'], ['반려 횟수', '1회']], pt: 12 },
      { t: 'custom', k: 'link', text: '기관 이메일로 인증하기', to: 'C-02', pt: 12 }] }
  );

  /* ---------- D 프로필 ---------- */
  S.push(
    { id: 'D-01', name: '프로필 1/3 기본', top: { t: 'close' }, cta: { label: '다음', to: 'D-02' }, body: [
      { t: 'progress', step: 1, total: 3 }, { t: 'title', text: '그룹 멤버에게 보일\n프로필을 만들어요', sub: '밋업에서 같은 테이블 사람들이 보게 돼요.' },
      { t: 'input', label: '표시 이름', value: '서윤' },
      { t: 'input', label: '소속 기관', value: 'KAIST', disabled: true, help: '연구자 인증으로 채웠어요' },
      { t: 'chips', label: '과정·직위', single: true, items: POS, on: [1] }] },
    { id: 'D-02', name: '프로필 2/3 연구 분야', top: { t: 'back' }, cta: { label: '다음', to: 'D-03' }, body: [
      { t: 'progress', step: 2, total: 3 }, { t: 'title', text: '어떤 분야를 연구하나요?', sub: '분야가 고루 섞이도록 그룹을 짤 때 써요.' },
      { t: 'chips', label: '분야 (최대 2개)', max: 2, items: FIELDS, on: [0] },
      { t: 'chips', label: '세부 키워드 (최대 5개)', max: 5, items: ['단백질 구조', '구조생물학', '크라이오전자현미경', '+ 직접 입력'], on: [0, 1, 2], pt: 16 }] },
    { id: 'D-03', name: '프로필 3/3 소개', top: { t: 'back' }, cta: { label: '프로필 완성', to: 'A-02N' }, body: [
      { t: 'progress', step: 3, total: 3 }, { t: 'title', text: '한 줄로 연구를 소개해 주세요' },
      { t: 'textarea', label: '한 줄 소개', value: '단백질이 어떻게 접히는지 전자현미경으로 들여다봐요', max: 60, h: 104, help: '다른 분야 사람도 이해할 수 있게 써 주세요.' },
      { t: 'chips', label: '관심 밋업 테마', items: ['AI × 실험과학', '글쓰기', '커리어', '에너지 · 환경', '창업'], on: [0, 2] },
      { t: 'input', label: '링크 (선택)', ph: '구글 스칼라, ORCID, 홈페이지', help: '명함을 교환한 사람에게만 보여요' }] },
    { id: 'D-04', name: '내 프로필', top: { t: 'back', title: '내 프로필', right: [{ label: '수정', to: 'D-05' }] }, body: [
      { t: 'text', text: '같은 그룹 멤버에게 이렇게 보여요', st: 'sub', pt: 8, pb: 4 },
      { t: 'profile', name: '서윤', initial: '서', org: 'KAIST · 박사과정', verified: true, fields: ['생명과학'], keywords: ['단백질 구조', '구조생물학', '크라이오전자현미경'], bio: '단백질이 어떻게 접히는지 전자현미경으로 들여다봐요' },
      { t: 'h', text: '관심 테마', pt: 20 }, { t: 'chips', items: ['AI × 실험과학', '커리어'], pt: 0, static: true, allOn: true },
      { t: 'h', text: '공개 범위', pt: 20 },
      { t: 'kv', card: true, items: [['같은 그룹', '표시 이름, 기관, 분야, 소개'], ['운영진', '실명, 체크인 명단'], ['연결된 사람', '이메일, 링크']] }] },
    { id: 'D-05', name: '프로필 수정', top: { t: 'back', title: '프로필 수정' }, cta: { label: '저장', to: 'BACK' }, body: [
      { t: 'input', label: '표시 이름', value: '서윤', pt: 12 },
      { t: 'chips', label: '과정·직위', single: true, items: POS, on: [1] },
      { t: 'chips', label: '분야 (최대 2개)', max: 2, items: FIELDS.slice(0, 6), on: [0] },
      { t: 'chips', label: '세부 키워드', max: 5, items: ['단백질 구조', '구조생물학', '크라이오전자현미경', '+ 추가'], on: [0, 1, 2] },
      { t: 'textarea', label: '한 줄 소개', value: '단백질이 어떻게 접히는지 전자현미경으로 들여다봐요', max: 60, h: 96 },
      { t: 'input', label: '링크', value: 'scholar.google.com/citations?user=seoyun' },
      { t: 'list', items: [{ title: '링크는 연결된 사람에게만 보이기', sub: '명함을 서로 교환한 사람', right: 'toggle-on' }] }] },
    { id: 'D-06', name: '참가자 프로필', top: { t: 'back', title: '참가자 프로필' }, body: [
      { t: 'profile', name: '박도현', initial: '도', org: 'ETRI · 선임연구원', verified: true, fields: ['AI 반도체'], keywords: ['NPU', '저전력 설계', '온디바이스 AI'], bio: '작은 칩에서 큰 모델을 돌리는 방법을 연구해요', pt: 12, color: '#E3F0FF', ink: '#1B64DA' },
      { t: 'h', text: '함께하는 밋업', pt: 20 },
      { t: 'summary', title: 'AI가 바꾸는 실험실', meta: '12월 4일 (목) 19:30 · B 테이블', img: 'm1' },
      { t: 'notice', items: ['실명, 이메일, 링크는 밋업이 끝난 뒤 명함을 교환하면 보여요.'], pt: 12 }] }
  );

  /* ---------- E 신청·대기 ---------- */
  S.push(
    { id: 'E-01', name: '신청서', top: { t: 'close' }, cta: { label: '15,000원 결제하고 신청하기', to: 'E-02' }, body: [
      { t: 'title', text: '신청서를 써 주세요', sub: '그룹을 짤 때 참고해요. 같은 그룹 멤버에게는 이야기 주제만 보여요.' },
      { t: 'summary', title: M1.title, meta: M1.meta, img: 'm1', badge: ['모집 중', 'Brand'] }].concat(AP) },
    { id: 'E-02', name: '결제', top: { t: 'back', title: '결제' }, cta: { label: '15,000원 결제하기', to: 'E-03' }, body: [
      { t: 'countdown', label: '자리를 잡아 두었어요', seconds: 892, sub: '시간 안에 결제하지 않으면 자리가 풀려요', pt: 12 },
      { t: 'summary', title: M1.title, meta: M1.meta, img: 'm1' },
      { t: 'h', text: '결제 수단', pt: 16, pb: 4 },
      { t: 'options', items: [{ title: '토스페이' }, { title: '카카오페이' }, { title: '신용·체크카드' }], on: 0 },
      { t: 'price', rows: [['참가비', '15,000원'], ['할인', '0원']], total: ['결제 금액', '15,000원'], pt: 16 },
      { t: 'notice', title: '환불 규정', items: ['D-3 23:59까지 취소하면 전액 환불', 'D-2부터 D-1까지는 50% 환불', '당일 취소와 불참은 환불되지 않아요'] }] },
    { id: 'E-03', name: '참가 확정', top: { t: 'none' }, cta: { label: '내 밋업 보기', to: 'F-03', secondary: { label: '홈으로', to: 'A-02' } }, body: [
      { t: 'result', icon: 'check', title: '참가가 확정됐어요', text: '12월 4일 (목) 19:30, 궁동에서 만나요.', pt: 56 },
      { t: 'summary', title: M1.title, meta: M1.meta, img: 'm1', badge: ['참가 확정', 'Success'], pt: 16 },
      { t: 'h', text: '앞으로 이렇게 진행돼요', pt: 24 },
      { t: 'steps', items: [{ title: '참가 확정', sub: '확정 메일을 보냈어요', state: 'done' }, { title: '그룹 공개', sub: '12월 2일 (화) 18:00', state: 'todo' }, { title: '하루 전 안내', sub: '12월 3일 (수) 12:00', state: 'todo' }, { title: '당일 체크인', sub: '12월 4일 (목) 19:30', state: 'todo' }] }] },
    { id: 'E-04', name: '대기 신청서', top: { t: 'close' }, cta: { label: '대기 신청하기', to: 'E-05', note: '지금 대기 3명 · 결제는 자리가 났을 때 해요' }, body: [
      { t: 'title', text: '대기 신청서를 써 주세요' },
      { t: 'banner', tone: 'Warning', icon: 'clock', title: '정원이 찼어요', text: '자리가 나면 대기 순서대로 알려 드려요. 결제는 그때 24시간 안에 하면 돼요.' },
      { t: 'summary', title: M3.title, meta: M3.meta, img: 'm3', badge: ['대기 가능', 'Warning'] }].concat(AP) },
    { id: 'E-05', name: '대기 등록 완료', top: { t: 'none' }, cta: { label: '내 밋업 보기', to: 'F-05', secondary: { label: '다른 밋업', to: 'A-03' } }, body: [
      { t: 'result', icon: 'clock', title: '대기 4번째로 등록했어요', text: '자리가 나면 메일과 알림으로 바로 알려 드릴게요.', pt: 56 },
      { t: 'summary', title: M3.title, meta: M3.meta, img: 'm3', badge: ['대기 4번째', 'Warning'], pt: 16 },
      { t: 'notice', title: '자리가 나면', items: ['알림을 받은 때부터 24시간 안에 결제하면 참가가 확정돼요.', '24시간이 지나면 다음 순서로 넘어가요.', '대기는 내 밋업에서 언제든 취소할 수 있어요.'], pt: 12 }] },
    { id: 'E-06', name: '자리 확보', top: { t: 'back' }, cta: { label: '결제하고 확정하기', to: 'E-02W', secondary: { label: '넘길게요', to: 'F-01' } }, body: [
      { t: 'title', text: '기다리던 자리가 났어요', sub: '24시간 안에 결제하면 참가가 확정돼요.' },
      { t: 'countdown', label: '남은 시간', seconds: 85268, sub: '12월 19일 (금) 15:20까지' },
      { t: 'summary', title: M3.title, meta: M3.meta, img: 'm3', badge: ['자리 확보', 'Brand'] },
      { t: 'notice', items: ['넘기면 다음 대기자에게 자리가 가요.', '결제한 뒤 취소하면 환불 규정이 적용돼요.'], pt: 12 }] },
    { id: 'E-02W', name: '결제 · 자리 확보', top: { t: 'back', title: '결제' }, cta: { label: '15,000원 결제하기', to: 'E-03W' }, body: [
      { t: 'countdown', label: '결제 기한', seconds: 85268, sub: '12월 19일 (금) 15:20까지 결제하면 확정돼요', pt: 12 },
      { t: 'summary', title: M3.title, meta: M3.meta, img: 'm3', badge: ['자리 확보', 'Brand'] },
      { t: 'h', text: '결제 수단', pt: 16, pb: 4 },
      { t: 'options', items: [{ title: '토스페이' }, { title: '카카오페이' }, { title: '신용·체크카드' }], on: 0 },
      { t: 'price', rows: [['참가비', '15,000원'], ['할인', '0원']], total: ['결제 금액', '15,000원'], pt: 16 },
      { t: 'notice', title: '환불 규정', items: ['D-3 23:59까지 취소하면 전액 환불', 'D-2부터 D-1까지는 50% 환불', '당일 취소와 불참은 환불되지 않아요'] }] },
    { id: 'E-03W', name: '참가 확정 · 대기에서', top: { t: 'none' }, cta: { label: '내 밋업 보기', to: 'F-01', secondary: { label: '홈으로', to: 'A-02' } }, body: [
      { t: 'result', icon: 'check', title: '참가가 확정됐어요', text: '12월 18일 (목) 19:30, 도룡동에서 만나요.', pt: 56 },
      { t: 'summary', title: M3.title, meta: M3.meta, img: 'm3', badge: ['참가 확정', 'Success'], pt: 16 },
      { t: 'h', text: '앞으로 이렇게 진행돼요', pt: 24 },
      { t: 'steps', items: [{ title: '참가 확정', sub: '확정 메일을 보냈어요', state: 'done' }, { title: '그룹 공개', sub: '12월 16일 (화) 18:00', state: 'todo' }, { title: '하루 전 안내', sub: '12월 17일 (수) 12:00', state: 'todo' }, { title: '당일 체크인', sub: '12월 18일 (목) 19:30', state: 'todo' }] }] },
    { id: 'E-07', name: '신청 취소 시트', sheet: true, body: [
      { t: 'custom', k: 'sheetTitle', text: '신청을 취소할까요?', sub: 'D-3 전이라 전액 환불돼요.' },
      { t: 'price', rows: [['결제 금액', '15,000원'], ['환불 비율', '100%']], total: ['환불 금액', '15,000원'], pt: 0 },
      { t: 'chips', label: '취소 이유 (선택)', single: true, items: ['일정이 바뀌었어요', '다른 밋업에 갈래요', '기타'], on: [] }],
      cta: { label: '취소하기', to: 'E-08', secondary: { label: '유지하기', to: 'CLOSE' } } },
    { id: 'E-07W', name: '대기 취소 시트', sheet: true, body: [
      { t: 'custom', k: 'sheetTitle', text: '대기를 취소할까요?', sub: '결제한 금액이 없어 바로 취소돼요. 다시 대기하면 맨 뒤 순서가 돼요.' }],
      cta: { label: '대기 취소하기', to: 'F-01', secondary: { label: '계속 기다릴게요', to: 'CLOSE' } } },
    { id: 'E-08', name: '취소 완료', top: { t: 'none' }, cta: { label: '내 밋업으로', to: 'F-01', secondary: { label: '다른 밋업', to: 'A-03' } }, body: [
      { t: 'result', icon: 'check', title: '신청을 취소했어요', text: '15,000원은 3~5 영업일 안에 결제한 수단으로 돌아가요.', pt: 56 },
      { t: 'h', text: '이런 밋업은 어때요?', pt: 28 },
      { t: 'meetups', items: [M2, M4] }] }
  );

  /* ---------- F 내 밋업 ---------- */
  const others = MEM.slice(1).map((m) => Object.assign({}, m, { to: 'F-08' }));
  S.push(
    { id: 'F-01', name: '내 밋업 · 예정', page: true, top: { t: 'title', title: '내 밋업', right: [{ i: 'bell', to: 'H-01' }] }, tab: 'mine', body: [
      { t: 'seg', items: ['예정', '지난'], on: 0, to: [null, 'F-02'], pt: 4 },
      { t: 'card-next', status: ['참가 확정', 'Success'], dday: 'D-5', title: M1.title, meta: M1.meta, note: '그룹은 12월 2일 (화) 18시에 공개돼요', to: 'F-03', pt: 8 },
      { t: 'card-next', status: ['대기 4번째', 'Warning'], dday: 'D-19', title: M3.title, meta: M3.meta, note: '자리가 나면 24시간 안에 결제하면 돼요', noteIcon: 'clock', to: 'F-05' }] },
    { id: 'F-02', name: '내 밋업 · 지난', page: true, top: { t: 'title', title: '내 밋업', right: [{ i: 'bell', to: 'H-01' }] }, tab: 'mine', body: [
      { t: 'seg', items: ['예정', '지난'], on: 1, to: ['F-01', null], pt: 4 },
      { t: 'card-next', status: ['참석 완료', 'Neutral'], dday: '11.21', title: P1.title, meta: '11월 21일 (금) 19:00 · 궁동 · B 테이블', note: '후기는 11월 28일까지 남길 수 있어요', noteIcon: 'star', to: 'F-07', pt: 8 },
      { t: 'card-next', status: ['취소함', 'Neutral'], dday: '11.7', title: '연구 데이터 공유, 어디까지 괜찮을까', meta: '11월 7일 (금) 19:30 · 봉명동', note: '15,000원 환불 완료', noteIcon: 'refresh', muted: true }] },
    { id: 'F-03', name: '확정 · 공개 전', top: { t: 'back', title: '내 밋업' }, cta: { label: '그룹 공개 전이에요', disabled: true, note: '12월 2일 (화) 18:00에 함께할 테이블이 열려요' }, body: [
      { t: 'status', title: '참가 확정', right: 'D-5', icon: 'check', text: '함께할 테이블은 12월 2일 (화) 18시에 공개돼요.', pt: 12 },
      { t: 'title', text: M1.title, pt: 16, pb: 4 },
      { t: 'infos', items: [['calendar', '12월 4일 (목) 19:30 ~ 21:30'], ['ticket', '15,000원 결제 완료 · 토스페이']], pb: 12 },
      { t: 'map', place: '카페 랩노트 2층 세미나실', address: '대전 유성구 궁동로18번길 24' },
      { t: 'band' }, { t: 'h', text: '준비해 주세요' },
      { t: 'notice', items: ['3분 안에 내 연구를 소개할 이야기 하나', '명함 (선택, 티토 안에서도 교환할 수 있어요)'] },
      { t: 'band' }, { t: 'h', text: '진행 순서' }, { t: 'timeline', items: agenda },
      { t: 'band' }, { t: 'h', text: '내 신청 내용' },
      { t: 'kv', card: true, left: true, items: [['이야기', '크라이오전자현미경 데이터 분석을 AI로 줄여 본 경험'], ['배정 선호', '다른 분야와 섞이고 싶어요'], ['참여 목적', '다른 분야 연구자, 공동연구']] },
      { t: 'list', items: [{ title: '신청 취소', sub: 'D-3까지 전액 환불돼요', danger: true, to: 'E-07' }] }] },
    { id: 'F-04', name: '확정 · 내 그룹', top: { t: 'back', title: '내 밋업' }, cta: { label: '체크인하기', to: 'F-06', note: '체크인은 당일 18:30부터 열려요' }, body: [
      { t: 'status', title: 'B 테이블 · 5명', right: 'D-2', icon: 'users', text: '12월 4일 (목) 19:30 · 카페 랩노트 2층', pt: 12 },
      { t: 'h', text: '함께할 사람들', pt: 20 },
      { t: 'members', card: true, items: MEM },
      { t: 'h', text: '오늘의 대화 카드', pt: 20 },
      { t: 'list', card: true, items: [{ icon: 'message', title: '요즘 연구실에서 가장 오래 걸리는 일은?', right: 'none' }, { icon: 'message', title: 'AI에게 맡기고 싶은 실험 과정 하나', right: 'none' }, { icon: 'message', title: '다른 분야에서 빌려 오고 싶은 도구', right: 'none' }] },
      { t: 'h', text: '장소', pt: 20 },
      { t: 'map', place: '카페 랩노트 2층 세미나실', address: '대전 유성구 궁동로18번길 24' }] },
    { id: 'F-05', name: '대기 상세', top: { t: 'back', title: '내 밋업' }, body: [
      { t: 'status', title: '대기 4번째', icon: 'clock', text: '앞에 3명이 기다리고 있어요. 자리가 나면 메일과 알림으로 알려 드려요.', pt: 12 },
      { t: 'summary', title: M3.title, meta: M3.meta, img: 'm3', badge: ['정원 마감', 'Neutral'], to: 'A-04W' },
      { t: 'h', text: '자리가 나면', pt: 20 },
      { t: 'steps', items: [{ title: '자리 확보 알림', sub: '메일과 앱 알림으로 보내 드려요', state: 'todo' }, { title: '24시간 안에 결제', sub: '기한이 지나면 다음 순서로 넘어가요', state: 'todo' }, { title: '참가 확정', state: 'todo' }] },
      { t: 'list', items: [{ title: '대기 취소', sub: '결제한 금액이 없어 바로 취소돼요', danger: true, to: 'E-07W' }] }] },
    { id: 'F-06', name: '당일 체크인', top: { t: 'close' }, body: [
      { t: 'title', text: 'B 테이블로 오세요', sub: '입구에서 이 화면을 보여 주세요', center: true, pt: 16 },
      { t: 'qr', code: '4827', caption: '체크인 번호' },
      { t: 'kv', card: true, items: [['이름', '서윤 (김서윤)'], ['테이블', 'B 테이블 · 5명'], ['시작', '19:30']], pt: 8 },
      { t: 'text', text: '화면 밝기를 가장 밝게 올려 주세요.', st: 'small', align: 'center', pt: 8 }] },
    { id: 'F-07', name: '지난 밋업', top: { t: 'back', title: '지난 밋업' }, body: [
      { t: 'status', title: '참석 완료', icon: 'check', text: '11월 21일 (금) 19:00 · 궁동 · B 테이블', pt: 12 },
      { t: 'banner', tone: 'Brand', icon: 'star', title: '후기를 남겨 주세요', text: '11월 28일까지 · 1분이면 충분해요', to: 'G-01' },
      { t: 'h', text: '같은 테이블이었던 사람들', more: { label: '명함 교환', to: 'F-08' }, pt: 20 },
      { t: 'members', card: true, items: others },
      { t: 'summary', title: P1.title, meta: '11월 21일 (금) 19:00 · 궁동', img: 'p1', pt: 16 }] },
    { id: 'F-08', name: '명함 교환', top: { t: 'back', title: '명함 교환' }, body: [
      { t: 'text', text: '서로 수락하면 이메일과 링크가 보여요. 12월 5일까지 보낼 수 있어요.', st: 'sub', pt: 12, pb: 4 },
      { t: 'h', text: '받은 요청', pt: 16, pb: 0 },
      { t: 'connect', items: [{ name: '이하린', org: '충남대 · 박사후연구원 · 환경공학', state: 'accept', to: 'T-ACC', color: '#E2F6EC', ink: '#0A8B60' }] },
      { t: 'h', text: '같은 테이블', pt: 16, pb: 0 },
      { t: 'connect', items: [{ name: '박도현', org: 'ETRI · AI 반도체', state: 'connected', to: 'H-04', color: '#E3F0FF', ink: '#1B64DA' }, { name: '정민재', org: 'KRISS · 양자 센서', state: 'sent', color: '#FFF1E0', ink: '#C25E00' }, { name: '오세린', org: 'KRIBB · 합성생물학', state: 'send', to: 'T-REQ', color: '#FDE8F0', ink: '#C2255C' }] }] }
  );

  /* ---------- G 후기 ---------- */
  S.push(
    { id: 'G-01', name: '후기 작성', top: { t: 'close' }, cta: { label: '후기 남기기', to: 'G-02' }, body: [
      { t: 'title', text: '첫 티토는 어떠셨나요?', sub: '11월 21일 (금) · B 테이블' },
      { t: 'rating', value: 5 },
      { t: 'chips', label: '좋았던 점', items: ['대화 주제', '그룹 구성', '진행', '장소', '새로운 연결'], on: [0, 1, 4], pt: 16 },
      { t: 'textarea', label: '한 줄 후기', value: '생물 하는 사람이 AI 연구자에게 제 데이터를 설명하다 보니 제 연구가 오히려 정리됐어요.', max: 300, h: 116 },
      { t: 'chips', label: '다음에 듣고 싶은 테마', items: ['AI × 실험과학', '글쓰기', '커리어', '창업'], on: [2] },
      { t: 'checks', items: [{ label: '익명으로 밋업 페이지에 공개해도 좋아요' }], on: [0] }] },
    { id: 'G-02', name: '후기 완료', top: { t: 'none' }, cta: { label: '명함 교환하러 가기', to: 'F-08', secondary: { label: '다음 밋업', to: 'A-03' } }, body: [
      { t: 'result', icon: 'smile', title: '소중한 후기 고마워요', text: '다음 밋업을 꾸리는 데 꼭 반영할게요.', pt: 96 },
      { t: 'h', text: '다음 밋업', pt: 32 }, { t: 'meetups', items: [M1] }] }
  );

  /* ---------- H 알림·마이 ---------- */
  S.push(
    { id: 'H-01', name: '알림', top: { t: 'back', title: '알림' }, body: [
      { t: 'notif', groups: [
        { label: '오늘', items: [{ icon: 'users', title: '함께할 테이블이 공개됐어요', text: 'AI가 바꾸는 실험실 · B 테이블 5명', time: '18:00', unread: true, to: 'F-04' }, { icon: 'clock', title: '기다리던 자리가 났어요', text: '에너지와 기후 · 24시간 안에 결제해 주세요', time: '15:20', unread: true, to: 'E-06' }] },
        { label: '이전', items: [{ icon: 'link', title: '이하린 님이 명함 교환을 요청했어요', text: '첫 티토 · 같은 테이블', time: '11월 22일', to: 'F-08' }, { icon: 'star', title: '후기를 남겨 주세요', text: '첫 티토 · 11월 28일까지', time: '11월 21일', to: 'G-01' }, { icon: 'badge', title: '연구자 인증을 마쳤어요', text: 'KAIST · 2027년 11월 20일까지', time: '11월 20일', to: 'H-03' }, { icon: 'alert', title: '서류를 다시 확인해 주세요', text: '반려 사유를 확인하고 다시 제출해 주세요', time: '11월 19일', to: 'C-07' }] }] }] },
    { id: 'H-02', name: '마이', page: true, top: { t: 'title', title: '마이', right: [{ i: 'settings', to: 'H-06' }] }, tab: 'my', body: [
      { t: 'custom', k: 'mehead', name: '서윤', sub: 'KAIST · 박사과정 · 생명과학', to: 'D-04', pt: 4 },
      { t: 'stats', items: [['3', '참석한 밋업'], ['4', '연결'], ['2', '후기']] },
      { t: 'list', card: true, items: [{ icon: 'shield', title: '연구자 인증', value: '인증 완료', to: 'H-03' }, { icon: 'link', title: '내 연결', value: '4명', to: 'H-04' }, { icon: 'bell', title: '알림 설정', to: 'H-05' }, { icon: 'user', title: '계정 설정', to: 'H-06' }, { icon: 'info', title: '도움말', to: 'H-07' }], pt: 12 },
      { t: 'list', card: true, items: [{ icon: 'grid', title: '관리자 홈', sub: '운영진 계정에만 보여요', to: 'I-01' }], pt: 12 }] },
    { id: 'H-03', name: '인증 정보', top: { t: 'back', title: '연구자 인증' }, cta: { label: '다시 인증하기', style: 'Tertiary', to: 'C-01' }, body: [
      { t: 'status', title: '인증 완료', icon: 'badge', text: '2027년 11월 20일까지 유지돼요.', pt: 12 },
      { t: 'kv', card: true, items: [['기관', 'KAIST'], ['방법', '기관 이메일'], ['기관 이메일', 'seoyun@kaist.ac.kr'], ['인증일', '2026년 11월 20일'], ['만료일', '2027년 11월 20일']], pt: 12 },
      { t: 'notice', items: ['만료 30일 전에 재인증 메일을 보내 드려요.', '소속이 바뀌면 다시 인증해 주세요.'], pt: 12 }] },
    { id: 'H-04', name: '내 연결', top: { t: 'back', title: '내 연결' }, body: [
      { t: 'search', ph: '이름, 기관, 분야로 찾기', pt: 8 },
      { t: 'members', items: [
        { name: '박도현', org: 'ETRI · AI 반도체 · 첫 티토', action: ['이메일', 'Tertiary', 'T-MAIL'], color: '#E3F0FF', ink: '#1B64DA' },
        { name: '이하린', org: '충남대 · 환경공학 · 첫 티토', action: ['이메일', 'Tertiary', 'T-MAIL'], color: '#E2F6EC', ink: '#0A8B60' },
        { name: '최유나', org: 'KAIST · 기계공학 · 10월 프리 밋업', action: ['이메일', 'Tertiary', 'T-MAIL'], color: '#FFF1E0', ink: '#C25E00' },
        { name: '윤태오', org: 'LG화학 · 배터리 소재 · 10월 프리 밋업', action: ['이메일', 'Tertiary', 'T-MAIL'], color: '#FDE8F0', ink: '#C2255C' }] }] },
    { id: 'H-05', name: '알림 설정', top: { t: 'back', title: '알림 설정' }, body: [
      { t: 'text', text: '신청, 결제, 대기 알림은 꼭 필요해서 끌 수 없어요.', st: 'sub', pt: 12, pb: 8 },
      { t: 'list', lines: true, items: [{ title: '그룹 공개', sub: 'D-2 오후 6시', right: 'toggle-on' }, { title: '하루 전 안내', sub: 'D-1 낮 12시', right: 'toggle-on' }, { title: '후기 요청', sub: '밋업 당일 밤 10시', right: 'toggle-on' }, { title: '명함 교환 요청', sub: '받는 즉시', right: 'toggle-on' }, { title: '새 밋업 소식', sub: '한 달에 두 번, 메일로', right: 'toggle-off' }] }] },
    { id: 'H-06', name: '계정 설정', top: { t: 'back', title: '계정 설정' }, body: [
      { t: 'list', lines: true, items: [{ title: '계정 이메일', value: 'seoyun.kim@gmail.com', right: 'none' }, { title: '로그인 방법', value: '이메일', right: 'none' }, { title: '비밀번호 변경', to: 'B-09' }, { title: '로그아웃', to: 'A-01' }, { title: '회원 탈퇴', danger: true, to: 'H-06X' }], pt: 8 }] },
    { id: 'H-06X', name: '탈퇴 확인 시트', sheet: true, body: [
      { t: 'custom', k: 'sheetTitle', text: '정말 탈퇴할까요?', sub: '인증 정보와 연결, 후기가 모두 지워져요. 예정된 밋업이 있으면 먼저 취소해 주세요.' }],
      cta: { label: '탈퇴하기', to: 'A-01', secondary: { label: '돌아가기', to: 'CLOSE' } } },
    { id: 'H-07', name: '도움말', top: { t: 'back', title: '도움말' }, body: [
      { t: 'h', text: '자주 묻는 질문', pt: 12 },
      { t: 'faq', items: [['연구자 인증은 왜 하나요?', '검증된 연구자만 모이는 밋업이라 신청 전에 한 번 확인해요.'], ['혼자 가도 괜찮을까요?', '대부분 혼자 와요. 3분 연구 소개와 대화 카드로 자연스럽게 시작해요.'], ['그룹은 어떻게 정해지나요?', '신청서의 배정 선호와 분야, 기관을 보고 분야가 고루 섞이도록 운영진이 4~6명씩 짜요.'], ['취소하면 환불되나요?', 'D-3까지 전액, D-2부터 D-1까지 50%를 환불해요. 당일 취소와 불참은 환불되지 않아요.']], open: 0 },
      { t: 'list', items: [{ icon: 'message', title: '문의하기', sub: '카카오톡 채널로 답해 드려요', to: 'T-EXT' }, { icon: 'file', title: '이용약관', to: 'T-DOC' }, { icon: 'lock', title: '개인정보 처리방침', to: 'T-DOC' }], pt: 12 }] }
  );

  /* ---------- I 관리자 모바일 ---------- */
  S.push(
    { id: 'I-01', name: '관리자 홈', page: true, top: { t: 'back', title: '관리자' }, body: [
      { t: 'text', text: '12월 2일 (화) 기준', st: 'sub', pt: 8, pb: 0 },
      { t: 'tiles', items: [{ icon: 'shield', title: '인증 심사', count: '3건', to: 'I-02' }, { icon: 'shuffle', title: '그룹 배정', count: '1개 밋업', to: 'I-03' }, { icon: 'clock', title: '자리 확보 대기', count: '2명' }, { icon: 'users', title: '이번 주 확정', count: '43명' }] },
      { t: 'h', text: '이번 주 밋업', pt: 20 },
      { t: 'list', card: true, items: [{ title: 'AI가 바꾸는 실험실', sub: '12월 4일 · 확정 24/24 · 대기 3', badge: ['배정 필요', 'Warning'], to: 'I-03' }, { title: '논문 밖의 문장', sub: '12월 11일 · 확정 18/20 · 대기 0', badge: ['모집 중', 'Brand'], right: 'none' }] },
      { t: 'notice', items: ['밋업 만들기와 신청자 관리는 데스크톱 관리자에서 해 주세요.'], pt: 12 }] },
    { id: 'I-02', name: '인증 심사 상세', top: { t: 'back', title: '인증 심사' }, cta: { label: '승인', to: 'I-01', secondary: { label: '반려', to: 'I-02R' } }, body: [
      { t: 'kv', card: true, items: [['이름', '최유나'], ['기관', 'KAIST 기계공학과'], ['과정', '석사과정'], ['서류', '재학증명서'], ['제출', '11월 30일 (월) 21:14']], pt: 12 },
      { t: 'h', text: '제출한 서류', pt: 16 },
      { t: 'image', art: 'document', h: 300 },
      { t: 'h', text: '확인 항목', pt: 16 },
      { t: 'checks', items: [{ label: '이름이 가입 정보와 같아요' }, { label: '기관명과 과정이 보여요' }, { label: '발급일이 3개월 안이에요' }], on: [0, 1, 2] }] },
    { id: 'I-02R', name: '반려 사유 시트', sheet: true, body: [
      { t: 'custom', k: 'sheetTitle', text: '반려 사유를 골라 주세요', sub: '고른 사유와 메모가 메일로 전달돼요.' },
      { t: 'options', items: [{ title: '기관명이 보이지 않아요' }, { title: '발급일이 3개월이 지났어요' }, { title: '이름이 가입 정보와 달라요' }, { title: '연구 직무를 확인할 수 없어요' }], on: 0, pt: 0 }],
      cta: { label: '반려하기', to: 'I-01', secondary: { label: '취소', to: 'CLOSE' } } },
    { id: 'I-03', name: '그룹 배정', top: { t: 'back', title: '그룹 배정' }, cta: { label: '12월 2일 18:00 공개 예약', to: 'I-01' }, body: [
      { t: 'status', title: M1.title, icon: 'calendar', text: '확정 24명 · 그룹 5개 · 자동 배정 완료', pt: 12 },
      { t: 'banner', tone: 'Warning', icon: 'alert', title: '규칙 확인 1건', text: 'C 테이블에 컴퓨터·AI 분야가 3명이에요' },
      { t: 'h', text: 'B 테이블 · 5명', pt: 16 },
      { t: 'members', card: true, items: [{ name: '김서윤', org: 'KAIST · 박사과정', field: '생명과학', action: ['옮기기', 'Tertiary', 'I-03M'] }, { name: '박도현', org: 'ETRI · 선임연구원', field: 'AI 반도체', action: ['옮기기', 'Tertiary', 'I-03M'], color: '#E3F0FF', ink: '#1B64DA' }, { name: '이하린', org: '충남대 · 박사후연구원', field: '환경공학', action: ['옮기기', 'Tertiary', 'I-03M'], color: '#E2F6EC', ink: '#0A8B60' }] },
      { t: 'h', text: 'C 테이블 · 5명', pt: 16 },
      { t: 'members', card: true, items: [{ name: '한지호', org: 'IBS · 박사후연구원', field: '컴퓨터·AI', warn: true, action: ['옮기기', 'Tertiary', 'I-03M'], color: '#FFF1E0', ink: '#C25E00' }, { name: '윤태오', org: 'LG화학 · 연구원', field: '컴퓨터·AI', warn: true, action: ['옮기기', 'Tertiary', 'I-03M'], color: '#FDE8F0', ink: '#C2255C' }, { name: '최유나', org: 'KAIST · 석사과정', field: '컴퓨터·AI', warn: true, action: ['옮기기', 'Tertiary', 'I-03M'], color: '#E3F0FF', ink: '#1B64DA' }] }] },
    { id: 'I-03M', name: '그룹 옮기기 시트', sheet: true, body: [
      { t: 'custom', k: 'sheetTitle', text: '최유나 님을 어디로 옮길까요?', sub: '분야가 겹치지 않는 테이블을 위에 보여 드려요.' },
      { t: 'options', items: [{ title: 'A 테이블', sub: '5명 · 컴퓨터·AI 없음' }, { title: 'D 테이블', sub: '4명 · 컴퓨터·AI 1명' }, { title: 'E 테이블', sub: '5명 · 컴퓨터·AI 1명' }], on: 0, pt: 0 }],
      cta: { label: '옮기기', to: 'T-MOVE', secondary: { label: '취소', to: 'CLOSE' } } }
  );

  /* ---------- M 알림 메일 (메일함 미리보기) ---------- */
  const MAILS = [
    { id: 'M-01', name: '이메일 인증 코드', time: '15:02', title: '인증 코드를 보내 드려요', text: '아래 6자리 코드를 3분 안에 입력해 주세요. 요청한 적이 없다면 이 메일은 무시해도 괜찮아요.', code: '482193' },
    { id: 'M-02', name: '연구자 인증 승인', time: '11월 20일', title: '연구자 인증이 끝났어요', text: '서윤 님, 이제 티토 밋업을 신청할 수 있어요. 프로필을 완성하면 다른 분야가 고루 섞이도록 그룹을 짜 드려요.', kv: [['기관', 'KAIST'], ['유효기간', '2027년 11월 20일까지']], cta: ['프로필 만들기', 'D-01'] },
    { id: 'M-03', name: '연구자 인증 반려', time: '11월 19일', title: '서류를 다시 확인해 주세요', text: '제출해 주신 서류로는 소속을 확인하기 어려웠어요. 아래 사유를 확인하고 다시 올려 주세요.', kv: [['반려 사유', '서류에서 소속 기관명을 확인할 수 없어요'], ['보완 방법', '기관명이 보이는 전체 페이지를 올려 주세요']], cta: ['다시 제출하기', 'C-07'] },
    { id: 'M-04', name: '참가 확정', time: '11월 24일', title: '12월 4일 밋업 참가가 확정됐어요', text: 'AI가 바꾸는 실험실에서 만나요. 정확한 장소와 준비할 것을 아래에 정리했어요.', kv: [['일시', '12월 4일 (목) 19:30 ~ 21:30'], ['장소', '카페 랩노트 2층 · 유성구 궁동로18번길 24'], ['결제', '15,000원 · 토스페이'], ['그룹 공개', '12월 2일 (화) 18:00']], cta: ['내 밋업 보기', 'F-03'], note: 'D-3 23:59까지 취소하면 전액 환불돼요.' },
    { id: 'M-05', name: '대기 등록', time: '11월 25일', title: '대기 4번째로 등록했어요', text: '에너지와 기후, 같은 문제 다른 시선의 정원이 차서 대기로 등록했어요. 자리가 나면 바로 알려 드릴게요.', kv: [['대기 순번', '4번째'], ['결제', '자리가 났을 때 24시간 안에']], cta: ['대기 상태 보기', 'F-05'] },
    { id: 'M-06', name: '자리 확보', time: '15:20', title: '기다리던 자리가 났어요', text: '24시간 안에 결제하면 참가가 확정돼요. 기한이 지나면 다음 대기자에게 자리가 넘어가요.', kv: [['밋업', '에너지와 기후, 같은 문제 다른 시선'], ['결제 기한', '12월 19일 (금) 15:20까지']], cta: ['결제하고 확정하기', 'E-06'] },
    { id: 'M-07', name: '그룹 공개', time: '18:00', title: '함께할 테이블이 공개됐어요', text: '서윤 님은 B 테이블이에요. 미리 멤버를 둘러보고 3분 연구 소개를 준비해 보세요.', kv: [['테이블', 'B 테이블 · 5명'], ['멤버', 'ETRI, 충남대, KRISS, KRIBB 연구자'], ['밋업', '12월 4일 (목) 19:30']], cta: ['내 그룹 보기', 'F-04'] },
    { id: 'M-08', name: '하루 전 안내', time: '12:00', title: '내일 19:30에 만나요', text: '카페 랩노트 2층 세미나실에서 B 테이블로 오시면 돼요. 입구에서 체크인 화면을 보여 주세요.', kv: [['장소', '유성구 궁동로18번길 24, 2층'], ['준비물', '3분 연구 소개, 명함 (선택)'], ['체크인', '18:30부터']], cta: ['오시는 길 보기', 'F-03'] },
    { id: 'M-09', name: '후기 요청', time: '22:00', title: '오늘 대화 어떠셨나요?', text: '1분이면 남길 수 있어요. 후기는 다음 밋업을 꾸리는 데 쓰이고, 동의하면 익명으로 공개돼요. 같은 테이블 사람들과 명함 교환도 할 수 있어요.', kv: [['후기 기한', '11월 28일 (토)까지'], ['명함 교환', '12월 5일 (토)까지']], cta: ['후기 남기기', 'G-01'] },
    { id: 'M-10', name: '취소·환불 완료', time: '11월 26일', title: '신청을 취소했어요', text: 'AI가 바꾸는 실험실 신청을 취소했어요. 환불은 3~5 영업일 안에 결제한 수단으로 돌아가요.', kv: [['환불 금액', '15,000원 (100%)'], ['환불 수단', '토스페이']], cta: ['다른 밋업 보기', 'A-03'] }
  ];
  MAILS.forEach((m) => S.push({ id: m.id, name: m.name, mail: m, page: true, top: { t: 'back', title: '메일 미리보기' }, body: [{ t: 'mail' }] }));

  const TOASTS = {
    'T-COPY': '주소를 복사했어요', 'T-SHARE': '밋업 링크를 복사했어요', 'T-REQ': '명함 교환을 요청했어요', 'T-ACC': '연결됐어요. 이제 이메일이 보여요',
    'T-MAIL': '이메일 주소를 복사했어요', 'T-EXT': '카카오톡 채널로 연결돼요', 'T-DOC': '새 창에서 문서를 열어요', 'T-MOVE': 'A 테이블로 옮겼어요', 'T-RESEND': '인증 메일을 다시 보냈어요', 'T-FILE': '파일을 첨부했어요'
  };

  /* 시연 시나리오 */
  const SCENARIOS = [
    { n: 1, title: '처음 온 사람', sub: '랜딩에서 밋업 둘러보기, 로그인 안내', to: 'A-01' },
    { n: 2, title: '가입과 연구자 인증', sub: '카카오·이메일 가입, 기관 이메일 인증, 프로필', to: 'B-01' },
    { n: 3, title: '밋업 신청과 결제', sub: '상세에서 신청서, 결제, 참가 확정', to: 'A-04' },
    { n: 4, title: '정원 마감과 대기', sub: '대기 신청, 자리 확보, 24시간 결제', to: 'A-04W' },
    { n: 5, title: '내 그룹과 당일 체크인', sub: '그룹 공개, 멤버 프로필, QR 체크인', to: 'F-04' },
    { n: 6, title: '후기와 명함 교환', sub: '지난 밋업, 후기 작성, 서로 동의한 연결', to: 'F-07' },
    { n: 7, title: '인증 연구자 홈', sub: '탭 이동, 알림, 마이', to: 'A-02' },
    { n: 8, title: '관리자', sub: '서류 심사와 반려, 그룹 배정', to: 'I-01' }
  ];

  window.TITO = { screens: S, toasts: TOASTS, scenarios: SCENARIOS, mails: MAILS, members: MEM };
})();
