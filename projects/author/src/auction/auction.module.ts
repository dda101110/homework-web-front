import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { RootContainerComponent } from './root-container/root-container.component';
import { AuctionRoutingModule } from './auction-routing.module';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { EmptyCardComponent } from './empty-card/empty-card.component';
import { AuctionCardComponent } from './auction-card/auction-card.component';
import { ButtonModule, CheckboxSliderModule, DropdownModule, FilterVisibilityService, FiltersModule, PopupModule, TabsModule, TreeModule } from 'homework-shared';
import { AuctionService } from '../api-service/api-service';
import { SvgModule } from '../svg/svg.module';
import { AuctionFiltersComponent } from './auction-filters/auction-filters.component';
import { AuctionFilterPopupComponent } from './auction-filter-popup/auction-filter-popup.component';
import { FormsModule } from '@angular/forms';
import { LOCALE_ID, NgModule } from '@angular/core';
import { AuctionFiltersService } from './services/auction-filters.service';
import { BidEditorModule } from '../components/bid-editor/bid-editor.component';
import { OrderMainInfoModule } from '../components/order-main-info/order-main-info.component';
import { PreLoaderModule } from '../components/pre-loader/pre-loader.component';
import { HighLoyalLabelModule } from '../components/high-loyal-label/high-loyal-label.component';

@NgModule( {
	imports : [
		CommonModule,
		AuctionRoutingModule,
		PageContentTemplateModule,
		FiltersModule,
		SvgModule,
		TabsModule,
		FormsModule,
		TreeModule,
		CheckboxSliderModule,
		DropdownModule,
		PopupModule,
		ButtonModule,
		BidEditorModule,
		OrderMainInfoModule,
		PreLoaderModule,
		HighLoyalLabelModule
	],
	declarations : [
		RootContainerComponent,
		EmptyCardComponent,
		AuctionCardComponent,
		AuctionFiltersComponent,
		AuctionFilterPopupComponent
	],
	exports : [
		AuctionCardComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		AuctionService,
		FilterVisibilityService,
		AuctionFiltersService
	]
} )
export class AuctionModule { }