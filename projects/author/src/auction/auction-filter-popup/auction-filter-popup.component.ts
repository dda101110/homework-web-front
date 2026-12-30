import { Component, Input } from '@angular/core';

@Component( {
	selector : 'auction-filter-popup',
	templateUrl : './auction-filter-popup.html',
	standalone : false
} )
export class AuctionFilterPopupComponent {
	@Input() displayPopup : boolean = false;
}
