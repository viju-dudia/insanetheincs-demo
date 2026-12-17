let draft;
function programs() {
  return (
    heading("My programs", "+ New program", "builder()") +
    ((state.programs || [])
      .map(
        (p, i) =>
          `<article class="row wrap"><div class=grow><h3>${esc(p.name)}</h3><small>${p.moves.map((m) => m.sets + " × " + lib[m.id].name).join(" · ")}</small></div>${btn("Edit", "builder(" + i + ")")}${btn("Start", "launch(" + i + ")", "primary")}</article>`,
      )
      .join("") ||
      "<p class=muted>Combine exercises into a reusable routine and set your own targets.</p>") +
    "<br>"
  );
}
function builder(index = -1) {
  draft =
    index < 0
      ? { name: "", moves: [] }
      : structuredClone(state.programs[index]);
  show(
    topBar(index < 0 ? "New program" : "Edit program") +
      `<form onsubmit="event.preventDefault();storeProgram(${index})">
 <label>Program name<input required pattern=".*\\S.*" maxlength=48 id=title value="${esc(draft.name)}"></label>
 <div id=moves></div><label>Add exercise<select onchange="addMove(+this.value);this.value=''"><option value="" disabled selected>Choose an exercise</option>${lib.map((e, i) => `<option value="${i}">${e.name}</option>`).join("")}</select></label>
 <button class=primary>Save program</button></form>` +
      (index < 0
        ? ""
        : btn(
            "Delete program",
            `if(confirm('Delete this program?')){state.programs.splice(${index},1);save();closeBox()}`,
            "link full",
          )),
  );
  draft.moves.forEach(moveRow);
}
function moveRow(m) {
  let e = lib[m.id],
    row = document.createElement("div");
  row.className = "entry";
  row.innerHTML = `<div class=row><b>${e.name}</b><div class=line><button type=button aria-label="Move up" onclick="const r=this.closest('.entry');if(r.previousElementSibling)r.previousElementSibling.before(r)">↑</button><button type=button aria-label="Remove exercise" onclick="this.closest('.entry').remove()">×</button></div></div>
 <div class=line>${field("Sets", "count", m.sets, 1, 30) + field(e.type === "hold" ? "Seconds" : "Reps", "target", m.target) + field("Kg", "load", m.load, 0, 999, 0.01)}</div>`;
  row.dataset.id = m.id;
  row.querySelectorAll("input").forEach((input) => input.removeAttribute("id"));
  $("#moves").append(row);
}
function addMove(id) {
  let e = lib[id];
  moveRow({
    id,
    sets: e.defaultSets,
    target: e.defaultRepsOrSec,
    load: e.defaultWeightKg,
  });
}
function storeProgram(index) {
  let moves = Array.from(document.querySelectorAll("#moves .entry"), (row) => {
    let [sets, target, load] = Array.from(
      row.querySelectorAll("input"),
      (el) => +el.value,
    );
    return { id: +row.dataset.id, sets, target, load };
  });
  if (!moves.length) return alert("Choose at least one exercise.");
  state.programs ??= [];
  state.programs[index < 0 ? state.programs.length : index] = {
    name: $("#title").value,
    moves,
  };
  save();
  closeBox();
}
function launch(i) {
  if (state.active) return session();
  let { name, moves } = state.programs[i];
  let targets = moves.flatMap((m) => Array(m.sets).fill(m));
  state.active = {
    name,
    targets,
    queue: targets.map((m) => m.id),
    day: date(),
    sets: [],
  };
  save();
  render();
  session();
}
let measure = "Sets";
function trends() {
  let weeks = Array.from({ length: 8 }, (_, i) => {
    let start = (i - 7) * 7 - monday;
    let logs = state.logs.filter(
      (l) => l.day >= date(start) && l.day <= date(start + 6),
    );
    let sets = logs.flatMap((l) => l.sets);
    return {
      label: date(start).slice(5),
      Sets: sets.length,
      Days: new Set(logs.map((l) => l.day)).size,
      "Load (kg)": Math.round(
        sets.reduce(
          (sum, s) => sum + (s.unit === "reps" ? s.kg * s.value : 0),
          0,
        ),
      ),
      "Hold (s)": sets.reduce(
        (sum, s) => sum + (s.unit === "sec" ? s.value : 0),
        0,
      ),
    };
  });
  let max = Math.max(1, ...weeks.map((w) => w[measure])),
    delta = weeks[7][measure] - weeks[6][measure];
  return `<section class=row><h2>Last 8 weeks</h2><small>${delta > 0 ? "+" : ""}${delta} vs last week</small></section>
 <article><div class="line wrap">${["Sets", "Days", "Load (kg)", "Hold (s)"].map((t) => btn(t, "measure='" + t + "';render()", measure === t ? "on" : "")).join("")}</div>
 <div class=chart>${weeks.map((w) => `<div>${w[measure]}<div style="height:${Math.max(2, (105 * w[measure]) / max)}px"></div>${w.label}</div>`).join("")}</div>
 <small>Week starting Monday · ${measure === "Load (kg)" ? "Weight × repetitions, excluding holds" : "Current week in light grey"}</small></article>`;
}
