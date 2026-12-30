import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClaimPageComponent } from './claim-page/claim-page.component';

const appRoutes : Routes = [
	{
		path : '', component : ClaimPageComponent
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [RouterModule]
} )
export class ClaimRoutingModule { }
