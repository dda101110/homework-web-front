import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ClaimClientService } from '../services/claim-client-service';

@Component( {
	selector : 'first-step',
	templateUrl : './first-step.html',
	styleUrls : ['./first-step.component.less'],
	standalone : false
} )
export class FirstStepComponent {
	firstStepForm : FormGroup;

	constructor( private service : ClaimClientService ) {
		this.firstStepForm = new FormGroup( {
			pages : new FormControl( true ),
			originality : new FormControl( true ),
			typography : new FormControl( true ),
			content : new FormControl( true )
		} );
	}

	submit() : void {
		this.service.model.accordinglyPageSizeRequirements = this.firstStepForm.value['pages'];
		this.service.model.accordinglyOriginalityRequirements = this.firstStepForm.value['originality'];
		this.service.model.accordinglyTypographyRequirements = this.firstStepForm.value['typography'];
		this.service.model.accordinglyOrderContentRequirements = this.firstStepForm.value['content'];
		
		this.service.updateError( null );
	}
}
