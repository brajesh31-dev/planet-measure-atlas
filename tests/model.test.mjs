import test from "node:test";
import assert from "node:assert/strict";
import { PLANETS, EARTH, MIN, MAX, pair, rows, get } from "../site/model.mjs";
const source = [[4879, 88], [12104, 224.7], [12756, 365.2], [6792, 687],
  [142984, 4331], [120536, 10747], [51118, 30589], [49528, 59800]];
test("source snapshot and all ordered pairs", () => {
  assert.deepEqual(PLANETS.map(p => [p.diameter, p.period]), source);
  let count = 0;
  for (const a of PLANETS) for (const b of PLANETS) {
    let x = pair(a.id, b.id), eps = 1e-8;
    for (const [v, w] of [
      [x.diameterRatio * a.diameter, b.diameter],
      [x.periodRatio * a.period, b.period],
      [x.earthA * EARTH.diameter, a.diameter],
      [x.earthB * EARTH.diameter, b.diameter],
      [x.radiusA * MAX / 100, a.diameter],
      [x.radiusB * MAX / 100, b.diameter],
      [MIN * (MAX / MIN) ** ((x.logA - 50) / 460), a.diameter],
      [MIN * (MAX / MIN) ** ((x.logB - 50) / 460), b.diameter]
    ]) {
      assert.ok(Math.abs(v - w) < eps);
      count++;
    }
  }
  assert.equal(count, 512);
  assert.equal(pair("earth", "earth").diameterRatio, 1);
  assert.equal(pair("mercury", "jupiter").logA, 50);
  assert.equal(pair("mercury", "jupiter").logB, 510);
});
test("all group and order configurations", () => {
  for (const g of ["all", "inner", "outer"]) for (const s of ["order", "diameter", "period"]) {
    let expected = g === "all" ? [0, 1, 2, 3, 4, 5, 6, 7]
      : g === "inner" ? [0, 1, 2, 3] : [4, 5, 6, 7];
    if (s === "diameter") expected.sort((a, b) => source[a][0] - source[b][0]);
    if (s === "period") expected.sort((a, b) => source[a][1] - source[b][1]);
    assert.deepEqual(rows(g, s).map(p => PLANETS.indexOf(p)), expected);
  }
  assert.throws(() => get("pluto"));
  assert.throws(() => rows("unknown", "order"));
  assert.throws(() => rows("all", "unknown"));
});
