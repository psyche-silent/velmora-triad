'use strict';
const form = document.querySelector('#planner-form');
form.querySelector('fieldset').disabled = false;
document.querySelector('#download').disabled = false;
const status = document.querySelector('#plan-status');
const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 2 });
let current;
const timeLabel = minutes => `${String(Math.floor(minutes % 1440 / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}${minutes >= 1440 ? ' (+1 day)' : ''}`;
function calculate() {
  const data = new FormData(form);
  const seats = Number(data.get('seats')), duration = Number(data.get('duration'));
  const name = String(data.get('name')).trim();
  if (!name) { document.querySelector('#workshop-name').setCustomValidity('Give your workshop a name.'); form.reportValidity(); return null; }
  const [hours, minutes] = String(data.get('start')).split(':').map(Number);
  const start = hours * 60 + minutes;
  let elapsed = 0;
  const timeline = [ ['Welcome & meet the clay',15], ['A demonstration to get started',20], ['Time to make & experiment',duration-50], ['Finish, label & tidy up',15] ].map(([title,length]) => {
    const row = {time: timeLabel(start + elapsed), title, length}; elapsed += length; return row;
  });
  return { name, seats, duration, clay: Math.ceil(seats * Number(data.get('clay')) * 1.1 * 2) / 2, revenue: seats * Number(data.get('price')), timeline, end: timeLabel(start + duration) };
}
function render(announce = true) {
  if (!form.reportValidity()) return false;
  const plan = calculate(); if (!plan) return false;
  current = plan;
  document.querySelector('#result-name').textContent = plan.name;
  document.querySelector('#result-clay').textContent = `${plan.clay} kg`;
  document.querySelector('#result-revenue').textContent = money.format(plan.revenue);
  document.querySelector('#result-seats').textContent = `${plan.seats} ${plan.seats === 1 ? 'maker' : 'makers'}`;
  const timeline = document.querySelector('#timeline'); timeline.replaceChildren();
  for (const row of plan.timeline) {
    const li = document.createElement('li');
    for (const [tag, value] of [['time',row.time],['span',row.title],['small',`${row.length} min`]]) {
      const el = document.createElement(tag); el.textContent = value; li.append(el);
    }
    timeline.append(li);
  }
  document.querySelector('#end-note').textContent = `Wrap up at ${plan.end}. Firing and collection happen separately.`;
  if (announce) {
    status.textContent = `Plan updated: ${plan.seats} makers, ${plan.clay} kg of clay, ${money.format(plan.revenue)} gross revenue.`;
    const panel = document.querySelector('#plan-result'); panel.classList.remove('updated');
    requestAnimationFrame(() => panel.classList.add('updated'));
  }
  return true;
}
form.addEventListener('submit', event => { event.preventDefault(); render(); });
form.addEventListener('input', () => {
  document.querySelector('#workshop-name').setCustomValidity('');
  status.textContent = 'Details changed. Update your plan to see the new studio sheet.';
});
document.querySelector('#download').addEventListener('click', () => {
  if (!render()) return;
  const text = `FIELDNOTE — STUDIO SHEET\n${current.name}\n\n${current.seats} makers · ${current.duration} minutes\nClay to prepare: ${current.clay} kg (10% extra, rounded up to 0.5 kg)\nGross ticket revenue at full capacity: ${money.format(current.revenue)}\nBefore materials, firing, fees and other costs. Not a profit estimate.\n\nTHE SESSION\n${current.timeline.map(row => `${row.time}  ${row.title} (${row.length} min)`).join('\n')}\nWrap up: ${current.end}\n\nBEFORE THE DOOR OPENS\n[ ] Portion the clay and set out tools\n[ ] Prepare aprons, water and work surfaces\n[ ] Set up a place to label and dry finished pieces\n[ ] Explain your studio process for firing and collection\n\nFiring and collection are separate from this session.\nIllustrative planning tool; adapt this sheet for your studio.\nCreated locally with Fieldnote. No data was sent.\n`;
  const url = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a'); link.href = url; link.download = 'fieldnote-studio-sheet.txt'; document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Studio sheet prepared for download. Your latest details are included.';
});
render(false);
