import questionnaire from "../../../public/ip/questionnaire.json";

// IP 定位自評的伺服器端計分。規則與 public/ip/index.html 相同，題庫來自同一份 questionnaire.json。
// 伺服器只接受作答，分數一律在這裡重算，不採信瀏覽器送來的分數。

type Item = { id: string; construct: string; reverse: boolean };
type Construct = { code: string; name: string };

const Q = questionnaire as unknown as { version: string; items: Item[]; constructs: Construct[] };

export const IP_VERSION = Q.version;
export const IP_ITEM_IDS = Q.items.map((i) => i.id);
export const IP_CONSTRUCTS = Q.constructs.map((c) => ({ code: c.code, name: c.name }));

export type IpScores = {
  scores: Record<string, number>; // 構面代碼 → 0–100
  influence: number;
  monetization: number;
  stability: number;
  top1: string;
  top2: string;
};

const r1 = (x: number) => Math.round(x * 10) / 10;
const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;

/** 作答是否完整且每題為 1–5 的整數 */
export function validAnswers(answers: Record<string, unknown>): answers is Record<string, number> {
  const keys = Object.keys(answers);
  if (keys.length !== IP_ITEM_IDS.length) return false;
  return IP_ITEM_IDS.every((id) => {
    const v = answers[id];
    return typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 5;
  });
}

export function scoreIp(answers: Record<string, number>): IpScores {
  const order = Q.constructs.map((c) => c.code);
  const raw: Record<string, number> = {};
  for (const code of order) {
    const items = Q.items.filter((i) => i.construct === code);
    const total = items.reduce((s, i) => s + (i.reverse ? 6 - answers[i.id] : answers[i.id]), 0);
    raw[code] = ((total / items.length - 1) / 4) * 100;
  }
  // 同分時構面順序較後者排前，與頁面一致
  const rank = order.map((c, i) => ({ c, i, s: raw[c] })).sort((a, b) => b.s - a.s || b.i - a.i);
  const scores: Record<string, number> = {};
  for (const code of order) scores[code] = r1(raw[code]);
  return {
    scores,
    influence: r1(avg(["C", "P", "K"].map((c) => raw[c]))),
    monetization: r1(raw["B"]),
    stability: r1(avg(["D", "S"].map((c) => raw[c]))),
    top1: rank[0].c,
    top2: rank[1].c,
  };
}
