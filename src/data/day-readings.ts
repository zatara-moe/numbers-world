/**
 * day-readings.ts: Phillips's Day Numbers (ch. 8), retold plainly.
 *
 * Phillips calls the day of the month you were born your Day Number: a
 * second, lighter side of you that supports the Ruling Number. His rules:
 * days 10, 19, and 28 are Day Number 10; days 11 and 29 are 11; day 22 is
 * 22/4; the 1st is a Day Number 1; every other day reduces to one digit.
 *
 * Descriptive, attributed by the page. Left out: his gendered note on the 6,
 * and his warning that leaning on the Day Number leads to mental illness,
 * which is not something this site repeats.
 */

/** Phillips's Day Number for a day of the month. */
export function phillipsDayNumber(day: number): number {
  if (day === 10 || day === 19 || day === 28) return 10;
  if (day === 11 || day === 29) return 11;
  if (day === 22) return 22;
  let n = day;
  while (n > 9) n = String(n).split('').reduce((a, b) => a + Number(b), 0);
  return n;
}

export const DAY_READING: Record<number, string> = {
  1: 'Phillips reads a Day Number 1 as doing your best work on your own, with room to use your own ideas. He notes it can look like aloofness at times, which he calls this side enjoying its own space.',
  2: 'Phillips reads a Day Number 2 as extra intuition, which helps with decisions. He describes these people as reliable, supportive, lighthearted, and fond of humor and natural things.',
  3: 'Phillips reads a Day Number 3 as fun-loving and quick with an answer, with a love of humor. He notes a habit of being critical of more serious people, and suggests humor as the better way to make a point.',
  4: 'Phillips reads a Day Number 4 as practical and good with the hands. He says it adds balance to an odd Ruling Number. With an even one, he says patient organizing works better than a focus on material things.',
  5: 'Phillips reads a Day Number 5 as caring and deeply feeling, with a need for freedom to show those feelings. He notes that fear of being misunderstood can turn into shyness, and that time outdoors and cheerful company help.',
  6: 'Phillips reads a Day Number 6 as creative, often around the home, bringing love and beauty to a place. He notes this energy can turn into worry, and that a creative hobby is the usual fix.',
  7: 'Phillips reads a Day Number 7 as learning life’s lessons through direct experience, often through some loss. He notes these people are often drawn to teach what they have learned.',
  8: 'Phillips reads a Day Number 8 as a need for independence in feelings and choices. He notes it is sometimes mistaken for a need for money, which he sees as a result of independence, not the goal.',
  9: 'Phillips reads a Day Number 9 as responsibility and idealism. He notes it can make people too serious, and that laughter and good company keep things in balance.',
  10: 'Phillips reads a Day Number 10 as easygoing, friendly, energetic, and generous, usually knowing many people. He notes a pull toward the surface of things that can get in the way of deeper friendships.',
  11: 'Phillips reads a Day Number 11 as strong intuition, most reliable when feelings are calm. He notes a tendency toward moods and worry that can pull against it.',
  22: 'Phillips reads a Day Number 22/4 as combining intuition with practical skill, a strong mix. He notes it works best when the Mind, Soul, and Physical rows are in balance.',
};
