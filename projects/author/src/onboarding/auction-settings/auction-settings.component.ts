import { Component, Input } from '@angular/core';

@Component( {
	selector : 'app-onboarding-auction-settings',
	templateUrl : './auction-settings.component.html',
	styleUrls : ['./auction-settings.component.less'],
	standalone : false
} )
export class AuctionSettingsComponent {
	@Input() selectAllGroups : boolean = false;
}