// Exercises the Worker's fetch handler in plain Node — no wrangler needed.
import worker from './worker.js';

const res = await worker.fetch(
  new Request('https://x/occurrences?rrule=FREQ=WEEKLY;BYDAY=MO,WE;COUNT=10&start=2026-01-05T09:00:00Z')
);
const data = await res.json();
if (data.count !== 10) throw new Error(`expected 10 occurrences, got ${data.count}`);

const ics = await (await worker.fetch(new Request('https://x/ics?rrule=FREQ=DAILY;COUNT=5&title=Standup&start=2026-01-05T09:00:00Z'))).text();
if (!ics.includes('BEGIN:VCALENDAR') || !ics.includes('RRULE:FREQ=DAILY;COUNT=5')) {
  throw new Error('ICS output missing expected content');
}
console.log('smoke test passed:', data.count, 'occurrences, ICS OK');
