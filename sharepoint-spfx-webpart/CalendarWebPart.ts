import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
// Side-effect import registers the <forcecal-main> custom element
import '@forcecalendar/interface';

export interface ICalendarWebPartProps {
  view: string;
}

export default class CalendarWebPart extends BaseClientSideWebPart<ICalendarWebPartProps> {
  public render(): void {
    this.domElement.innerHTML = '';
    const calendar = document.createElement('forcecal-main');
    calendar.setAttribute('view', this.properties.view || 'month');
    calendar.style.display = 'block';
    calendar.style.height = '600px';
    // Wire SharePoint list data in via calendar events, e.g.:
    // calendar.addEventListener('calendar-date-select', e => { ... });
    this.domElement.appendChild(calendar);
  }
}
