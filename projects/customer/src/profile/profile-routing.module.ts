import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Routes } from '@angular/router';
import { ProfilePage } from './root-container/root-container.component';


const appRoutes : Routes = [
	{
		path : '', component : ProfilePage
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class ProfileRoutingModule { }
