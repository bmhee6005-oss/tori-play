/* 한자 그림마을 — 교육과정 로드맵 · 마을 구성 · 그림(SVG) · 영상 · 시험 문제 재료
   확장 방식: grades.<급수> 에 chars(50자→전체), villages(마을 목록), hanja.<급수>.<한자> 데이터를 채우면
   화면·퀴즈·시험·프린트가 그대로 붙습니다. (7급 150자 · … · 3급 1,817자까지 같은 구조) */

const CURRICULUM = {
  order: ['g8', 'g7', 'g6', 'g5', 'g4', 'j3', 'g3'],
  grades: {
    g8: {
      id: 'g8', label: '8급', stage: '초등', count: 50, ready: true,
      note: '한자 첫걸음 · 5개 마을 × 10자',
      chars: [
        '日','月','山','水','火','木','土','金','白','靑',
        '一','二','三','四','五','六','七','八','九','十',
        '父','母','兄','弟','女','人','民','王','大','小',
        '校','敎','學','室','門','年','長','生','先','寸',
        '韓','國','軍','東','西','南','北','中','外','萬'
      ],
      villages: [
        { id: 'v1', idx: 1, name: '해와 달 마을', sub: '하늘·땅·자연과 빛깔', scene: 'sun', accent: '#E76F51',
          chars: ['日','月','山','水','火','木','土','金','白','靑'] },
        { id: 'v2', idx: 2, name: '숫자와 방향 마을', sub: '하나부터 열까지', scene: 'numbers', accent: '#D99A2B',
          chars: ['一','二','三','四','五','六','七','八','九','十'] },
        { id: 'v3', idx: 3, name: '가족과 사람 마을', sub: '가족과 이웃, 크고 작은 것', scene: 'family', accent: '#C8627A',
          chars: ['父','母','兄','弟','女','人','民','王','大','小'] },
        { id: 'v4', idx: 4, name: '배움과 학교 마을', sub: '배우고 자라는 곳', scene: 'school', accent: '#2D6A4F',
          chars: ['校','敎','學','室','門','年','長','生','先','寸'] },
        { id: 'v5', idx: 5, name: '나라와 자연 마을', sub: '우리나라와 동서남북', scene: 'nation', accent: '#4C7FA6',
          chars: ['韓','國','軍','東','西','南','北','中','外','萬'] }
      ]
    },
    g7: { id: 'g7', label: '7급', stage: '초등', count: 150, ready: false, note: '8급을 마치면 이어서 열려요' },
    g6: { id: 'g6', label: '6급', stage: '초등', count: 300, ready: false, note: '' },
    g5: { id: 'g5', label: '5급', stage: '초등', count: 500, ready: false, note: '' },
    g4: { id: 'g4', label: '4급', stage: '초등', count: 1000, ready: false, note: '' },
    j3: { id: 'j3', label: '준3급', stage: '중·고등', count: 1500, ready: false, note: '중·고등 확장 과정' },
    g3: { id: 'g3', label: '3급', stage: '중·고등', count: 1817, ready: false, note: '교육부 한문 교육용 기초한자 1,800자 포함' }
  }
};

/* ── 그림 연상 SVG (외부 이미지 없이 100% 자체 내장, viewBox 0 0 120 120) ── */
const ICONS = {
'日': `<g stroke="#E9A53A" stroke-width="5" stroke-linecap="round"><line x1="60" y1="14" x2="60" y2="24"/><line x1="60" y1="96" x2="60" y2="106"/><line x1="14" y1="60" x2="24" y2="60"/><line x1="96" y1="60" x2="106" y2="60"/><line x1="28" y1="28" x2="35" y2="35"/><line x1="85" y1="85" x2="92" y2="92"/><line x1="92" y1="28" x2="85" y2="35"/><line x1="35" y1="85" x2="28" y2="92"/></g><circle cx="60" cy="60" r="28" fill="#F6B942"/><circle cx="51" cy="56" r="3" fill="#6B4A22"/><circle cx="69" cy="56" r="3" fill="#6B4A22"/><path d="M51 68 q9 8 18 0" stroke="#6B4A22" stroke-width="3" fill="none" stroke-linecap="round"/>`,
'月': `<path d="M74 18 A42 42 0 1 0 74 102 A32 32 0 1 1 74 18 Z" fill="#F4CE6A" stroke="#DDA93C" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="54" r="2.8" fill="#6B4A22"/><circle cx="56" cy="64" r="2.8" fill="#6B4A22"/><path d="M42 70 q6 5 12 1" stroke="#6B4A22" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M88 28 l3.5 8 8 3.5 -8 3.5 -3.5 8 -3.5 -8 -8 -3.5 8 -3.5z" fill="#F6B942"/>`,
'山': `<circle cx="94" cy="24" r="10" fill="#F6B942"/><path d="M10 96 L40 36 L58 68 L74 26 L110 96 Z" fill="#7FA88B"/><path d="M74 26 l9 17 h-18z" fill="#FFFDF7"/><path d="M40 36 l7 13 h-14z" fill="#FFFDF7"/><rect x="10" y="96" width="100" height="8" rx="4" fill="#2D6A4F" opacity=".3"/>`,
'水': `<path d="M16 46 q12 -12 24 0 t24 0 t24 0 t24 0" stroke="#5B9AA8" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M16 72 q12 -12 24 0 t24 0 t24 0 t24 0" stroke="#7BB8C4" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="34" cy="24" r="5" fill="#7BB8C4"/><circle cx="88" cy="22" r="4" fill="#7BB8C4"/><circle cx="60" cy="98" r="5" fill="#5B9AA8"/>`,
'火': `<path d="M60 12 C68 34 94 46 92 74 C90 96 76 106 60 106 C44 106 30 96 28 74 C26 52 44 42 50 22 C54 34 58 36 60 12Z" fill="#E76F51"/><path d="M60 54 C66 66 78 72 76 84 C74 96 68 100 60 100 C52 100 46 96 44 84 C42 72 54 66 60 54Z" fill="#F6B942"/>`,
'木': `<rect x="53" y="52" width="14" height="52" rx="5" fill="#8A5A3B"/><path d="M60 88 l-16 10 M60 88 l16 10" stroke="#8A5A3B" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="40" r="26" fill="#7FA88B"/><circle cx="40" cy="46" r="15" fill="#8FBF9F"/><circle cx="80" cy="46" r="15" fill="#8FBF9F"/><path d="M60 64 v-26 M60 48 l-14 -10 M60 48 l14 -10" stroke="#8A5A3B" stroke-width="4" stroke-linecap="round"/>`,
'土': `<path d="M12 98 q48 -30 96 0z" fill="#C99A6B"/><path d="M12 98 q48 -30 96 0" fill="none" stroke="#A97B4F" stroke-width="4" stroke-linecap="round"/><path d="M60 72 v-26" stroke="#2D6A4F" stroke-width="5" stroke-linecap="round"/><path d="M60 54 q-18 -4 -20 -20 q18 2 20 20z" fill="#7FA88B"/><path d="M60 50 q18 -4 20 -20 q-18 2 -20 20z" fill="#7FA88B"/>`,
'金': `<path d="M22 82 q4 -34 38 -34 t38 34 z" fill="#E9B44C" stroke="#C98F2C" stroke-width="3"/><rect x="18" y="82" width="84" height="16" rx="8" fill="#D69A32"/><path d="M96 26 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#F6B942"/><path d="M28 34 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill="#F6B942"/>`,
'白': `<path d="M24 56 h72 q-2 38 -36 38 t-36 -38z" fill="#FFFDF7" stroke="#C9B79C" stroke-width="4"/><path d="M38 46 q4 -12 14 -14 M60 42 q0 -10 8 -14 M76 46 q6 -8 12 -8" stroke="#C9B79C" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M38 72 q22 14 44 0" stroke="#C9B79C" stroke-width="3" fill="none"/>`,
'靑': `<path d="M60 100 v-38" stroke="#2D6A4F" stroke-width="5" stroke-linecap="round"/><path d="M60 66 q-24 -2 -28 -26 q24 2 28 26z" fill="#5FA8A0"/><path d="M60 58 q24 -2 28 -26 q-24 2 -28 26z" fill="#7BB8C4"/><path d="M40 104 q20 8 40 0" stroke="#5B9AA8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="90" cy="88" r="6" fill="#7BB8C4"/>`,
'一': `<line x1="22" y1="60" x2="98" y2="60" stroke="#E76F51" stroke-width="13" stroke-linecap="round"/><circle cx="98" cy="42" r="7" fill="#F6B942"/>`,
'二': `<line x1="34" y1="42" x2="86" y2="42" stroke="#E76F51" stroke-width="12" stroke-linecap="round"/><line x1="20" y1="78" x2="100" y2="78" stroke="#E76F51" stroke-width="12" stroke-linecap="round"/>`,
'三': `<line x1="34" y1="32" x2="86" y2="32" stroke="#E76F51" stroke-width="12" stroke-linecap="round"/><line x1="26" y1="60" x2="94" y2="60" stroke="#E76F51" stroke-width="12" stroke-linecap="round"/><line x1="18" y1="88" x2="102" y2="88" stroke="#E76F51" stroke-width="12" stroke-linecap="round"/>`,
'四': `<rect x="20" y="20" width="80" height="80" rx="20" fill="none" stroke="#2D6A4F" stroke-width="6"/><circle cx="44" cy="44" r="9" fill="#E76F51"/><circle cx="76" cy="44" r="9" fill="#E76F51"/><circle cx="44" cy="76" r="9" fill="#E76F51"/><circle cx="76" cy="76" r="9" fill="#E76F51"/>`,
'五': `<circle cx="38" cy="38" r="10" fill="#E76F51"/><circle cx="82" cy="38" r="10" fill="#E76F51"/><circle cx="60" cy="60" r="10" fill="#F6B942"/><circle cx="38" cy="82" r="10" fill="#E76F51"/><circle cx="82" cy="82" r="10" fill="#E76F51"/>`,
'六': `<circle cx="36" cy="38" r="9" fill="#E76F51"/><circle cx="60" cy="38" r="9" fill="#E76F51"/><circle cx="84" cy="38" r="9" fill="#E76F51"/><circle cx="36" cy="80" r="9" fill="#F6B942"/><circle cx="60" cy="80" r="9" fill="#F6B942"/><circle cx="84" cy="80" r="9" fill="#F6B942"/>`,
'七': `<circle cx="30" cy="38" r="8" fill="#E76F51"/><circle cx="60" cy="30" r="8" fill="#E76F51"/><circle cx="90" cy="38" r="8" fill="#E76F51"/><circle cx="34" cy="78" r="8" fill="#F6B942"/><circle cx="62" cy="84" r="8" fill="#F6B942"/><circle cx="90" cy="78" r="8" fill="#F6B942"/><circle cx="60" cy="58" r="8" fill="#2D6A4F"/>`,
'八': `<g fill="#E76F51"><circle cx="24" cy="42" r="8"/><circle cx="48" cy="42" r="8"/><circle cx="72" cy="42" r="8"/><circle cx="96" cy="42" r="8"/></g><g fill="#F6B942"><circle cx="24" cy="78" r="8"/><circle cx="48" cy="78" r="8"/><circle cx="72" cy="78" r="8"/><circle cx="96" cy="78" r="8"/></g>`,
'九': `<g fill="#E76F51"><circle cx="34" cy="34" r="8"/><circle cx="60" cy="34" r="8"/><circle cx="86" cy="34" r="8"/></g><g fill="#F6B942"><circle cx="34" cy="60" r="8"/><circle cx="60" cy="60" r="8"/><circle cx="86" cy="60" r="8"/></g><g fill="#5B8FA8"><circle cx="34" cy="86" r="8"/><circle cx="60" cy="86" r="8"/><circle cx="86" cy="86" r="8"/></g>`,
'十': `<g fill="#E76F51"><circle cx="22" cy="42" r="7"/><circle cx="41" cy="42" r="7"/><circle cx="60" cy="42" r="7"/><circle cx="79" cy="42" r="7"/><circle cx="98" cy="42" r="7"/></g><g fill="#2D6A4F"><circle cx="22" cy="78" r="7"/><circle cx="41" cy="78" r="7"/><circle cx="60" cy="78" r="7"/><circle cx="79" cy="78" r="7"/><circle cx="98" cy="78" r="7"/></g>`,
'父': `<circle cx="54" cy="48" r="20" fill="#F3D2B3"/><path d="M34 42 q20 -28 40 0 q-6 -14 -20 -14 t-20 14z" fill="#5A4636"/><circle cx="47" cy="48" r="2.6" fill="#3E332B"/><circle cx="61" cy="48" r="2.6" fill="#3E332B"/><path d="M44 58 q10 6 20 0" stroke="#3E332B" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 108 q4 -32 34 -32 t34 32z" fill="#2D6A4F"/><rect x="92" y="26" width="8" height="46" rx="3" fill="#8A5A3B" transform="rotate(16 96 49)"/><path d="M84 24 q18 -6 26 8 l-14 10 q-8 -10 -12 -18z" fill="#9AA5A0"/>`,
'母': `<circle cx="60" cy="44" r="21" fill="#F3D2B3"/><path d="M36 44 q0 -30 24 -30 t24 30 q-8 -16 -24 -16 t-24 16z" fill="#5A4636"/><circle cx="52" cy="44" r="2.6" fill="#3E332B"/><circle cx="68" cy="44" r="2.6" fill="#3E332B"/><path d="M52 54 q8 6 16 0" stroke="#3E332B" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M22 108 q4 -32 38 -32 t38 32z" fill="#E76F51"/><path d="M60 86 c-7 -9 -18 -2 -11 7 l11 11 11 -11 c7 -9 -4 -16 -11 -7z" fill="#FFFDF7"/>`,
'兄': `<circle cx="60" cy="42" r="19" fill="#F3D2B3"/><path d="M40 34 q20 -22 40 0z" fill="#2D6A4F"/><rect x="32" y="32" width="56" height="7" rx="3.5" fill="#2D6A4F"/><circle cx="53" cy="44" r="2.5" fill="#3E332B"/><circle cx="67" cy="44" r="2.5" fill="#3E332B"/><path d="M53 52 q7 5 14 0" stroke="#3E332B" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M28 108 q4 -30 32 -30 t32 30z" fill="#5B8FA8"/>`,
'弟': `<circle cx="52" cy="56" r="16" fill="#F3D2B3"/><path d="M37 52 q15 -20 30 0 q-4 -10 -15 -10 t-15 10z" fill="#5A4636"/><circle cx="46" cy="57" r="2.4" fill="#3E332B"/><circle cx="58" cy="57" r="2.4" fill="#3E332B"/><path d="M46 64 q6 4 12 0" stroke="#3E332B" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M26 108 q2 -28 26 -28 t26 28z" fill="#C8627A"/><circle cx="94" cy="30" r="14" fill="#E76F51"/><path d="M94 44 q-2 14 -12 22" stroke="#8A5A3B" stroke-width="2.5" fill="none"/>`,
'女': `<circle cx="60" cy="46" r="20" fill="#F3D2B3"/><path d="M36 54 q-6 -40 24 -40 t24 40 q-6 10 -6 16 q-4 -22 -18 -24 q-14 2 -18 24 q0 -6 -6 -16z" fill="#5A4636"/><circle cx="52" cy="48" r="2.6" fill="#3E332B"/><circle cx="68" cy="48" r="2.6" fill="#3E332B"/><path d="M54 58 q6 4 12 0" stroke="#3E332B" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M28 108 q6 -28 32 -28 t32 28z" fill="#C8627A"/><circle cx="36" cy="40" r="4" fill="#F6B942"/>`,
'人': `<circle cx="66" cy="24" r="11" fill="#F3D2B3"/><path d="M62 36 q-16 10 -22 34 M62 38 q10 18 16 26 M50 68 l-14 34 M62 66 l14 36" stroke="#2D6A4F" stroke-width="9" stroke-linecap="round" fill="none"/>`,
'民': `<circle cx="36" cy="48" r="12" fill="#F3D2B3"/><path d="M16 98 q2 -26 20 -26 t20 26z" fill="#7FA88B"/><circle cx="84" cy="48" r="12" fill="#F3D2B3"/><path d="M64 98 q2 -26 20 -26 t20 26z" fill="#8FBF9F"/><circle cx="60" cy="38" r="13" fill="#F3D2B3"/><path d="M42 98 q2 -30 18 -30 t18 30z" fill="#2D6A4F"/>`,
'王': `<path d="M22 86 L14 40 L40 58 L60 26 L80 58 L106 40 L98 86 Z" fill="#F6B942" stroke="#D69A32" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="82" width="76" height="14" rx="6" fill="#E76F51"/><circle cx="60" cy="26" r="6" fill="#FFFDF7"/><circle cx="14" cy="40" r="5" fill="#FFFDF7"/><circle cx="106" cy="40" r="5" fill="#FFFDF7"/>`,
'大': `<circle cx="60" cy="26" r="12" fill="#F3D2B3"/><path d="M60 42 v34 M26 48 q20 10 34 8 q14 2 34 -8 M60 76 l-20 28 M60 76 l20 28" stroke="#2D6A4F" stroke-width="10" stroke-linecap="round" fill="none"/>`,
'小': `<path d="M60 92 v-26" stroke="#2D6A4F" stroke-width="5" stroke-linecap="round"/><path d="M60 74 q-16 -2 -18 -16 q16 2 18 16z" fill="#7FA88B"/><path d="M60 68 q16 -2 18 -16 q-16 2 -18 16z" fill="#7FA88B"/><circle cx="32" cy="40" r="4" fill="#F6B942"/><circle cx="88" cy="36" r="3.5" fill="#F6B942"/><circle cx="78" cy="96" r="3.5" fill="#E7B04C"/>`,
'校': `<rect x="24" y="56" width="68" height="42" rx="6" fill="#FFF3DF" stroke="#C9A87C" stroke-width="3"/><path d="M16 58 L58 24 L100 58 Z" fill="#E76F51"/><rect x="50" y="70" width="16" height="28" rx="3" fill="#8A5A3B"/><rect x="32" y="66" width="12" height="12" rx="2" fill="#BFE3E0"/><rect x="72" y="66" width="12" height="12" rx="2" fill="#BFE3E0"/><rect x="54" y="34" width="8" height="12" rx="2" fill="#FFF3DF"/><circle cx="58" cy="46" r="6" fill="#F6B942"/><rect x="98" y="74" width="8" height="24" rx="3" fill="#8A5A3B"/><circle cx="102" cy="64" r="14" fill="#7FA88B"/>`,
'敎': `<rect x="12" y="22" width="62" height="44" rx="6" fill="#2D6A4F"/><rect x="20" y="32" width="30" height="4" rx="2" fill="#FFF3DF"/><rect x="20" y="42" width="40" height="4" rx="2" fill="#FFF3DF" opacity=".7"/><rect x="20" y="52" width="24" height="4" rx="2" fill="#FFF3DF" opacity=".7"/><circle cx="86" cy="56" r="11" fill="#F3D2B3"/><path d="M70 102 q2 -26 16 -26 t16 26z" fill="#E76F51"/><path d="M78 72 L62 44" stroke="#8A5A3B" stroke-width="5" stroke-linecap="round"/>`,
'學': `<path d="M20 44 L60 18 L100 44 Z" fill="#2D6A4F"/><rect x="30" y="44" width="60" height="56" rx="5" fill="#FFF3DF" stroke="#C9A87C" stroke-width="3"/><circle cx="60" cy="62" r="10" fill="#F3D2B3"/><path d="M40 90 q20 -22 40 0 q-20 12 -40 0z" fill="#E76F51"/><path d="M60 80 v16" stroke="#FFFDF7" stroke-width="3"/>`,
'室': `<path d="M18 52 L60 22 L102 52 Z" fill="#E76F51"/><rect x="24" y="52" width="72" height="48" rx="5" fill="#FFF3DF" stroke="#C9A87C" stroke-width="3"/><rect x="34" y="62" width="24" height="22" rx="3" fill="#BFE3E0"/><path d="M46 62 v22 M34 73 h24" stroke="#FFFDF7" stroke-width="3"/><rect x="68" y="78" width="20" height="22" rx="3" fill="#8A5A3B"/><circle cx="88" cy="64" r="6" fill="#F6B942"/>`,
'門': `<rect x="18" y="24" width="84" height="78" rx="8" fill="#8A5A3B"/><rect x="25" y="31" width="33" height="64" rx="3" fill="#C99A6B"/><rect x="62" y="31" width="33" height="64" rx="3" fill="#C99A6B"/><circle cx="51" cy="64" r="4" fill="#E76F51"/><circle cx="69" cy="64" r="4" fill="#E76F51"/><rect x="18" y="98" width="84" height="8" rx="4" fill="#A97B4F"/>`,
'年': `<rect x="22" y="26" width="76" height="74" rx="10" fill="#FFFDF7" stroke="#C9A87C" stroke-width="4"/><rect x="22" y="26" width="76" height="20" rx="10" fill="#E76F51"/><rect x="40" y="16" width="8" height="20" rx="4" fill="#8A5A3B"/><rect x="72" y="16" width="8" height="20" rx="4" fill="#8A5A3B"/><path d="M60 86 v-24 M60 66 q-12 -2 -14 -12 q12 2 14 12z M60 62 q12 -2 14 -12 q-12 2 -14 12z" stroke="#2D6A4F" stroke-width="4" fill="#7FA88B" stroke-linecap="round"/>`,
'長': `<circle cx="60" cy="36" r="17" fill="#F3D2B3"/><path d="M43 32 q17 -22 34 0 q-6 -12 -17 -12 t-17 12z" fill="#DDE3E0"/><path d="M48 52 q12 30 12 50 q0 -20 12 -50z" fill="#DDE3E0"/><circle cx="53" cy="38" r="2.4" fill="#3E332B"/><circle cx="67" cy="38" r="2.4" fill="#3E332B"/><path d="M54 46 q6 4 12 0" stroke="#3E332B" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
'生': `<path d="M14 98 q46 -22 92 0z" fill="#C99A6B"/><path d="M60 88 v-40" stroke="#2D6A4F" stroke-width="5" stroke-linecap="round"/><path d="M60 56 q-22 -4 -24 -24 q22 2 24 24z" fill="#7FA88B"/><path d="M60 48 q22 -4 24 -24 q-22 2 -24 24z" fill="#8FBF9F"/>`,
'先': `<ellipse cx="30" cy="88" rx="8" ry="12" fill="#8A5A3B"/><ellipse cx="46" cy="64" rx="7" ry="10" fill="#A97B4F"/><path d="M24 84 q22 -12 34 -34" stroke="#2D6A4F" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 12"/><path d="M74 34 l24 24 l-24 24 M72 58 h34" stroke="#E76F51" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
'寸': `<path d="M42 106 q-8 -26 0 -48 q4 -6 8 0 l2 20 l2 -38 q4 -6 8 0 l2 36 l2 -34 q4 -6 8 0 l2 34 l4 -24 q4 -6 8 0 l-2 30 q-2 24 -16 24z" fill="#F3D2B3" stroke="#D9A93C" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="60" r="7" fill="#E76F51"/>`,
'韓': `<rect x="22" y="34" width="76" height="52" rx="8" fill="#FFFDF7" stroke="#C9A87C" stroke-width="3"/><circle cx="60" cy="60" r="16" fill="#5B8FA8"/><path d="M60 44 a16 16 0 0 1 0 32 a8 8 0 0 0 0 -16 a8 8 0 0 1 0 -16z" fill="#E76F51"/><path d="M30 42 h10 M30 50 h10 M30 58 h10 M80 62 h10 M80 70 h10 M80 78 h10" stroke="#3E332B" stroke-width="3.5" stroke-linecap="round"/>`,
'國': `<rect x="20" y="56" width="80" height="44" rx="4" fill="#C99A6B"/><rect x="20" y="44" width="14" height="14" fill="#C99A6B"/><rect x="42" y="44" width="14" height="14" fill="#C99A6B"/><rect x="64" y="44" width="14" height="14" fill="#C99A6B"/><rect x="86" y="44" width="14" height="14" fill="#C99A6B"/><path d="M52 100 v-26 a8 8 0 0 1 16 0 v26z" fill="#8A5A3B"/><path d="M76 20 v24" stroke="#8A5A3B" stroke-width="4"/><path d="M76 20 l18 6 -18 6z" fill="#E76F51"/>`,
'軍': `<path d="M28 64 a32 32 0 0 1 64 0 v8 h-64z" fill="#5B8FA8"/><path d="M60 32 v-12" stroke="#E76F51" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="16" r="6" fill="#E76F51"/><rect x="26" y="72" width="68" height="8" rx="4" fill="#2D6A4F"/><rect x="44" y="84" width="32" height="18" rx="4" fill="#F3D2B3"/>`,
'東': `<rect x="10" y="86" width="100" height="8" rx="4" fill="#C99A6B"/><path d="M66 86 a26 26 0 0 1 52 0z" fill="#F6B942"/><rect x="34" y="58" width="8" height="30" rx="3" fill="#8A5A3B"/><circle cx="38" cy="48" r="18" fill="#7FA88B"/><circle cx="26" cy="56" r="10" fill="#8FBF9F"/><path d="M84 32 l12 -10 M96 32 l-12 -10" stroke="#5B8FA8" stroke-width="3" stroke-linecap="round"/>`,
'西': `<rect x="10" y="88" width="100" height="8" rx="4" fill="#C99A6B"/><circle cx="46" cy="86" r="22" fill="#E76F51" opacity=".85"/><ellipse cx="86" cy="52" rx="11" ry="8" fill="#5B8FA8"/><circle cx="95" cy="46" r="5" fill="#5B8FA8"/><path d="M98 46 l8 2 -8 2z" fill="#F6B942"/><path d="M68 86 q0 -16 18 -16 t18 16z" fill="#C99A6B" stroke="#8A5A3B" stroke-width="3"/>`,
'南': `<circle cx="60" cy="62" r="36" fill="#FFFDF7" stroke="#2D6A4F" stroke-width="5"/><path d="M60 36 l12 22 h-24z" fill="#E76F51"/><path d="M60 88 l-12 -22 h24z" fill="#5B8FA8"/><circle cx="60" cy="62" r="5" fill="#2D6A4F"/><circle cx="102" cy="24" r="10" fill="#F6B942"/>`,
'北': `<circle cx="40" cy="44" r="14" fill="#F3D2B3"/><path d="M14 100 q2 -28 26 -28 t26 28z" fill="#5B8FA8"/><circle cx="80" cy="44" r="14" fill="#F3D2B3"/><path d="M54 100 q2 -28 26 -28 t26 28z" fill="#E76F51"/><path d="M26 26 l-8 -8 M94 26 l8 -8" stroke="#2D6A4F" stroke-width="4" stroke-linecap="round"/>`,
'中': `<circle cx="60" cy="64" r="38" fill="#FFFDF7" stroke="#2D6A4F" stroke-width="5"/><circle cx="60" cy="64" r="22" fill="#E76F51"/><circle cx="60" cy="64" r="9" fill="#FFFDF7"/><path d="M60 10 v40" stroke="#8A5A3B" stroke-width="5" stroke-linecap="round"/><path d="M60 10 l-6 12 h12z" fill="#8A5A3B"/>`,
'外': `<rect x="22" y="24" width="44" height="78" rx="5" fill="#8A5A3B"/><rect x="28" y="32" width="32" height="70" rx="3" fill="#C99A6B"/><circle cx="52" cy="66" r="3.5" fill="#E76F51"/><path d="M86 20 a22 22 0 1 0 22 34 a17 17 0 1 1 -22 -34z" fill="#F4CE6A"/><circle cx="96" cy="80" r="3" fill="#F6B942"/><circle cx="84" cy="92" r="2.5" fill="#F6B942"/>`,
'萬': `<ellipse cx="52" cy="66" rx="20" ry="16" fill="#E76F51"/><path d="M30 54 q-12 -8 -16 -2 q-2 8 8 12 M74 54 q12 -8 16 -2 q2 8 -8 12" fill="#F6B942" stroke="#D69A32" stroke-width="3"/><path d="M52 50 q22 -4 26 -22 q2 -14 -10 -16 q-10 -2 -12 8" fill="none" stroke="#E76F51" stroke-width="7" stroke-linecap="round"/><path d="M60 24 l-6 -8 M56 26 l4 -9" stroke="#E76F51" stroke-width="4" stroke-linecap="round"/><path d="M36 78 l-10 12 M48 82 l-4 14 M60 82 l4 14 M70 78 l10 12" stroke="#8A5A3B" stroke-width="5" stroke-linecap="round"/><circle cx="46" cy="64" r="2.6" fill="#3E332B"/><circle cx="58" cy="64" r="2.6" fill="#3E332B"/>`
};

/* ── 실제로 열리는지 확인한 유튜브 영상 (2026-12-25 oEmbed·검색으로 제목·채널·길이 확인) ── */
const VIDEOS = [
  { id:'kZkMNd4zllM', t:'8급 한자 50자 — 한자좋아좋아 (2026 개정판)', ch:'홍선생미술', dur:'1:26', cat:'한자송',
    d:'한국어문회 8급 50자 전부를 노래로 부릅니다. 1분 26초면 다 들을 수 있어요.', tags:['8급 50자','노래'] },
  { id:'NtB3mGYW9qo', t:'마법천자문 시즌1 · 1화 — 타올라라 불 火', ch:'뚝딱맨TV', dur:'23:46', cat:'마법천자문',
    d:'손오공이 불 火·쇠 金·사람 人 마법을 처음 배워요. 8급 글자가 마법 주문으로 톡톡!', tags:['火','金','人'] },
  { id:'Ki6rHAecyac', t:'마법천자문 시즌1 · 5화 — 자라나라 나무 木', ch:'뚝딱맨TV', dur:'23:36', cat:'마법천자문',
    d:'큰 大·형 兄·아우 弟·나무 木이 한 편에 모여요.', tags:['大','兄','弟','木'] },
  { id:'4LsOuzdu-rM', t:'마법천자문 시즌1 · 6화 — 아홉 九, 한 一, 푸를 靑, 흰 白', ch:'뚝딱맨TV', dur:'23:46', cat:'마법천자문',
    d:'구미호의 꼬리 수를 바꾸며 九와 一을 익히고, 靑·白 색 마법도 나와요.', tags:['九','一','靑','白'] },
  { id:'KFmBWinHmmQ', t:'마법천자문 시즌1 · 15화 — 동 東·서 西·남 南·북 北', ch:'뚝딱맨TV', dur:'23:52', cat:'마법천자문',
    d:'방위 마법으로 동서남북을 한 번에 배워요.', tags:['東','西','南','北'] },
  { id:'Y7yY2YVis3U', t:'마법천자문 1-2화 이어보기', ch:'뚝딱맨TV', dur:'46:56', cat:'마법천자문',
    d:'두 편을 붙여서 더 오래 보는 이어보기 버전.', tags:['이어보기'] },
  { id:'ZAi01JQDke4', t:'마법천자문 11-12화 이어보기', ch:'뚝딱맨TV', dur:'47:22', cat:'마법천자문',
    d:'삼장과 친구들의 결전 이야기를 이어서 봐요.', tags:['이어보기'] },
  { id:'LCdsFEA7RD8', t:'마법천자문 특별편(상) 60분 하이라이트', ch:'뚝딱맨TV', dur:'1:01:37', cat:'마법천자문',
    d:'긴 이야기를 한 번에 보고 싶을 때.', tags:['60분'] },
  { id:'ihpyZCGwRP4', t:'[비주얼 한자] 25편 — 男(남자 남), 子(아들 자) 한자송', ch:'스마트올TV', dur:'1:46', cat:'한자송',
    d:'그림처럼 뜻을 떠올리는 한자송 시리즈.', tags:['한자송'] },
  { id:'aiLl07LKBA8', t:'초등 한자 공부 5분한자 25편 — 男, 子', ch:'우리들의 초등학교', dur:'5:04', cat:'공부 영상',
    d:'5분 동안 한 글자씩 자원과 낱말을 차분히 설명해요.', tags:['공부'] }
];
const VIDEO_PLAYLIST = { url:'https://www.youtube.com/playlist?list=PLgLizxaIuZgCdci8H0SH2KbsgTeFF5eOE', t:'마법천자문 시즌1 본편 전체 재생목록 (27편)', ch:'뚝딱맨TV' };

/* ── 8급 실전 모의시험 재료: 8급 50자와 실생활 낱말로 직접 만든 자체 문항 ── */
const WORD_BANK = [
  ['學校','학교','배우는 곳'], ['敎室','교실','가르치는 방'], ['九月','구월','아홉째 달'], ['韓國','한국','우리나라'],
  ['軍人','군인','군대에 있는 사람'], ['金曜日','금요일','쇠 별이 드는 요일'], ['南門','남문','남쪽 대문'], ['女子','여자','여자인 사람'],
  ['今年','금년','올해'], ['大學','대학','배움의 큰 학교'], ['東海','동해','동쪽 바다'], ['六月','유월','여섯째 달'],
  ['萬一','만일','혹시'], ['父母','부모','아버지와 어머니'], ['木曜日','목요일','나무 별이 드는 요일'], ['大門','대문','큰 문'],
  ['國民','국민','나라의 백성'], ['白米','백미','흰 쌀'], ['父親','부친','아버지'], ['北韓','북한','북쪽 한국'],
  ['四月','사월','넷째 달'], ['山水','산수','산과 물'], ['三月','삼월','셋째 달'], ['先生','선생','가르치는 분'],
  ['西海','서해','서쪽 바다'], ['小學校','소학교','옛날 말로 초등학교'], ['水曜日','수요일','물 별이 드는 요일'], ['十月','시월','열째 달'],
  ['五月','오월','다섯째 달'], ['王子','왕자','임금의 아들'], ['外國','외국','다른 나라'], ['月曜日','월요일','달 별이 드는 요일'],
  ['二月','이월','둘째 달'], ['人間','인간','사람'], ['生日','생일','태어난 날'], ['兄弟','형제','형과 아우'],
  ['中學校','중학교','중간 학교'], ['靑少年','청소년','푸른 나이의 젊은이'], ['寸數','촌수','집안 사이의 거리'], ['七月','칠월','일곱째 달'],
  ['土曜日','토요일','흙 별이 드는 요일'], ['土地','토지','땅'], ['八月','팔월','여덟째 달'], ['學生','학생','배우는 사람'],
  ['火山','화산','불을 뿜는 산'], ['火曜日','화요일','불 별이 드는 요일'], ['日曜日','일요일','해 별이 드는 요일'], ['一月','일월','한 달']
];

const FILL_BANK = [
  { w:'大○民國', a:'韓', full:'大韓民國', r:'대한민국', m:'우리나라의 정식 이름' },
  { w:'東○南北', a:'西', full:'東西南北', r:'동서남북', m:'동쪽·서쪽·남쪽·북쪽' },
  { w:'父○兄弟', a:'母', full:'父母兄弟', r:'부모형제', m:'부모와 형제' },
  { w:'生○月日', a:'年', full:'生年月日', r:'생년월일', m:'태어난 해와 달과 날' },
  { w:'中○校', a:'學', full:'中學校', r:'중학교', m:'중간 학교' },
  { w:'○學校', a:'小', full:'小學校', r:'소학교', m:'옛날 말로 초등학교' },
  { w:'○民', a:'國', full:'國民', r:'국민', m:'나라의 백성' },
  { w:'王○', a:'國', full:'王國', r:'왕국', m:'임금이 다스리는 나라' },
  { w:'火○', a:'山', full:'火山', r:'화산', m:'불을 뿜는 산' },
  { w:'先○', a:'生', full:'先生', r:'선생', m:'가르치는 분' },
  { w:'○月', a:'五', full:'五月', r:'오월', m:'다섯째 달' },
  { w:'大○', a:'門', full:'大門', r:'대문', m:'큰 문' },
  { w:'○海', a:'東', full:'東海', r:'동해', m:'동쪽 바다' },
  { w:'軍○', a:'人', full:'軍人', r:'군인', m:'군대에 있는 사람' },
  { w:'○地', a:'土', full:'土地', r:'토지', m:'땅' },
  { w:'○水', a:'山', full:'山水', r:'산수', m:'산과 물' },
  { w:'韓○', a:'國', full:'韓國', r:'한국', m:'우리나라' },
  { w:'○室', a:'敎', full:'敎室', r:'교실', m:'가르치는 방' },
  { w:'○月', a:'六', full:'六月', r:'유월', m:'여섯째 달' },
  { w:'學○', a:'校', full:'學校', r:'학교', m:'배우는 곳' },
  { w:'○月', a:'十', full:'十月', r:'시월', m:'열째 달' }
];

const PAIRS = [
  { a:'大', b:'小', kind:'반대', m:'큰 것 ↔ 작은 것' },
  { a:'東', b:'西', kind:'반대', m:'동쪽 ↔ 서쪽' },
  { a:'南', b:'北', kind:'반대', m:'남쪽 ↔ 북쪽' },
  { a:'外', b:'中', kind:'반대', m:'바깥 ↔ 가운데' },
  { a:'白', b:'靑', kind:'반대', m:'흰색 ↔ 푸른색' },
  { a:'水', b:'火', kind:'반대', m:'물 ↔ 불' },
  { a:'父', b:'母', kind:'짝', m:'아버지 ↔ 어머니' },
  { a:'兄', b:'弟', kind:'짝', m:'형 ↔ 아우' },
  { a:'日', b:'月', kind:'짝', m:'해 ↔ 달' },
  { a:'山', b:'水', kind:'짝', m:'산 ↔ 물' },
  { a:'南', b:'東', kind:'짝', m:'남동(南東)처럼 늘 붙어 다니는 방향' }
];
