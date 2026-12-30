import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Fileuploader } from 'homework-shared';
import { ClaimClientService } from '../services/claim-client-service';
import { FileModel } from '../../../../homework-shared/src/lib/api-service/shared-api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'fifth-step',
	templateUrl : './fifth-step.html',
	styleUrls : [ './fifth-step.component.less',
		'../../components/inputstyle/textinput/textinput.less' ],
	standalone : false
} )
export class FifthStepComponent {
	fifthStepForm : FormGroup;

	@ViewChild( 'feedbackfiles' ) feedbackfiles : Fileuploader;

	constructor( private service : ClaimClientService ) {
		this.fifthStepForm = new FormGroup( {
			feedback : new FormControl()
		} );
	}

	submit( $event : PreventDoubleSubmitEvent ) : void {
		const files : FileModel[] = this.feedbackfiles.uploadedFiles;
		const feedback : string = this.fifthStepForm.value['feedback'];

		if( files.length == 0
			&& !feedback
			&& this.service.model.accordinglyPageSizeRequirements
			&& this.service.model.accordinglyOriginalityRequirements
			&& this.service.model.accordinglyTypographyRequirements
			&& this.service.model.accordinglyOrderContentRequirements )
		{
			this.service.updateError( 'Вы не выбрали ни одну из причин претензии' );
			return;
		}

		this.service.updateError( null );

		this.service.model.feedback = feedback;

		this.service.model.feedbackFiles = [];

		for( const file of files )
		{
			this.service.model.feedbackFiles.push( file.tempId );
		}

		this.service.compileForm( $event );
	}

	clear() : void {
		this.service.model.feedback = null;
		this.service.model.feedbackFiles = null;

		this.service.updateError( null );
	}
}
