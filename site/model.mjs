export const PLANETS = Object.freeze([
  ["mercury", "Mercury", 4879, 88.0, "inner"],
  ["venus", "Venus", 12104, 224.7, "inner"],
  ["earth", "Earth", 12756, 365.2, "inner"],
  ["mars", "Mars", 6792, 687.0, "inner"],
  ["jupiter", "Jupiter", 142984, 4331, "outer"],
  ["saturn", "Saturn", 120536, 10747, "outer"],
  ["uranus", "Uranus", 51118, 30589, "outer"],
  ["neptune", "Neptune", 49528, 59800, "outer"]
].map(([id, name, diameter, period, group]) => Object.freeze({
  id, name, diameter, period, group
})));
export const EARTH = PLANETS[2], MIN = 4879, MAX = 142984;

export function get(id) {
  const p = PLANETS.find(p => p.id === id);
  if (!p) throw new RangeError("Unknown planet");
  return p;
}

export function rows(group, sort) {
  if (!["all", "inner", "outer"].includes(group) ||
      !["order", "diameter", "period"].includes(sort)) throw new RangeError("Unknown view");
  const r = PLANETS.filter(p => group === "all" || p.group === group);
  return sort === "order" ? r : r.sort((a, b) => a[sort] - b[sort]);
}

export function pair(a, b) {
  const A = get(a), B = get(b);
  return {
    A, B,
    diameterRatio: B.diameter / A.diameter,
    periodRatio: B.period / A.period,
    earthA: A.diameter / EARTH.diameter,
    earthB: B.diameter / EARTH.diameter,
    radiusA: 100 * A.diameter / MAX,
    radiusB: 100 * B.diameter / MAX,
    logA: 50 + 460 * Math.log10(A.diameter / MIN) / Math.log10(MAX / MIN),
    logB: 50 + 460 * Math.log10(B.diameter / MIN) / Math.log10(MAX / MIN)
  };
}
