import CapsuleChar from './CapsuleChar.jsx';
// 등록한 사진이 있으면 사진, 없으면 기본 캐릭터
export default function ItemImage({ item, size = 64 }) {
  if (item.image) return <img className="rounded-xl object-cover" src={item.image} alt="" width={size} height={size} />;
  return <CapsuleChar kind={item.kind} size={size} />;
}
