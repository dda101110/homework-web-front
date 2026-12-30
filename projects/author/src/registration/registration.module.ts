import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { AutocompleteModule, ButtonModule, CalendarModule, CheckboxSliderModule, DisappearingMessageComponentModule, DropdownModule, PreventDoubleSubmitModule, WarningMessageModule } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PhoneCountryModule } from 'homework-shared';
import { SvgModule } from '../svg/svg.module';
import { CheckboxModule } from 'homework-shared';
import { EmailStepComponent } from './email-step/email-step.component';
import { RegistrationRoutingModule } from './registration-routing.module';
import { RegistrationPage } from './root/root.component';
import { RegistrationService } from '../api-service/api-service';
import { PersonStepComponent } from './person-step/person-step/person-step.component';
import { CompanyInfoComponent } from './person-step/company-info/company-info.component';

@NgModule( {
	imports : [
		CommonModule,
		RegistrationRoutingModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		CheckboxSliderModule,
		FormsModule,
		ReactiveFormsModule,
		DropdownModule,
		PhoneCountryModule,
		SvgModule,
		CalendarModule,
		WarningMessageModule,
		CheckboxModule,
		DisappearingMessageComponentModule,
		PageContentTemplateModule,
		AutocompleteModule
	],
	declarations : [
		RegistrationPage,
		EmailStepComponent,
		PersonStepComponent,
		CompanyInfoComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		RegistrationService
	]
} )
export class RegistrationModule { }
