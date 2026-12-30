import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { PreventDoubleSubmitEvent } from 'homework-shared';
import { ChangePasswordModel, ProfileService } from '../../../api-service/api-service';

@Component( {
	selector : 'app-change-password',
	templateUrl : './change-password.component.html',
	styleUrls : [
		'../../../shared/input.less',
		'./change-password.component.less'
	],
	standalone : false
} )
export class ChangePasswordComponent {

	confirmPasswordValidator : ValidatorFn = ( control : AbstractControl ) : ValidationErrors | null => {
		const password : AbstractControl = control.get( 'password' );
		const confirmpassword : AbstractControl = control.get( 'passwordConfirm' );
		if( password && confirmpassword && password.value != confirmpassword.value ) {
			confirmpassword.setErrors( { confirmedValidator : true } );
			return null;
		}

		if( confirmpassword.value ) {
			confirmpassword.setErrors( null );
		}
		return null;
	};

	form : FormGroup = new FormGroup( {
		oldPassword : new FormControl( '', [Validators.required] ),
		password : new FormControl( '', [ Validators.required, Validators.pattern(
			/(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*#?&^_-]).{8,}/
		) ] ),
		passwordConfirm : new FormControl( '', [ Validators.required, Validators.pattern(
			/(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*#?&^_-]).{8,}/
		) ] )
	}, this.confirmPasswordValidator );

	errorMessage : string;
	successMessage : string;
	constructor( private apiService : ProfileService ) {
	}	

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		const formValues : ChangePasswordModel = this.form.getRawValue();
		this.apiService.changePassword( formValues ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
				return;
			}
			this.form.reset();
			this.successMessage = 'Пароль был успешно изменен';
		} );
	}
}
