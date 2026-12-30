import { LOCALE_ID, NgModule } from '@angular/core';
import { BlockDirective } from './block.directive';
import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { BannersModule } from '../../banners/banners.module';
import { PageBannerService } from '../../banners/services/page-banner-service';
import { PageTemplateComponent } from './page-template/page-template.component';
import { DesktopNotifierModule } from '../../../../homework-shared/src/lib/core/desktop-notifier/desktop-notifier.component';

@NgModule( {
	declarations : [
		BlockDirective,
		PageTemplateComponent
	],
	exports : [
		PageTemplateComponent
	],
	imports : [
		CommonModule,
		BannersModule,
		DesktopNotifierModule
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		PageBannerService
	]
} )

export class PageContentTemplateModule { }
