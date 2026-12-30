import { Component, Input } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ConfirmEmailInfo } from '../../api-service/api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'change-email-popup',
	templateUrl : './change-email-popup.html',
	styleUrls : [ './change-email-popup.component.less',
		'../../components/inputstyle/textinput/textinput.less',
		'../../components/popup/popup.less'
	],
	standalone : false
} )
export class ChangeEmailPopupComponent {
	@Input() displayPopup : boolean = false;
	@Input() confirmEmailInfo : ConfirmEmailInfo;
	@Input() title : string = 'Смена email адреса';
	@Input() buttonText : string = 'Понятно';
	@Input() success : boolean = true;
	form : FormGroup = new FormGroup( {
		oldPassword : new FormControl(),
		password : new FormControl(),
		passwordConfirm : new FormControl()
	} );

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		$event.enableSubmit();
		this.displayPopup = false;
	}
}
