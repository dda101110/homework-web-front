import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RootComponent } from './root/root.component';
import { AuthGuard } from '../core/services/auth-guard';
import { LoggedGuard } from '../core/services/logged-guard';
import { ForbiddenComponent } from './errors/forbidden/forbidden.component';
import { ServerErrorComponent } from './errors/server-error/server-error.component';
import { NotFoundComponent } from './errors/not-found/not-found.component';

const routes : Routes = [
	{
		canActivate : [AuthGuard],
		path : '', component : RootComponent, children : [
			{ path : '', loadChildren : () => import( './../dashboard/dashboard.module' ).then( m => m.DashboardModule ) },
			{ path : 'info', loadChildren : () => import( './../info/info.module' ).then( m => m.InfoModule ) },
			{ path : 'news', loadChildren : () => import( './../info/news/news.module' ).then( m => m.NewsModule ) },
			{ path : 'news/:id', loadChildren : () => import( './../info/news-details/news-details.module' ).then( m => m.NewsDetailsModule ) },
			{ path : 'finance', loadChildren : () => import( './../info/finance/finance.module' ).then( m => m.FinanceModule ) },
			{ path : 'profile', loadChildren : () => import( './../profile/profile.module' ).then( m => m.ProfileModule ) },
			{ path : 'faq', loadChildren : () => import( './../info/faq/faq.module' ).then( m => m.FaqModule ) },
			{ path : 'faq/chat/:id', loadChildren : () => import( './../info/faq-chat/faq-chat.module' ).then( m => m.FaqChatModule ) },
			{ path : 'handbook', loadChildren : () => import( './../info/handbook/handbook.module' ).then( m => m.HandbookModule ) },
			{ path : 'feedback', loadChildren : () => import( './../info/feedback/feedback.module' ).then( m => m.FeedbackModule ) },
			{ path : 'onboarding', loadChildren : () => import( './../onboarding/onboarding.module' ).then( m => m.OnBoardingModule ), data : { hideDemoInline : 'true' } },
			{ path : 'onboarding/:code', loadChildren : () => import( './../onboarding/onboarding.module' ).then( m => m.OnBoardingModule ), data : { hideDemoInline : 'true' } },
			{ path : 'orders', loadChildren : () => import( './../orders/orders.module' ).then( m => m.OrdersModule ) },
			{ path : 'orders/:id', loadChildren : () => import( './../order-details/order-details.module' ).then( m => m.OrderDetailsModule ) },
			{ path : 'report', loadChildren : () => import( './../reports/report.module' ).then( m => m.ReportModule ) },
			{ path : 'auction', loadChildren : () => import( './../auction/auction.module' ).then( m => m.AuctionModule ) },
			{ path : 'get-offer-hw', loadChildren : () => import( './../privacy-policy/privacy-policy.module' ).then( m => m.PrivacyPolicyModule ) },
		]
	},
	{
		canActivate : [LoggedGuard],
		path : '', component : RootComponent, children : [
			{ path : 'registration', loadChildren : () => import( './../registration/registration.module' ).then( m => m.RegistrationModule ), data : { hideDemoInline : 'true' } }
		]
	},
	{
		path : '', component : RootComponent, children : [
			{ path : 'server-error', component : ServerErrorComponent },
			{ path : 'forbidden', component : ForbiddenComponent }
		]
	},
	{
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
