import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { ButtonModule, CheckboxSliderModule, DynamicFormModule, FilesService, FileuploaderModule, MultilineTextModule } from 'homework-shared';
import { PopupModule } from 'homework-shared';
import { MobileChatRoutingModule } from './mobile-chat-routing.module';
import { OrderDetailsClientService } from '../order-details/services/order-details.service';
import { SignalrService } from '../order-details/services/signalr.service';
import { OneSignalService } from '../shared-services/one-signal-service';
import { UrlService } from '../core/services/url-service';
import { AdjustmentsModule } from '../adjustments/adjustments.module';
import { SvgModule } from '../svg/svg.module';

@NgModule( {
	imports : [
		CommonModule,
		MobileChatRoutingModule,
		ButtonModule,
		DynamicFormModule,
		ApiServicesModule,
		ReactiveFormsModule,
		CheckboxSliderModule,
		FileuploaderModule,
		PopupModule,
		AdjustmentsModule,
		SvgModule,
		MultilineTextModule
	],
	declarations : [
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		OrderDetailsClientService,
		SignalrService,
		FilesService,
		OneSignalService,
		UrlService
	]
} )

export class MobileChatModule { }
