import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AutocompleteEvent, LinkSelectItem, PreventDoubleSubmitEvent } from 'homework-shared';
import { ApiResponseStatus, AutocompleteService, PersonalDataStepModel, RegistrationService } from 'projects/author/src/api-service/api-service';
import { AuthService } from '../../../core/services/auth.service';

@Component( {
	selector : 'app-person-step',
	templateUrl : './person-step.component.html',
	styleUrls : [
		'../../../shared/input.less',
		'./person-step.component.less'
	],
	standalone : false
} )
export class PersonStepComponent {

	@ViewChild( 'city' ) cityInput : ElementRef;
	@ViewChild( 'birthDate' ) birthDateInput : ElementRef;

	form : FormGroup = new FormGroup( {
		firstName : new FormControl( '', [
			Validators.required,
			Validators.pattern( '^[А-Яа-яЁё\\-\\,\\s]+$' ),
		] ), 
		lastName : new FormControl( '', [
			Validators.required,
			Validators.pattern( '^[А-Яа-яЁё\\-\\,\\s]+$' ),
		] ), 
		middleName : new FormControl( '', [
			Validators.pattern( '^[А-Яа-яЁё\\-\\,\\s]+$' ),
		] ), 
		birthDate : new FormControl( '', [this.lessThanToday] ),
		phone : new FormControl( '', [Validators.required] ),
		smscode : new FormControl( '', [Validators.required] ),
		cityName : new FormControl( '', [Validators.required] )
	} );

	errorMessage : string = null;
	sentSms : boolean = false;
	isRussianPhone : boolean = false;
	validCode : boolean = false;
	sent : boolean = false;
	showSendError : boolean = false;
	today : string;

	constructor( private autocompleteService : AutocompleteService,
		private apiService : RegistrationService,
		private router : Router,
		private authService : AuthService
	) {
		this.today = new Date().toISOString().split( 'T' )[ 0 ];

		this.authService.isLogged.subscribe( x => {
			if( !x )
			{
				this.router.navigateByUrl( 'registration' );
			}
		} );
	}

	autoCompleteCity( $event : AutocompleteEvent ) : void {
		this.autocompleteService.cities( $event.term ).subscribe(
			x => {
				const items : LinkSelectItem[] = [];

				for( const workSubject of x.value.items ) {
					items.push( new LinkSelectItem(
						workSubject.value,
						workSubject.id ) );
				}

				$event.control.updateValues( items );
			} );
	}

	lessThanToday( control : FormControl ) : ValidationErrors | null {
		const today : Date = new Date();

		if( new Date( control.value ) > today )
			return { 'LessThanToday' : true };

		return null;
	}

	sendCode() : void {
		this.apiService.sendCode( this.form.controls.phone.value ).subscribe( x => {
			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
				return;
			}
			this.isRussianPhone = x.value;
			this.sentSms = true;
			this.showSendError = false;
		} );
	}

	checkSms() : void {
		this.apiService.checkCode( this.form.controls.smscode.value ).subscribe( x => {
			this.sent = true;
			this.validCode = x.status == ApiResponseStatus.Ok;
			if( this.validCode ) {
				this.form.controls.phone.disable();
			}
		} );
	}

	cancelSms() : void {
		this.sentSms = false;
		this.sent = false;
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		this.form.patchValue(
			{
				cityName : this.cityInput.nativeElement.value
			}
		);
		
		if( this.birthDateInput.nativeElement.validationMessage != '' )
		{
			this.errorMessage = 'Введите верную дату, дата содержит некорректное значение';
			return;
		}

		if( !this.form.valid ) {
			this.form.markAllAsTouched();
			return;
		}

		const formValues : PersonalDataStepModel = this.form.getRawValue();
		
		this.apiService.register( formValues ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
			}
			else {
				this.authService.clear();
				this.router.navigateByUrl( '/' );
			}
		} );
	}
}
