import { CommonModule, DatePipe, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { PageContentTemplateModule } from '../../core/content/page-content-template.module';
import { SvgModule } from '../../svg/svg.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, CalendarModule, FileuploaderModule, FiltersModule, PreventDoubleSubmitModule } from 'homework-shared';
import { RootComponent } from './root/root.component';
import { FinanceRoutingModule } from './finance-routing.module';
import { FinanceService } from '../../api-service/api-service';
import { PayoutsComponent } from './payouts/payouts.component';
import { BillsComponent } from './bills/bills.component';
import { TimeTableComponent } from './time-table/time-table.component';
import { FilterVisibilityService } from 'homework-shared';
import { RouterModule } from '@angular/router';

@NgModule( {
	imports : [
		CommonModule,
		FinanceRoutingModule,
		PageContentTemplateModule,
		ReactiveFormsModule,
		SvgModule,
		FormsModule,
		ButtonModule,
		PreventDoubleSubmitModule,
		FiltersModule,
		CalendarModule,
		FiltersModule,
		FileuploaderModule,
		RouterModule
	],
	declarations : [
		RootComponent,
		PayoutsComponent,
		BillsComponent,
		TimeTableComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		FinanceService,
		DatePipe,
		FilterVisibilityService
	]
} )
export class FinanceModule { }