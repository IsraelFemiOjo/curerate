import { statusLabels } from '@/data/conditions';

// One small reusable piece: the coloured status label.
// Use it anywhere with <StatusChip status="treatable" />
export default function StatusChip({ status }) {
  if (!status) {
    return <span className="status status-pending">Not ready yet</span>;
  }
  return <span className={`status status-${status}`}>{statusLabels[status]}</span>;
}
