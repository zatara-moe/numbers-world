/**
 * sky.ts: where the Sun and Moon stood on a given day, in both zodiacs.
 *
 * FIREWALL NOTE. Astrology lives only under src/lib/astrology, src/data/astrology
 * and /astrology/. Nothing here imports numerology code, and no numerology page
 * imports this. scripts/validate-astrology-firewall.mjs enforces it.
 *
 * Positions come from astronomy-engine (MIT), an open-source star-position
 * library. The Sun's longitude is measured from the spring equinox of date,
 * which is the Western (tropical) zodiac.
 *
 * The Vedic (sidereal) zodiac is the tropical one shifted back by the ayanamsa,
 * the gap that precession has opened between the seasons and the stars. We use
 * Lahiri's ayanamsa, the one Santhanam's Parashara translation calls the most
 * accurate, anchored to the value he prints for 17 February 1984, 22:35 IST:
 * 23 deg 37' 51". It grows at the IAU 2006 rate of general precession,
 * 5028.796195 arcseconds per century. Check: this gives 23 deg 51' for the
 * start of 2000, the figure most Lahiri tables show.
 */
import { SunPosition, MoonPhase, Illumination, Body, SearchSunLongitude, MakeTime, EclipticGeoMoon, SiderealTime, e_tilt } from 'astronomy-engine';

export const SIGN_KEYS = [
  'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
  'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces',
] as const;
export type SignKey = (typeof SIGN_KEYS)[number];

const DAY = 86_400_000;
const LAHIRI_ANCHOR_MS = Date.UTC(1984, 1, 17, 17, 5); // 22:35 IST
const LAHIRI_ANCHOR_DEG = 23 + 37 / 60 + 51 / 3600;
const PRECESSION_DEG_PER_YEAR = 5028.796195 / 3600 / 100;
const YEAR_MS = 365.25 * DAY;

const norm = (deg: number) => ((deg % 360) + 360) % 360;

/** Lahiri ayanamsa in degrees at a moment. */
export function ayanamsa(at: Date): number {
  return LAHIRI_ANCHOR_DEG + ((at.getTime() - LAHIRI_ANCHOR_MS) / YEAR_MS) * PRECESSION_DEG_PER_YEAR;
}

/** The Sun's Western (tropical) longitude, 0 to 360. */
export function sunTropical(at: Date): number {
  return norm(SunPosition(at).elon);
}

/** The Sun's Vedic (sidereal, Lahiri) longitude, 0 to 360. */
export function sunSidereal(at: Date): number {
  return norm(sunTropical(at) - ayanamsa(at));
}

export const signIndex = (lon: number) => Math.floor(norm(lon) / 30);
export const degInSign = (lon: number) => norm(lon) % 30;

export interface SignOnDay {
  /** Sign at the start of the birth day anywhere on Earth. */
  first: SignKey;
  /** Sign at the end of the birth day anywhere on Earth. Same as first on most days. */
  last: SignKey;
  /** When first and last differ: the moment the Sun crossed between them. */
  switchAt: Date | null;
  /** Longitude at noon UTC on the day, for the degree display. */
  lonNoon: number;
}

/**
 * The birth day, wherever on Earth the birth was, spans from midnight at
 * UTC+14 to midnight at UTC-12. If the Sun changed sign inside that window,
 * the sign depends on the birth time, and we say so instead of guessing.
 */
function signOnDay(y: number, m: number, d: number, lonAt: (t: Date) => number): SignOnDay {
  const start = new Date(Date.UTC(y, m - 1, d) - 14 * 3_600_000);
  const end = new Date(Date.UTC(y, m - 1, d) + DAY + 12 * 3_600_000);
  const a = signIndex(lonAt(start));
  const b = signIndex(lonAt(end));
  let switchAt: Date | null = null;
  if (a !== b) {
    let lo = start.getTime(), hi = end.getTime();
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (signIndex(lonAt(new Date(mid))) === a) lo = mid; else hi = mid;
    }
    switchAt = new Date(Math.round(hi / 60_000) * 60_000);
  }
  return {
    first: SIGN_KEYS[a],
    last: SIGN_KEYS[b],
    switchAt,
    lonNoon: lonAt(new Date(Date.UTC(y, m - 1, d, 12))),
  };
}

export type MoonPhaseName =
  | 'new' | 'waxing crescent' | 'first quarter' | 'waxing gibbous'
  | 'full' | 'waning gibbous' | 'last quarter' | 'waning crescent';

export interface BirthSky {
  western: SignOnDay;
  vedic: SignOnDay;
  /** The gap between the zodiacs on that day, in degrees. */
  gap: number;
  moon: { phase: MoonPhaseName; lit: number; angle: number };
}

function phaseName(angle: number): MoonPhaseName {
  // Eight named phases, each centered on its exact angle (0 new, 90 first quarter...).
  const names: MoonPhaseName[] = ['new', 'waxing crescent', 'first quarter', 'waxing gibbous', 'full', 'waning gibbous', 'last quarter', 'waning crescent'];
  return names[Math.floor(norm(angle + 22.5) / 45) % 8];
}

/** Everything the reveal needs from a birth date alone. */
export function birthSky(y: number, m: number, d: number): BirthSky {
  const noon = new Date(Date.UTC(y, m - 1, d, 12));
  const angle = MoonPhase(noon);
  return {
    western: signOnDay(y, m, d, sunTropical),
    vedic: signOnDay(y, m, d, sunSidereal),
    gap: ayanamsa(noon),
    moon: { phase: phaseName(angle), lit: Illumination(Body.Moon, noon).phase_fraction, angle },
  };
}

/**
 * The days the Sun spends in each sign in a given year, in both zodiacs.
 * Used at build time for the sign pages. Dates are UTC days.
 */
export function signSeasons(year: number): Record<SignKey, { western: [Date, Date]; vedic: [Date, Date] }> {
  const out = {} as Record<SignKey, { western: [Date, Date]; vedic: [Date, Date] }>;
  const find = (target: number, from: Date) => SearchSunLongitude(norm(target), MakeTime(from), 400)!.date;
  const startW: Date[] = [];
  const startV: Date[] = [];
  // Western Aries begins near March 20; Vedic Aries near April 14.
  let w = find(0, new Date(Date.UTC(year, 2, 1)));
  let v = find(ayanamsa(new Date(Date.UTC(year, 3, 14))), new Date(Date.UTC(year, 3, 1)));
  for (let k = 0; k < 13; k++) {
    startW.push(w);
    startV.push(v);
    w = find((k + 1) * 30, new Date(w.getTime() + DAY));
    v = find((k + 1) * 30 + ayanamsa(v), new Date(v.getTime() + DAY));
  }
  const day = (t: Date) => new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()));
  const dayBefore = (t: Date) => new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() - 1));
  SIGN_KEYS.forEach((key, k) => {
    out[key] = {
      western: [day(startW[k]), dayBefore(startW[k + 1])],
      vedic: [day(startV[k]), dayBefore(startV[k + 1])],
    };
  });
  return out;
}

/* ------------------------------------------------------------------ *
 * Birth time and place: the Moon, the rising sign, the Moon mansion.  *
 * Checked against the worked chart in Santhanam's Parashara (17 Feb   *
 * 1984, 22:35 IST, New Delhi): ascendant 182 deg 23', Moon 134 deg 17'.*
 * ------------------------------------------------------------------ */

/** The Moon's Western (tropical) longitude, true equinox of date. */
export function moonTropical(at: Date): number {
  return norm(EclipticGeoMoon(at).lon);
}

/** The Moon's Vedic (sidereal, Lahiri) longitude. */
export function moonSidereal(at: Date): number {
  return norm(moonTropical(at) - ayanamsa(at));
}

/**
 * The rising degree (ascendant), Western, for a moment and a place.
 * lat: north positive. lon: east positive.
 */
export function ascendantTropical(at: Date, lat: number, lon: number): number {
  const t = MakeTime(at);
  const ramc = (SiderealTime(at) * 15 + lon) * (Math.PI / 180);
  const eps = e_tilt(t).tobl * (Math.PI / 180);
  const phi = lat * (Math.PI / 180);
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps)));
  return norm(asc * (180 / Math.PI));
}

/** The 27 Moon mansions (nakshatras), from Ashwini, and their ruling planets (Parashara's dasha order). */
export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
] as const;
const NAK_LORDS = ['Ketu', 'Venus', 'the Sun', 'the Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];
const NAK_SPAN = 360 / 27;

export function nakshatraOf(siderealLon: number) {
  const i = Math.floor(norm(siderealLon) / NAK_SPAN);
  return { index: i, name: NAKSHATRAS[i], lord: NAK_LORDS[i % 9], pada: Math.floor((norm(siderealLon) % NAK_SPAN) / (NAK_SPAN / 4)) + 1 };
}

/** Offset of an IANA time zone from UTC, in minutes, at a given instant. */
function zoneOffsetMin(at: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(at);
  const v = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  const asUtc = Date.UTC(v('year'), v('month') - 1, v('day'), v('hour'), v('minute'), v('second'));
  return Math.round((asUtc - at.getTime()) / 60_000);
}

/** A wall-clock time in a time zone, as a real moment (uses the browser's time zone history). */
export function localToUtc(y: number, m: number, d: number, hh: number, mm: number, timeZone: string): Date {
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let at = new Date(guess - zoneOffsetMin(new Date(guess), timeZone) * 60_000);
  at = new Date(guess - zoneOffsetMin(at, timeZone) * 60_000);
  return at;
}

export interface TimedSky {
  moonW: number; moonV: number;
  ascW: number; ascV: number;
  nakshatra: ReturnType<typeof nakshatraOf>;
  at: Date;
}

export function timedSky(at: Date, lat: number, lon: number): TimedSky {
  const g = ayanamsa(at);
  const moonW = moonTropical(at);
  const ascW = ascendantTropical(at, lat, lon);
  return { moonW, moonV: norm(moonW - g), ascW, ascV: norm(ascW - g), nakshatra: nakshatraOf(norm(moonW - g)), at };
}
