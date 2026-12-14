// 캡슐 캐릭터 SVG (이미지가 없을 때 기본으로 보여주는 그림)
const COLORS = { dragon: '#7be0c3', fox: '#ff9a5e', rabbit: '#ffffff', whale: '#8fb8ff', cat: '#ffd25e', bear: '#c98f6b', acorn: '#d9a066', candy: '#ff6b8b' };
const ST = { stroke: '#1d1b3a', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' };

function starPoints() {
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 27 : 13;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${(32 + r * Math.cos(a)).toFixed(1)},${(35 + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

export default function CapsuleChar({ kind = 'cat', size = 64, className }) {
  const c = COLORS[kind] ?? COLORS.cat;
  let fy = 38;
  let pre = null;
  let post = null;
  let body = <circle cx="32" cy="38" r="20" fill={c} {...ST} />;

  switch (kind) {
    case 'fox':
      pre = (<><polygon points="13,28 14,7 29,20" fill={c} {...ST} /><polygon points="51,28 50,7 35,20" fill={c} {...ST} /></>);
      post = <ellipse cx="32" cy="47" rx="9" ry="6" fill="#fff" opacity=".9" />;
      break;
    case 'cat':
      pre = (<><polygon points="14,28 15,12 27,21" fill={c} {...ST} /><polygon points="50,28 49,12 37,21" fill={c} {...ST} /></>);
      break;
    case 'rabbit':
      pre = (<><ellipse cx="23" cy="14" rx="6" ry="14" fill="#fff" {...ST} /><ellipse cx="41" cy="14" rx="6" ry="14" fill="#fff" {...ST} /><ellipse cx="23" cy="15" rx="2.4" ry="8" fill="#ff6b8b" /><ellipse cx="41" cy="15" rx="2.4" ry="8" fill="#ff6b8b" /></>);
      break;
    case 'bear':
      pre = (<><circle cx="16" cy="23" r="7" fill={c} {...ST} /><circle cx="48" cy="23" r="7" fill={c} {...ST} /></>);
      break;
    case 'dragon':
      pre = (<><polygon points="19,24 21,5 31,19" fill="#ffd25e" {...ST} /><polygon points="45,24 43,5 33,19" fill="#ffd25e" {...ST} /></>);
      post = (<><circle cx="29" cy="49" r="1.2" fill="#1d1b3a" /><circle cx="35" cy="49" r="1.2" fill="#1d1b3a" /></>);
      break;
    case 'whale':
      pre = <path d="M32 19V9M32 11Q24 4 19 9M32 11Q40 4 45 9" fill="none" {...ST} />;
      post = <ellipse cx="32" cy="50" rx="13" ry="6" fill="#fff" opacity=".85" />;
      break;
    case 'acorn':
      fy = 44;
      body = <ellipse cx="32" cy="40" rx="18" ry="19" fill={c} {...ST} />;
      post = (<><path d="M11 34Q32 8 53 34Z" fill="#8a5a33" {...ST} /><path d="M32 16V8" fill="none" {...ST} /></>);
      break;
    case 'candy':
      fy = 37;
      body = <polygon points={starPoints()} fill={c} {...ST} />;
      break;
    default:
  }

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" role="img" aria-hidden="true">
      {pre}
      {body}
      <circle cx="25" cy={fy} r="2.6" fill="#1d1b3a" />
      <circle cx="39" cy={fy} r="2.6" fill="#1d1b3a" />
      <ellipse cx="20" cy={fy + 6} rx="4" ry="2.5" fill="#ff6b8b" opacity=".55" />
      <ellipse cx="44" cy={fy + 6} rx="4" ry="2.5" fill="#ff6b8b" opacity=".55" />
      <path d={`M29 ${fy + 6}Q32 ${fy + 9} 35 ${fy + 6}`} fill="none" stroke="#1d1b3a" strokeWidth="2.4" strokeLinecap="round" />
      {post}
    </svg>
  );
}
