import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FirstTabComponent } from './first-tab/first-tab.component';
import { TestRootComponent } from './root/test-root.component';
import { SecondTabComponent } from './second-tab/second-tab.component';
import { AuthGuard } from '../../../customer/src/core/services/auth-guard';

const appRoutes : Routes = [
	{
		path : '', component : TestRootComponent, canActivate : [AuthGuard],
		children :
			[
				{ path : '', redirectTo : 'tab1', pathMatch : 'full' },
				{ path : 'tab2', component : SecondTabComponent, canActivate : [AuthGuard] },
				{ path : 'tab1', component : FirstTabComponent, canActivate : [AuthGuard] }
			]
	}
];

@NgModule( {
	imports : [RouterModule.forChild( appRoutes )],
	providers : [RouterModule]
} )
export class TestRoutingModule { }
