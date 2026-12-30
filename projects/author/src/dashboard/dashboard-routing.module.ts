import { RouterModule, Routes } from '@angular/router';
import { RootContainerComponent } from './root-container/root-container.component';
import { NgModule } from '@angular/core';

const appRoutes : Routes = [
	{
		path : '', component : RootContainerComponent
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class DashboardRoutingModule { }
