import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ComponentsComponent } from './root/components.component';

const appRoutes : Routes = [
	{ path : '', component : ComponentsComponent }
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [RouterModule]
} )
export class ComponentsRoutingModule { }
