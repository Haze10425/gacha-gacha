import RarityBadge from './RarityBadge.jsx';
// 등급 + 설명 + 값 한 줄 (확률표, 수집 현황에서 공용)
export default function RateRow({ grade, text, value }) {
  return (
    <li className="flex items-center gap-3 py-2.5 not-first:border-t-2 not-first:border-dashed not-first:border-ink/30">
      <RarityBadge grade={grade} />
      <span className="flex-1">{text}</span>
      <em className="font-bold not-italic">{value}</em>
    </li>
  );
}
