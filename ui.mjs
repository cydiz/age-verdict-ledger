import { compare } from './compare.mjs';
const form = document.querySelector('form');
const output = document.querySelector('#result');
const save = document.querySelector('#save');
let report;
form.oninput = () => { report = null; save.disabled = true; output.textContent = ''; };
form.onsubmit = event => {
  event.preventDefault();
  try {
    report = compare(form.elements.guess.value, form.elements.actual.value);
    output.textContent = report.stamp + ' · Calibration minus guess: ' + report.difference + ' years. Within one year: ' + (report.withinOneYear ? 'yes' : 'no') + '.';
    save.disabled = false;
  } catch (error) {
    report = null;
    save.disabled = true;
    output.textContent = error.message;
  }
};
save.onclick = () => {
  if (!report) return;
  const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], {type: 'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'age-verdict.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
