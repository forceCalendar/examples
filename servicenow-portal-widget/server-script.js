(function () {
  if (input && input.action === 'load_events') {
    var events = [];
    var gr = new GlideRecord('cmn_schedule_span'); // or your table
    gr.query();
    while (gr.next()) {
      events.push({
        id: gr.getUniqueValue(),
        title: gr.getValue('name'),
        start: gr.getValue('start_date_time'),
        end: gr.getValue('end_date_time')
      });
    }
    data.events = events;
  }
})();
