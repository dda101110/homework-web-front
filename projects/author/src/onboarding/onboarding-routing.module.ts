import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OnboardingComponent } from './root/root.component';

const appRoutes : Routes = [
	{
		path : '', component : OnboardingComponent,
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class OnboardingRoutingModule {}