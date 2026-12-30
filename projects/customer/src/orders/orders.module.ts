import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { PaymentService } from '../api-service/api-service';
import { BannersModule } from '../banners/banners.module';
import { ButtonModule } from 'homework-shared';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { TabsModule } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { OrderEstimationModule } from '../order-estimation/order-estimation.module';
import { PaymentModule } from '../payment/payment.module';
import { SvgModule } from '../svg/svg.module';
import { OrderCardComponent } from './order-card/order-card.component';
import { OrdersRoutingModule } from './orders-routing.module';
import { OrdersComponent } from './root/orders.component';
import { EmptyCardComponent } from './empty-card/empty-card.component';

@NgModule( {
	imports : [
		CommonModule,
		OrdersRoutingModule,
		TabsModule,
		PageContentTemplateModule,
		ButtonModule,
		SvgModule,
		BannersModule,
		PaymentModule,
		ApiServicesModule,
		OrderEstimationModule,
		FiltersModule
	],
	declarations : [
		OrdersComponent,
		OrderCardComponent,
		EmptyCardComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		PaymentService,
		FilterVisibilityService
	]
} )
export class OrdersModule { }
