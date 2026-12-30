import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { ProfileComponent } from './root/profile.component';
import { ProfileRoutingModule } from './profile-routing.module';
import { ButtonModule, CheckboxSliderModule, DropdownModule, PreventDoubleSubmitModule } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { ProfilePage } from './root-container/root-container.component';
import { AutocompleteService, BannersService, PartnershipService, ProfileService } from '../api-service/api-service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChangePasswordPopupComponent } from './change-password-popup/change-password-popup.component';
import { PopupModule } from 'homework-shared';
import { AutocompleteModule } from 'homework-shared';
import { PhoneCountryModule } from 'homework-shared';
import { BannersModule } from '../banners/banners.module';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { HttpQueryService } from 'homework-shared';
import { OneSignalService } from '../shared-services/one-signal-service';
import { ChangeEmailPopupComponent } from './change-email-popup/change-email-popup.component';
import { SvgModule } from '../svg/svg.module';

@NgModule( {
	imports : [
		CommonModule,
		ProfileRoutingModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		PageContentTemplateModule,
		CheckboxSliderModule,
		FormsModule,
		ReactiveFormsModule,
		PopupModule,
		DropdownModule,
		AutocompleteModule,
		PhoneCountryModule,
		BannersModule,
		FiltersModule,
		SvgModule
	],
	declarations : [
		ProfileComponent,
		ProfilePage,
		ChangePasswordPopupComponent,
		ChangeEmailPopupComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		ProfileService,
		AutocompleteService,
		BannersService,
		FilterVisibilityService,
		HttpQueryService,
		OneSignalService,
		PartnershipService
	]
} )
export class ProfileModule { }
