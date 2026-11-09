const VENUE_TIME_ZONE = 'America/New_York';

// Returns "today" as a YYYY-MM-DD string in the venue's timezone, regardless
// of the visitor's device timezone.
export function getVenueDateString() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: VENUE_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const map = {};
  parts.forEach((p) => { map[p.type] = p.value; });
  return `${map.year}-${map.month}-${map.day}`;
}
