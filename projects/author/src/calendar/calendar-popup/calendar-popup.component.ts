import { Component, Input } from '@angular/core';
import { CalendarService, MonthCountModel } from '../../api-service/api-service';
import { CalendarClientService } from '../services/calendar-service';

@Component( {
	selector : 'calendar-popup',
	templateUrl : './calendar-popup.html',
	styleUrls : ['./calendar-popup.component.less'],
	standalone : false
} )
export class CalendarPopupComponent {
	@Input() displayPopup : boolean = false;

	months : MonthCountModel[];
	showComplexDescription : boolean = false;

	constructor( private apiService : CalendarService,
		private clientService : CalendarClientService ) {
		this.apiService.getNearestMonths().subscribe( x => {
			this.months = x.value;
			this.clientService.selectActiveMonth( x.value[ 1 ].month );
		} );
	}

	toggleDescription( val : boolean ) : void {
		this.showComplexDescription = val;
	}
}