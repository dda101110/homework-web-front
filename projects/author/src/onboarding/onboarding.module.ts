import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { OnboardingRoutingModule } from './onboarding-routing.module';
import { StepsComponent } from './steps/steps.component';
import { OnboardingComponent } from './root/root.component';
import { StartingInfoComponent } from './starting-info/starting-info.component';
import { AuctionSettingsComponent } from './auction-settings/auction-settings.component';
import { OnboardingEducationComponent } from './education/education.component';
import { OnBoardingService } from './service/onboarding.service';
import { TermsComponent } from './terms/terms.component';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { ButtonModule, CheckboxModule, PreventDoubleSubmitModule, SanitizeModule, WarningMessageModule } from 'homework-shared';
import { StepComponent } from './steps/step/step.component';
import { SvgModule } from '../svg/svg.module';
import { RouterModule } from '@angular/router';
import { StepMobileComponent } from './steps/step-mobile/step-mobile.component';
import { OnboardingPageComponent } from './onboarding-page/onboarding-page.component';
import { ProfileModule } from '../profile/profile.module';
import { HandbookService } from '../api-service/api-service';
import { FinishComponent } from './finish/finish.component';
import { VgCoreModule } from '@videogular/ngx-videogular/core';
import { VgControlsModule } from '@videogular/ngx-videogular/controls';
import { VgOverlayPlayModule } from '@videogular/ngx-videogular/overlay-play';
import { VgBufferingModule } from '@videogular/ngx-videogular/buffering';
import { VgStreamingModule } from '@videogular/ngx-videogular/streaming';
import { TgAuthenticationComponent } from './tg-authentication/tg-authentication.component';
import { SvgSharedModule } from '../../../homework-shared/src/lib/svg/svg-shared.module';

@NgModule( {
	imports : [
		PageContentTemplateModule,
		OnboardingRoutingModule,
		WarningMessageModule,
		CheckboxModule,
		SvgModule,
		ButtonModule,
		CommonModule,
		RouterModule,
		ProfileModule,
		SanitizeModule,
		PreventDoubleSubmitModule,
		VgCoreModule,
		VgControlsModule,
		VgOverlayPlayModule,
		VgBufferingModule,
		VgStreamingModule,
		SvgSharedModule
	],
	declarations : [
		OnboardingComponent,
		StepsComponent,
		StartingInfoComponent,
		AuctionSettingsComponent,
		OnboardingEducationComponent,
		TermsComponent,
		StepComponent,
		StepMobileComponent,
		OnboardingPageComponent,
		FinishComponent,
		TgAuthenticationComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		OnBoardingService,
		HandbookService
	]
} )

export class OnBoardingModule {}