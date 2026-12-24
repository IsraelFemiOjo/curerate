'use client';

import DotField from './DotField';

// Every confirmed case in Nigeria in 2026 is a dot. The dark ones died.
export default function LassaDeaths({ cases, deaths }) {
  return (
    <div className="interactive">
      <p className="big-number">
        {deaths} <span>of {cases.toLocaleString()}</span>
      </p>
      <DotField
        total={cases}
        filled={deaths}
        label={`${cases} dots for confirmed cases. ${deaths} are dark: the people who died.`}
      />
      <p className="key">
        <span className="dot" /> a confirmed case <span className="dot on" /> a person who died
      </p>
    </div>
  );
}
