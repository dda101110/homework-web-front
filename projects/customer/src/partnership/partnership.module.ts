import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { PartnershipService, FaqService } from '../api-service/api-service';
import { BannersModule } from '../banners/banners.module';
import { CalendarModule } from 'homework-shared';
import { CollapserModule } from 'homework-shared';
import { ButtonModule, DynamicFormModule, TabsModule, WarningMessageModule } from 'homework-shared';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { InputMaskModule } from 'homework-shared';
import { PhoneCountryModule } from 'homework-shared';
import { PopupModule } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { SvgModule } from '../svg/svg.module';
import { FaqComponent } from './faq/faq.component';
import { InvitePopupComponent } from './invite-popup/invite-popup.component';
import { PartnershipRoutingModule } from './partnership-routing.module';
import { PayoutPopupComponent } from './payout-popup/payout-popup.component';
import { PromocodeComponent } from './promocode/promocode.component';
import { PartnershipComponent } from './root/partnership.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { SvgSharedModule as SharedSvg } from '../../../homework-shared/src/lib/svg/svg-shared.module';
import { PreventDoubleSubmitModule } from 'homework-shared';

@NgModule( {
	imports : [
		PartnershipRoutingModule,
		CommonModule,
		PageContentTemplateModule,
		PreventDoubleSubmitModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		ApiServicesModule,
		TabsModule,
		SvgModule,
		CollapserModule,
		DynamicFormModule,
		ReactiveFormsModule,
		PopupModule,
		PhoneCountryModule,
		InputMaskModule,
		CalendarModule,
		FiltersModule,
		WarningMessageModule,
		BannersModule,
		SharedSvg
	],
	declarations : [
		PartnershipComponent,
		FaqComponent,
		StatisticsComponent,
		PromocodeComponent,
		InvitePopupComponent,
		PayoutPopupComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		PartnershipService,
		FilterVisibilityService,
		FaqService
	]
} )

export class PartnershipModule { }
