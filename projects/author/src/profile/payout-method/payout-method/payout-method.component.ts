import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { SelfEmployedService } from '../../../core/services/self-employed.service';
import { AuthorPayoutMethodModel, AutocompleteService, PayoutMethodType, PayoutTypeModel, ProfilePayoutService } from '../../../api-service/api-service';
import { AutocompleteEvent, GlobalEventService, LinkSelectItem, PreventDoubleSubmitEvent } from 'homework-shared';
import { environment } from 'projects/author/src/environments/environment';

@Component( {
	selector : 'app-payout-method',
	templateUrl : './payout-method.component.html',
	styleUrls : [
		'../../../shared/input.less',
		'./payout-method.component.less'
	],
	standalone : false
} )
export class PayoutMethodComponent {
	form : FormGroup = new FormGroup( {
		payoutMethodType : new FormControl(),
		accountNumber : new FormControl( '', [
			Validators.required,
			Validators.pattern( '^[0-9]{20,25}$' ),
		] ), 
		firstName : new FormControl( '', [
			Validators.required,
		] ), 
		lastName : new FormControl( '', [
			Validators.required,
		] ), 
		middleName : new FormControl( '' ), 
		bank : new FormControl( '', [
			Validators.required,
		] ), 
		bankIdCode : new FormControl( '', [
			Validators.required,
			Validators.pattern( '^[0-9]{9}$' ),
		] ), 
		correspondentAccountNumber : new FormControl( '', [
			Validators.required,
			Validators.pattern( '^[0-9]{20,25}$' ),
		] ),
		phoneNumber : new FormControl( '', [
			Validators.required,
		] )
	} );

	payoutTypeValue : PayoutMethodType;
	payoutTypeValueString : string;

	payoutOptions : { label : string, value : string }[] = [];
	checkingNumber : boolean = false;
	isSe : boolean = false;
	payoutTypeModel : PayoutTypeModel = null;
	PayoutMethodType = PayoutMethodType;

	errorMessage : string = null;
	successMessage : string = null;

	requestToChangeRequisitesHasBeenSent : boolean = false;
	email : string = null;

	@ViewChild( 'region' ) regionInput : ElementRef;

	constructor( private selfEmployedService : SelfEmployedService,
		private apiService : ProfilePayoutService,
		private autocompleteService : AutocompleteService,
		private eventService : GlobalEventService  ) {
	}

	ngOnInit() : void {
		this.payoutOptions = [
			{ label : 'Не выбран', value : '7' },
			{ label : 'Индивидуальный предприниматель', value : '9' },
			{ label : 'Самозанятый', value : '17' }
		];
		
		this.apiService.getPayout().subscribe(
			x => 
			{
				if( x.value.payoutMethodType == PayoutMethodType.SelfEmployed )
				{
					this.form.addControl( 'cardNumber', new FormControl( '', [ Validators.required, Validators.pattern( '^[0-9]{16}$' ) ] ) );
					this.form.addControl( 'taxpayerIdNumber', new FormControl( '', [ Validators.required, Validators.pattern( '^[0-9]{10,12}$' ) ] ) );
					this.form.addControl( 'isSe', new FormControl( '', this.checkSe.bind( this ) ) );
					this.form.addControl( 'region', new FormControl( '', [Validators.required] ) );

					if( this.payoutTypeModel?.wasContractCreated )
						this.form.disable();
				}
				this.form.patchValue( x.value.payoutMethodModel );
				this.payoutTypeValue = x.value.payoutMethodType;
				this.payoutTypeValueString = x.value.payoutMethodType.toString();
			}
		);

		this.apiService.checkPayout().subscribe(
			result => {
				this.payoutTypeModel = result.value;
				this.eventService.trigger( 'check-payout-model-completed', result.value );
				
				if( this.payoutTypeModel.wasContractCreated ) {
					this.form.disable();
				}
			}
		);
	}

	changePayoutType( value : PayoutMethodType ) : void {
		switch( +value )
		{
			case PayoutMethodType.SelfEmployed : 
				this.form.addControl( 'cardNumber', new FormControl( '', [ Validators.required, Validators.pattern( '^[0-9]{16}$' ) ] ) );
				this.form.addControl( 'taxpayerIdNumber', new FormControl( '', [ Validators.required, Validators.pattern( '^[0-9]{12}$' ) ] ) );
				this.form.addControl( 'isSe', new FormControl( '', this.checkSe.bind( this ) ) );
				this.form.addControl( 'region', new FormControl( '', [Validators.required] ) );
				break;
			case PayoutMethodType.IndividualEnterpreneur : 
				this.form.removeControl( 'cardNumber' );
				this.form.removeControl( 'taxpayerIdNumber' );
				this.form.removeControl( 'isSe' );
				this.form.removeControl( 'region' );
				break;
			case PayoutMethodType.Nothing :
				this.form.reset();
				break;
		}

		this.payoutTypeValue = value;
		this.payoutTypeValueString = value.toString();
	}

	checkSe() : ValidationErrors | null {
		if( !this.isSe )
			return { 'invalidSe' : true };

		return null;
	}

	checkNumber( $event : PreventDoubleSubmitEvent = null ) : void {
		const value : string = this.form.value.taxpayerIdNumber;
		this.checkingNumber = false;
		this.selfEmployedService.checkSelfEmplpoyee( value ).subscribe(
			result => {
				this.checkingNumber = true;
				this.isSe = result;
				this.form.controls.isSe.updateValueAndValidity();

				if( $event )
					$event.enableSubmit();
			},
			() => {
				this.checkingNumber = true;
				this.isSe = false;
				this.form.controls.isSe.updateValueAndValidity();

				if( $event )
					$event.enableSubmit();
			}
		);
	}

	create( $event : PreventDoubleSubmitEvent = null ) : void {
		if( !this.form.valid ) {
			this.form.markAllAsTouched();
			return;
		}

		const model : AuthorPayoutMethodModel = new AuthorPayoutMethodModel();
		const newObjCapitalCase : unknown = Object.fromEntries(
			Object.entries( this.form?.getRawValue() ).map( ( [ k, v ] : [string, unknown] ) => [ k?.charAt( 0 ).toUpperCase() + k?.slice( 1 ), v ] )
		);
		model.init( {
			PayoutMethodModel : newObjCapitalCase,
			PayoutMethodType : this.payoutTypeValue
		} );

		if( model.payoutMethodType == PayoutMethodType.SelfEmployed )
		{
			model.payoutMethodModel.region = this.regionInput.nativeElement.value;
		}

		this.apiService.editPayout( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
				return;
			}
			this.successMessage = 'Данные были успешно изменены';
			window.location.reload();
		} );
	}

	downloadInstruction() : void {
		window.location.href = environment.apiRoot + '/api/get-author-se';
	}

	sendRequestToChangeRequisites() : void {
		this.apiService.sendRequestToChangeRequisites().subscribe( x => {
			this.email = x.value;
			this.requestToChangeRequisitesHasBeenSent = true;
		} );
	}

	autoComplete( $event : AutocompleteEvent ) : void {
		this.autocompleteService.regions( $event.term ).subscribe(
			x => {
				const items : LinkSelectItem[] = [];

				for( const workSubject of x.value.items )
				{
					items.push( new LinkSelectItem(
						workSubject.value,
						workSubject.id ) );
				}

				$event.control.updateValues( items );
			} );
	}
}
