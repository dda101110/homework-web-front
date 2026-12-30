import { Component, Input } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FeedbackModel, OrderEstimationService } from '../../api-service/api-service';
import { GlobalEventService } from 'homework-shared';
import { PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'feedback-step',
	templateUrl : './feedback-step.html',
	styleUrls : [ './feedback-step.component.less',
		'../../components/inputstyle/textinput/textinput.less' ],
	standalone : false
} )
export class FeedbackStepComponent {
	@Input() orderRingUpId : number;
	errorMessage : string = null;

	form : FormGroup = new FormGroup( {
		feedback : new FormControl()
	} );

	constructor( private apiService : OrderEstimationService,
		private eventService : GlobalEventService ) { }

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		const text : string = this.form.controls.feedback.value;
		if( !text ) {
			this.eventService.trigger( 'change-step' );
			$event.enableSubmit();
			return;
		}

		const model : FeedbackModel = new FeedbackModel();
		model.text = text;
		model.orderRingUpId = this.orderRingUpId;

		this.apiService.saveFeedback( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
				setTimeout( () => {
					this.errorMessage = null;
				}, 5000 );
				return;
			}

			this.eventService.trigger( 'change-step' );
		} );
	}
}
