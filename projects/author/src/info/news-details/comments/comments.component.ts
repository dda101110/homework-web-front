import { Component, Input } from '@angular/core';
import { CommentModel, NewCommentModel, NewsService } from '../../../api-service/api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component( {
	selector : 'comments',
	templateUrl : './comments.component.html',
	styleUrls : [
		'./../../../shared/input.less',
		'./comments.component.less'
	],
	standalone : false
} )
export class CommentsComponent {
	@Input() comments : CommentModel[];
	@Input() newsId : number;
	@Input() newsCommentDisabled : boolean;
	errorMessage : string;

	form : FormGroup = new FormGroup( {
		text : new FormControl( '', [Validators.required] )
	} );

	constructor(
		private apiService : NewsService
	) {
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		const formValues : NewCommentModel = this.form.getRawValue();
		formValues.newsId = this.newsId;

		this.apiService.saveComment( formValues ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
				return;
			}
			
			this.comments.push( x.value );
			this.form.reset();
		} );
	}
}
