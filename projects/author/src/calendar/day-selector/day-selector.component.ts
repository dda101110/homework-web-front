import { Component, OnInit } from '@angular/core';
import { CalendarClientService } from '../services/calendar-service';
import { CalendarEventModel } from '../../api-service/api-service';
import { DatePipe } from '@angular/common';

@Component( {
	selector : 'day-selector',
	templateUrl : './day-selector.html',
	styleUrls : ['./day-selector.component.less'],
	standalone : false
} )
export class DaySelectorComponent implements OnInit {
	events : CalendarEventModel[];

	day : number = 0;
	month : number = 0;

	dayTitle : string = '';

	constructor( private clientService : CalendarClientService ) {
	}

	ngOnInit() : void {
		this.clientService.selectedDayEventsSubject.subscribe( x => {
			this.events = x;
		} );

		this.clientService.activeMonthSubject.subscribe( x => {
			this.month = x;

			this.updateTitle();
		} );

		this.clientService.selectedDateSubject.subscribe( x => {
			this.day = Math.max( 1, x );

			this.updateTitle();
		} );
	}

	updateTitle() : void {
		const date : Date = new Date();
		date.setDate( 1 );
		date.setMonth( this.month - 1 );
		date.setDate( this.day );

		const datepipe : DatePipe = new DatePipe( 'ru-RU' );
		this.dayTitle = datepipe.transform( date, 'dd MMMM' );
	}

	forward() : void {
		const date : Date = new Date();

		date.setDate( 1 );
		date.setMonth( this.month );
		date.setDate( 0 );
		
		if( date.getDate() === this.day )
			return;

		this.clientService.selectDate( this.day + 1 );
	}

	back() : void {
		if( this.day <= 1 )
			return;

		this.clientService.selectDate( this.day - 1 );
	}
}