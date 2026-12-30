import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AdjustmentsModel, AdjustmentsService, ApiResponseStatus } from '../../api-service/api-service';
import { Fileuploader, PreventDoubleSubmitEvent, Subscriber } from 'homework-shared';
import { GlobalEventService } from 'homework-shared';
import { AdjustmentsClientService } from '../service/adjustments-client-service';

@Component( {
	selector : 'fifth-step',
	templateUrl : './fifth-step.html',
	styleUrls : [ './fifth-step.component.less',
		'../../components/inputstyle/textinput/textinput.less' ],
	standalone : false
} )
export class FifthStepComponent implements OnDestroy {
	fifthStepForm : FormGroup;
	@ViewChild( 'files' ) files : Fileuploader;

	@ViewChild( 'text', { static : true } ) textInput : ElementRef;

	submitButtonEnabled : boolean = false;
	fileUploadCompletedSubscription : Subscriber;
	lastUploadedFileRemovedSubscription : Subscriber;

	constructor( private service : AdjustmentsClientService,
		private apiService : AdjustmentsService,
		private eventService : GlobalEventService ) {
		this.fifthStepForm = new FormGroup( {
			adjustmentDescription : new FormControl()
		} );
	}

	ngOnInit() : void {
		this.fileUploadCompletedSubscription = this.eventService.subscribe( 'file-upload-completed', x => {
			if( x[0] !== 'adjustments-fifth-file' )
				return;

			if( this.isSubmitButtonDisabled() )
				return;

			this.enableSubmitButton();
		} );

		this.lastUploadedFileRemovedSubscription = this.eventService.subscribe( 'last-uploaded-file-removed', x => {
			if( String( x ) !== 'adjustments-fifth-file' )
				return;

			if( !this.isSubmitButtonDisabled() )
				return;

			this.disableSubmitButton();
		} );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.fileUploadCompletedSubscription );
		this.eventService.unsubscribe( this.lastUploadedFileRemovedSubscription );
	}

	onTextInput() : void {
		if( this.isSubmitButtonDisabled() )
			this.disableSubmitButton();
		else
			this.enableSubmitButton();
	}

	private isSubmitButtonDisabled() : boolean {
		return this.textInput.nativeElement.value.length == 0;
	}

	private enableSubmitButton() : void {
		this.submitButtonEnabled = true;
	}

	private disableSubmitButton() : void {
		this.submitButtonEnabled = false;
	}

	forward() : void {
		this.service.changeStep( 6 );
	}

	back() : void {
		this.service.changeStep( 3 );
	}

	submit( $event : PreventDoubleSubmitEvent ) : void {
		if( !this.fifthStepForm.value['adjustmentDescription'] ) {
			this.service.updateError( 'Поле обязательно для заполнения' );
			$event.enableSubmit();
			return;
		}

		this.disableSubmitButton();

		const model : AdjustmentsModel = new AdjustmentsModel();
		model.orderId = this.service.orderId;
		model.originalityAdjustmentsNeeded = false;
		model.text = this.fifthStepForm.value['adjustmentDescription'];
		model.files = ( this.files.uploadedFiles ?? [] ).map( x => x.tempId );

		this.apiService.adjustmentsFormFifth( model ).subscribe( x => {
			$event.enableSubmit();
			this.enableSubmitButton();

			if( x.status == ApiResponseStatus.Ok )
			{
				this.forward();
			}
			else
			{
				this.service.updateError( x.errorMessage ?? 'Ошибка отправки претензии' );
			}
		} );
	}
}
