import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FaqChatPage } from './root-container/root-container.component';

const appRoutes : Routes = [
	{
		path : '', component : FaqChatPage
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [
		RouterModule
	]
} )
export class FaqChatRoutingModule { }
