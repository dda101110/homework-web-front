import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ButtonModule, CalendarModule } from 'homework-shared';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { TabsModule } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { SvgModule } from '../svg/svg.module';
import { OrderCardComponent } from './order-card/order-card.component';
import { OrdersRoutingModule } from './orders-routing.module';
import { OrdersComponent } from './root/orders.component';
import { EmptyCardComponent } from './empty-card/empty-card.component';
import { OrdersService } from '../api-service/api-service';
import { PreventDoubleSubmitModule } from 'homework-shared';
import { SearchComponent } from './search/search.component';
import { FormsModule } from '@angular/forms';
import { OrderMainInfoModule } from '../components/order-main-info/order-main-info.component';
import { PreLoaderModule } from '../components/pre-loader/pre-loader.component';
import { HighLoyalLabelModule } from '../components/high-loyal-label/high-loyal-label.component';

@NgModule( {
	imports : [
		CommonModule,
		OrdersRoutingModule,
		TabsModule,
		PageContentTemplateModule,
		ButtonModule,
		SvgModule,
		FiltersModule,
		CalendarModule,
		PreventDoubleSubmitModule,
		FormsModule,
		OrderMainInfoModule,
		PreLoaderModule,
		HighLoyalLabelModule
	],
	declarations : [
		OrdersComponent,
		OrderCardComponent,
		EmptyCardComponent,
		SearchComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		FilterVisibilityService,
		OrdersService
	]
} )
export class OrdersModule { }
