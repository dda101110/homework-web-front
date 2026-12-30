import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AutocompleteService, FirstStepModel, OrderStepsModel, FirstStepPostModel, OrderCreationService } from '../../api-service/api-service';
import { LinkSelectItem, PreventDoubleSubmitEvent, PhoneCountryComponent } from 'homework-shared';
import { Fileuploader } from 'homework-shared';
import { AutocompleteEvent } from '../../../../homework-shared/src/public-api';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';

@Component( {
	selector : 'first-step',
	templateUrl : './first-step.html',
	styleUrls : [ './first-step.less',
		'../../components/inputstyle/textinput/textinput.less'
	],
	standalone : false
} )
export class FirstStepComponent {
	form : FormGroup = new FormGroup( {
		// subject : new FormControl( '', [Validators.required] ),
		// topic : new FormControl( '', [Validators.required] ),
		description : new FormControl(),
		workType : new FormControl(),
		promocode : new FormControl(),
		phone : new FormControl( '' )
	} );
	options : { label : string, value : string }[] = [];
	timeOptions : { label : string, value : string }[] = [];
	workTypeValue : string;
	title : string;
	orderId : number;
	showPromocode : boolean = false;
	errorMessage : string;
	telegramTimeout : NodeJS.Timeout;
	illegalWorkTypeOption : number = -1;
	otherWorkTypeId : number = 55;
	mobileAlertText : string;
	telegramLink : string;
	isDesktop : boolean = false;
	needShowPhoneBlock : boolean = true;
	canEdit : boolean = false;

	@Input() isIosMobileApp : boolean;
	@Output() submitSuccessfull : EventEmitter<boolean> = new EventEmitter();
	@ViewChild( 'files' ) files : Fileuploader;
	@ViewChild( 'subject' ) subjectInput : ElementRef;
	@ViewChild( 'phone' ) phoneComponent : PhoneCountryComponent;

	constructor(
		private apiService : OrderCreationService,
		private autocompleteService : AutocompleteService,
		private nRouter : Router,
		private isDesktopService : IsDesktopService,
		private route : ActivatedRoute ) {
		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );
	}

	init( orderStepsModel : OrderStepsModel ) : void {
		const firstStepModel : FirstStepModel = orderStepsModel.firstStepModel;

		this.needShowPhoneBlock = !orderStepsModel?.authenticatedByTicket;
		this.orderId = firstStepModel.orderId;
		this.title = 'Заполните детали заказа';
		this.options = [];
		this.canEdit = orderStepsModel.canEdit;

		for( const item of firstStepModel.workTypes ) {
			this.options.push( { value : item.id.toString(), label : item.description } );
		}

		if( firstStepModel.workTypeId == 55 && firstStepModel.topic == null ) {
			this.options.push( { value : this.illegalWorkTypeOption.toString(), label : 'Выберите тип работы' } );
			this.workTypeValue = this.illegalWorkTypeOption.toString();
		}
		else {
			this.workTypeValue = firstStepModel.workTypeId.toString();
		}
		
		const promocode : string = this.route.snapshot.queryParamMap.get( 'promocode' );
		
		if( promocode || firstStepModel.promocode )
		{
			this.showPromocode = true;
			this.form.patchValue( { 'promocode' : promocode ?? firstStepModel.promocode } );
		}

		this.form.patchValue(
			{
				'description' : firstStepModel.requirements,
				'workType' : this.workTypeValue
			}
		);

		if( orderStepsModel.canEdit ) {
			this.form.addControl( 'topic', new FormControl( '', [Validators.required] ) );
			this.form.addControl( 'subject', new FormControl( '', [Validators.required] ) );

			this.form.patchValue(
				{
					'subject' : firstStepModel.subject,
					'topic' : firstStepModel.topic,
				}
			);
		}

		for( let i : number = 0; i < 24; i++ ) {
			this.addTime( i, '00' );
			this.addTime( i, '30' );
		}

		this.phoneComponent.inputViewChild.writeValue( firstStepModel.phone );
		this.telegramLink = firstStepModel.telegramLink;

		this.initExamType();

		this.form.get( 'phone' )?.clearValidators();
		this.form.get( 'phone' )?.updateValueAndValidity();
	}

	addTime( hour : number, minutes : string ) : void {
		const time : string = hour + ':' + minutes;

		this.timeOptions.push( {
			label : time,
			value : time
		} );
	}

	updateWorkTypeValue( $event : { event : PointerEvent, value : string } ) : void {
		this.workTypeValue = $event.value;
		this.initExamType();
	}

	initExamType() : void {
		if( this.workTypeValue == '47' )
		{
			this.form.addControl( 'examDate', new FormControl( '', [Validators.required] ) );
			this.form.addControl( 'examTime', new FormControl( this.timeOptions[ 0 ].value, [Validators.required] ) );
		}
		else
		{
			if( this.form.contains( 'examDate' ) )
			{
				this.form.removeControl( 'examDate' );
			}
			if( this.form.contains( 'examTime' ) )
			{
				this.form.removeControl( 'examTime' );
			}
		}
	}

	autoComplete( $event : AutocompleteEvent ) : void {
		this.autocompleteService.getWorkSubjects( $event.term ).subscribe(
			x => {
				const items : LinkSelectItem[] = [];

				for( const workSubject of x.items ) {
					items.push( new LinkSelectItem(
						workSubject.value,
						workSubject.id ) );
				}

				$event.control.updateValues( items );
			} );
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const formValues : any = this.form.getRawValue();

		const model : FirstStepPostModel = new FirstStepPostModel();
		if( this.canEdit )
		{
			model.subject = this.subjectInput.nativeElement.value;
			model.topic = formValues.topic;
			model.requirements = formValues.description;
			model.examDate = formValues.examDate;
			model.examTime = formValues.examTime;
			model.filesTempIds = [];
		
			if( this.showPromocode ) {
				model.promocode = formValues.promocode;
			}

			for( const file of this.files.uploadedFiles ) {
				model.filesTempIds.push( file.tempId );
			}
		}
		model.workTypeId = this.isIosMobileApp
			? this.otherWorkTypeId
			: Number( formValues.workType );
		model.orderId = this.orderId;
		model.phone = formValues.phone;

		if( this.orderId ) {
			this.apiService.updateFirstStep( model ).subscribe( x => {
				$event.enableSubmit();
				if( x.errorMessage ) {
					this.showError( x.errorMessage, null );
					return;
				}
				this.submitSuccessfull.emit();
			} );
		}
		else {
			this.apiService.createOrder( model ).subscribe( x => {
				$event.enableSubmit();
				if( x.errorMessage ) {
					this.showError( x.errorMessage, x.invalidControlName );
					return;
				}
				this.nRouter.navigateByUrl( '/orders/' + x.orderId );
			} );
		}
	}

	showError( errorMessage : string, invalidControlName : string ) : void {
		if( invalidControlName ) {
			this.form.controls[ invalidControlName ].setErrors( { 'incorrect' : true } );
		}
		this.errorMessage = errorMessage;
		setTimeout( () => {
			this.errorMessage = null;
		}, 5000 );
	}

	telegramChanged( $event : PointerEvent ) : void {
		this.showPromocode = !this.showPromocode;
		this.telegramTimeout = this.run( $event, this.showPromocode, this.telegramTimeout );
	}

	run( $event : PointerEvent, value : boolean, timer : NodeJS.Timeout ) : NodeJS.Timeout {
		const container : HTMLElement = ( $event.target as HTMLElement ).closest( '.control-container' );

		if( !value )
			container.classList.add( 'overflow-hidden' );

		if( timer != null ) {
			clearTimeout( timer );
		}

		const timerId : NodeJS.Timeout = setTimeout( () => {
			if( value )
				container.classList.remove( 'overflow-hidden' );
		}, 1000 );

		return timerId;
	}
}
