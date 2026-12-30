import { Component } from '@angular/core';
import { HandbookModel, HandbookService } from '../../../api-service/api-service';
import { HandbookCacheService } from '../services/handbook-cache-service';
import { FileOperations } from '../../../core/services/file-operations';

@Component( {
	selector : 'app-expertise',
	templateUrl : './expertise.component.html',
	styleUrls : ['./expertise.component.less'],
	standalone : false
} )
export class ExpertiseComponent {
	model : HandbookModel;
	constructor(
		private apiService : HandbookService,
		private cacheService : HandbookCacheService ) {

		this.model = new HandbookModel();

		this.cacheService.modelSubject.subscribe( x => {
			this.model = x;
		} );
	}

	downloadDoc() : void {
		this.apiService.getAuthorExpertiseDoc().subscribe(
			FileOperations.download
		);
	}
}
