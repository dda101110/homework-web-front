import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ClaimClientService } from '../services/claim-client-service';

@Component( {
	selector : 'third-step',
	templateUrl : './third-step.html',
	styleUrls : [ './third-step.component.less',
		'../../components/inputstyle/textinput/textinput.less' ],
	standalone : false
} )
export class ThirdStepComponent {
	thirdStepForm : FormGroup;

	constructor( private service : ClaimClientService ) {
		this.thirdStepForm = new FormGroup( {
			typographydescription : new FormControl()
		} );
	}

	submit() : void {
		const description : string = this.thirdStepForm.value['typographydescription'];

		if( !this.service.model.accordinglyTypographyRequirements && !description )
		{
			this.service.updateError( 'Добавьте описание' );
			return;
		}

		this.service.updateError( null );

		this.service.model.typographyDescription = description;
	}

	clear() : void {
		this.service.model.typographyDescription = null;

		this.service.updateError( null );
	}
}
