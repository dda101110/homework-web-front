import { Component } from '@angular/core';
import { HandbookModel } from '../../../api-service/api-service';
import { HandbookCacheService } from '../services/handbook-cache-service';

@Component( {
	selector : 'app-offer',
	templateUrl : './offer.component.html',
	styleUrls : ['./offer.component.less'],
	standalone : false
} )
export class OfferComponent {
	model : HandbookModel;
	constructor(
		private cacheService : HandbookCacheService ) {

		this.model = new HandbookModel();

		this.cacheService.modelSubject.subscribe( x => {
			this.model = x;
		} );
	}
}
