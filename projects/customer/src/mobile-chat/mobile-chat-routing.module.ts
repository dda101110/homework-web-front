import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderChatComponent } from '../order-details/order-chat/order-chat.component';

const appRoutes : Routes = [
	{ path : '', component : OrderChatComponent }
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [RouterModule]
} )
export class MobileChatRoutingModule { }
