import { Component } from '@angular/core';
import { CalendarEventModel, CalendarService } from '../../api-service/api-service';
import { CalendarClientService } from '../services/calendar-service';
import { CalendarEventGroup } from '../models/calendar-event-group.model';

@Component( {
	selector : 'calendar-widget',
	templateUrl : './calendar-widget.html',
	styleUrls : ['./calendar-widget.component.less'],
	standalone : false
} )

export class CalendarWidgetComponent {
	outdated : CalendarEventModel[] = [];
	today : CalendarEventGroup;
	tomorrow : CalendarEventGroup;
	soon : CalendarEventModel[];

	constructor( private apiService : CalendarService,
		private clientService : CalendarClientService ) {
		this.apiService.getWidget().subscribe( x => {
			if( !x.value && x.value.length === 0 )
				return;

			this.fillCalendar( x.value );
		} );
	}

	fillCalendar( events : CalendarEventModel[] ) : void {
		const todayDate : Date = new Date();

		this.outdated = this.clientService.getOutdatedEvents( events );
		this.today = this.clientService.getEventForDay( events, todayDate );
		this.tomorrow = this.clientService.getEventForDay( events, new Date( todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate() + 1 ) );
		this.soon = this.getSoonEvents( events );
	}

	showPopup() : void {
		this.clientService.showPopup();
	}

	private getSoonEvents( events : CalendarEventModel[] ) : CalendarEventModel[] {
		const now : Date = new Date();
		return events.filter( x => ( ( x.eventDate.getMonth() >= now.getMonth() && x.eventDate.getFullYear() === now.getFullYear() ) || x.eventDate.getFullYear() > now.getFullYear() )
			&& x.eventDate.getDay() > now.getDay() + 1 );
	}
}