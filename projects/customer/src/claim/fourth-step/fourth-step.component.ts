import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ClaimClientService } from '../services/claim-client-service';

@Component( {
	selector : 'fourth-step',
	templateUrl : './fourth-step.html',
	styleUrls : [ './fourth-step.component.less',
		'../../components/inputstyle/textinput/textinput.less' ],
	standalone : false
} )
export class FourthStepComponent {
	fourthStepForm : FormGroup;

	constructor( private service : ClaimClientService ) {
		this.fourthStepForm = new FormGroup( {
			contentdescription : new FormControl()
		} );
	}

	submit() : void {
		const description : string = this.fourthStepForm.value['contentdescription'];

		if( !this.service.model.accordinglyOrderContentRequirements && !description )
		{
			this.service.updateError( 'Добавьте описание' );
			return;
		}

		this.service.updateError( null );

		this.service.model.contentDescription = description;
	}

	clear() : void {
		this.service.model.contentDescription = null;

		this.service.updateError( null );
	}
}
