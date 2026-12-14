import { useState } from "react";
import { GRADES, RATES, PITY_MAX } from "@/data/mock.js";
import { pullMany } from "@/lib/gacha.js";
import { useGame } from "@/store.jsx";
import {
  Button,
  Panel,
  Tag,
  Progress,
  Modal,
  GachaMachine,
  CapsuleCard,
  RateRow,
  ItemImage,
  CapsuleRegister,
} from "@/components";

const RECENT_BG = {
  SSR: "bg-gold",
  SR: "bg-lilac",
  R: "bg-mint",
  N: "bg-white",
};

export default function GachaPage() {
  const {
    items,
    recent,
    pity,
    setPity,
    commitPull,
    addItem,
    updateItem,
    removeItem,
  } = useGame();
  const [result, setResult] = useState(null);
  const [shaking, setShaking] = useState(false);
  const topGrade = result?.list.some((r) => r.grade === "SSR")
  ? "SSR 획득!"
  : "결과";

  const handlePull = (count) => {
    if (shaking) return;
    const { results, pity: nextPity } = pullMany({
      items,
      rates: RATES,
      count,
      pity,
      pityMax: PITY_MAX,
    });
    setPity(nextPity);
    commitPull(results);
    setShaking(true);
    setTimeout(() => {
      setShaking(false);
      setResult({ list: results, count });
    }, 1000);
  };

  return (
    <>
      <section className="grid items-center gap-6 pt-5 pb-8 md:grid-cols-[1.05fr_1fr] md:gap-12">
        <div>
          <Tag>캡슐 뽑기</Tag>
          <h1 className="mt-3.5 mb-2.5 text-5xl leading-[1.08] font-black md:text-[64px]">
            오늘의 캡슐,
            <br />
            뭐가 나올까?
          </h1>
          <p className="max-w-[30em] text-muted">
            레버를 돌리면 캡슐이 떨어져요. 10회 뽑기는 SR 이상 1개가 확정이고,{" "}
            {PITY_MAX}번째에는 SSR이 나옵니다.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1.25fr]">
            <Button variant="mint" size="xl" onClick={() => handlePull(1)}>
              1회 뽑기
            </Button>
            <Button variant="pink" size="xl" onClick={() => handlePull(10)}>
              10회 뽑기
              <small className="text-sm font-normal">SR 이상 확정</small>
            </Button>
          </div>

          <div className="mt-[18px]">
            <Progress value={pity} max={PITY_MAX} label="SSR 확정까지" />
            <p className="mt-1 flex justify-between text-sm text-muted">
              <span>SSR 확정까지</span>
              <span>{PITY_MAX - pity}회 남음</span>
            </p>
          </div>
        </div>
        <GachaMachine shaking={shaking} caption="한 번 더 뽑아볼까요?" />
      </section>

      <section className="grid gap-7 md:grid-cols-2">
        <Panel title="뽑기 확률" className="min-h-48">
          <ul>
            {GRADES.map((g) => (
              <RateRow
                key={g}
                grade={g}
                text={items
                  .filter((i) => i.grade === g)
                  .map((i) => i.name)
                  .join(", ")}
                value={`${RATES[g]}%`}
              />
            ))}
          </ul>
        </Panel>
        <Panel title="최근 뽑은 캡슐" className="min-h-48">
          {recent.length ? (
            <ul className="grid grid-cols-4 gap-2 sm:grid-cols-8">
              {recent.map((it, i) => (
                <li
                  key={i}
                  className={`grid aspect-square place-items-center rounded-[14px] border-[3px] border-ink ${
                    RECENT_BG[it.grade]
                  }`}
                >
                  <ItemImage item={it} size={40} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">아직 뽑은 캡슐이 없어요.</p>
          )}
        </Panel>
      </section>

      <CapsuleRegister
        items={items}
        onAdd={addItem}
        onUpdate={updateItem}
        onRemove={removeItem}
      />

      <Modal
        isOpen={!!result}
        onClose={() => setResult(null)}
        title={
          <>
            <Tag tone="gold">{topGrade}</Tag> {result?.count}회 뽑기 결과
          </>
        }
        footer={
          <>
            <Button onClick={() => setResult(null)}>확인</Button>
            <Button
              variant="pink"
              onClick={() => {
                setResult(null);
                handlePull(result.count);
              }}
            >
              한 번 더 뽑기
            </Button>
          </>
        }
      >
        <ul className="grid grid-cols-3 gap-3 md:grid-cols-5">
          {result?.list.map((it, i) => (
            <CapsuleCard key={i} item={it} variant="result" index={i} />
          ))}
        </ul>
      </Modal>
    </>
  );
}
