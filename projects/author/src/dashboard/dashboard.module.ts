import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RootContainerComponent } from './root-container/root-container.component';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { DashboardContentComponent } from './dashboard-content/dashboard-content.component';
import { WarningComponent } from './warning/warning.component';
import { RouterModule } from '@angular/router';
import { SvgModule } from '../svg/svg.module';
import { SvgSharedModule } from '../../../homework-shared/src/lib/svg/svg-shared.module';
import { CalendarModule } from '../calendar/calendar.module';
import { ButtonModule, CheckboxSliderModule, CheckboxModule, DisappearingMessageComponentModule, PreventDoubleSubmitModule } from 'homework-shared';

@NgModule( {
	imports : [
		CommonModule,
		DashboardRoutingModule,
		PageContentTemplateModule,
		CheckboxSliderModule,
		RouterModule,
		SvgModule,
		CalendarModule,
		SvgSharedModule,
		ButtonModule,
		DisappearingMessageComponentModule,
		PreventDoubleSubmitModule,
		CheckboxModule
	],
	declarations : [
		DashboardComponent,
		DashboardContentComponent,
		RootContainerComponent,
		WarningComponent
	],
	exports : [
		DashboardContentComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy }
	]
} )
export class DashboardModule { }