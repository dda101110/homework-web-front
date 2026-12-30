import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { ProfileRoutingModule } from './profile-routing.module';
import { ButtonModule, CalendarModule, CheckboxSliderModule, DisappearingMessageComponentModule, DropdownModule, FilesService, FileuploaderModule, PreventDoubleSubmitModule, WarningMessageModule } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PopupModule } from 'homework-shared';
import { AutocompleteModule } from 'homework-shared';
import { PhoneCountryModule } from 'homework-shared';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { HttpQueryService } from 'homework-shared';
import { SvgModule } from '../svg/svg.module';
import { EducationComponent } from './education/education/education.component';
import { AuctionSettingsComponent } from './auction-settings/auction-settings/auction-settings.component';
import { AuctionSettingsPageComponent } from './auction-settings/auction-settings-page/auction-settings-page.component';
import { PayoutMethodComponent } from './payout-method/payout-method/payout-method.component';
import { PersonalDataComponent } from './personal-data/personal-data/personal-data.component';
import { PersonalDataSettingsComponent } from './personal-data/personal-data-settings/personal-data-settings.component';
import { EducationDocumentsComponent } from './education/education-documents/education-documents.component';
import { PayoutMethodDocumentsComponent } from './payout-method/payout-method-documents/payout-method-documents.component';
import { AuctionSettingsDocumentsComponent } from './auction-settings/auction-settings-documents/auction-settings-documents.component';
import { ProfilePage } from './root/profile-page.component';
import { ChangePasswordComponent } from './personal-data/change-password/change-password.component';
import { AutocompleteService, ProfileAuctionSettingService, ProfileEducationService, ProfilePayoutService, ProfileService } from '../api-service/api-service';
import { TreeModule } from 'homework-shared';
import { CheckboxModule } from 'homework-shared';
import { EducationPageComponent } from './education/education-page/education-page.component';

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
		FiltersModule,
		PreventDoubleSubmitModule,
		PhoneCountryModule,
		SvgModule,
		CalendarModule,
		FileuploaderModule,
		WarningMessageModule,
		CheckboxModule,
		TreeModule,
		DisappearingMessageComponentModule
	],
	declarations : [
		ProfilePage,
		EducationComponent,
		AuctionSettingsComponent,
		AuctionSettingsPageComponent,
		PayoutMethodComponent,
		PersonalDataComponent,
		PersonalDataSettingsComponent,
		EducationDocumentsComponent,
		PayoutMethodDocumentsComponent,
		AuctionSettingsDocumentsComponent,
		ChangePasswordComponent,
		EducationPageComponent
	],
	exports : [
		EducationPageComponent,
		AuctionSettingsPageComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		FilterVisibilityService,
		HttpQueryService,
		AutocompleteService,
		ProfileService,
		FilesService,
		ProfileEducationService,
		ProfilePayoutService,
		ProfileAuctionSettingService
	]
} )
export class ProfileModule { }
