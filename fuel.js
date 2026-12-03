'use strict';
// Fuel tab: a meal plan that follows the training plan. Loaded before app.js; uses its
// state (S), save(), helpers and sheet at call time. Content lives in meals.js.

const freshFuel = () => ({ start: todayISO(), days: 10, target: 120, event: '', eventName: '', ski: [],
  types: {}, picks: {}, done: {}, got: {}, range: 'soon' });
// The fuel plan, created on first use (saved with the rest of your progress).
const F = () => (S.fuel = Object.assign(freshFuel(), S.fuel || {}));
const fuelDates = () => { const f = F(); return Array.from({ length: f.days }, (_, i) => addDays(f.start, i)); };

/* ---------- day types ---------- */
// What kind of eating day a date is: your choice, else ski days and the big day, else the training plan.
function autoType(d) {
  const f = F();
  if (f.event && d === f.event) return 'event';
  if (f.event && d === addDays(f.event, -1)) return 'final';
  if (f.ski.includes(d)) return 'ski';
  const c = diffDays(S.start, d) + 1;
  if (c >= 1 && c <= N_DAYS) {
    const k = dayKind(c);
    return k === 'lift' || k === 'taper' ? 'lift' : k === 'run' ? 'run' : k === 'tennis' ? 'active' : 'rest';
  }
  return 'rest';
}
const typeOf = d => F().types[d] || autoType(d);

/* ---------- meals ---------- */
function mealOptions(type, slot) {
  return MEALS.filter(m => m.slots.includes(slot) && (m.days ? m.days.includes(type) : type !== 'event'));
}
function defaultMeal(d, type, slot) {
  let opts = mealOptions(type, slot);
  // Training dinners (and ski breakfasts) lean on the carb meals; rest days never get them.
  const carbDay = CARB_DAYS.includes(type);
  if (carbDay && (slot === 'dinner' || (type === 'ski' && slot === 'breakfast'))) {
    const c = opts.filter(m => m.carbs);
    if (c.length) opts = c;
  }
  if (!opts.length) return null;
  const i = Math.max(0, diffDays(F().start, d));
  const si = DAY_TYPES[type].slots.indexOf(slot);
  return opts[(i * 5 + si) % opts.length];
}
function mealAt(d, slot) {
  const type = typeOf(d);
  const pick = MEAL[F().picks[`${d}:${type}:${slot}`]];
  return pick || defaultMeal(d, type, slot);
}
function fuelDay(d) {
  const type = typeOf(d);
  const meals = DAY_TYPES[type].slots.map(slot => ({ slot, key: `${d}:${type}:${slot}`, meal: mealAt(d, slot) })).filter(x => x.meal);
  const done = meals.filter(x => F().done[x.key]).length;
  const protein = meals.reduce((a, x) => a + x.meal.p, 0);
  return { type, meals, done, protein };
}

/* ---------- rendering ---------- */
const cookChip = m => (m.cook ? '<span class="chip cook">Home cook</span>' : '<span class="chip nc">No cook</span>');
function fuelMealHTML(d, x) {
  const { meal: m, key, slot } = x;
  const done = !!F().done[key];
  const swaps = mealOptions(typeOf(d), slot).length > 1;
  return `<div class="blk ${done ? 'done' : ''}">
    <div class="bh"><div><span class="eyebrow">${SLOT_NAMES[slot]}</span><h3>${esc(m.name)}</h3>
      <span class="tag">${cookChip(m)}${m.p ? ` <b class="pro">${m.p} g protein</b>` : ''}</span></div>
    <button class="chk" data-act="ftoggle" data-key="${key}" aria-pressed="${done}" aria-label="Mark ${esc(m.name)} eaten">✓</button></div>
    <p class="small" style="margin-top:8px">${esc(m.detail)}</p>
    <div class="swaprow"><span class="tiny muted">${esc(m.why)}</span>
    ${swaps ? `<button class="swapbtn" data-act="fswap" data-date="${d}" data-slot="${slot}" aria-label="Swap ${esc(m.name)}">⇄ Swap</button>` : ''}</div>
  </div>`;
}
function fuelDayHTML(d, isToday) {
  const f = F();
  const dates = fuelDates();
  const i = dates.indexOf(d);
  const day = fuelDay(d);
  const T = DAY_TYPES[day.type];
  const prev = i > 0 ? dates[i - 1] : null, next = i < dates.length - 1 ? dates[i + 1] : null;
  const auto = !f.types[d];
  const typeBtns = Object.entries(DAY_TYPES).map(([k, v]) => `<button data-act="ftype" data-date="${d}" data-v="${k}" aria-pressed="${day.type === k}">${v.t}</button>`).join('');
  return `<div class="stack">
    <div class="dayhead">
      <div class="row between"><span class="phase ${CARB_DAYS.includes(day.type) ? '' : 'b'}">${T.t}</span>
      <div class="daynav"><a href="#fuel/${prev || d}" aria-label="Previous day" aria-disabled="${!prev}">‹</a><a href="#fuel/${next || d}" aria-label="Next day" aria-disabled="${!next}">›</a></div></div>
      <div class="eyebrow" style="margin-top:10px">${isToday ? 'Today · ' : ''}${fmtDate(d, { weekday: 'long', day: 'numeric', month: 'short' })} · ${day.done}/${day.meals.length} eaten</div>
      <h2>Fuel day ${i + 1}${f.event && d === f.event && f.eventName ? ` · ${esc(f.eventName)}` : ''}</h2>
      <p class="why">${T.note}</p>
      <p class="small" style="margin-top:8px"><b>${day.protein} g protein planned</b> <span class="muted">of your ${f.target} g target${day.protein < f.target - 10 && day.type !== 'event' ? ' · add a protein shake to close the gap' : ''}</span></p>
      <details class="ftypes"${auto ? '' : ' open'}><summary class="small">${auto ? 'Day type set automatically' : 'You set this day type'} · change</summary>
        <div class="chips" style="margin-top:8px">${typeBtns}</div>
        ${auto ? '' : `<button class="linkbtn small" data-act="ftype" data-date="${d}" data-v="">Go back to automatic (${DAY_TYPES[autoType(d)].t})</button>`}
      </details>
    </div>
    <div>${day.meals.map(x => fuelMealHTML(d, x)).join('')}</div>
  </div>`;
}
function fuelGrid() {
  const today = todayISO();
  return `<div class="week"><h3>All fuel days</h3><div class="grid">${fuelDates().map((d, i) => {
    const day = fuelDay(d);
    const T = DAY_TYPES[day.type];
    return `<a class="dcard ${d === today ? 'today' : ''} ${day.done === day.meals.length ? 'complete' : ''}" href="#fuel/${d}">
      <div class="d">${fmtDate(d)}</div><div class="t">Day ${i + 1}</div>
      <span class="chip ${T.chip}">${T.t}</span>
      <span class="pips">${day.meals.map(x => `<i class="${F().done[x.key] ? 'on' : ''}"></i>`).join('')}</span></a>`;
  }).join('')}</div></div>`;
}
function renderFuel(d) {
  if (!S.fuel) {
    return `<div class="stack"><div class="card"><h2 class="sec">Fuel plan</h2>
      <p class="small muted">A gluten-free, high-protein meal plan that follows your training: carbs around lift and run days, lighter rest days, proper fuel on ski days, and a light final day before a big event. Mostly no-cook, with simple home-cooked dinners.</p>
      <button class="btn primary block" style="margin-top:14px" data-act="fsettings">Set up my fuel plan</button></div></div>`;
  }
  const f = F();
  const dates = fuelDates();
  const today = todayISO();
  const head = `<div class="card"><div class="row between"><div><h2 class="sec" style="margin:0">Fuel plan</h2>
      <p class="tiny muted">${fmtDate(f.start)} – ${fmtDate(dates[dates.length - 1])} · ${f.target} g protein a day</p></div>
      <button class="swapbtn" data-act="fsettings">Settings</button></div>
      <div class="row" style="margin-top:12px;gap:8px"><a class="btn block" href="#grocery">🛒 Grocery list</a><a class="btn block" href="#fueltips">Tips</a></div></div>`;
  if (d) return `<div class="stack">${fuelDayHTML(d, d === today)}${fuelGrid()}</div>`;
  const cur = dates.includes(today) ? today : null;
  const body = cur ? fuelDayHTML(cur, true)
    : `<div class="card empty"><h2>${today < f.start ? 'Starts soon' : 'Plan finished'}</h2><p class="muted">${today < f.start ? `Day 1 is ${fmtDate(f.start, { weekday: 'long', day: 'numeric', month: 'long' })}.` : 'Set a new start date in Settings to plan again.'}</p></div>`;
  return `<div class="stack">${head}${body}${fuelGrid()}</div>`;
}
// A short card for the Today tab.
function fuelTodayCard() {
  if (!S.fuel) return `<div class="card fuelcard"><div class="row between"><div><b>Fuel plan</b><p class="tiny muted">Meals that follow your training</p></div><a class="btn" href="#fuel">Set up</a></div></div>`;
  const d = todayISO();
  if (!fuelDates().includes(d)) return '';
  const day = fuelDay(d);
  const next = day.meals.find(x => !F().done[x.key]);
  return `<a class="card fuelcard" href="#fuel/${d}"><div class="row between"><div><span class="eyebrow">Today’s fuel · ${DAY_TYPES[day.type].t}</span>
    <p class="small" style="margin-top:4px">${next ? `Next: <b>${esc(next.meal.name)}</b> (${SLOT_NAMES[next.slot].toLowerCase()})` : 'All meals ticked ✓'}</p></div>
    <span class="muted">${day.done}/${day.meals.length} ›</span></div></a>`;
}
function renderFuelTips() {
  return `<div class="stack"><div class="card guide"><h2 class="sec">Fuel tips</h2>
    <ul class="cues" style="margin-top:4px">${FUEL_TIPS.map(t => `<li>${t}</li>`).join('')}</ul>
    <h3 style="margin-top:14px">Day types</h3>
    ${Object.values(DAY_TYPES).map(T => `<section><p class="small"><b>${T.t}.</b> ${T.note}</p></section>`).join('')}
    <p style="margin-top:14px"><a class="btn block" href="#fuel">Back to the plan</a></p></div></div>`;
}

/* ---------- grocery list ---------- */
function groceryItems() {
  const f = F();
  const today = todayISO();
  const all = fuelDates();
  const from = all.find(d => d >= today) || all[0];
  const span = f.range === 'soon' ? all.filter(d => d >= from).slice(0, 4) : all.filter(d => d >= from);
  const count = {};
  for (const d of span) for (const x of fuelDay(d).meals) for (const k of x.meal.ing) count[k] = (count[k] || 0) + 1;
  return { span, count };
}
function renderGrocery() {
  const f = F();
  const { span, count } = groceryItems();
  const keys = Object.keys(count);
  const left = keys.filter(k => !f.got[k]).length;
  let html = `<div class="stack"><div class="card"><h2 class="sec">Grocery list</h2>
    <p class="small muted">${span.length ? `${fmtDate(span[0])} – ${fmtDate(span[span.length - 1])}` : 'No days left in the plan'} · ${left} of ${keys.length} still to get. Swapping a meal updates the list.</p>
    <div class="seg" style="margin-top:12px"><button data-act="frange" data-v="soon" aria-pressed="${f.range === 'soon'}">Next 4 days</button>
    <button data-act="frange" data-v="all" aria-pressed="${f.range === 'all'}">Rest of plan</button></div></div>`;
  AISLES.forEach((aisle, ai) => {
    const items = keys.filter(k => ING[k][1] === ai).sort((a, b) => ING[a][0].localeCompare(ING[b][0]));
    if (!items.length) return;
    html += `<div class="card"><h3 style="margin-bottom:6px">${aisle}</h3><ul class="gl">${items.map(k => `<li><label class="${f.got[k] ? 'got' : ''}">
      <input type="checkbox" data-act="fgot" data-k="${k}" ${f.got[k] ? 'checked' : ''}> <span>${ING[k][0]}</span>
      <span class="tiny muted">${count[k]} meal${count[k] === 1 ? '' : 's'}</span></label></li>`).join('')}</ul></div>`;
  });
  html += `<button class="btn block" data-act="fgotclear">Uncheck everything</button>
    <p style="margin-top:4px"><a class="btn block ghost" href="#fuel">Back to the plan</a></p></div>`;
  return html;
}

/* ---------- sheets ---------- */
let fswapCtx = null;
function openFuelSwap(d, slot) {
  fswapCtx = { d, slot };
  const type = typeOf(d);
  const cur = mealAt(d, slot);
  const opts = mealOptions(type, slot);
  openSheet(`<h2>Swap ${SLOT_NAMES[slot].toLowerCase()}</h2>
    <p class="small muted">${DAY_TYPES[type].t}, ${fmtDate(d)}. These all suit this kind of day.</p>
    <ul class="swapl">${opts.map(m => `<li><button class="swapopt ${m === cur ? 'on' : ''}" data-act="fpick" data-id="${m.id}" aria-pressed="${m === cur}">
      <span class="row between"><b>${esc(m.name)}</b>${cookChip(m)}</span>
      <span class="tiny muted dose">${m.p ? `${m.p} g protein` : ''}${m.carbs ? ' · training carbs' : ''}</span>
      <span class="small" style="display:block;margin-top:4px">${esc(m.detail)}</span></button></li>`).join('')}</ul>
    <button class="btn block" style="margin-top:12px" data-act="sheetclose">Cancel</button>`);
}
function openFuelSettings() {
  const f = S.fuel ? F() : freshFuel();
  const dates = Array.from({ length: f.days }, (_, i) => addDays(f.start, i));
  openSheet(`<h2>Fuel settings</h2>
    <label class="field"><span>Start date</span><input type="date" id="f-start" value="${f.start}"></label>
    <label class="field"><span>Number of days</span><select id="f-days">${[5, 7, 10, 14, 21].map(v => `<option ${f.days === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    <label class="field"><span>Protein a day</span><select id="f-target">${[90, 100, 110, 120, 130, 140, 150, 160].map(v => `<option value="${v}" ${f.target === v ? 'selected' : ''}>${v} g</option>`).join('')}</select></label>
    <label class="field"><span>Big day (optional)<br><span class="tiny muted">The day before is a light final day</span></span><input type="date" id="f-event" value="${f.event}"></label>
    <label class="field"><span>Big day name</span><input type="text" id="f-name" value="${esc(f.eventName)}" placeholder="e.g. Graduation" style="max-width:170px"></label>
    <div class="q"><p>Ski days</p><div class="chips">${dates.map(d => `<button data-act="fski" data-date="${d}" aria-pressed="${f.ski.includes(d)}">${fmtDate(d)}</button>`).join('')}</div>
    <p class="tiny muted" style="margin-top:6px">Every other day follows your training plan. You can change any day’s type on that day.</p></div>
    <div class="row" style="margin-top:14px">${S.fuel ? '<button class="btn ghost" data-act="freset">Clear meal choices</button>' : ''}
    <button class="btn" data-act="sheetclose">Cancel</button><button class="btn primary" style="flex:1" data-act="fsave">Save</button></div>`);
  openFuelSettings.ski = f.ski.slice();
}
function saveFuelSettings() {
  const f = F();
  const start = $('#f-start').value || f.start;
  Object.assign(f, { start, days: +$('#f-days').value, target: +$('#f-target').value, event: $('#f-event').value, eventName: $('#f-name').value.trim(),
    ski: (openFuelSettings.ski || []).filter(d => d >= start) });
  save(); closeSheet(); location.hash = '#fuel'; rerender();
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const a = t.dataset.act;
  if (a === 'ftoggle') {
    const f = F(), k = t.dataset.key;
    f.done[k] = !f.done[k];
    if (f.done[k]) buzz(15);
    save(); rerender(); savedToast(f.done[k] ? 'Saved' : 'Unticked');
  } else if (a === 'fswap') openFuelSwap(t.dataset.date, t.dataset.slot);
  else if (a === 'fpick') {
    const { d, slot } = fswapCtx;
    const f = F(), key = `${d}:${typeOf(d)}:${slot}`;
    if (t.dataset.id === defaultMeal(d, typeOf(d), slot).id) delete f.picks[key]; else f.picks[key] = t.dataset.id;
    fswapCtx = null;
    save(); closeSheet(); rerender();
  } else if (a === 'ftype') {
    const f = F(), d = t.dataset.date;
    if (t.dataset.v && t.dataset.v !== autoType(d)) f.types[d] = t.dataset.v; else delete f.types[d];
    save(); rerender();
  } else if (a === 'fsettings') openFuelSettings();
  else if (a === 'fski') {
    const d = t.dataset.date, list = openFuelSettings.ski;
    const i = list.indexOf(d);
    if (i >= 0) list.splice(i, 1); else list.push(d);
    t.setAttribute('aria-pressed', String(i < 0));
  } else if (a === 'fsave') saveFuelSettings();
  else if (a === 'freset') {
    if (confirm('Clear your meal swaps, day-type changes and ticks for the fuel plan?')) {
      Object.assign(F(), { picks: {}, types: {}, done: {}, got: {} });
      save(); closeSheet(); rerender();
    }
  } else if (a === 'frange') { F().range = t.dataset.v; save(); rerender(); }
  else if (a === 'fgotclear') { F().got = {}; save(); rerender(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset && t.dataset.act === 'fgot') {
    const f = F();
    if (t.checked) f.got[t.dataset.k] = true; else delete f.got[t.dataset.k];
    save(); rerender();
  }
});
