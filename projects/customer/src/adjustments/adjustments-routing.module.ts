import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdjustmentsComponent } from './root/adjustments.component';

const appRoutes : Routes = [
	{
		path : '', component : AdjustmentsComponent
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [RouterModule]
} )
export class AdjustmentsRoutingModule { }
