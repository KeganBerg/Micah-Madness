// Daily and Endless puzzle tuner. Run with: PUZZLES=1 npx vitest run scripts/puzzles.test.ts
// SEED_FROM/SEED_TO pick the seeds to try (or SEEDS=3,9,40 for a list), SIM_N the runs per seed. Each kept seed gets the move limit
// that hits each win rate in RATES (clamped 18-45) and star thresholds from the bot's winning scores at
// the Daily limit. Seeds that are too hard or too easy are dropped. Output: <tmpdir>/micah-puzzles.txt,
// lines to paste into src/puzzle-pool.ts.
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'vitest';
import { RATES, makePuzzle } from '../src/puzzles';
import { movesNeeded, summarize } from './sim';

test.skipIf(!process.env.PUZZLES)('tune daily and endless puzzles', () => {
  const out: string[] = [];
  const from = Number(process.env.SEED_FROM ?? 1);
  const to = Number(process.env.SEED_TO ?? 50);
  const N = Number(process.env.SIM_N ?? 80);
  const r100 = (x: number) => Math.max(100, Math.round(x / 100) * 100);
  const seeds = process.env.SEEDS ? process.env.SEEDS.split(',').map(Number) : Array.from({ length: to - from + 1 }, (_, i) => from + i);
  for (const seed of seeds) {
    const lv = makePuzzle(seed);
    const need = movesNeeded(lv, N);
    const at = (rate: number) => need[Math.max(0, Math.ceil((rate / 100) * N) - 1)];
    const raw = RATES.map(at);
    // Too hard: the Daily (65%) limit would need more than 45 moves. Too easy: the Daily limit is under 16.
    if (raw[2] > 45 || raw[2] < 16) {
      out.push(`// ${seed} dropped: ${raw.join('/')}`);
      continue;
    }
    const moves = raw.map((m) => Math.min(45, Math.max(18, m)));
    const s = summarize({ ...lv, moves: moves[2] }, 60);
    out.push(`  [${seed}, [${moves.join(', ')}], [${r100(s.p50 * 0.45)}, ${r100(s.p50)}, ${r100(Math.max(s.p85, s.p50 + 300))}]],`);
  }
  writeFileSync(join(tmpdir(), 'micah-puzzles.txt'), out.join('\n') + '\n');
}, 3600000);
