import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AutocompleteEvent, LinkSelectItem, PreventDoubleSubmitEvent } from 'homework-shared';
import { ApiResponseStatus, AutocompleteService, EditOrderModel } from '../../api-service/api-service';
import { DateExt } from '../../infrastructure/DateExt';
import { EditOrderFieldEnum } from '../models/editorderfield.enum';
import { OrderDetailsClientService } from '../services/order-details.service';

@Component( {
	selector : 'edit-order-popup',
	templateUrl : './edit-order-popup.html',
	styleUrls : [
		'./edit-order-popup.component.less',
		'../../components/inputstyle/textinput/textinput.less'
	],
	standalone : false
} )
export class EditOrderPopupComponent implements OnInit {
	@Input() displayPopup : boolean = false;
	@Input() model : EditOrderModel = new EditOrderModel();
	@Input() field : number = 1;

	minDate : Date;

	promocodeModel : string;
	promocodeTypeId : number = Number( EditOrderFieldEnum.Promocode );

	headerTitle : string = '';
	subTitle : string = '';
	isSubtitleRequired : boolean = false;

	editOrderForm : FormGroup = new FormGroup( {
		topic : new FormControl( '', [Validators.required] ),
		date : new FormControl( new Date(), [Validators.required] ),
		plagiarismCheckType : new FormControl(),
		requiredOriginality : new FormControl( '', [Validators.required] ),
		requirements : new FormControl( '', [Validators.required] ),
		promocode : new FormControl( '', [Validators.required] ),
		subject : new FormControl( '', [Validators.required] )
	} );

	errorMessage : string;

	@ViewChild( 'subject' ) subjectInput : ElementRef;

	constructor( private service : OrderDetailsClientService,
		private autocompleteService : AutocompleteService ) {
	}

	ngOnInit() : void {
		this.initForm();
	}

	initForm() : void {
		switch( this.field )
		{
			case Number( EditOrderFieldEnum.Topic ):
				this.headerTitle = 'Изменить тему работы';
				this.subTitle = 'Укажите тему или название работы:';
				this.isSubtitleRequired = true;
				this.editOrderForm.patchValue( { 'topic' : this.model.topic } );
				break;
			case Number( EditOrderFieldEnum.Date ): {
				this.headerTitle = 'Изменить срок выполнения';
				this.subTitle = 'Укажите максимальный срок выполнения:';
				this.editOrderForm.controls.date.setValue( this.model.date );
				const tomorrow : Date = new Date();
				tomorrow.setDate( new Date().getDate() + 1 );
				this.minDate = tomorrow;
				break;
			}
			case Number( EditOrderFieldEnum.Requirements ):
				this.headerTitle = 'Изменить описание задачи';
				this.subTitle = 'Расскажите что необходимо выполнить:';
				this.editOrderForm.patchValue( { 'requirements' : this.model.requirements } );				
				break;
			case Number( EditOrderFieldEnum.Promocode ):
				this.headerTitle = 'Изменить промокод';
				this.subTitle = 'Укажите ваш промокод:';
				this.editOrderForm.patchValue( { 'promocode' : this.promocodeModel } );
				break;
			case Number( EditOrderFieldEnum.Subject ):
				this.headerTitle = 'Изменить предмет';
				this.subTitle = 'Укажите предмет или специальность:';
				this.isSubtitleRequired = true;
				this.editOrderForm.patchValue( { 'subject' : this.model.subject } );
				break;
		}
	}

	submit( $event : PreventDoubleSubmitEvent ) : void {
		this.errorMessage = null;

		this.editOrderForm.disable();

		const form : EditOrderModel = new EditOrderModel();

		switch( this.field )
		{
			case Number( EditOrderFieldEnum.Topic ):
				form.topic = this.editOrderForm.value['topic'];
				break;
			case Number( EditOrderFieldEnum.Date ): {
				const date : DateExt = new DateExt( this.editOrderForm.value['date'] );
				form.date = date.CalcTimeZoneOffset();
				break;
			}
			case Number( EditOrderFieldEnum.Requirements ):
				form.requirements = this.editOrderForm.value['requirements'];
				break;
			case Number( EditOrderFieldEnum.Subject ):
				form.subject = this.subjectInput.nativeElement.value;
				break;
		}		

		if( this.field == Number( EditOrderFieldEnum.Promocode ) )
		{
			this.service.submitPromocode( this.editOrderForm.value[ 'promocode' ] ).subscribe( x => {
				$event.enableSubmit();
				if( x.status == ApiResponseStatus.Ok )
				{
					this.displayPopup = false;
					this.service.subjectOrderId.subscribe( y => {
						this.service.queryPaymentInfo( y );
					} );
				}
				else
				{
					this.errorMessage = x.errorMessage;
					this.editOrderForm.enable();
				}
			} );
		}
		else
		{
			this.service.submitOrderInfo( form ).subscribe( x => {
				$event.enableSubmit();
				if( x.status == ApiResponseStatus.Ok )
				{
					this.displayPopup = false;
					this.service.subjectOrderId.subscribe( y => {
						this.service.QueryOrderDetails( y );
					} );
				}
				else
				{
					this.editOrderForm.enable();

					this.errorMessage = x.errorMessage;

					setTimeout( () => {
						this.errorMessage = null;
					}, 5000 );
				}
			} );
		}
	}

	autoComplete( $event : AutocompleteEvent ) : void {
		this.autocompleteService.getWorkSubjects( $event.term ).subscribe(
			x => {
				const items : LinkSelectItem[] = [];
				for( const workSubject of x.items )
				{
					items.push( new LinkSelectItem(
						workSubject.value,
						workSubject.id ) );
				}

				$event.control.updateValues( items );
			} );
	}
}
