'use client';

// Picks the right interactive piece for a section, by name.
import GenotypeGame from './GenotypeGame';
import LassaDeaths from './LassaDeaths';
import NetsCompare from './NetsCompare';

export default function Interactive({ kind, ...props }) {
  if (kind === 'genotype') return <GenotypeGame {...props} />;
  if (kind === 'deaths') return <LassaDeaths {...props} />;
  if (kind === 'nets') return <NetsCompare {...props} />;
  return null;
}
