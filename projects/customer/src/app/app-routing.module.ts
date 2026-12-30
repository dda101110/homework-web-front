import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from '../core/services/auth-guard';
import { EmptyRootComponent } from './empty-root/empty-root.component';
import { ForbiddenComponent } from './errors/forbidden/forbidden.component';
import { NotFoundComponent } from './errors/not-found/not-found.component';
import { ServerErrorComponent } from './errors/server-error/server-error.component';
import { RootComponent } from './root/root.component';

const routes : Routes = [
	{
		canActivate : [AuthGuard],
		path : '', component : RootComponent, children : [
			{ path : '', loadChildren : () => import( './../orders/orders.module' ).then( m => m.OrdersModule ) },
			{ path : 'orders/:id', loadChildren : () => import( './../order-details/order-details.module' ).then( m => m.OrderDetailsModule ) },
			{ path : 'orders', redirectTo : '/' },
			{ path : 'etxt-report/:id', loadChildren : () => import( './../etxt-report/etxt-report.module' ).then( m => m.EtxtReportModule ) },
			{ path : 'create', loadChildren : () => import( './../order-creation/order-creation.module' ).then( m => m.OrderCreationModule ) },
			{ path : 'faq', loadChildren : () => import( './../faq/faq.module' ).then( m => m.FaqModule ) },
			{ path : 'profile', loadChildren : () => import( './../profile/profile.module' ).then( m => m.ProfileModule ) },
			{ path : 'profile/confirm-email', loadChildren : () => import( './../profile/profile.module' ).then( m => m.ProfileModule ) },			
			{ path : 'exam-online', loadChildren : () => import( './../exam-online/exam-online.module' ).then( m => m.ExamOnlineModule ) },
			{ path : 'e', loadChildren : () => import( './../order-estimation/order-estimation.module' ).then( m => m.OrderEstimationModule ) },
			{ path : 'partnership', loadChildren : () => import( './../partnership/partnership.module' ).then( m => m.PartnershipModule ) },
			{ path : 'claim/:id', loadChildren : () => import( './../claim/claim.module' ).then( m => m.ClaimModule ) },
			{ path : 'forbidden', component : ForbiddenComponent },
			{ path : 'offers', loadChildren : () => import( './../offers/offers.module' ).then( m => m.OffersModule ) },
			{ path : 'privacy-policy', loadChildren : () => import( './../privacy-policy/privacy-policy.module' ).then( m => m.PrivacyPolicyModule ), data : { page : 'privacy' } },
			{ path : 'get-offer-hw', loadChildren : () => import( './../privacy-policy/privacy-policy.module' ).then( m => m.PrivacyPolicyModule ), data : { page : 'offer' } },
			{ path : 'working-conditions', loadChildren : () => import( './../privacy-policy/privacy-policy.module' ).then( m => m.PrivacyPolicyModule ), data : { page : 'conditions' } },
		]
	},
	{
		canActivate : [AuthGuard],
		path : '', component : EmptyRootComponent, children : [
			{ path : 'chat/:id', loadChildren : () => import( './../mobile-chat/mobile-chat.module' ).then( m => m.MobileChatModule ) }
		]
	},
	{
		path : '', component : RootComponent, children : [
			{ path : 'order-forms/:id/update-customer-and-order-steps', loadChildren : () => import( './../order-creation/order-creation.module' ).then( m => m.OrderCreationModule ) },
			{ path : 'server-error', component : ServerErrorComponent }
		]
	},
	{
		canActivate : [AuthGuard],
		path : '**', component : RootComponent, children : [
			{ path : '**', component : NotFoundComponent }
		]
	},
];

@NgModule( {
	imports : [RouterModule.forRoot( routes )],
	exports : [RouterModule]
} )
export class AppRoutingModule { }
