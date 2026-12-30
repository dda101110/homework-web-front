import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, DatePipe, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { OrderDetailsComponent } from './root/order-details.component';
import { OrderChatComponent } from './order-chat/order-chat.component';
import { MainAreaComponment } from './main-area/main-area.component';
import { OrderInfoComponent } from './order-info/order-info.component';
import { OrderDetailsRoutingModule } from './order-details-routing.module';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { ButtonModule, CheckboxSliderModule, CollapserModule, DropdownModule, DynamicFormModule, FilesService, FileuploaderModule, InputMaskModule, MultilineTextModule, PopupModule, PreventDoubleSubmitModule, WarningMessageModule } from 'homework-shared';
import { SvgModule } from '../svg/svg.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { OrderContentComponent } from './order-content/order-content.component';
import { OrderDetailsClientService } from './services/order-details.service';
import { SignalrService } from './services/signalR.service';
import { AutocompleteService, MessagesService, OrderDetailsService, OrdersService, ReportsService } from '../api-service/api-service';
import { ManagerComponent } from './manager/manager.component';
import { OrderReminderPopupComponent } from './order-reminder-popup/order-reminder-popup.component';
import { CalendarModule, DisappearingMessageComponentModule } from '../../../homework-shared/src/public-api';
import { UrlService } from '../core/services/url-service';
import { OneSignalService } from './services/one-signal.service';
import { FilePopupComponent } from './file-popup/file-popup.component';
import { SvgSharedModule } from '../../../homework-shared/src/lib/svg/svg-shared.module';
import { SetTypePopupComponent } from './set-type-popup/set-type-popup.component';
import { AllDownloadedPopupComponent } from './all-downloaded-popup/all-downloaded-popup';
import { BidEditorModule } from '../components/bid-editor/bid-editor.component';
import { OrderMainInfoModule } from '../components/order-main-info/order-main-info.component';
import { FilePreviewModule } from '../components/file-preview/file-preview.component';
import { AuctionModule } from '../auction/auction.module';

@NgModule( {
	declarations : [
		OrderDetailsComponent,
		OrderChatComponent,
		MainAreaComponment,
		OrderInfoComponent,
		OrderContentComponent,
		ManagerComponent,
		OrderReminderPopupComponent,
		FilePopupComponent,
		SetTypePopupComponent,
		AllDownloadedPopupComponent
	],
	imports : [
		CommonModule,
		ReactiveFormsModule,
		OrderDetailsRoutingModule,
		PageContentTemplateModule,
		ButtonModule,
		SvgModule,
		SvgSharedModule,
		PreventDoubleSubmitModule,
		FormsModule,
		PopupModule,
		DynamicFormModule,
		CollapserModule,
		InputMaskModule,
		DisappearingMessageComponentModule,
		CalendarModule,
		CheckboxSliderModule,
		FileuploaderModule,
		DropdownModule,
		WarningMessageModule,
		BidEditorModule,
		OrderMainInfoModule,
		FilePreviewModule,
		AuctionModule,
		MultilineTextModule
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		OrderDetailsClientService,
		SignalrService,
		FilesService,
		AutocompleteService,
		MessagesService,
		OrderDetailsService,
		OrdersService,
		UrlService,
		OneSignalService,
		DatePipe,
		ReportsService
	]
} )
export class OrderDetailsModule { }
