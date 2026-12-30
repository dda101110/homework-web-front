import { Component, Input } from '@angular/core';

@Component( {
	selector : 'app-ask-form-popup',
	templateUrl : './ask-form-popup.component.html',
	styleUrls : ['./ask-form-popup.component.less'],
	standalone : false
} )
export class AskFormPopupComponent {
	@Input() displayPopup : boolean = false;

	submitSuccessfull() : void {
		this.displayPopup = false;
	}
}
