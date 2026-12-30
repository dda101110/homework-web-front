import { Component, Input } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ChangePasswordModel, ProfileService } from '../../api-service/api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'change-password-popup',
	templateUrl : './change-password-popup.html',
	styleUrls : [ './change-password-popup.component.less',
		'../../components/inputstyle/textinput/textinput.less',
		'../../components/popup/popup.less'
	],
	standalone : false
} )
export class ChangePasswordPopupComponent {
	@Input() displayPopup : boolean = false;
	form : FormGroup = new FormGroup( {
		oldPassword : new FormControl(),
		password : new FormControl(),
		passwordConfirm : new FormControl()
	} );
	errorMessage : string;

	constructor( private apiService : ProfileService ) { }

	showError( errorMessage : string ) : void {
		this.errorMessage = errorMessage;
		setTimeout( () => {
			this.errorMessage = null;
		}, 5000 );
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		const formValues : ChangePasswordModel = this.form.getRawValue();
		this.apiService.changePassword( formValues ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.showError( x.errorMessage );
				return;
			}
			this.displayPopup = false;
		} );
	}
}
