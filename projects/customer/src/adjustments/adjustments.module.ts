import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AdjustmentsService } from '../api-service/api-service';
import { ButtonModule, DynamicFormModule, FileuploaderModule, PreventDoubleSubmitModule } from 'homework-shared';
import { PopupModule } from 'homework-shared';
import { WarningMessageModule } from 'homework-shared';
import { AdjustmentsRoutingModule } from './adjustments-routing.module';
import { FifthStepComponent } from './fifth-step/fifth-step.component';
import { FirstStepComponent } from './first-step/first-step.component';
import { FourthStepComponent } from './fourth-step/fourth-step.component';
import { AdjustmentsComponent } from './root/adjustments.component';
import { SecondStepComponent } from './second-step/second-step.component';
import { AdjustmentsClientService } from './service/adjustments-client-service';
import { SixthStepComponent } from './sixth-step/sixth-step.component';
import { ThirdStepComponent } from './third-step/third-step.component';
import { SvgSharedModule } from '../../../homework-shared/src/lib/svg/svg-shared.module';

@NgModule( {
	imports : [
		CommonModule,
		AdjustmentsRoutingModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		PopupModule,
		DynamicFormModule,
		ReactiveFormsModule,
		WarningMessageModule,
		FileuploaderModule,
		SvgSharedModule
	],
	declarations : [
		AdjustmentsComponent,
		FirstStepComponent,
		SecondStepComponent,
		ThirdStepComponent,
		FourthStepComponent,
		FifthStepComponent,
		SixthStepComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		AdjustmentsService,
		AdjustmentsClientService
	]
} )

export class AdjustmentsModule { }
