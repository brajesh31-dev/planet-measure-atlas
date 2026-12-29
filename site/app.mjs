import { PLANETS, EARTH, pair, rows } from "./model.mjs";
const $ = id => document.getElementById(id), num = v => v.toLocaleString("en-US"),
  ratio = v => v.toFixed(3),
  days = p => p.group === "inner"
    ? p.period.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
    : num(p.period);
for (const id of ["a", "b"]) for (const p of PLANETS) {
  const opt = document.createElement("option");
  opt.value = p.id;
  opt.textContent = p.name;
  $(id).append(opt);
}
function render(msg) {
  const x = pair($("a").value, $("b").value), A = x.A, B = x.B, linear = $("scale").value === "linear";
  $("linear").style.display = linear ? "": "none";
  $("log").style.display = linear ? "none": "";
  for (const [id, value] of Object.entries({
    circleA: x.radiusA, circleB: x.radiusB
  })) $(id).setAttribute("r", String(value));
  $("logA").setAttribute("cx", String(x.logA));
  $("logB").setAttribute("cx", String(x.logB));
  for (const [id, value] of Object.entries({
    labelA: A.name, labelB: B.name, logLabelA: "A: " + A.name + " · " + num(A.diameter) + " km",
    logLabelB: "B: " + B.name + " · " + num(B.diameter) + " km", pair: A.name + " / " + B.name,
    diamA: num(A.diameter) + " km", diamB: num(B.diameter) + " km", periodA: days(A) + " days",
    periodB: days(B) + " days", dr: ratio(x.diameterRatio), pr: ratio(x.periodRatio),
    ea: ratio(x.earthA), eb: ratio(x.earthB)
  })) $(id).textContent = value;
  $("plot-desc").textContent = linear
    ? "Two linearly scaled equatorial diameter circles, " + A.name + " and " + B.name + "."
    : "Two equal-sized markers positioned on a logarithmic diameter axis, " + A.name + " and " + B.name + ".";
  $("scaleNote").textContent = linear
    ? "Linear circle diameters share one scale, Jupiter = 200 diagram units. Positions are arbitrary, not orbital distances."
    : "Logarithmic diameter axis uses log10 of diameter. Markers are equal size and their positions are compressed; not proportional circles.";
  $("status").textContent = msg;
}
function table() {
  const list = rows($("group").value, $("sort").value), body = $("rows");
  body.replaceChildren();
  for (const p of list) {
    const tr = document.createElement("tr");
    tr.dataset.planet = p.id;
    for (const [i, v] of [p.name, num(p.diameter), days(p), ratio(p.diameter / EARTH.diameter)].entries()) {
      const td = document.createElement(i === 0 ? "th": "td");
      if (i === 0) td.scope = "row";
      td.textContent = v;
      tr.append(td);
    }
    body.append(tr);
  }
  $("count").textContent = list.length + " planets";
}
for (const id of ["a", "b", "scale"]) $(id).addEventListener("change",
  () => render("Comparison updated."));
for (const id of ["group", "sort"]) $(id).addEventListener("change", table);
$("swap").addEventListener("click", () => {
  const a = $("a").value;
  $("a").value = $("b").value;
  $("b").value = a;
  render("Comparison swapped.");
});
$("reset").addEventListener("click", open);
function open() {
  $("a").value = "earth";
  $("b").value = "jupiter";
  $("scale").value = "linear";
  $("group").value = "all";
  $("sort").value = "order";
  render("Opening comparison.");
  table();
}
open();
