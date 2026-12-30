import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrdersComponent } from './root/orders.component';

const appRoutes : Routes = [
	{
		path : '', component : OrdersComponent
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class OrdersRoutingModule { }
