import { Component } from '@angular/core';
import { FaqSectionModel } from '../../../api-service/api-service';
import { FaqCacheService } from '../services/faq-cache-service';

@Component( {
	selector : 'app-questions',
	templateUrl : './questions.component.html',
	styleUrls : ['./questions.component.less'],
	standalone : false
} )
export class QuestionsComponent {

	sections : FaqSectionModel[] = [];
	constructor( private apiCacheService : FaqCacheService ) {
		this.apiCacheService.sectionsSubjects.subscribe( x => {
			this.sections = x;
		} );
	}
}
