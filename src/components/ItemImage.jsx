import CapsuleChar from "./CapsuleChar.jsx";

export default function ItemImage({ item, size = 64 }) {
  if (item.image) {
    return (
      <img
        src={item.image}
        alt=""
        style={{ width: size, height: size }}
        className="flex-none rounded-xl object-cover"
      />
    );
  }
  return <CapsuleChar kind={item.kind} size={size} />;
}