import { Component } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { FilterVisibilityService } from 'homework-shared';
import { PersonalDataComponent } from '../personal-data/personal-data/personal-data.component';
import { PersonalDataSettingsComponent } from '../personal-data/personal-data-settings/personal-data-settings.component';
import { EducationComponent } from '../education/education/education.component';
import { EducationDocumentsComponent } from '../education/education-documents/education-documents.component';
import { AuctionSettingsComponent } from '../auction-settings/auction-settings/auction-settings.component';
import { AuctionSettingsDocumentsComponent } from '../auction-settings/auction-settings-documents/auction-settings-documents.component';
import { PayoutMethodComponent } from '../payout-method/payout-method/payout-method.component';
import { PayoutMethodDocumentsComponent } from '../payout-method/payout-method-documents/payout-method-documents.component';
import { ChangePasswordComponent } from '../personal-data/change-password/change-password.component';

@Component( {
	templateUrl : './profile-page.html',
	styleUrls : [
		'../../shared/tabs.less'
	],
	standalone : false
} )
export class ProfilePage extends BasePageComponent {
	constructor( private filter : FilterVisibilityService ) {
		super();

		this.lazyLoadTab( this.filter.hash );
		this.filter.hashChange.subscribe( hash => {
			this.lazyLoadTab( hash );
		} );
	}
	
	private lazyLoadTab( tabId : string ) : void {
		if( tabId == 'personal-data' || !tabId ) {
			this.addOnceComponents(
				[ PersonalDataComponent, ChangePasswordComponent ],
				PersonalDataSettingsComponent,
				[ PersonalDataComponent, ChangePasswordComponent, PersonalDataSettingsComponent ] );
		}
		else if( tabId == 'education' ) {
			this.addOnceComponents(
				[EducationComponent],
				EducationDocumentsComponent,
				[ EducationComponent, EducationDocumentsComponent ] );
		}
		else if( tabId == 'auction-settings' ) {
			this.addOnceComponents(
				[AuctionSettingsComponent],
				AuctionSettingsDocumentsComponent,
				[ AuctionSettingsComponent, AuctionSettingsDocumentsComponent ] );
		}
		else if( tabId == 'payout-method' ) {
			this.addOnceComponents(
				[PayoutMethodComponent],
				PayoutMethodDocumentsComponent,
				[ PayoutMethodComponent, PayoutMethodDocumentsComponent ] );
		}
	}
}
