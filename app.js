const $ = (s) => document.querySelector(s),
  main = $("main"),
  modal = $("dialog"),
  lib = EXERCISE_LIBRARY;
const icon = (n) => `<i data-lucide="${n}"></i>`,
  paint = () => lucide.createIcons();
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const btn = (t, a, c = "") =>
  `<button class="${c}" onclick="${a}">${t}</button>`;
const date = (n = 0) => {
  let d = new Date();
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString("sv-SE");
};
const monday = (new Date().getDay() + 6) % 7;
const paths = [
  [
    "Muscle-up",
    "biceps-flexed",
    "Dead hang",
    "Scapular pull-up",
    "Pull-up",
    "High pull-up",
    "Straight bar dip",
    "Muscle-up",
  ],
  [
    "Handstand",
    "hand",
    "Plank",
    "Pike hold",
    "Wall walk",
    "Wall handstand",
    "Toe pulls",
    "Handstand",
  ],
  [
    "Front lever",
    "stretch-horizontal",
    "Active hang",
    "Tuck lever",
    "Advanced tuck",
    "Single leg lever",
    "Straddle lever",
    "Front lever",
  ],
];
const tabs = ["Home", "Train", "Skills", "Diary", "Progress"],
  icons = [
    "house",
    "dumbbell",
    "git-fork",
    "book-open",
    "chart-no-axes-combined",
  ];
let state = JSON.parse(localStorage.getItem("insani1") || "null") || {
  name: "Alex",
  goal: 5,
  rest: 60,
  levels: [3, 2, 1],
  logs: [0, -2, -4].map((n, i) => ({
    sample: true,
    day: date(n),
    name: ["Upper body", "Core control", "Leg strength"][i],
    sets: Array.from({ length: 3 }, () => ({
      name: ["Pull-ups", "L-sit", "Squat"][i],
      value: 8 + i * 2,
      unit: i === 1 ? "sec" : "reps",
      kg: i === 2 ? 50 : 0,
    })),
  })),
  demo: true,
  weights: [],
};
let page = 0,
  category = "All",
  timer;
function save() {
  persist();
}
function show(html) {
  clearInterval(timer);
  modal.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  paint();
}
function closeBox() {
  clearInterval(timer);
  modal.close();
  render();
}
modal.oncancel = () => {
  clearInterval(timer);
  render();
};
const topBar = (t) =>
  `<div class=row><h2>${t}</h2>${btn(icon("x"), "closeBox()", "link")}</div>`;
const heading = (title, t, a) =>
  `<section class=row><h2>${title}</h2>${btn(t, a, "link")}</section>`;
function go(i) {
  page = i;
  render();
  scrollTo(0, 0);
}
function render() {
  $("nav").innerHTML = tabs
    .map((t, i) =>
      btn(icon(icons[i]) + t, "go(" + i + ")", page === i ? "on" : ""),
    )
    .join("");
  $("#profile").textContent = state.name.slice(0, 2).toUpperCase();
  main.innerHTML =
    (owner ? `<small id=sync>${esc(notice)}</small>` : "") +
    (state.active
      ? `<div class="row panel">Session in progress ${btn("Resume", "session()", "primary")}</div><br>`
      : "") +
    [home, train, skills, diary, progress][page]() +
    (state.demo
      ? `<div class="line wrap"><small>Includes sample activity</small>${btn("Start fresh", "fresh()", "link")}</div>`
      : "");
  paint();
}
function home() {
  let days = Array.from({ length: 7 }, (_, i) =>
      state.logs.some((l) => l.day === date(i - monday)),
    ),
    count = days.filter(Boolean).length;
  return `<small>${new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</small>
 <div class=row><h1>Hey, ${esc(state.name)}!</h1>${btn(icon("plus") + " Log workout", "custom()", "")}</div>
 <div class=grid><article class=hero><div class=label>Today's workout</div><div class=big>Hybrid strength</div>
 <div class=line>${icon("clock")} 30 min &nbsp; ${icon("dumbbell")} 4 exercises</div>
 ${btn(icon("play") + " Start workout", "start([9,6,8,3])", "primary")}</article>
 <article class=week><div class=row><h2>Weekly goal</h2>${btn(icon("pencil"), "settings()", "link")}</div>
 <div class=ring style="--pct:${Math.min(100, (count / state.goal) * 100)}%"><div><b>${count} / ${state.goal}</b><br><small>Training days</small></div></div>
 <div class=row>${days.map((done, i) => `<div class=day>${"MTWTFSS"[i]}<span class="${done ? "done" : ""} ${i === monday ? "today" : ""}">${done ? icon("check") : Number(date(i - monday).slice(-2))}</span></div>`).join("")}</div></article></div>
 ${heading("Skill paths", "All skills " + icon("arrow-right"), "go(2)")}${cards()}
 ${heading("Recent sessions", "View diary " + icon("arrow-right"), "go(3)")}${historyList(3)}`;
}
function cards() {
  return (
    "<div class=three>" +
    paths
      .map(([name, s, ...steps], i) => {
        let n = state.levels[i];
        return btn(
          `<div class=line><span class=symbol>${icon(s)}</span><div class=grow>${name}<br><small>${n} of ${steps.length} milestones</small></div>${icon("chevron-right")}</div><div class=track><div style="width:${(100 * n) / steps.length}%"></div></div>`,
          "pathView(" + i + ")",
          "panel skill",
        );
      })
      .join("") +
    "</div>"
  );
}
function skills() {
  return (
    "<h1>Skill paths</h1><p>Select a path to review and mark your milestones.</p><br>" +
    cards()
  );
}
function pathView(i) {
  let [name, s, ...steps] = paths[i],
    n = state.levels[i];
  show(
    topBar(name) +
      "<p>Track milestones in order. Tap the last check to undo.</p>" +
      steps
        .map(
          (t, j) =>
            `<div class="line entry">${j === n || j === n - 1 ? btn(icon(j < n ? "check" : "circle"), "state.levels[" + i + "]=" + (j < n ? j : j + 1) + ";save();render();pathView(" + i + ")", "on") : icon(j < n ? "circle-check" : "lock")}${t}</div>`,
        )
        .join("") +
      btn(
        "Practice " + lib[[0, 2, 1][i]].name,
        "start([" + [0, 2, 1][i] + "])",
        "primary",
      ),
  );
}
function train() {
  return (
    "<h1>Train</h1>" +
    programs() +
    '<h2>Exercise library</h2><input type=search placeholder="Search exercises or muscles" oninput="filterLibrary(this.value)"><div class="line wrap">' +
    ["All", ...CATEGORIES]
      .map((c) =>
        btn(c, "category='" + c + "';render()", category === c ? "on" : ""),
      )
      .join("") +
    "</div><div id=list class=three>" +
    results("") +
    "</div>"
  );
}
function results(q) {
  return (
    lib
      .map((e, i) =>
        (category === "All" || category === e.category) &&
        (e.name + " " + e.muscles).toLowerCase().includes(q.toLowerCase())
          ? btn(
              `<small class=accent>${e.category} · ${e.difficulty}</small><h3>${e.name}</h3><small>${e.muscles}</small><div class="row entry">${e.prescription}${icon("arrow-up-right")}</div>`,
              "detail(" + i + ")",
              "skill panel",
            )
          : "",
      )
      .join("") || "No matches. Try another exercise."
  );
}
function filterLibrary(q) {
  $("#list").innerHTML = results(q);
  paint();
}
function detail(i) {
  let e = lib[i];
  show(
    topBar(e.name) +
      `<p class=accent>${e.prescription}</p><ul>${e.cues.map((c) => "<li>" + c + "</li>").join("")}</ul>` +
      btn("Start exercise", "start([" + i + "])", "primary"),
  );
}
function historyList(n) {
  return (
    "<article>" +
    (state.logs
      .slice(0, n)
      .map(
        (l) =>
          `<details class=entry><summary>${esc(l.name)} · ${l.sets.length} sets &nbsp; <small>${l.day}</small></summary>${l.sets.map((s) => `<p>${esc(s.name)} · ${s.value} ${s.unit}${s.kg ? " × " + s.kg + " kg" : ""}</p>`).join("")}</details>`,
      )
      .join("") || "Your completed sessions will appear here.") +
    "</article>"
  );
}
function diary() {
  return (
    "<h1>Workout diary</h1>" +
    heading("Sessions", "+ Log workout", "custom()") +
    historyList()
  );
}
const field = (label, id, v, min = 1, max = 9999, step = 1) =>
  `<label>${label}<input id="${id}" type=number required min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
const num = (id) => Number($("#" + id).value);
function custom() {
  show(
    topBar("Log workout") +
      `<form onsubmit="event.preventDefault();logCustom()"><label>Exercise<input id=exercise required pattern=".*\\S.*" maxlength=50></label><label>Date<input type=date required id=day max=${date()} value=${date()}></label><select id=unit><option>reps</option><option>sec</option></select><div class=line>${field("Sets", "sets", 3, 1, 100) + field("Reps / sec", "amount", 10) + field("Kg", "kg", 0, 0, 999, 0.01)}</div><button class=primary>Save to diary</button></form>`,
  );
}
function logCustom() {
  let name = $("#exercise").value;
  record({
    name,
    day: $("#day").value,
    sets: Array(num("sets")).fill({
      name,
      value: num("amount"),
      unit: $("#unit").value,
      kg: num("kg"),
    }),
  });
}
function record(l) {
  state.logs.unshift(l);
  state.logs.sort((a, b) => b.day.localeCompare(a.day));
  save();
  closeBox();
  go(3);
}
function start(ids) {
  if (!state.active)
    state.active = {
      name: ids.length > 1 ? "Hybrid strength" : lib[ids[0]].name,
      day: date(),
      queue: ids.flatMap((i) => Array(lib[i].defaultSets).fill(i)),
      sets: [],
    };
  save();
  render();
  session();
}
function session() {
  let a = state.active,
    i = a.queue[a.sets.length],
    e = lib[i];
  if (!e)
    return show(
      topBar("Workout complete") +
        `<p>${a.sets.length} sets completed</p>` +
        btn("Save to diary", "finish()", "primary"),
    );
  if (a.until > Date.now()) {
    show(
      topBar("Rest") +
        `<div class=center><div class=big id=clock></div>Next up · ${e.name}</div>` +
        btn("Skip rest", "state.active.until=0;save();session()", "primary"),
    );
    const tick = () => {
      let left = Math.ceil((a.until - Date.now()) / 1000);
      if (left <= 0) return session();
      $("#clock").textContent =
        Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
    };
    timer = setInterval(tick, 250);
    tick();
    return;
  }
  let target = a.targets?.[a.sets.length];
  let prev = a.sets.at(-1);
  if (target) prev = null;
  if (prev?.name !== e.name) prev = null;
  show(
    topBar(e.name) +
      `<p class=accent>Set ${a.sets.length + 1} of ${a.queue.length} · ${target ? target.target + (e.type === "hold" ? " sec" : " reps") : e.prescription}</p><details class=entry><summary>Form cues</summary>${e.cues.map((c) => "<p>" + c + "</p>").join("")}</details><form onsubmit="event.preventDefault();completeSet()"><div class="line wrap">${field(e.type === "hold" ? "Seconds" : "Reps", "amount", target?.target ?? prev?.value ?? e.defaultRepsOrSec) + field("Weight (kg)", "kg", target?.load ?? prev?.kg ?? e.defaultWeightKg, 0, 999, 0.01)}</div><button class=primary>Complete set</button></form>` +
      (a.sets.length ? btn("Finish early", "finish()", "full") : "") +
      btn("Discard session", "discard()", "link full"),
  );
}
function completeSet() {
  let a = state.active,
    e = lib[a.queue[a.sets.length]];
  a.sets.push({
    name: e.name,
    value: num("amount"),
    kg: num("kg"),
    unit: e.type === "hold" ? "sec" : "reps",
  });
  a.until = Date.now() + state.rest * 1000;
  save();
  session();
}
function finish() {
  let { day, name, sets } = state.active;
  delete state.active;
  record({ day, name, sets });
}
function discard() {
  if (confirm("Discard this workout and its completed sets?")) {
    delete state.active;
    save();
    closeBox();
  }
}
function progress() {
  let best = new Map(),
    sets = state.logs.flatMap((l) => l.sets);
  for (let s of sets) {
    let k = s.name + " · " + s.unit + " · " + s.kg + " kg";
    best.set(k, Math.max(best.get(k) || 0, s.value));
  }
  return (
    "<h1>Progress</h1><div class=three>" +
    [
      ["Sessions", state.logs.length],
      ["Completed sets", sets.length],
      ["Milestones", state.levels.reduce((a, b) => a + b, 0)],
    ]
      .map(([t, n]) => `<article>${t}<div class=big>${n}</div></article>`)
      .join("") +
    "</div>" +
    trends() +
    heading("Body weight", "+ Log weight", "weigh()") +
    "<article>" +
    (state.weights.map((w) => `<p>${w.day} · ${w.kg} kg</p>`).join("") ||
      "Log your first weigh-in.") +
    "</article><section><h2>Best sets by load</h2></section><article>" +
    ([...best]
      .map(
        ([k, v]) =>
          `<div class="row entry"><span class=grow>${esc(k)}</span><b>${v}</b></div>`,
      )
      .join("") || "Complete a set to see your records.") +
    "</article>"
  );
}
function weigh() {
  show(
    topBar("Log weight") +
      `<form onsubmit="event.preventDefault();state.weights.unshift({day:date(),kg:num('weight')});save();closeBox()">${field("Body weight (kg)", "weight", "", 1, 999, 0.01)}<button class=primary>Save weight</button></form>`,
  );
}
function settings() {
  show(
    topBar("Profile") +
      account() +
      `<form onsubmit="event.preventDefault();updateProfile()"><label>First name<input id=first maxlength=16 required pattern=".*\\S.*" value="${esc(state.name)}"></label>${field("Weekly training days", "goal", state.goal, 1, 7) + field("Rest between sets (seconds)", "rest", state.rest, 0, 600)}<button class=primary>Save settings</button></form>`,
  );
}
function updateProfile() {
  Object.assign(state, {
    name: $("#first").value.trim(),
    goal: num("goal"),
    rest: num("rest"),
  });
  save();
  closeBox();
}
function fresh() {
  if (
    confirm(
      "Remove sample sessions and reset skill milestones to zero? Your logged workouts will stay.",
    )
  ) {
    state.logs = state.logs.filter((l) => !l.sample);
    state.demo = false;
    state.levels = [0, 0, 0];
    save();
    render();
    settings();
  }
}
boot();
