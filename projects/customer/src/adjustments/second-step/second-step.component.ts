import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AdjustmentsModel, AdjustmentsService, ApiResponseStatus } from '../../api-service/api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';
import { AdjustmentsClientService } from '../service/adjustments-client-service';

@Component( {
	selector : 'second-step',
	templateUrl : './second-step.html',
	styleUrls : [ './second-step.component.less',
		'../../components/inputstyle/textinput/textinput.less' ],
	standalone : false
} )
export class SecondStepComponent {
	secondStepForm : FormGroup;

	@ViewChild( 'text', { static : true } ) textInput : ElementRef;

	isActive : boolean = false;

	constructor( private service : AdjustmentsClientService,
		private apiService : AdjustmentsService ) {
		this.secondStepForm = new FormGroup( {
			question : new FormControl()
		} );
	}

	onTextInput() : void {
		if( this.isDisabled() )
			this.setDisabled();
		else
			this.setActive();
	}

	private isDisabled() : boolean {
		return this.textInput.nativeElement.value.length == 0;
	}

	private setActive() : void {
		this.isActive = true;
	}

	private setDisabled() : void {
		this.isActive = false;
	}

	submit( $event : PreventDoubleSubmitEvent ) : void {
		const text : string = this.secondStepForm.value['question'];

		if( !text )
		{
			this.service.updateError( 'Опишите свой вопрос' );
			return;
		}

		const model : AdjustmentsModel = new AdjustmentsModel();

		model.orderId = this.service.orderId;
		model.text = text;
		model.originalityAdjustmentsNeeded = false;

		this.apiService.adjustmentsFormSecond( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.status == ApiResponseStatus.Ok )
			{
				this.forward();
				return;
			}

			this.service.updateError( x.errorMessage );
		} );
	}

	forward() : void {
		this.service.changeStep( 6 );
	}

	back() : void {
		this.service.changeStep( 1 );
	}
}
