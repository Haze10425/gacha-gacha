export default function GemCount({ amount }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full border-[3px] border-ink bg-white py-[3px] pr-1 pl-3 font-bold" aria-label={`보유 젬 ${amount.toLocaleString()}개`}>
      <span>{amount.toLocaleString()}</span>
      <b className="grid size-[26px] place-items-center rounded-full border-2 border-ink bg-gold text-sm" aria-hidden="true">◆</b>
    </div>
  );
}
