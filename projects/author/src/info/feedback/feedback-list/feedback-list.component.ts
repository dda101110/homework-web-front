import { formatDate } from '@angular/common';
import { Component } from '@angular/core';
import { PreventDoubleSubmitEvent } from 'homework-shared';
import { FeedbackModel, FeedbackService } from 'projects/author/src/api-service/api-service';

@Component( {
	selector : 'app-feedback-list',
	templateUrl : './feedback-list.component.html',
	styleUrls : ['./feedback-list.component.less'],
	standalone : false
} )
export class FeedbackListComponent {

	count : number = 0;
	list : FeedbackModel[] = [];
	skipCount : number = 0;

	constructor( private feedbackService : FeedbackService ) {}

	ngOnInit() : void {
		this.updateFeedbacks();
	}

	updateFeedbacks( $event : PreventDoubleSubmitEvent = null ) : void {
		this.feedbackService.getFeedback( this.skipCount, 6 ).subscribe( x => {
			this.count = x.value.count;
			this.list = this.list.concat( x.value.items );
			this.skipCount = this.list.length;

			if( $event )
				$event.enableSubmit();
		} );
	}

	getDate( date : Date ) : string {
		if( !date )
			return '';

		return  formatDate( date, 'dd.MM.yyyy', 'en_US' );
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		this.updateFeedbacks( $event );
	}
}