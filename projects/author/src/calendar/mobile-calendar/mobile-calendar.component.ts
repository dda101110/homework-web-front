import { Component, Input } from '@angular/core';
import { CalendarService, MonthCountModel } from '../../api-service/api-service';
import { CalendarClientService } from '../services/calendar-service';
import { animate, style, transition, trigger } from '@angular/animations';

@Component( {
	selector : 'mobile-calendar',
	templateUrl : './mobile-calendar.html',
	styleUrls : ['./mobile-calendar.component.less'],
	animations : [
		trigger( 'slideInOut', [
			transition( ':enter', [
				style( { transform : 'translateY(100%)' } ),
				animate( '200ms ease-in', style( { transform : 'translateY(0%)' } ) )
			] ),
			transition( ':leave', [
				animate( '200ms ease-in', style( { transform : 'translateY(100%)' } ) )
			] )
		] )
	],
	standalone : false
} )
export class MobileCalendarComponent {
	@Input() displayPopup : boolean = false;

	months : MonthCountModel[];
	dayOpened : boolean;

	constructor( private apiService : CalendarService,
		private clientService : CalendarClientService ) {
		this.apiService.getNearestMonths().subscribe( x => {
			this.months = x.value;
			this.clientService.selectActiveMonth( x[ 1 ].month );
		} );

		this.clientService.selectedDayEventsSubject.subscribe( x => {
			setTimeout( () => {
				if( x.length > 0 )
					this.dayOpened = true;
			}, 100 );
		} );
	}

	closeDay() : void {
		this.dayOpened = false;
	}
}