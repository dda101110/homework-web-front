import { Component, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Fileuploader } from 'homework-shared';
import { ClaimClientService } from '../services/claim-client-service';
import { FileModel } from '../../../../homework-shared/src/lib/api-service/shared-api-service';

@Component( {
	selector : 'second-step',
	templateUrl : './second-step.html',
	styleUrls : ['./second-step.component.less'],
	standalone : false
} )
export class SecondStepComponent {
	secondStepForm : FormGroup;

	@ViewChild( 'claimfiles' ) claimfiles : Fileuploader;

	constructor( private service : ClaimClientService ) {
		this.secondStepForm = new FormGroup( {
		} );
	}

	submit() : void {
		const files : FileModel[] = this.claimfiles.uploadedFiles;

		if( files.length == 0 && !this.service.model.accordinglyOriginalityRequirements )
		{
			this.service.updateError( 'Приложите отчёты об оригинальности' );
			return;
		}

		this.service.updateError( null );

		this.service.model.originalityFiles = [];

		for( const file of this.claimfiles.uploadedFiles )
		{
			this.service.model.originalityFiles.push( file.tempId );
		}
	}

	clear() : void {
		this.service.model.originalityFiles = null;

		this.service.updateError( null );
	}
}
