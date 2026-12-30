import { Component } from '@angular/core';
import { HandbookCacheService } from '../services/handbook-cache-service';
import { HandbookModel } from '../../../api-service/api-service';
import { HandbookService } from '../../../api-service/api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';
import { FileOperations } from '../../../core/services/file-operations';

@Component( {
	selector : 'app-cooperation-terms',
	templateUrl : './cooperation-terms.component.html',
	styleUrls : ['./cooperation-terms.component.less'],
	standalone : false
} )
export class CooperationTermsComponent {
	model : HandbookModel;
	successMessage : string;
	constructor( private apiService : HandbookService,
		private cacheService : HandbookCacheService ) {

		this.model = new HandbookModel();

		this.cacheService.modelSubject.subscribe( x => {
			this.model = x;
		} );
	}

	downloadDoc() : void {
		this.apiService.getAuthorRulesDoc().subscribe(
			FileOperations.download
		);
	}

	onAcceptSubmit( $event : PreventDoubleSubmitEvent ) : void {

		this.apiService.acceptAuthorRules().subscribe( () => {
			$event.enableSubmit();
			this.model.rulesAccepted = true;
			this.successMessage = 'Условия приняты, можно приступать к работе!';
		} );
	}
}
