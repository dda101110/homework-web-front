import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HandbookService } from '../api-service/api-service';
import { FilterVisibilityService } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { PrivacyPolicyRoutingModule } from './privacy-policy-routing.module';
import { PrivacyPolicyComponent } from './root/privacy-policy.component';

@NgModule( {
	imports : [
		CommonModule,
		PrivacyPolicyRoutingModule,
		PageContentTemplateModule,
		RouterModule,
	],
	declarations : [
		PrivacyPolicyComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		FilterVisibilityService,
		HandbookService
	]
} )
export class PrivacyPolicyModule { }
