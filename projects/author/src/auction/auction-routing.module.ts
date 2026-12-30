import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RootContainerComponent } from './root-container/root-container.component';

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
export class AuctionRoutingModule { }
