import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CalendarClientService } from '../services/calendar-service';
import { CalendarEventModel, CalendarService, MonthCountItem, MonthCountModel } from '../../api-service/api-service';
import { ClientCalendarEventTypeEnum, CalendarEventTypeModel } from '../models/calendar-event-type.enum';
import { DatePipe } from '@angular/common';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { animate, state, style, transition, trigger } from '@angular/animations';

@Component( {
	selector : 'month-comp',
	templateUrl : './month.html',
	styleUrls : ['./month.component.less'],
	animations : [
		trigger( 'inOutAnimation', [
			state( 'in', style( { opacity : 1 } ) ),
			transition( ':enter', [ style( { opacity : '0' } ), animate( '.5s ease-out', style( { opacity : '1' } ) ) ] ),
			transition( ':leave', [ style( { opacity : '1' } ), animate( '.5s ease-out', style( { opacity : '0' } ) ) ] ),
		] )
	],
	standalone : false
} )
export class MonthComponent implements OnInit, OnDestroy {
	@Input() monthModel : MonthCountModel;
	private monthEvents : CalendarEventModel[] = [];

	prevDays : number[] = [];
	nextDays : number[] = [];

	days : number[] = [];
	selectedDate : number = 0;
	@Input() isActive : boolean = false;

	calendarEventEnum = ClientCalendarEventTypeEnum;
	eventItems : CalendarEventTypeModel[];

	today : number;

	monthTitle : string;

	overdueCount : number;
	actualCounts : MonthCountItem[] = [];

	constructor( private apiService : CalendarService,
		private isDesktopService : IsDesktopService,
		private clientService : CalendarClientService ) {
	}

	ngOnInit() : void {
		this.today = this.monthModel.month !== new Date().getMonth() + 1 ? 0 : new Date().getDate();

		this.setTitle();

		this.clientService.selectedDateSubject.subscribe( x => {
			if( this.clientService.activeMonthSubject.value === this.monthModel.month )
			{
				this.selectedDate = x;
				this.clientService.setDayEvents( this.monthEvents );
			}
			else
			{
				this.selectedDate = null;
			}
		} );

		this.clientService.activeMonthSubject.subscribe( x => {
			if( !this.isDesktopService.subjectIsDesktop.value )
				return;

			this.isActive = this.monthModel.month === x;

			this.tryLoadEvents();
		} );

		this.generateDays();

		this.tryLoadEvents();

		this.actualCounts = this.monthModel.counts.filter( x => x.type );

		if( this.monthModel.counts.filter( x => !x.type ).length === 0 )
			return;

		this.overdueCount = this.monthModel.counts.filter( x => !x.type )[ 0 ].count;
	}

	setMonth() : void {
		this.isActive = !this.isActive;

		this.clientService.selectActiveMonth( this.monthModel.month );

		this.tryLoadEvents();
	}

	private setTitle() : void {
		const now : Date = new Date();
		now.setDate( 1 );
		now.setMonth( this.monthModel.month - 1 );
		now.setFullYear( this.monthModel.year );

		const datepipe : DatePipe = new DatePipe( 'ru-RU' );
		this.monthTitle = datepipe.transform( now, 'LLLL YYYY' );
	}

	private tryLoadEvents() : void {
		if( !this.isActive )
			return;

		if( this.eventItems )
			return;

		this.eventItems = [];

		this.apiService.getMonthPlan( this.monthModel.month, this.monthModel.year ).subscribe( x => {
			this.monthEvents = x.value;
			const types : CalendarEventTypeModel[] = this.monthEvents.map( y => this.clientService.getDayEventTypes( y ) );

			function onlyUnique( value : CalendarEventTypeModel, index : number, array : CalendarEventTypeModel[] ) : boolean {
				return array.indexOf( value ) === index;
			}

			this.eventItems = types.filter( onlyUnique );
		} );
	}

	getEventsForDay( date : number ) : ClientCalendarEventTypeEnum[] {
		return this.baseEventsForDay( date ).filter( ( value, index, self ) => self.indexOf( value ) === index );
	}

	getOutdatedForDay( date : number ) : boolean {
		return this.baseEventsForDay( date ).length > 0
			&& ( this.monthModel.month < new Date().getMonth() + 2 && this.monthModel.year <= new Date().getFullYear() )
			&& ( date < this.today || this.monthModel.month !== new Date().getMonth() + 1 );
	}

	private baseEventsForDay( date : number ) : ClientCalendarEventTypeEnum[] {
		if( !this.eventItems || this.eventItems.length === 0 )
			return [];

		return this.eventItems
			.filter( x => x.date === date )
			.map( x => x.type );
	}

	selectDay( date : number ) : void {
		this.clientService.selectActiveMonth( this.monthModel.month );
		this.clientService.selectDate( date );
		this.clientService.setDayEvents( this.monthEvents );
	}

	generateDays() : void {
		const first : Date = new Date();
		first.setDate( 1 );
		first.setMonth( this.monthModel.month - 1 );

		const lastDate : Date = new Date();
		lastDate.setDate( 1 );
		lastDate.setMonth( this.monthModel.month );
		lastDate.setDate( 0 );

		let day : number = first.getDay();
		if( day == 0 )
			day = 7;

		const prevMonthCount : number = day - 2;

		if( prevMonthCount >= 0 )
		{
			first.setDate( 0 );
			const prevMonthLastDate : number = first.getDate();

			for( let i : number = prevMonthLastDate - prevMonthCount; i <= prevMonthLastDate; i++ )
			{
				this.prevDays.push( i );
			}
		}

		for( let i : number = 1; i <= lastDate.getDate(); i++ )
		{
			this.days.push( i );
		}

		if( lastDate.getDay() === 0 )
			return;

		const nextMonthCount : number = 7 - lastDate.getDay();

		for( let i : number = 1; i <= nextMonthCount; i++ )
		{
			this.nextDays.push( i );
		}
	}

	ngOnDestroy() : void {
		this.clientService.selectActiveMonth( null );
		this.clientService.selectDate( null );
		this.clientService.setDayEvents( [] );
	}
}