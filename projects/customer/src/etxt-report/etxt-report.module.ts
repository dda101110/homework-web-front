import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { PaymentService } from '../api-service/api-service';
import { FilterVisibilityService, SanitizeModule } from 'homework-shared';
import { EtxtReportComponent } from './root/etxt-report.component';
import { EtxtReportRoutingModule } from './etxt-report-routing.module';

@NgModule( {
	imports : [
		CommonModule,
		EtxtReportRoutingModule,
		ApiServicesModule,
		SanitizeModule
	],
	declarations : [
		EtxtReportComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		PaymentService,
		FilterVisibilityService
	]
} )
export class EtxtReportModule { }
