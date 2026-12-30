import { LocationStrategy, PathLocationStrategy, NgOptimizedImage } from '@angular/common';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import '@angular/common/locales/global/ru';
import { ErrorHandler, LOCALE_ID, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BonusesService, ClientLoggerService, RootService } from '../api-service/api-service';
import { ButtonModule, WarningMessageModule } from 'homework-shared';
import { CoreModule } from '../core/core.module';
import { AuthGuard } from '../core/services/auth-guard';
import { SvgModule } from '../svg/svg.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EmptyRootComponent } from './empty-root/empty-root.component';
import { HttpErrorInterceptor } from './errors/error-interceptor.service';
import { ForbiddenComponent } from './errors/forbidden/forbidden.component';
import { NotFoundComponent } from './errors/not-found/not-found.component';
import { ServerErrorComponent } from './errors/server-error/server-error.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { RootComponent } from './root/root.component';
import { environment } from '../environments/environment';
import { API_BASE_URL, PopupModule } from 'homework-shared';
import { provideYandexMetrika } from '@mrr_97/yandex-metrika';
import { DesktopNotifierModule } from '../../../homework-shared/src/lib/core/desktop-notifier/desktop-notifier.component';
import { ClientErrorHandler } from './client-errors/client-error.handler';
import { BonusGiftInlineComponent } from './bonus-gift-inline/bonus-gift-inline.component';
import { SvgSharedModule } from '../../../homework-shared/src/lib/svg/svg-shared.module';
import { NavLinksComponent } from './nav-links/nav-links.conponent';
import { BonusesPopupComponent } from './bonuses/bonuses-popup/bonuses-popup.component';
import { BonusCardModule } from './bonuses/bonus-card/bonus-card.component';
import { BonuseWorkTypesPopupModule } from './bonuses/work-types-popup/work-types-popup.component';
import { FinancesPopupComponent } from './bonuses/finances-popup/finances-popup.component';
import { PartnershipModule } from '../partnership/partnership.module';
import { AmountPopupComponent } from './bonuses/amount-popup/amount-popup.component';
import { MatSliderModule } from '@angular/material/slider';
import { PopupIconComponent } from './popup-icons/popup-icon.component';

@NgModule( {
	declarations : [
		RootComponent,
		HeaderComponent,
		FooterComponent,
		AppComponent,
		EmptyRootComponent,
		NotFoundComponent,
		ForbiddenComponent,
		ServerErrorComponent,
		BonusGiftInlineComponent,
		NavLinksComponent,
		BonusesPopupComponent,
		FinancesPopupComponent,
		AmountPopupComponent,
		PopupIconComponent,
	],

	imports : [ BrowserModule,
		SvgModule,
		SvgSharedModule,
		AppRoutingModule,
		ButtonModule,
		CoreModule.forRoot(),
		BrowserAnimationsModule,
		FormsModule,
		ReactiveFormsModule,
		DesktopNotifierModule,
		PopupModule,
		PartnershipModule,
		WarningMessageModule,
		BonusCardModule,
		BonuseWorkTypesPopupModule,
		MatSliderModule,
		NgOptimizedImage ],
	providers : [
		provideYandexMetrika( {
			id : 16933297,
			options : {
				webvisor : true
			},
		} ),
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		{ provide : HTTP_INTERCEPTORS, useClass : HttpErrorInterceptor, multi : true },
		{ provide : ErrorHandler, useClass : ClientErrorHandler },
		{
			provide : API_BASE_URL,
			useValue : environment.apiRoot
		},
		AuthGuard,
		RootService,
		ClientLoggerService,
		BonusesService,
		provideHttpClient( withInterceptorsFromDi() )
	],
	bootstrap : [AppComponent]
} )
export class AppModule { }
