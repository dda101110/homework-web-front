import { Component, Input } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseStatus, PartnershipService, ReferralEmailModel, ReferralSmsModel } from '../../api-service/api-service';
import { PreventDoubleSubmitEvent } from '../../../../homework-shared/src/public-api';

@Component( {
	selector : 'invite-popup',
	templateUrl : './invite-popup.html',
	styleUrls : [
		'./invite-popup.component.less',
		'../../components/inputstyle/textinput/textinput.less'
	],
	standalone : false
} )
export class InvitePopupComponent {
	@Input() displayPopup : boolean = false;
	@Input() type : number = 1;

	headerTitle : string = 'Отправить';

	inviteEmailForm : FormGroup;
	inviteSmsForm : FormGroup;

	errorMessage : string;

	constructor( private service : PartnershipService ) {
		this.inviteEmailForm = new FormGroup( {
			email : new FormControl( '', [Validators.email] )
		} );

		this.inviteSmsForm = new FormGroup( {
			phone : new FormControl( '', [Validators.required] )
		} );
	}

	submitEmail( $event : PreventDoubleSubmitEvent ) : void {
		const model : ReferralEmailModel = new ReferralEmailModel();
		model.email = this.inviteEmailForm.value['email'];
		model.invitedById = 0;

		this.service.inviteEmail( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.status == ApiResponseStatus.Ok )
			{
				this.displayPopup = false;
			}
			else
			{
				this.errorMessage = x.errorMessage;
				this.inviteEmailForm.enable();
			}
		} );
	}

	submitSms( $event : PreventDoubleSubmitEvent ) : void {
		const model : ReferralSmsModel = new ReferralSmsModel();
		model.phone = this.inviteSmsForm.value['phone'];
		model.invitedById = 0;

		this.service.inviteSms( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.status == ApiResponseStatus.Ok )
			{
				this.displayPopup = false;
			}
			else
			{
				this.errorMessage = x.errorMessage;
				this.inviteSmsForm.enable();
			}
		} );
	}
}
