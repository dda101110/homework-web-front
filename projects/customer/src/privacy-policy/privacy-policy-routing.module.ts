import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrivacyPolicyComponent } from './root/privacy-policy.component';

const appRoutes : Routes = [
	{
		path : '', component : PrivacyPolicyComponent
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class PrivacyPolicyRoutingModule { }
