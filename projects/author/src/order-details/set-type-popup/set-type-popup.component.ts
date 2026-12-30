import { Component, Input } from '@angular/core';
import { PreventDoubleSubmitEvent } from '../../../../../dist/homework-shared';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseStatus, FileModel2, OrderDetailsService, TestFileTypeModel } from '../../api-service/api-service';

@Component( {
	selector : 'set-type-popup',
	templateUrl : './set-type-popup.component.html',
	styleUrls : [
		'../../shared/input.less',
		'./set-type-popup.component.less'
	],
	standalone : false
} )
export class SetTypePopupComponent {
	@Input() displayPopup : boolean = true;
	@Input() orderAuthorId : number;
	model : TestFileTypeModel = new TestFileTypeModel();
	file : FileModel2;
	errorMessage : string;
	

	form : FormGroup = new FormGroup( {
		date : new FormControl( '', [Validators.required] ),
		time : new FormControl( '', [Validators.required] ),
		text : new FormControl( '', [Validators.required] )
	} );

	options : { label : string, value : string }[] = [];
	
	constructor(
		private apiService : OrderDetailsService
	) {
		this.options = [
			{ label : 'Выполненная работа', value : '1' },
			{ label : 'Часть работы', value : '2' },
			{ label : 'План', value : '4' }
		];
		this.model.type = 1;
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		this.file.showAcceptPlagiarismCheck = false;
		this.apiService.acceptTestedFile( this.model ).subscribe( x => {
			$event.enableSubmit();
			
			if( x.status != ApiResponseStatus.Ok ) {
				this.errorMessage = x.errorMessage;
				return;
			}

			this.displayPopup = false;
			this.file.showAcceptPlagiarismCheck = false;
		} );
	}

	onCancel( $event : PreventDoubleSubmitEvent ) : void {
		$event.enableSubmit();
		this.displayPopup = false;
	}
}
