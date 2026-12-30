import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { ExamOnlineComponent } from './root/exam-online.component';
import { ExamOnlineRoutingModule } from './exam-online-routing.module';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { ExamOnlinePage } from './root-container/root-container.component';
import { OrderFormComponent } from './order-form/order-form.component';
import { ButtonModule, DropdownModule, FileuploaderModule } from 'homework-shared';
import { AutocompleteService, ExamOnlineService, PaymentService } from '../api-service/api-service';
import { CalendarModule } from 'homework-shared';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AutocompleteModule } from 'homework-shared';
import { OrdersComponent } from './orders/orders.component';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { FilesService } from 'homework-shared';
import { PreventDoubleSubmitModule } from '../../../../dist/homework-shared';

@NgModule( {
	declarations : [
		ExamOnlineComponent,
		ExamOnlinePage,
		OrderFormComponent,
		OrdersComponent
	],
	imports : [
		CommonModule,
		ExamOnlineRoutingModule,
		PageContentTemplateModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		CalendarModule,
		FormsModule,
		ReactiveFormsModule,
		DropdownModule,
		AutocompleteModule,
		FileuploaderModule,
		FiltersModule
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		ExamOnlineService,
		PaymentService,
		AutocompleteService,
		FilesService,
		FilterVisibilityService
	]
} )
export class ExamOnlineModule { }
