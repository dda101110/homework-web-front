import { Component, OnDestroy, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AdjustmentsModel, AdjustmentsService, ApiResponseStatus } from '../../api-service/api-service';
import { Fileuploader, PreventDoubleSubmitEvent, Subscriber } from 'homework-shared';
import { GlobalEventService } from 'homework-shared';
import { AdjustmentsClientService } from '../service/adjustments-client-service';

@Component( {
	selector : 'fourth-step',
	templateUrl : './fourth-step.html',
	styleUrls : [
		'./fourth-step.component.less',
		'../../components/inputstyle/textinput/textinput.less'
	],
	standalone : false
} )
export class FourthStepComponent implements OnDestroy {
	fourthStepForm : FormGroup;
	@ViewChild( 'files' ) files : Fileuploader;

	submitButtonEnabled : boolean = false;
	fileUploadCompletedSubscription : Subscriber;
	lastUploadedFileRemovedSubscription : Subscriber;

	constructor( private service : AdjustmentsClientService,
		private apiService : AdjustmentsService,
		private eventService : GlobalEventService ) {
		this.fourthStepForm = new FormGroup( {
			originalityDescription : new FormControl()
		} );
	}

	ngOnInit() : void {
		this.fileUploadCompletedSubscription = this.eventService.subscribe( 'file-upload-completed', x => {
			if( x[0] !== 'adjustments-fourth-file' )
				return;

			if( this.isSubmitButtonDisabled() )
				return;

			this.enableSubmitButton();
		} );

		this.lastUploadedFileRemovedSubscription = this.eventService.subscribe( 'last-uploaded-file-removed', x => {
			if( String( x ) !== 'adjustments-fourth-file' )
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

	private enableSubmitButton() : void {
		this.submitButtonEnabled = true;
	}

	onTextInput() : void {
		if( this.isSubmitButtonDisabled() )
			this.disableSubmitButton();
		else
			this.enableSubmitButton();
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
		if( !this.fourthStepForm.value[ 'originalityDescription' ] ) {
			this.service.updateError( 'Поле обязательно для заполнения' );
			$event.enableSubmit();
			return;
		}

		if( !this.files.uploadedFiles?.length ) {
			this.service.updateError( 'Приложите отчёты об оригинальности' );
			$event.enableSubmit();
			return;
		}

		this.disableSubmitButton();

		const model : AdjustmentsModel = new AdjustmentsModel();
		model.orderId = this.service.orderId;
		model.text = this.fourthStepForm.value[ 'originalityDescription' ];
		model.originalityAdjustmentsNeeded = true;
		model.files = this.files.uploadedFiles.map( x => x.tempId );

		this.apiService.adjustmentsFormFourth( model ).subscribe( x => {
			this.enableSubmitButton();
			$event.enableSubmit();

			if( x.status == ApiResponseStatus.Ok ) {
				this.forward();
			}
			else {
				this.service.updateError( x.errorMessage ?? 'Ошибка отправки претензии' );
			}
		} );
	}

	private isSubmitButtonDisabled() : boolean {
		return !this.files.uploadedFiles?.length
			|| !this.fourthStepForm.value[ 'originalityDescription' ];
	}
}
