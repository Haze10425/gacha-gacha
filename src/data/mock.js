export const GRADES = ['SSR', 'SR', 'R', 'N'];
export const RATES = { SSR: 3, SR: 12, R: 35, N: 50 }; // 합계 100
export const PITY_MAX = 50; // 이 횟수째에 SSR 확정

export const INITIAL_ITEMS = [
  { id: 'dragon', name: '용용이', grade: 'SSR', kind: 'dragon' },
  { id: 'fox', name: '별빛 여우', grade: 'SSR', kind: 'fox' },
  { id: 'rabbit', name: '달토끼', grade: 'SR', kind: 'rabbit' },
  { id: 'whale', name: '구름 고래', grade: 'SR', kind: 'whale' },
  { id: 'cat', name: '새싹 고양이', grade: 'R', kind: 'cat' },
  { id: 'bear', name: '젤리곰', grade: 'R', kind: 'bear' },
  { id: 'acorn', name: '도토리', grade: 'N', kind: 'acorn' },
  { id: 'candy', name: '별사탕', grade: 'N', kind: 'candy' },
];
export const INITIAL_OWNED = { dragon: 1, rabbit: 2, cat: 3, bear: 4, acorn: 6, candy: 2 };
export const NAV = [
  { to: '/', label: '뽑기' },
  { to: '/inventory', label: '보관함' },
];
