/**
 * chart-headline.ts: what a chart adds up to, in a few plain lines.
 *
 * The calculator lists a dozen accurate findings. This picks the strongest
 * few and says them plainly to the reader. Each line carries a short bold
 * lead (for scanning) and the chapter that shows the detail; the page can
 * show them as separate lines or join them into one paragraph.
 * Rules, not free text: every phrase lives in data/headline-clauses.ts, and
 * the choice is deterministic, so the same date always reads the same way.
 *
 * Order: who you are, what repeats, this year (and what follows), and an
 * optional question. Named patterns and the middle box are kept out of the
 * summary on purpose (reader testing) and are composed for their own section
 * by patternEntries() and middleBoxNote().
 */

import { masterReveal } from './master-reveal';
import { parse } from './structural-parser';
import { planeWeights, type Plane } from './planes';
import { findIsolated } from './isolation';
import { personalYear } from './cycles';
import { meaningFor } from '../../data/meanings';
import { pinnacleTimeline, ageOn, chapterAt } from './pinnacles';
import { PINNACLE_READING, CHAPTER_NAME } from '../../data/pinnacle-readings';
import { ARROWS } from '../../data/arrows';
import { LEADS, REPEAT_NOUN, ARROW_READ, YEAR_PLAIN, YEAR_TRADITION, YEAR_QUESTION, YEAR_SHORT, PLANE_PLAIN } from '../../data/headline-clauses';

export type HeadlineRef = 'who' | 'chapter' | 'build' | 'lines' | 'year' | 'question';

export interface HeadlineSentence {
  /** Short bold label for scanning. */
  lead: string;
  text: string;
  /** The chapter that holds the detail behind this line. */
  ref: HeadlineRef;
}

export interface ChartHeadline {
  sentences: HeadlineSentence[];
  /** Facts the chapters reuse, so the page and the headline never disagree. */
  facts: {
    lifePath: number;
    heaviest: Plane | null;
    emptyRows: Plane[];
    lineId: string | null;
    lineKind: 'filled' | 'empty' | null;
    isolated: number[];
    fives: number;
    personalYear: number;
  };
}

const NUM_WORD = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const ROW_OF: Record<string, Plane> = { intellect: 'mind', balance: 'soul', practicality: 'phys' };

/** "1", "1 and 9", "1, 3, and 9". */
function listOf(items: string[]): string {
  if (items.length <= 1) return items.join('');
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

/** Order lines are considered in: empty rows, filled rows, other filled, other empty. */
function pickLine(counts: Record<number, number>) {
  const state = ARROWS.map((a) => ({
    a,
    filled: a.cells.every((n) => counts[n] > 0),
    empty: a.cells.every((n) => (counts[n] || 0) === 0),
  }));
  const isRow = (id: string) => id in ROW_OF;
  return (
    state.find((s) => s.empty && isRow(s.a.id)) ||
    state.find((s) => s.filled && isRow(s.a.id)) ||
    state.find((s) => s.filled) ||
    state.find((s) => s.empty) ||
    null
  );
}

export function chartHeadline(m: number, d: number, y: number, now = new Date()): ChartHeadline {
  const mr = masterReveal(m, d, y);
  const pr = parse(m, d, y);
  const counts = pr.counts;
  const lp = mr.lifePath;
  const meaning = meaningFor(lp);
  const sentences: HeadlineSentence[] = [];

  // 1. Who you are, and where your digits sit.
  const weights = planeWeights(counts);
  const top = [...weights].sort((a, b) => b.count - a.count)[0];
  const emptyRows = weights.filter((w) => w.count === 0).map((w) => w.plane);
  let heaviest: Plane | null = top.plane;
  let build: string;
  const rowAbout = (p: Plane) => `the ${PLANE_PLAIN[p].row} (${PLANE_PLAIN[p].about})`;
  if (top.pct >= 60) build = `Most of the digits in your birth date are on ${rowAbout(top.plane)}.`;
  else if (top.pct <= 45 && emptyRows.length === 0) {
    build = 'The digits in your birth date are spread across all three rows of your grid.';
    heaviest = null;
  } else build = `More of the digits in your birth date are on ${rowAbout(top.plane)} than on the other rows.`;
  const master = lp === 11 || lp === 22 || lp === 33;
  sentences.push({
    lead: LEADS.who,
    ref: 'who',
    text: `Your Life Path is ${lp} (${meaning.title})${master ? ', a master number' : ''}. ${build}`,
  });

  // 2. The chapter of life you are in (the four Pinnacles). The homepage
  // promises Life Path, chapter, then year, so the summary keeps that order.
  const age = ageOn(m, d, y, now);
  if (age >= 0) {
    const ch = chapterAt(pinnacleTimeline(m, d, y), age);
    const an = ch.pinnacle === 8 || ch.pinnacle === 11 ? 'an' : 'a';
    const span = ch.endYear === null ? `since ${ch.startYear}` : `${ch.startYear} to ${ch.endYear}`;
    sentences.push({
      lead: LEADS.chapter,
      ref: 'chapter',
      text: `Numerology divides a life into four long chapters. You are in your ${CHAPTER_NAME[ch.n - 1].toLowerCase()} (${span}), ${an} ${ch.pinnacle}: ${PINNACLE_READING[ch.pinnacle].short}.`,
    });
  }

  // 3. What repeats.
  const repeats = Object.entries(counts)
    .map(([k, v]) => ({ digit: +k, count: v as number }))
    .filter((r) => r.count >= 2)
    .sort((a, b) => b.count - a.count || a.digit - b.digit)
    .slice(0, 2);
  if (repeats.length) {
    const subjects = repeats.map((r) => `${NUM_WORD[r.count] ?? r.count} ${r.digit}s`);
    const nouns = repeats.map((r) => REPEAT_NOUN[r.digit]);
    const verb = nouns.length > 1 ? 'show up' : 'shows up';
    sentences.push({
      lead: LEADS.build,
      ref: 'build',
      text: `Your birth date has ${listOf(subjects)}. Repeated digits count extra in this method, so ${listOf(nouns)} ${nouns.length > 1 ? 'are' : 'is'} emphasized in your reading.`,
    });
  }

  // Patterns and the middle box live in their own section of the page
  // (patternEntries / middleBoxNote below), not in the summary: reader
  // testing showed a named pattern in the summary reads as a label on you.
  const line = pickLine(counts);
  const lineId = line ? line.a.id : null;
  const lineKind: 'filled' | 'empty' | null = line ? (line.filled ? 'filled' : 'empty') : null;
  const fives = counts[5] || 0;
  const isolated = findIsolated(counts).map((i) => i.digit);

  // 3. This year, and what follows it.
  const year = now.getFullYear();
  const py = personalYear(m, d, year);
  const next = personalYear(m, d, year + 1);
  const yearText =
    `${year} is your Personal Year ${py}: ${YEAR_PLAIN[py]}. ${YEAR_TRADITION[py]}` +
    ` Next year is your Personal Year ${next}, linked with ${YEAR_SHORT[next]}.`;
  sentences.push({ lead: LEADS.year, ref: 'year', text: yearText });

  // 4. An optional question.
  sentences.push({ lead: LEADS.question, ref: 'question', text: YEAR_QUESTION[py] });

  return {
    sentences,
    facts: { lifePath: lp, heaviest, emptyRows, lineId, lineKind, isolated, fives, personalYear: py },
  };
}

/** The same content joined as one paragraph, for readers who prefer prose. */
export function headlineParagraph(h: ChartHeadline): string {
  return h.sentences.filter((s) => s.ref !== 'question').map((s) => s.text).join(' ');
}

/** One named pattern (a complete or empty line of three), ready to show. */
export interface PatternEntry {
  id: string;
  kind: 'filled' | 'empty';
  /** Phillips's name, or null where he leaves the empty form unnamed. */
  name: string | null;
  cells: [number, number, number];
  /** Row name for the three rows, else null. */
  row: string | null;
  /** One sentence, attributed. */
  reading: string;
  /** Shown only for empty patterns. */
  note: string | null;
}

/** Every complete and every empty line in a chart, attributed to Phillips. */
export function patternEntries(m: number, d: number, y: number): PatternEntry[] {
  const counts = parse(m, d, y).counts;
  const out: PatternEntry[] = [];
  for (const a of ARROWS) {
    const filled = a.cells.every((n) => counts[n] > 0);
    const empty = a.cells.every((n) => (counts[n] || 0) === 0);
    if (!filled && !empty) continue;
    const kind = filled ? 'filled' : 'empty';
    const ours = !filled && !!a.emptyNameIsOurs;
    const read = ARROW_READ[a.id][kind];
    out.push({
      id: a.id,
      kind,
      name: ours ? null : filled ? a.filledName : a.emptyName,
      cells: a.cells,
      row: a.id in ROW_OF ? PLANE_PLAIN[ROW_OF[a.id]].row : null,
      reading: ours ? `Phillips does not name this pattern. It is read here as ${read}.` : `Phillips reads it as ${read}.`,
      note: filled ? null : "This is Phillips's interpretation of a digit pattern, not a measurement of you.",
    });
  }
  // Complete lines first, then empty ones.
  return out.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'filled' ? -1 : 1));
}

/** The middle box (the 5), said plainly, with a measured fact instead of reassurance. */
export function middleBoxNote(m: number, d: number, y: number): string {
  const counts = parse(m, d, y).counts;
  const iso = findIsolated(counts).map((i) => i.digit);
  if ((counts[5] || 0) > 0) return 'Your date has a 5. The 5 sits in the middle box, the only box that touches every other box, so all your numbers are linked through it.';
  const base = 'Your date has no 5. About two in three birth dates since 1930 have no 5.';
  if (!iso.length) return `${base} Your numbers are still linked through the boxes next to them.`;
  return `${base} Without it, your ${listOf(iso.map(String))} ${iso.length === 1 ? 'is' : 'are'} not next to any other number in your date, which Phillips reads as ${iso.length === 1 ? 'its strengths working on their own' : 'their strengths working separately'}.`;
}
