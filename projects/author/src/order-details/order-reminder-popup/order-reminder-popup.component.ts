import { Component, Input } from '@angular/core';
import { PreventDoubleSubmitEvent } from '../../../../../dist/homework-shared';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseStatus, OrderDetailsService, OrderReminderAuthorModel } from '../../api-service/api-service';
import { OrderDetailsClientService } from '../services/order-details.service';

@Component( {
	selector : 'order-reminder-popup',
	templateUrl : './order-reminder-popup.component.html',
	styleUrls : [
		'../../shared/input.less',
		'./order-reminder-popup.component.less'
	],
	standalone : false
} )
export class OrderReminderPopupComponent {
	@Input() displayPopup : boolean = true;
	@Input() orderAuthorId : number;
	value : string = '23:59';
	errorMessage : string;
	minDate : Date = new Date();

	form : FormGroup = new FormGroup( {
		date : new FormControl( '', [Validators.required] ),
		time : new FormControl( '', [Validators.required] ),
		text : new FormControl( '', [Validators.required] )
	} );

	constructor(
		private apiService : OrderDetailsService,
		private apiClientService : OrderDetailsClientService
	) { }

	onChange( $event : FocusEvent ) : void {
		const value : string = ( $event.target as HTMLInputElement ).value;

		if( parseInt( value.replace( ':', '' ) ) > 2359 ) {
			const newValue : string = '23:59';
			( $event.target as HTMLInputElement ).value = newValue;
			this.form.controls.time.patchValue( newValue );
		}
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		const model : OrderReminderAuthorModel = this.form.getRawValue();
		model.orderAuthorId = this.orderAuthorId;

		this.apiService.createReminder( model ).subscribe( x => {
			$event.enableSubmit();
			
			if( x.status != ApiResponseStatus.Ok ) {
				this.errorMessage = x.errorMessage;
				return;
			}

			this.apiClientService.updateReminder();
			this.displayPopup = false;
		} );
	}

	onCancel( $event : PreventDoubleSubmitEvent ) : void {
		$event.enableSubmit();
		this.displayPopup = false;
	}
}
