import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { ButtonModule } from 'homework-shared';
import { BannerComponent } from './banner/banner.component';
import { InfiniteSliderComponent } from './infinite-slider/infinite-slider.component';
import { MobileSliderComponent } from './mobile-slider/mobile-slider.component';
import { ImageBannerComponent } from './templates/image-banner/image-banner.component';
import { TextOnlyComponent } from './templates/text-only/text-only.component';
import { HomeworkPopupComponent } from './homework-popup/homework-popup.component';
import { PopupModule } from 'homework-shared';
import { TimerBannerComponent } from './templates/timer-banner/timer-banner.component';

@NgModule( {
	imports : [
		CommonModule,
		ButtonModule,
		ApiServicesModule,
		PopupModule
	],
	declarations : [
		BannerComponent,
		MobileSliderComponent,
		InfiniteSliderComponent,
		TextOnlyComponent,
		ImageBannerComponent,
		HomeworkPopupComponent,
		TimerBannerComponent
	],
	exports : [
		BannerComponent,
		MobileSliderComponent,
		InfiniteSliderComponent ],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy }
	]
} )
export class BannersModule { }
