import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { InfoRoutingModule } from './info-routing.module';
import { InfoComponent } from './root/info.component';
import { RootContainerComponent } from './root-container/root-container.component';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { SvgModule } from '../svg/svg.module';
import { RouterModule } from '@angular/router';

@NgModule( {
	imports : [
		CommonModule,
		InfoRoutingModule,
		PageContentTemplateModule,
		SvgModule,
		RouterModule
	],
	declarations : [
		InfoComponent,
		RootContainerComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy }
	]
} )
export class InfoModule {}