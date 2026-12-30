import { Component } from '@angular/core';
import { HandbookService, HandbookModel } from '../../../api-service/api-service';
import { HandbookCacheService } from '../services/handbook-cache-service';

@Component( {
	selector : 'contacts',
	templateUrl : './contacts.component.html',
	styleUrls : ['./contacts.component.less'],
	standalone : false
} )
export class ContactsComponent {

	model : HandbookModel;

	constructor(
		private apiService : HandbookService,
		private cacheService : HandbookCacheService ) {

		this.model = new HandbookModel();

		this.cacheService.modelSubject.subscribe( x => {
			this.model = x;
		} );
	}
}
