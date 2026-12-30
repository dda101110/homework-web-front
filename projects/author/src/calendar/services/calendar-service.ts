import { ComponentRef, Injectable, ViewContainerRef } from '@angular/core';
import { CalendarEventModel, OrderExecutionStageType, WorkPart } from '../../api-service/api-service';
import { CalendarEventGroup } from '../models/calendar-event-group.model';
import { DatePipe } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { ClientCalendarEventTypeEnum, CalendarEventTypeModel } from '../models/calendar-event-type.enum';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { CalendarPopupComponent } from '../calendar-popup/calendar-popup.component';
import { MobileCalendarComponent } from '../mobile-calendar/mobile-calendar.component';

@Injectable( {
	providedIn : 'root'
} )
export class CalendarClientService {
	popupContainer : ViewContainerRef;
	mobilePopupContainer : ViewContainerRef;

	private selectedDayEvents : CalendarEventModel[] = [];
	selectedDayEventsSubject = new BehaviorSubject( [] );

	private selectedDate : number = 0;
	selectedDateSubject = new BehaviorSubject( 0 );

	private activeMonth : number = 0;
	activeMonthSubject = new BehaviorSubject( 0 );

	private isDesktop : boolean = false;

	constructor( private isDesktopService : IsDesktopService ) {
		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );
	}

	selectDate( date : number ) : void {
		this.selectedDate = date;
		this.selectedDateSubject.next( this.selectedDate );
	}

	setDayEvents( events : CalendarEventModel[] ) : void {
		this.selectedDayEvents = events.filter( x => x.eventDate.getDate() === this.selectedDate );
		this.selectedDayEventsSubject.next( this.selectedDayEvents );
	}

	selectActiveMonth( month : number ) : void {
		this.activeMonth = month;
		this.activeMonthSubject.next( this.activeMonth );
	}

	getEventDescription( model : CalendarEventModel ) : string {
		if( model.eventDate < new Date() )
		{
			switch( model.type )
			{
				case OrderExecutionStageType.Plan:
					return 'Просрочен план заказа';
				case OrderExecutionStageType.FirstPart:
					return 'Просрочена первая часть заказа';
				case OrderExecutionStageType.Adjustment:
					return 'Просрочены корректировки по заказу';
				case OrderExecutionStageType.Expected:
					return 'Просрочка ' + ( model.workPart == WorkPart.Expertise ? 'экспертизы по заказу' : 'заказа' );
			}
		}
		switch( model.type )
		{
			case OrderExecutionStageType.Plan:
				return 'Предоставить план заказа';
			case OrderExecutionStageType.FirstPart:
				return 'Предоставить первую часть заказа';
			case OrderExecutionStageType.Adjustment:
				return 'Предоставить корректировки по заказу';
			case OrderExecutionStageType.Expected:
				return 'Сдать ' + ( model.workPart == WorkPart.Expertise ? 'экспертизу по заказу' : 'заказ' );
		}
	}

	getEventForDay( events : CalendarEventModel[], date : Date ) : CalendarEventGroup {
		const group : CalendarEventGroup = new CalendarEventGroup;
		group.events = events.filter( x => x.eventDate.getDate() === date.getDate()
			&& x.eventDate.getFullYear() === date.getFullYear()
			&& x.eventDate.getMonth() === date.getMonth() );

		const datepipe : DatePipe = new DatePipe( 'ru-RU' );
		group.date = datepipe.transform( date, 'dd MMMM' );

		return group;
	}

	getOutdatedEvents( events : CalendarEventModel[] ) : CalendarEventModel[] {
		return events.filter( x => x.eventDate < new Date() );
	}

	getDayEventTypes( item : CalendarEventModel ) : CalendarEventTypeModel {
		const model : CalendarEventTypeModel = new CalendarEventTypeModel();
		model.date = item.eventDate.getDate();
		model.type = this.getEventType( item );

		return model;
	}

	getEventType( model : CalendarEventModel ) : ClientCalendarEventTypeEnum {

		switch( model.type )
		{
			case OrderExecutionStageType.Adjustment:
				return ClientCalendarEventTypeEnum.adjustments;
			case OrderExecutionStageType.FirstPart:
				return ClientCalendarEventTypeEnum.part;
			case OrderExecutionStageType.Plan:
				return ClientCalendarEventTypeEnum.part;
			case OrderExecutionStageType.Expected:
				return model.isComplexType ? ClientCalendarEventTypeEnum.complex : ClientCalendarEventTypeEnum.common;
		}
	}

	setPopupContainers( desktop : ViewContainerRef, mobile : ViewContainerRef ) : void {
		this.popupContainer = desktop;
		this.mobilePopupContainer = mobile;
	}

	showPopup() : void {
		if( this.isDesktop )
		{
			this.popupContainer.clear();

			const paymentComponentRef : ComponentRef<CalendarPopupComponent> = this.popupContainer.createComponent( CalendarPopupComponent );
			paymentComponentRef.instance.displayPopup = true;
		}
		else
		{
			this.mobilePopupContainer.clear();

			const paymentComponentRef : ComponentRef<MobileCalendarComponent> = this.mobilePopupContainer.createComponent( MobileCalendarComponent );
			paymentComponentRef.instance.displayPopup = true;
		}
	}
}
