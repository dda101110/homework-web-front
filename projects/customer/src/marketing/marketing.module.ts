import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { PhonePopupComponent } from './phone-popup/phone-popup.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, PhoneCountryModule, PopupModule } from 'homework-shared';
import { PreventDoubleSubmitModule } from 'homework-shared';

@NgModule( {
	
	imports : [
		CommonModule,
		FormsModule,
		ReactiveFormsModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		PhoneCountryModule,
		PopupModule
	],
	declarations : [
		PhonePopupComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy }
	]
} )
export class MarketingModule { }
