import { ErrorHandler, LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { API_BASE_URL, ButtonModule, CheckboxModule, DisappearingMessageComponentModule } from 'homework-shared';
import { RootComponent } from './root/root.component';
import { HeaderComponent } from './header/header.component';
import { DesktopNotifierModule } from '../../../homework-shared/src/lib/core/desktop-notifier/desktop-notifier.component';
import { SvgSharedModule } from '../../../homework-shared/src/lib/svg/svg-shared.module';
import { NavLinksComponent } from './nav-links/nav-links.component';
import { SvgModule } from '../svg/svg.module';
import { SubMenuComponent } from './sub-menu/sub-menu.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { LocationStrategy, PathLocationStrategy, registerLocaleData } from '@angular/common';
import { InfoModule } from '../info/info.module';
import { NotificationsComponent } from './notifications/notifications.component';
import { ClientLoggerService, DashboardService, LastVisitService, OrderDetailsService, RootService } from '../api-service/api-service';
import { NgClickOutsideDirective } from 'ng-click-outside2';
import { AuthGuard } from '../core/services/auth-guard';
import { DashboardModule } from '../dashboard/dashboard.module';
import { environment } from 'projects/author/src/environments/environment';
import localeRu from '@angular/common/locales/ru';
import { DemoModeInlineComponent } from './demo-mode-inline/demo-mode-inline.component';
import { HttpErrorInterceptor } from './errors/error-interceptor.service';
import { NotFoundComponent } from './errors/not-found/not-found.component';
import { ForbiddenComponent } from './errors/forbidden/forbidden.component';
import { ServerErrorComponent } from './errors/server-error/server-error.component';
import { ErrorComponent } from './errors/error/error.component';
import { RefuseFormComponent } from './refuse-form/refuse-form.component';
import { FormsModule } from '@angular/forms';
import { provideYandexMetrika } from '@mrr_97/yandex-metrika';
import { OnBoardingService } from '../onboarding/service/onboarding.service';
import { BidEditorModule } from '../components/bid-editor/bid-editor.component';
import { OrderDetailsModule } from '../order-details/order-details.module';
import { ClientErrorHandler } from './client-errors/client-error.handler';

registerLocaleData( localeRu );

@NgModule( {
	declarations : [
		AppComponent,
		RootComponent,
		HeaderComponent,
		NavLinksComponent,
		SubMenuComponent,
		NotificationsComponent,
		DemoModeInlineComponent,
		NotFoundComponent,
		ForbiddenComponent,
		ServerErrorComponent,
		ErrorComponent,
		RefuseFormComponent
	],
	imports : [
		BrowserModule,
		BrowserAnimationsModule,
		AppRoutingModule,
		ButtonModule,
		DesktopNotifierModule,
		SvgSharedModule,
		SvgModule,
		InfoModule,
		NgClickOutsideDirective,
		DashboardModule,
		CheckboxModule,
		FormsModule,
		BidEditorModule,
		OrderDetailsModule,
		DisappearingMessageComponentModule
	],
	providers : [ { provide : LOCALE_ID, useValue : 'ru-RU' },
		provideYandexMetrika( {
			id : 16933297,
			options : {
				webvisor : true,
				clickmap : true,
				trackLinks : true,
				accurateTrackBounce : true,
				trackHash : true,
				ecommerce : 'dataLayer'
			},
		} ),
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		{ provide : HTTP_INTERCEPTORS, useClass : HttpErrorInterceptor, multi : true },
		{ provide : ErrorHandler, useClass : ClientErrorHandler },
		{
			provide : API_BASE_URL,
			useValue : environment.apiRoot
		},
		DashboardService,
		AuthGuard,
		RootService,
		OrderDetailsService,
		OnBoardingService,
		ClientLoggerService,
		LastVisitService,
		provideHttpClient( withInterceptorsFromDi() ) ],
	bootstrap : [AppComponent]
} )
export class AppModule { }
