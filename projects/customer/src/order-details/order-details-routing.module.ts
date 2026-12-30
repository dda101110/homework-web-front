import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderDetailsComponent } from './root/order-details.component';

const appRoutes : Routes = [
	{ path : '', component : OrderDetailsComponent }
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [RouterModule]
} )
export class OrderDetailsRoutingModule { }
