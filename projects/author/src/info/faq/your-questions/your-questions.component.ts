import { Component } from '@angular/core';
import { FaqService, QuestionModel } from '../../../api-service/api-service';
import { GlobalEventService, Subscriber } from 'homework-shared';

@Component( {
	selector : 'app-your-questions',
	templateUrl : './your-questions.component.html',
	styleUrls : ['./your-questions.component.less'],
	standalone : false
} )
export class YourQuestionsComponent {

	messages : QuestionModel[];
	newQuestionSubscription : Subscriber;

	constructor(
		private apiFaqService : FaqService,
		private eventService : GlobalEventService ) {

		this.apiFaqService.getMessages().subscribe( x => {
			this.messages = x.value;
		} );

		this.newQuestionSubscription = this.eventService.subscribe( 'new-question-asked', x => {
			const model : QuestionModel = x as QuestionModel;
			this.messages = [model].concat( this.messages );
		} );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.newQuestionSubscription );		
	}
}
