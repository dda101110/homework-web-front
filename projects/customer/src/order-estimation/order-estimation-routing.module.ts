import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Routes } from '@angular/router';
import { OrderEstimationComponent } from './root/root.component';


const appRoutes : Routes = [
	{
		path : '', component : OrderEstimationComponent
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class ProfileRoutingModule { }
