api.controller = function ($scope, $element) {
  // The forceCalendar interface bundle (UMD) is loaded as a widget
  // dependency (upload force-calendar-interface.umd.js + the core UMD
  // build as a Style Sheet/JS Include in the theme, or a scoped app asset).
  var calendar = $element[0].querySelector('forcecal-main');

  calendar.addEventListener('calendar-date-select', function (e) {
    $scope.server.get({ action: 'load_events', date: e.detail.date }).then(function (r) {
      // feed r.data.events back into the calendar
    });
  });
};
