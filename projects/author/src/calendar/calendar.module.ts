import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { ButtonModule, PopupModule } from 'homework-shared';
import { SvgSharedModule } from '../../../homework-shared/src/lib/svg/svg-shared.module';
import { CalendarService } from '../api-service/api-service';
import { CalendarWidgetComponent } from './calendar-widget/calendar-widget.component';
import { CalendarPopupComponent } from './calendar-popup/calendar-popup.component';
import { DayPlanComponent } from './day-plan/day-plan.component';
import { MonthComponent } from './month/month.component';
import { DaySelectorComponent } from './day-selector/day-selector.component';
import { MobileCalendarComponent } from './mobile-calendar/mobile-calendar.component';
import { NgClickOutsideDirective } from 'ng-click-outside2';

@NgModule( {
	imports : [
		CommonModule,
		ButtonModule,
		SvgSharedModule,
		PopupModule,
		NgClickOutsideDirective
	],
	declarations : [
		CalendarWidgetComponent,
		CalendarPopupComponent,
		DayPlanComponent,
		MonthComponent,
		DaySelectorComponent,
		MobileCalendarComponent
	],
	exports : [
		CalendarWidgetComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		CalendarService
	]
} )
export class CalendarModule { }