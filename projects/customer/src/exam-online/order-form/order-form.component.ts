import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AutocompleteService, ExamOnlineService, HelpFormModel } from '../../api-service/api-service';
import { Fileuploader, LinkSelectItem } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { AutocompleteEvent, PreventDoubleSubmitEvent } from '../../../../homework-shared/src/public-api';

@Component( {
	selector : 'order-form',
	templateUrl : './order-form.html',
	styleUrls : [ './order-form.component.less',
		'../../components/inputstyle/textinput/textinput.less',
		'../../components/button/button.component.less' ],
	standalone : false
} )
export class OrderFormComponent implements OnInit {

	form : FormGroup = new FormGroup( {
		subject : new FormControl( '', [Validators.required] ),
		examDate : new FormControl( '', [Validators.required] ),
		examTime : new FormControl( '', [Validators.required] ),
		topic : new FormControl( '', [Validators.required] )
	} );

	timeOptions : { label : string, value : string }[] = [];
	workTypeValue;
	errorMessage : string = null;
	
	@ViewChild( 'files' ) files : Fileuploader;
	@ViewChild( 'subject' ) subjectInput : ElementRef;

	constructor( private apiService : ExamOnlineService,
		private autocompleteService : AutocompleteService,
		private router : Router,
		protected filter : FilterVisibilityService ) {
	}

	ngOnInit() : void {
		for( let i : number = 9; i < 24; i++ ) {
			this.addTime( i, '00' );
			this.addTime( i, '30' );
		}
		this.form.patchValue(
			{
				examTime : this.timeOptions[ 0 ].value
			}
		);
	}

	addTime( hour : number, minutes : string ) : void {
		const time : string = hour + ':' + minutes;

		this.timeOptions.push( {
			label : time,
			value : time
		} );
	}

	autoComplete( $event : AutocompleteEvent ) : void {
		this.autocompleteService.getWorkSubjects( $event.term ).subscribe(
			model => {
				const items : LinkSelectItem[] = [];

				for( const item of model.items )
				{
					items.push( item as LinkSelectItem );
				}

				$event.control.updateValues( items );
			} );
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		this.form.patchValue(
			{
				subject : this.subjectInput.nativeElement.value
			}
		);

		const formValues : HelpFormModel = this.form.getRawValue();

		const filesTempIds : string[] = [];

		for( const file of this.files.uploadedFiles ) {
			filesTempIds.push( file.tempId );
		}

		formValues.filesTempIds = filesTempIds;
		
		this.apiService.orderForm( formValues ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.showError( x.errorMessage );
				return;
			}

			this.router.navigateByUrl( '/orders/' + x.newOrderId );
		} );
	}

	showError( errorMessage : string ) : void {
		this.errorMessage = errorMessage;
		setTimeout( () => {
			this.errorMessage = null;
		}, 5000 );
	}
}
