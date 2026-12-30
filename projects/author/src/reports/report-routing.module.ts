import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EtxtReportComponent } from './etxt/etxt-report.component';

const appRoutes : Routes = [
	{ path : ':id', component : EtxtReportComponent }
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class ReportRoutingModule { }
