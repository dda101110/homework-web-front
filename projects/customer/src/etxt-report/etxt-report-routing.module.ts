import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EtxtReportComponent } from './root/etxt-report.component';

const appRoutes : Routes = [
	{
		path : '', component : EtxtReportComponent
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class EtxtReportRoutingModule { }
