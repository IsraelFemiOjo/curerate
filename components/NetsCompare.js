'use client';

import { useState } from 'react';
import DotField from './DotField';

// 1,000 people. Tap to compare bouts of malaria with and without treated nets.
export default function NetsCompare({ without, withNets }) {
  const [nets, setNets] = useState(false);
  const value = nets ? withNets : without;
  return (
    <div className="interactive">
      <div className="toggle" role="group" aria-label="Compare">
        <button aria-pressed={!nets} onClick={() => setNets(false)}>
          No nets
        </button>
        <button aria-pressed={nets} onClick={() => setNets(true)}>
          Treated nets
        </button>
      </div>
      <p className="big-number">
        {value} <span>bouts of malaria for every 1,000 people</span>
      </p>
      <DotField
        total={1000}
        filled={value}
        duration={900}
        label={`${value} of 1,000 dots filled: bouts of malaria ${nets ? 'with' : 'without'} treated nets.`}
      />
    </div>
  );
}
