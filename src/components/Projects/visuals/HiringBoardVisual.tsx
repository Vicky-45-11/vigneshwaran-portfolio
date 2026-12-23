import { motion } from 'framer-motion';
import { VisualFrame } from './VisualFrame';
import { useCycle } from './useCycle';

// Hiring-board panel. Three sample applications move through the columns
// Applied, Shortlisted, Interview and Offer, one step at a time. Sample data only.

const COLUMNS = ['Applied', 'Shortlisted', 'Interview', 'Offer'];
const CANDIDATES = [
  { name: 'Student A', start: 0 },
  { name: 'Student B', start: 1 },
  { name: 'Student C', start: 0 },
];
const SEQ = 8;

export function HiringBoardVisual() {
  const { ref, step, reduce } = useCycle(SEQ, 800);
  return (
    <VisualFrame title="hiring_board.live" frameRef={ref}>
      <div className="flex h-full flex-col justify-between gap-3" aria-hidden="true">
        <div className="grid flex-1 grid-cols-4 gap-2">
          {COLUMNS.map((col, ci) => (
            <div key={col} className="flex min-h-[9rem] flex-col gap-2 border border-line bg-[#0c1218] p-2">
              <p className="label-mono text-mist-muted">{col}</p>
              {CANDIDATES.map((c, i) => {
                const stage = Math.min(COLUMNS.length - 1, c.start + Math.max(0, Math.floor((step - i) / 2)));
                if (stage !== ci) return null;
                const done = stage === COLUMNS.length - 1;
                return (
                  <motion.div
                    key={c.name}
                    layout
                    initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.3 }}
                    className={`border px-2 py-1.5 text-xs text-white ${done ? 'border-accent-light bg-accent-light/10' : 'border-line bg-black/40'}`}
                  >
                    {c.name}
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
        <p className="label-mono text-accent-light">status // {COLUMNS[Math.min(3, Math.floor(step / 2))].toLowerCase()}</p>
      </div>
    </VisualFrame>
  );
}
