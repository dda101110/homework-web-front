import { Component } from '@angular/core';
import { HandbookService } from '../../api-service/api-service';

@Component( {
	selector : 'app-onboarding-terms',
	templateUrl : './terms.component.html',
	styleUrls : ['./terms.component.less'],
	standalone : false
} )
export class TermsComponent {
	term : string;
	constructor( private apiService : HandbookService
	) {
		this.apiService.getTerm().subscribe( x => {
			this.term = x.value;
		} );
	}
}
