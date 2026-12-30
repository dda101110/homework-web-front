import { Component, Input } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component( {
	selector : 'telegram-popup',
	templateUrl : './telegram-popup.html',
	styleUrls : [ './telegram-popup.component.less',
		'../../components/inputstyle/textinput/textinput.less',
		'../../components/popup/popup.less'
	],
	standalone : false
} )
export class TelegramPopupComponent {
	@Input() displayPopup : boolean = false;
	form : FormGroup = new FormGroup( {
		oldPassword : new FormControl(),
		password : new FormControl(),
		passwordConfirm : new FormControl()
	} );
	telegramLink : string;

	openTg() : void {
		window.open( this.telegramLink, '_blank' );
	}
}
