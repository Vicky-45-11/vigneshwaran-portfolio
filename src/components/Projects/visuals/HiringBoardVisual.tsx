import { motion } from 'framer-motion';
import { VisualFrame } from './VisualFrame';
import { useCycle } from './useCycle';

// Redstone hiring line. Three sample applicants walk a redstone track through
// four stations: Applied (chest), Shortlisted (lamp), Interview (speech bubble)
// and Offer (gold block). The dust behind each applicant lights up, each
// station switches on as it is reached, and an offer pops a burst of XP.
// Sample data only.

const STATIONS = ['Applied', 'Shortlisted', 'Interview', 'Offer'];
const CENTERS = [12.5, 37.5, 62.5, 87.5];
const LANES = ['A', 'B', 'C'];
const SEQ = 17;

type Icon = { rows: string[]; palette: Record<string, string> };

const ICONS: Icon[] = [
  { rows: ['........', '.dddddd.', 'dbbbbbbd', 'dbbyybbd', 'dbbbbbbd', 'dbbbbbbd', 'dbbbbbbd', '.dddddd.'], palette: { d: '#4a2f12', b: '#9c6a2c', y: '#e8c24a' } },
  { rows: ['..gggg..', '.gyyyyg.', 'gyyyyyyg', 'gyyyyyyg', 'gyyyyyyg', '.gyyyyg.', '..gddg..', '..gddg..'], palette: { g: '#8a6a16', y: '#ffe36a', d: '#4a4a4a' } },
  { rows: ['.wwwwww.', 'wwwwwwww', 'wwdwdwdw', 'wwwwwwww', '.wwwwww.', '..ww....', '.w......', '........'], palette: { w: '#f1f1f1', d: '#4a4a4a' } },
  { rows: ['yyyyyyyy', 'yoooooyy', 'yoyyyoyy', 'yoyyyoyy', 'yoyyyoyy', 'yoooooyy', 'yyyyyyyy', 'yyyyyyyy'], palette: { y: '#ffd447', o: '#c79a14' } },
];

function PixelIcon({ icon, lit }: { icon: Icon; lit: boolean }) {
  return (
    <svg viewBox="0 0 8 8" className="h-6 w-6 sm:h-7 sm:w-7" shapeRendering="crispEdges" style={{ opacity: lit ? 1 : 0.28, filter: lit ? 'none' : 'grayscale(1)' }}>
      {icon.rows.flatMap((row, y) =>
        [...row].map((c, x) => (c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={icon.palette[c]} />)),
      )}
    </svg>
  );
}

const SPARKS = [
  { x: -22, y: -26 }, { x: 0, y: -34 }, { x: 22, y: -26 }, { x: -30, y: -8 }, { x: 30, y: -8 }, { x: -14, y: -14 }, { x: 14, y: -14 },
];

export function HiringBoardVisual() {
  const { ref, step, reduce } = useCycle(SEQ, 450);
  const stages = LANES.map((_, i) => Math.max(0, Math.min(3, Math.floor((step - i * 2) / 3))));
  const hired = stages.filter((s) => s === 3).length;

  return (
    <VisualFrame title="redstone_hiring.line" frameRef={ref}>
      <div className="flex h-full flex-col justify-between gap-3" aria-hidden="true">
        <div className="grid grid-cols-4">
          {STATIONS.map((s, i) => (
            <p key={s} className={`label-mono text-center text-[0.58rem] sm:text-[0.65rem] ${stages.some((st) => st >= i) ? 'text-white' : 'text-mist-muted'}`}>{s}</p>
          ))}
        </div>

        <div className="flex flex-1 flex-col justify-around gap-2">
          {LANES.map((name, li) => {
            const s = stages[li];
            return (
              <div key={name} className="relative h-12 border border-line bg-[#0c1218] sm:h-14">
                <span className="absolute left-0 right-0 top-1/2 h-[4px] -translate-y-1/2 bg-[#3a1212]" style={{ left: `${CENTERS[0]}%`, right: `${100 - CENTERS[3]}%` }} />
                <motion.span
                  className="absolute top-1/2 h-[4px] -translate-y-1/2 bg-[#ff3b30] shadow-[0_0_10px_2px_rgba(255,59,48,0.6)]"
                  style={{ left: `${CENTERS[0]}%` }}
                  initial={false}
                  animate={{ width: `${CENTERS[s] - CENTERS[0]}%` }}
                  transition={{ duration: reduce ? 0 : 0.7, ease: 'easeInOut' }}
                />
                {CENTERS.map((c, ci) => (
                  <span key={ci} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${c}%` }}>
                    <span className={`flex h-9 w-9 items-center justify-center border-2 sm:h-10 sm:w-10 ${s >= ci ? 'border-[#ff3b30] bg-black/70' : 'border-line bg-black/50'}`}>
                      <PixelIcon icon={ICONS[ci]} lit={s >= ci} />
                    </span>
                  </span>
                ))}
                {s === 3 && !reduce && (
                  <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${CENTERS[3]}%` }}>
                    {SPARKS.map((p, i) => (
                      <motion.span
                        key={i}
                        className="absolute left-0 top-0 h-1.5 w-1.5 bg-[#7cff6b]"
                        initial={{ x: 0, y: 0, opacity: 1 }}
                        animate={{ x: p.x, y: p.y, opacity: 0 }}
                        transition={{ duration: 0.9, ease: 'easeOut', delay: i * 0.03 }}
                      />
                    ))}
                  </span>
                )}
                <motion.span
                  className="absolute top-1/2 z-10 -ml-[11px] -mt-[11px] block h-[22px] w-[22px] border-2 border-black bg-[#c68e64]"
                  initial={false}
                  animate={{ left: `${CENTERS[s]}%`, y: reduce ? 0 : [0, -12, 0] }}
                  transition={{ left: { duration: reduce ? 0 : 0.7, ease: 'easeInOut' }, y: { duration: 0.7 } }}
                >
                  <span className="absolute inset-x-0 top-0 h-[7px] bg-[#3b2a18]" />
                  <span className="absolute left-[3px] top-[10px] h-[3px] w-[3px] bg-black" />
                  <span className="absolute right-[3px] top-[10px] h-[3px] w-[3px] bg-black" />
                </motion.span>
                <span className="label-mono absolute left-1.5 top-1 text-[0.55rem] text-mist-muted">{name}</span>
              </div>
            );
          })}
        </div>

        <p className="label-mono flex justify-between text-accent-light">
          <span>status // {hired === 3 ? 'all hired' : stages.some((s) => s > 0) ? 'in progress' : 'applications open'}</span>
          <span className="text-mist-muted">sample data</span>
        </p>
      </div>
    </VisualFrame>
  );
}
