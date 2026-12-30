import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FaqService, HandbookService } from '../../api-service/api-service';
import { CollapserModule, DisappearingMessageComponentModule, PreventDoubleSubmitModule, SanitizeModule } from 'homework-shared';
import { ButtonModule, DropdownModule } from 'homework-shared';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { TabsModule } from 'homework-shared';
import { PageContentTemplateModule } from '../../core/content/page-content-template.module';
import { SvgModule } from '../../svg/svg.module';
import { HandbookRoutingModule } from './handbook-routing.module';
import { FaqPage } from './root-container/root-container.component';
import { RecommendationsComponent } from './recommendations/recommendations.component';
import { ExpertiseComponent } from './expertise/expertise.component';
import { OfferComponent } from './offer/offer.component';
import { ContactsComponent } from './contacts/contacts.component';
import { CooperationTermsComponent } from './cooperation-terms/cooperation-terms.component';
import { HandbookCacheService } from './services/handbook-cache-service';

@NgModule( {
	imports : [
		CommonModule,
		HandbookRoutingModule,
		TabsModule,
		PageContentTemplateModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		SvgModule,
		ReactiveFormsModule,
		DropdownModule,
		CollapserModule,
		RouterModule,
		FiltersModule,
		SanitizeModule,
		PreventDoubleSubmitModule,
		DisappearingMessageComponentModule
	],
	declarations : [
		FaqPage,
		RecommendationsComponent,
		ExpertiseComponent,
		OfferComponent,
		ContactsComponent,
		CooperationTermsComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		HandbookService,
		FaqService,
		HandbookCacheService,
		FilterVisibilityService
	]
} )
export class HandbookModule { }
