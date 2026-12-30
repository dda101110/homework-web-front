import { CommonModule } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { ButtonModule, PreventDoubleSubmitModule, WarningMessageModule } from 'homework-shared';
import { CheckboxCollapserModule } from 'homework-shared';
import { CheckboxSliderModule } from 'homework-shared';
import { TextInputStyleModule } from 'homework-shared';
import { PopupModule } from 'homework-shared';
import { SvgModule } from '../svg/svg.module';
import { AdditionalServicesPopupComponent } from './additional-services-popup/additional-services-popup.component';

@NgModule( {
	imports : [
		CommonModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		SvgModule,
		TextInputStyleModule,
		PopupModule,
		CheckboxSliderModule,
		ReactiveFormsModule,
		ApiServicesModule,
		CheckboxCollapserModule,
		WarningMessageModule
	],
	declarations : [
		AdditionalServicesPopupComponent,
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' }
		
	]
} )
export class PaymentModule { }
