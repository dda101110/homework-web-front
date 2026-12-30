import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { FaqService } from '../api-service/api-service';
import { BannersModule } from '../banners/banners.module';
import { CollapserModule, PreventDoubleSubmitModule } from 'homework-shared';
import { ButtonModule, DropdownModule } from 'homework-shared';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { TabsModule } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { SvgModule } from '../svg/svg.module';
import { FaqRoutingModule } from './faq-routing.module';
import { FaqPage } from './root-container/root-container.component';
import { FaqComponent } from './root/faq.component';

@NgModule( {
	imports : [
		CommonModule,
		FaqRoutingModule,
		TabsModule,
		PageContentTemplateModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		SvgModule,
		BannersModule,
		ApiServicesModule,
		ReactiveFormsModule,
		DropdownModule,
		CollapserModule,
		RouterModule,
		FiltersModule
	],
	declarations : [
		FaqComponent,
		FaqPage
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		FaqService,
		FilterVisibilityService
	]
} )
export class FaqModule { }
