import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { FilterVisibilityService, SanitizeModule } from 'homework-shared';
import { EtxtReportComponent } from './etxt/etxt-report.component';
import { ReportRoutingModule } from './report-routing.module';
import { ReportsService } from '../api-service/api-service';

@NgModule( {
	imports : [
		CommonModule,
		ReportRoutingModule,
		SanitizeModule
	],
	declarations : [
		EtxtReportComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },		
		FilterVisibilityService,
		ReportsService
	]
} )
export class ReportModule { }
