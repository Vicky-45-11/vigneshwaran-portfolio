import { AnimatePresence, motion } from 'framer-motion';
import { VisualFrame } from './VisualFrame';
import { useCycle } from './useCycle';

// Villager trade. An applicant rides a minecart along a rail through four
// stops: Applied, Shortlisted, Interview and Offer. At the same time a
// villager's trade window fills up: a resume and a skills book go in, the
// progress arrow fills, and the trade unlocks into an emerald offer with a
// burst of XP. Sample data only.

const STOPS = ['Applied', 'Shortlisted', 'Interview', 'Offer'];
const CENTERS = [12.5, 37.5, 62.5, 87.5];
const SAYS = ['Hrm?', 'Hmm...', 'Hrrrm!', 'Hurrrr!'];
const SEQ = 18;

type Icon = { rows: string[]; palette: Record<string, string> };
const PAPER: Icon = { rows: ['.wwwwww.', '.wddddw.', '.wwwwww.', '.wddddw.', '.wwwwww.', '.wdddww.', '.wwwwww.', '........'], palette: { w: '#f1f1f1', d: '#8a8a8a' } };
const BOOK: Icon = { rows: ['.bbbbbb.', 'bpppppyb', 'bpppppyb', 'bpppppyb', 'bpppppyb', 'bpppppyb', '.bbbbbb.', '........'], palette: { b: '#5a3a1a', p: '#7a4fb0', y: '#e8c24a' } };
const EMERALD: Icon = { rows: ['...gg...', '..gllg..', '.gllllg.', 'glllllgg', 'gllllggg', '.gllgg..', '..gg....', '........'], palette: { g: '#0f8a3c', l: '#41f48a' } };

function PixelIcon({ icon, size = 'h-8 w-8' }: { icon: Icon; size?: string }) {
  return (
    <svg viewBox="0 0 8 8" className={size} shapeRendering="crispEdges">
      {icon.rows.flatMap((row, y) =>
        [...row].map((c, x) => (c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={icon.palette[c]} />)),
      )}
    </svg>
  );
}

const SPARKS = [{ x: -26, y: -30 }, { x: 0, y: -38 }, { x: 26, y: -30 }, { x: -36, y: -8 }, { x: 36, y: -8 }, { x: -16, y: -16 }, { x: 16, y: -16 }, { x: 0, y: -22 }];

function Slot({ children, glow }: { children?: React.ReactNode; glow?: boolean }) {
  return (
    <span className={`relative flex h-12 w-12 items-center justify-center border-2 bg-[#1a1d22] sm:h-14 sm:w-14 ${glow ? 'border-[#41f48a]' : 'border-[#3a3f48]'}`}>
      {children}
    </span>
  );
}

export function HiringBoardVisual() {
  const { ref, step, reduce } = useCycle(SEQ, 500);
  const stage = Math.min(3, Math.floor(step / 4));
  const dur = reduce ? 0 : 0.8;

  return (
    <VisualFrame title="villager_trade.hiring" frameRef={ref}>
      <div className="flex h-full flex-col justify-center gap-8" aria-hidden="true">
        {/* Rail with minecart */}
        <div className="relative h-[5.5rem]">
          <div className="absolute inset-x-0 top-[3.1rem] h-1 bg-[#8a8a92]" />
          <div className="absolute inset-x-0 top-[3.1rem] h-[10px] opacity-60" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #5a3a1a 0 4px, transparent 4px 16px)' }} />
          {STOPS.map((s, i) => (
            <span key={s} className="absolute top-0 -translate-x-1/2 text-center" style={{ left: `${CENTERS[i]}%` }}>
              <span className={`label-mono block text-[0.58rem] sm:text-[0.65rem] ${stage >= i ? 'text-white' : 'text-mist-muted'}`}>{s}</span>
              <span className={`mx-auto mt-1 block h-3 w-3 ${stage >= i ? 'bg-[#ff3b30] shadow-[0_0_8px_2px_rgba(255,59,48,0.6)]' : 'bg-[#3a1212]'}`} />
            </span>
          ))}
          <motion.span
            className="absolute top-[1.35rem] z-10 -ml-6 block w-12"
            initial={false}
            animate={{ left: `${CENTERS[stage]}%`, y: reduce ? 0 : [0, -3, 0, -2, 0] }}
            transition={{ left: { duration: dur, ease: 'easeInOut' }, y: { duration: 0.8 } }}
          >
            <span className="relative mx-auto block h-4 w-4 border-2 border-black bg-[#c68e64]">
              <span className="absolute inset-x-0 top-0 h-[4px] bg-[#3b2a18]" />
            </span>
            <span className="relative block h-5 w-12 border-2 border-black bg-[#9a9aa2]">
              <span className="absolute inset-x-1 top-1 h-[3px] bg-[#6d6d75]" />
            </span>
            <span className="absolute -bottom-1 left-1 h-3 w-3 border-2 border-black bg-[#3a3a40]" />
            <span className="absolute -bottom-1 right-1 h-3 w-3 border-2 border-black bg-[#3a3a40]" />
          </motion.span>
        </div>

        {/* Villager trade window */}
        <div className="flex items-center gap-3 border-2 border-[#3a3f48] bg-[#23262c] px-3 pb-7 pt-3 sm:gap-5 sm:px-4 sm:pt-4">
          <div className="flex shrink-0 flex-col items-center gap-1">
            <span className="relative block h-12 w-10 border-2 border-black bg-[#c69c7a] sm:h-14 sm:w-12">
              <span className="absolute inset-x-0 top-[34%] h-[4px] bg-[#3b2a18]" />
              <span className="absolute left-[18%] top-[44%] h-[4px] w-[4px] bg-[#1f6b3a]" />
              <span className="absolute right-[18%] top-[44%] h-[4px] w-[4px] bg-[#1f6b3a]" />
              <span className="absolute left-1/2 top-[50%] h-[40%] w-[22%] -translate-x-1/2 bg-[#a87c5a]" />
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={stage} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }} className="label-mono text-[0.6rem] text-[#e8c24a]">
                {SAYS[stage]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-2 sm:gap-3">
            <Slot>
              <AnimatePresence>
                {stage >= 0 && (
                  <motion.span key="paper" initial={{ scale: reduce ? 1 : 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }}>
                    <PixelIcon icon={PAPER} />
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="label-mono absolute -bottom-4 text-[0.5rem] text-mist-muted">Resume</span>
            </Slot>
            <span className="text-lg text-[#8a8a92]">+</span>
            <Slot>
              <AnimatePresence>
                {stage >= 1 && (
                  <motion.span key="book" initial={{ scale: reduce ? 1 : 0, rotate: 20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }}>
                    <PixelIcon icon={BOOK} />
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="label-mono absolute -bottom-4 text-[0.5rem] text-mist-muted">Skills</span>
            </Slot>
            <span className="relative mx-1 block h-3 w-12 border-2 border-black bg-[#3a3f48] sm:w-16">
              <motion.span className="absolute inset-y-0 left-0 bg-[#41f48a]" initial={false} animate={{ width: `${stage >= 3 ? 100 : stage === 2 ? 50 : 0}%` }} transition={{ duration: dur }} />
            </span>
            <Slot glow={stage === 3}>
              <AnimatePresence>
                {stage === 3 && (
                  <motion.span key="emerald" initial={{ scale: reduce ? 1 : 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 10 }}>
                    <PixelIcon icon={EMERALD} />
                  </motion.span>
                )}
              </AnimatePresence>
              {stage === 3 && !reduce && SPARKS.map((p, i) => (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 h-1.5 w-1.5 bg-[#7cff6b]"
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{ x: p.x, y: p.y, opacity: 0 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: i * 0.04 }}
                />
              ))}
              <span className="label-mono absolute -bottom-4 text-[0.5rem] text-mist-muted">Offer</span>
            </Slot>
          </div>
        </div>

        <p className="label-mono flex justify-between text-accent-light">
          <span>{stage === 3 ? 'trade unlocked // offer sent' : stage === 2 ? 'trade locked // interview' : stage === 1 ? 'trade locked // matching skills' : 'trade locked // awaiting resume'}</span>
          <span className="text-mist-muted">sample data</span>
        </p>
      </div>
    </VisualFrame>
  );
}
