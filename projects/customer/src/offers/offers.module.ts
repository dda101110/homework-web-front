import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { ButtonModule, SanitizeModule } from 'homework-shared';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { FilesService } from 'homework-shared';
import { RootComponent } from './root/root.component';
import { OffersRoutingModule } from './offers-routing.module';
import { BonusesComponent } from './bonuses/bonuses.component';
import { ServicesComponent } from './services/services.component';
import { OffersService } from '../api-service/api-service';
import { BonusCardModule } from '../app/bonuses/bonus-card/bonus-card.component';
import { BannersModule } from '../banners/banners.module';
import { BonuseWorkTypesPopupModule } from '../app/bonuses/work-types-popup/work-types-popup.component';

@NgModule( {
	declarations : [
		RootComponent,
		BonusesComponent,
		ServicesComponent
	],
	imports : [
		CommonModule,
		PageContentTemplateModule,
		OffersRoutingModule,
		ButtonModule,
		FiltersModule,
		BonusCardModule,
		BannersModule,
		SanitizeModule,
		BonuseWorkTypesPopupModule
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		OffersService,
		FilesService,
		FilterVisibilityService
	]
} )
export class OffersModule { }
