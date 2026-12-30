import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { OrderCreationRoutingModule } from './order-creation-routing.module';
import { OrderCreationComponent } from './root/order-creation.component';
import { ButtonModule, CalendarModule, CheckboxSliderModule, FileuploaderModule, InputMaskModule, TabsModule } from 'homework-shared';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DropdownModule } from 'homework-shared';
import { TextInputStyleModule } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { AutocompleteService, MarketingService, OrderCreationService } from '../api-service/api-service';
import { FirstStepComponent } from './first-step/first-step.component';
import { PhoneCountryModule, WarningMessageModule } from 'homework-shared';
import { SvgModule } from '../svg/svg.module';
import { AutocompleteModule } from 'homework-shared';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { OrderCreationPage } from './root-container/root-container.component';
import { BannersModule } from '../banners/banners.module';
import { FilesService } from 'homework-shared';
import { PhonePopupService } from '../marketing/services/phone-popup-service';
import { UrlService } from '../core/services/url-service';
import { MarketingModule } from '../marketing/marketing.module';
import { PreventDoubleSubmitModule } from 'homework-shared';
import { AiBlockedComponent } from './ai-blocked/ai-blocked.component';

@NgModule( {
	imports : [
		CommonModule,
		OrderCreationRoutingModule,
		FormsModule,
		ReactiveFormsModule,
		DropdownModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		TabsModule,
		TextInputStyleModule,
		PageContentTemplateModule,
		FileuploaderModule,
		CheckboxSliderModule,
		PhoneCountryModule,
		SvgModule,
		AutocompleteModule,
		InputMaskModule,
		ApiServicesModule,
		BannersModule,
		MarketingModule,
		CalendarModule,
		WarningMessageModule,
	],
	declarations : [
		FirstStepComponent,
		OrderCreationComponent,
		OrderCreationPage,
		AiBlockedComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		OrderCreationService,
		FilesService,
		PhonePopupService,
		UrlService,
		MarketingService,
		AutocompleteService
	]
} )

export class OrderCreationModule { }
