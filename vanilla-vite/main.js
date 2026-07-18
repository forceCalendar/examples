import '@forcecalendar/interface';

const calendar = document.querySelector('forcecal-main');

// Seed a few events once the component is ready
queueMicrotask(() => {
  const at = (dayOffset, hour, durationMin) => {
    const d = new Date();
    d.setDate(d.getDate() + dayOffset);
    d.setHours(hour, 0, 0, 0);
    return { start: d.toISOString(), end: new Date(d.getTime() + durationMin * 60000).toISOString() };
  };
  calendar.addEvent({ id: 'standup', title: 'Daily Standup', ...at(0, 9, 15), recurrenceRule: 'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR', color: '#2563EB' });
  calendar.addEvent({ id: 'planning', title: 'Sprint Planning', ...at(1, 10, 60), color: '#8B5CF6' });
  calendar.addEvent({ id: 'demo', title: 'Customer Demo', ...at(2, 14, 45), color: '#10B981' });
});

// Every interaction surfaces as a DOM event
for (const name of ['calendar-date-select', 'calendar-event-added', 'calendar-event-updated', 'calendar-range-select']) {
  calendar.addEventListener(name, e => console.log(name, e.detail));
}
