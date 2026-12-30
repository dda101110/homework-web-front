import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { OrderEstimationComponent } from './root/root.component';
import { WorkStepComponent } from './work-step/work-step.component';
import { ProfileRoutingModule } from './order-estimation-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, PreventDoubleSubmitModule } from 'homework-shared';
import { OrderEstimationService } from '../api-service/api-service';
import { CompanyStepComponent } from './company-step/company-step.component';
import { SiteStepComponent } from './site-step/site-step.component';
import { EmployeesStepComponent } from './employees-step/employees-step.component';
import { ServiceStepComponent } from './service-step/service-step.component';
import { FeedbackStepComponent } from './feedback-step/feedback-step.component';
import { FinishStepComponent } from './finish-step/finish-step.component';
import { PopupModule } from 'homework-shared';

@NgModule( {
	imports : [
		CommonModule,
		ProfileRoutingModule,
		FormsModule,
		ReactiveFormsModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		PopupModule
	],
	declarations : [
		OrderEstimationComponent,
		WorkStepComponent,
		CompanyStepComponent,
		SiteStepComponent,
		EmployeesStepComponent,
		ServiceStepComponent,
		FeedbackStepComponent,
		FinishStepComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		OrderEstimationService
	]
} )
export class OrderEstimationModule { }
