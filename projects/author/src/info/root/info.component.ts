import { Component } from '@angular/core';
import { CalendarClientService } from '../../calendar/services/calendar-service';

@Component( {
	selector : 'info-root',
	templateUrl : './info.html',
	styleUrls : ['./info.component.less'],
	standalone : false
} )

export class InfoComponent {
	constructor( private calendarService : CalendarClientService ) {
	}

	showCalendar() : void {
		this.calendarService.showPopup();
	}
}
