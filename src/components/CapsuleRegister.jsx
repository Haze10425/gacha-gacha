import { useState } from 'react';
import { GRADES } from '../data/mock.js';
import { INPUT } from '../lib/ui.js';
import { cx } from '../lib/cx.js';
import Panel from './Panel.jsx';
import Button from './Button.jsx';
import RarityBadge from './RarityBadge.jsx';
import ItemImage from './ItemImage.jsx';

const THUMB = 'relative grid flex-none cursor-pointer place-items-center overflow-hidden border-[3px] border-dashed border-ink bg-bg';

// 캡슐(뽑기 이미지) 등록·변경·삭제
export default function CapsuleRegister({ items, onAdd, onUpdate, onRemove }) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('R');
  const [image, setImage] = useState(null);
  const toUrl = (file) => (file ? URL.createObjectURL(file) : null);

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ id: `custom-${Date.now()}`, name: name.trim(), grade, kind: 'candy', image });
    setName(''); setImage(null); setGrade('R');
  };

  return (
    <Panel title="캡슐 등록" className="mt-8" id="collection">
      <p className="mb-4 max-w-[42em] text-muted">캡슐 카드의 사진을 눌러 바꾸거나, 아래에서 새 캡슐을 추가하세요. 사진은 정사각형으로 보여요.</p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3">
        {items.map((it) => (
          <li key={it.id} className="flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-bg px-3 py-2">
            <label className={cx(THUMB, 'group size-16 rounded-[14px]')}>
              <ItemImage item={it} size={48} />
              <span className="absolute inset-x-0 bottom-0 bg-ink/80 text-center text-[11px] leading-normal text-white group-hover:bg-pink">변경</span>
              <input type="file" accept="image/*" hidden onChange={(e) => onUpdate(it.id, { image: toUrl(e.target.files[0]) })} />
            </label>
            <div className="min-w-0 flex-1"><b className="block">{it.name}</b><RarityBadge grade={it.grade} size="sm" /></div>
            <Button size="sm" onClick={() => onRemove(it.id)} aria-label={`${it.name} 삭제`}>삭제</Button>
          </li>
        ))}
      </ul>
      <form onSubmit={submit} className="mt-5 border-t-2 border-dashed border-ink/30 pt-4">
        <h3 className="mb-2.5 text-xl font-extrabold">새 캡슐 추가</h3>
        <div className="flex flex-wrap items-center gap-2.5">
          <label className={cx(THUMB, 'size-11 rounded-xl text-xl text-muted')}>
            {image ? <img className="size-full rounded-xl object-cover" src={image} alt="" /> : '+'}
            <input type="file" accept="image/*" hidden onChange={(e) => setImage(toUrl(e.target.files[0]))} />
          </label>
          <input className={cx(INPUT, 'min-h-10 min-w-40 flex-1 py-1.5')} value={name} onChange={(e) => setName(e.target.value)} placeholder="캡슐 이름" aria-label="캡슐 이름" />
          <select className={cx(INPUT, 'py-1.5')} value={grade} onChange={(e) => setGrade(e.target.value)} aria-label="등급">
            {GRADES.map((g) => <option key={g}>{g}</option>)}
          </select>
          <Button type="submit" size="sm" variant="pink">추가</Button>
        </div>
      </form>
    </Panel>
  );
}
