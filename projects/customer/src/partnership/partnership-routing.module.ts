import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PartnershipComponent } from './root/partnership.component';

const appRoutes : Routes = [
	{
		path : '', component : PartnershipComponent
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [RouterModule]
} )
export class PartnershipRoutingModule { }
