import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { RootComponent } from './root/root.component';
import { TestPageRoutingModule } from './test-page-routing.module.ts';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { RightComponent } from './right/right.component';
import { LeftComponent } from './left/left.component';

@NgModule( {
	imports : [
		CommonModule,
		TestPageRoutingModule,
		PageContentTemplateModule
	],
	declarations : [
		RootComponent,
		RightComponent,
		LeftComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy }
	]
} )
export class TestPageModule {}