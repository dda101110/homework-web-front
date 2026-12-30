import { Component, Input } from '@angular/core';
import { CalendarEventModel } from '../../api-service/api-service';
import { CalendarClientService } from '../services/calendar-service';
import { ClientCalendarEventTypeEnum } from '../models/calendar-event-type.enum';

@Component( {
	selector : 'day-plan',
	templateUrl : './day-plan.html',
	styleUrls : ['./day-plan.component.less'],
	standalone : false
} )
export class DayPlanComponent {
	@Input() events : CalendarEventModel[] = [];
	@Input() date : string;
	@Input() dateText : string;

	calendarEventEnum = ClientCalendarEventTypeEnum;

	constructor( private service : CalendarClientService ) {
	}

	getTitle( model : CalendarEventModel ) : string {
		return this.service.getEventDescription( model );
	}

	getEventType( item : CalendarEventModel ) : ClientCalendarEventTypeEnum {
		return this.service.getEventType( item );
	}
}