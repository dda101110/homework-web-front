import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderCreationPage } from './root-container/root-container.component';

const appRoutes : Routes = [
	{ path : '', component : OrderCreationPage }
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [RouterModule]
} )
export class OrderCreationRoutingModule { }
