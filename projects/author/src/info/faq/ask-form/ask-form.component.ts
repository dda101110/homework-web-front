import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { GlobalEventService, PreventDoubleSubmitEvent } from 'homework-shared';
import { FaqService } from '../../../api-service/api-service';
import { Router } from '@angular/router';

@Component( {
	selector : 'ask-form',
	templateUrl : './ask-form.component.html',
	styleUrls : [
		'./../../../shared/input.less',
		'./ask-form.component.less'
	],
	standalone : false
} )
export class AskFormComponent {
	errorMessage : string;
	successMessage : string;
	@Output() submitSuccessfull : EventEmitter<boolean> = new EventEmitter();

	form : FormGroup = new FormGroup( {
		text : new FormControl( '', [Validators.required] )
	} );

	constructor(
		private apiFaqService : FaqService,
		private router : Router,
		private eventService : GlobalEventService ) {
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		this.apiFaqService.saveMessage( this.form.getRawValue() ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
				return;
			}
			this.form.controls.text.reset();
			this.successMessage = 'Вопрос отправлен';
			this.submitSuccessfull.emit();

			this.eventService.trigger( 'new-question-asked', x.value );
			
			this.router.navigateByUrl( 'faq#your-questions' );
		} );
	}
}
