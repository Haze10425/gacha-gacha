import { GRADES } from '../data/mock.js';

// ⚠ 지금은 화면 확인용 목업입니다. 실제 서비스에서는 반드시 서버에서 추첨하세요.
function pickGrade(rates) {
  let r = Math.random() * 100;
  for (const g of GRADES) {
    if ((r -= rates[g]) < 0) return g;
  }
  return 'N';
}
const pickFrom = (items, grade) => {
  const pool = items.filter((i) => i.grade === grade);
  const list = pool.length ? pool : items;
  return list[Math.floor(Math.random() * list.length)];
};

export function pullMany({ items, rates, count, pity, pityMax }) {
  const results = [];
  let p = pity;
  for (let i = 0; i < count; i++) {
    const grade = p + 1 >= pityMax ? 'SSR' : pickGrade(rates);
    const item = pickFrom(items, grade);
    p = item.grade === 'SSR' ? 0 : p + 1;
    results.push(item);
  }
  // 10회 이상: SR 이상 1개 보장
  if (count >= 10 && !results.some((r) => r.grade === 'SSR' || r.grade === 'SR')) {
    results[results.length - 1] = pickFrom(items, 'SR');
  }
  return { results, pity: p };
}
