import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseStatus, BankCardModel, PartnershipService, PayoutPopupModel } from '../../api-service/api-service';
import { Phone, PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'payout-popup',
	templateUrl : './payout-popup.html',
	styleUrls : [
		'./payout-popup.component.less',
		'../../components/inputstyle/textinput/textinput.less'
	],
	standalone : false
} )
export class PayoutPopupComponent implements OnInit {
	@Input() displayPopup : boolean = false;

	hideForm : boolean = false;

	headerTitle : string = 'Вывести деньги';

	payoutForm : FormGroup;

	errorMessage : string;

	payoutMethod : number = 3;
	phoneValue : string;

	additionalClass : string = 'customErrorStyle';
	defaultPhones : { [firstNumber : string] : Phone } =
		{
			'Россия +7' : { placeholder : '+7 ___ ___ __ __', mask : '+7 999 999 99 99', cssClass : 'ru-flag', isCheck : true, additionalClass : this.additionalClass, countryCode : 7 },
		};

	constructor( private service : PartnershipService ) {
		this.payoutForm = new FormGroup( {
			payoutMethod : new FormControl( 3, [Validators.required] ),
			phone : new FormControl( '', [Validators.required] ),
			phoneOperator : new FormControl( 901, [Validators.required] ),
			cardNumber : new FormControl( '', [Validators.required] ),
			cardHolder : new FormControl( '', [Validators.required] ),
		} );

		this.methodChanged();
	}

	ngOnInit() : void {
		this.service.getPayoutModel().subscribe( x => {
			this.patchPhone( x.phone );
		} );
	}

	private patchPhone( phone : string ) : void {
		if( phone == null )
			return;

		if( phone.indexOf( '7' ) != 0 )
			return;

		if( phone === '7-911-111-11-11' )
			return;

		this.payoutForm.patchValue( { phone : phone } );
		this.phoneValue = phone;
	}

	methodChanged() : void {
		this.payoutMethod = this.payoutForm.value['payoutMethod'];
		this.payoutForm.markAsUntouched();
	}

	submit( $event : PreventDoubleSubmitEvent ) : void {
		const model : PayoutPopupModel = new PayoutPopupModel();
		model.payoutMethod = this.payoutForm.value[ 'payoutMethod' ];

		model.phone = this.payoutForm.value[ 'phone' ];
		model.phoneOperator = this.payoutForm.value[ 'phoneOperator' ];

		model.bankCard = new BankCardModel();
		model.bankCard.cardNumber = this.payoutForm.value['cardNumber'];
		model.bankCard.cardHolder = this.payoutForm.value['cardHolder'];

		this.payoutForm.markAllAsTouched();
		if( !this.checkFormByType( model.payoutMethod ) ) {
			$event.enableSubmit();
			return;
		}

		this.payoutForm.disable();
		this.service.payout( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.status == ApiResponseStatus.Ok )
			{
				this.showCompleted();
			}
			else
			{
				this.errorMessage = x.errorMessage;
				this.payoutForm.enable();

				setTimeout( () => {
					this.errorMessage = null;
				}, 5000 );
			}
		} );
	}

	private checkFormByType( type : number ) : boolean {
		switch( +type )
		{
			case 5:
				return this.payoutForm.controls['phone'].valid
					&& this.payoutForm.controls['phoneOperator'].valid;

			case 3:
				return this.payoutForm.controls['cardNumber'].valid
					&& this.payoutForm.controls['cardHolder'].valid;
			default:
				return false;
		}
	}

	showCompleted() : void {
		this.headerTitle = 'Вывод средств запланирован';

		this.hideForm = true;
	}

	close() : void {
		window.location.reload();
	}
}
