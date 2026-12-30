import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AutocompleteModule, ButtonModule, CalendarModule, CheckboxSliderModule, DynamicFormModule, FilesService, FileuploaderModule, MultilineTextModule, PhoneCountryModule, PopupModule, PreventDoubleSubmitModule, WarningMessageModule } from 'homework-shared';
import { AdjustmentsModule } from '../adjustments/adjustments.module';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { AutocompleteService, MarketingService, OrderEstimationService } from '../api-service/api-service';
import { BannersModule } from '../banners/banners.module';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { EditOrderPopupComponent } from './edit-order-popup/edit-order-popup.component';
import { MainAreaComponment } from './main-area/main-area.component';
import { OrderChatComponent } from './order-chat/order-chat.component';
import { OrderDetailsRoutingModule } from './order-details-routing.module';
import { OrderInfoComponent } from './order-info/order-info.component';
import { OrderDetailsComponent } from './root/order-details.component';
import { OrderDetailsClientService } from './services/order-details.service';
import { SignalrService } from './services/signalr.service';
import { PhonePopupService } from '../marketing/services/phone-popup-service';
import { UrlService } from '../core/services/url-service';
import { MarketingModule } from '../marketing/marketing.module';
import { OneSignalService } from '../shared-services/one-signal-service';
import { TelegramPopupComponent } from './telegram-popup/telegram-popup.component';
import { AutosizeModule } from 'ngx-autosize';
import { SvgModule } from '../svg/svg.module';
import { YourApplicationHeaderComponent } from './your-application-header/your-application-header.component';
import { OrderProcessingPopupComponent } from './order-processing-popup/order-processing-popup';

@NgModule( {
	imports : [
		CommonModule,
		FormsModule,
		ReactiveFormsModule,
		OrderDetailsRoutingModule,
		PageContentTemplateModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		PhoneCountryModule,
		DynamicFormModule,
		ApiServicesModule,
		CheckboxSliderModule,
		FileuploaderModule,
		PopupModule,
		CalendarModule,
		AutocompleteModule,
		BannersModule,
		WarningMessageModule,
		AdjustmentsModule,
		MarketingModule,
		AutosizeModule,
		SvgModule,
		MultilineTextModule
	],
	declarations : [
		OrderDetailsComponent,
		OrderChatComponent,
		OrderInfoComponent,
		MainAreaComponment,
		EditOrderPopupComponent,
		TelegramPopupComponent,
		YourApplicationHeaderComponent,
		OrderProcessingPopupComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		OrderDetailsClientService,
		SignalrService,
		OrderEstimationService,
		FilesService,
		MarketingService,
		PhonePopupService,
		OneSignalService,
		UrlService,
		AutocompleteService
	]
} )

export class OrderDetailsModule { }
