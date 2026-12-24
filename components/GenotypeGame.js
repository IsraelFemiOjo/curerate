'use client';

import { useState } from 'react';

// Pick each parent's genotype. Each parent passes on one of their two genes,
// so there are 4 equal chances for every pregnancy.
const TYPES = ['AA', 'AS', 'SS'];

function children(mum, dad) {
  const out = [];
  for (const a of mum) for (const b of dad) out.push([a, b].sort().join(''));
  return out; // always 4 results, each a 1 in 4 chance
}

const NAMES = { AA: 'no sickle cell gene', AS: 'sickle cell trait', SS: 'sickle cell disease' };

function sentence(kids) {
  const counts = TYPES.map((t) => [t, kids.filter((k) => k === t).length]).filter(([, n]) => n);
  const say = { 1: '1 in 4', 2: '1 in 2', 3: '3 in 4' };
  if (counts.length === 1) return `will always have ${NAMES[counts[0][0]]} (${counts[0][0]})`;
  return 'has a ' + counts.map(([t, n]) => `${say[n]} chance of ${NAMES[t]} (${t})`).join(', and a ');
}

function Picker({ label, value, onChange }) {
  return (
    <div className="picker">
      <p className="picker-label">{label}</p>
      <div className="toggle" role="group" aria-label={label}>
        {TYPES.map((t) => (
          <button key={t} aria-pressed={value === t} onClick={() => onChange(t)}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function GenotypeGame() {
  const [mum, setMum] = useState('AS');
  const [dad, setDad] = useState('AS');
  const kids = children(mum, dad);
  const key = mum + dad; // changes the key so the children pop in again

  return (
    <div className="interactive">
      <div className="pickers">
        <Picker label="Mother" value={mum} onChange={setMum} />
        <Picker label="Father" value={dad} onChange={setDad} />
      </div>
      <p className="picker-label">For each pregnancy, the child could be:</p>
      <div className="kids" key={key}>
        {kids.map((k, i) => (
          <div key={i} className={`kid kid-${k}`} style={{ animationDelay: `${i * 90}ms` }}>
            <span className="kid-type">{k}</span>
            <span className="kid-chance">1 in 4</span>
          </div>
        ))}
      </div>
      <p aria-live="polite">Each child {sentence(kids)}.</p>
    </div>
  );
}
