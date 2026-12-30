import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Routes } from '@angular/router';
import { RegistrationPage } from './root/root.component';

const appRoutes : Routes = [
	{
		path : '', component : RegistrationPage, data : { page : 'email' }
	},
	{
		path : 'person', component : RegistrationPage, data : { page : 'person' }
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class RegistrationRoutingModule { }
