import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const component = await readFile(
  new URL("../src/components/brandos/EcosystemAnimation.tsx", import.meta.url),
  "utf8",
);
const page = await readFile(new URL("../src/app/brandos/page.tsx", import.meta.url), "utf8");
const styles = await readFile(
  new URL("../src/components/brandos/EcosystemAnimation.module.css", import.meta.url),
  "utf8",
);

test("adds the ecosystem animation to BrandOS with the five infrastructure layers", () => {
  assert.match(page, /<EcosystemAnimation\s*\/>/);
  for (const layer of ["生態與標準", "應用服務", "量測方法論", "自動化系統", "數據底座"]) {
    assert.ok(component.includes(layer), `expected layer ${layer}`);
  }
});

test("shows the watershed, three-node governance, OPC, and ZJI feedback flow", () => {
  for (const concept of ["八大流域", "排放端", "組織端", "碳匯", "OPC", "ZJI", "回饋"]) {
    assert.ok(component.includes(concept), `expected ecosystem concept ${concept}`);
  }
  assert.match(component, /const WATERSHEDS = \[/);
  assert.match(component, /const STAGES = \[/);
  assert.match(component, /aria-current={activeStage === index \? "step" : undefined}/);
});

test("provides an accessible motion control and respects reduced-motion preferences", () => {
  assert.match(component, /aria-pressed={isPaused}/);
  assert.match(component, /prefers-reduced-motion: reduce/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});

test("discloses that the animation is conceptual and ZJI remains unverified", () => {
  assert.match(component, /非即時數據/);
  assert.match(component, /待治理程序及利害關係人共同驗證/);
  assert.match(component, /不代表已驗證績效、即時碳額度或實際交易/);
});
