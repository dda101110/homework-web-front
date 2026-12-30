import { Component, ComponentRef, ElementRef, ViewChild, ViewContainerRef } from '@angular/core';
import { OrderDetailsClientService } from '../services/order-details.service';
import { ApiResponseStatus, AuctionCardModel, FileModel2, FileState, OrderDetailsModel, OrderDetailsService, ReportsService } from '../../api-service/api-service';
import { FileOperations } from '../../core/services/file-operations';
import { Fileuploader, GlobalEventService, PreventDoubleSubmitEvent, Subscriber } from 'homework-shared';
import { FormControl, FormGroup } from '@angular/forms';
import { FileUploaderStateService } from '../../../../homework-shared/src/lib/file-uploader-state/file-uploader-state-service';
import { FilePopupComponent } from '../file-popup/file-popup.component';
import { SetTypePopupComponent } from '../set-type-popup/set-type-popup.component';
import { AllDownloadedPopupComponent } from '../all-downloaded-popup/all-downloaded-popup';
import { FilePreviewComponent } from '../../components/file-preview/file-preview.component';

@Component( {
	selector : 'app-order-content',
	templateUrl : './order-content.component.html',
	styleUrls : ['./order-content.component.less'],
	providers : [FileUploaderStateService],
	standalone : false
} )
export class OrderContentComponent {
	showChat : boolean = false;
	model : OrderDetailsModel;
	sendFileForm : FormGroup = new FormGroup( {
		files : new FormControl()
	} );
	@ViewChild( 'files' ) files : Fileuploader;
	@ViewChild( 'popupContainer', { read : ViewContainerRef } ) popupContainer;
	@ViewChild( 'sendFiles' ) sendFiles : ElementRef<HTMLElement>;
	openFilesSubscription : Subscriber;
	beginFileUploadSubscription : Subscriber;
	uploadAnyFiles : boolean = false;
	updateOrderFilesSubscription : Subscriber;

	relatedOrders : AuctionCardModel[] = [];

	constructor( private clientService : OrderDetailsClientService,
		private apiService : OrderDetailsService,
		private apiReportService : ReportsService,
		private fileService : FileUploaderStateService,
		private eventService : GlobalEventService ) {
		this.clientService.subjectRelatedOrders.subscribe( x => {
			this.showRelated( x );
		} );

		this.clientService.subjectOrderModel.subscribe( x => {
			this.model = x;
			this.uploadAnyFiles = this.model.filesFromAuthor.files.length > 0;

			this.clientService.updateRelatedOrders();
		} );

		this.beginFileUploadSubscription = this.eventService.subscribe( 'file-begin-upload', x => {
			if( x[ 0 ] !== 'order-info-file-uploader' )
				return;

			this.openFilePopup();
		} );

		this.openFilesSubscription = this.eventService.subscribe( 'open-send-files-popup', () => {
			this.sendFiles.nativeElement.click();
		} );

		this.updateOrderFilesSubscription = this.eventService.subscribe( 'update-order-files', () => {
			this.clientService.updateFilesToCustomer();
			this.clientService.updateOrderDetails();
		} );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.openFilesSubscription );
		this.eventService.unsubscribe( this.beginFileUploadSubscription );
		this.eventService.unsubscribe( this.updateOrderFilesSubscription );
	}

	getFileStatus( file : FileModel2 ) : string {
		switch( file.fileState ) {
			case FileState.Testing: return 'testing'; 
			case FileState.Fail: return 'fail'; 
			case FileState.Pass: return 'passed'; 
		}
		return '';
	}

	downloadAll( $event : PreventDoubleSubmitEvent ) : void {
		this.popupContainer.clear();

		const downloadPopupRef : ComponentRef<AllDownloadedPopupComponent> = this.popupContainer.createComponent( AllDownloadedPopupComponent );
		downloadPopupRef.instance.displayPopup = true;

		this.apiService.downloadAll( this.model.id ).subscribe( x => {
			$event.enableSubmit();

			if( downloadPopupRef.instance.displayPopup ) {
				downloadPopupRef.instance.displayPopup = false;
				FileOperations.download( x );
			}
		}
		);
	}

	downloadReport( fileId  : number ) : void {
		this.apiReportService.getManualReport( fileId ).subscribe(
			FileOperations.download
		);
	}

	openFilePopup() : void {
		this.popupContainer.clear();

		const filePopupRef : ComponentRef<FilePopupComponent> = this.popupContainer.createComponent( FilePopupComponent );
		filePopupRef.instance.displayPopup = true;
		filePopupRef.instance.fileUploader = this.files;
		filePopupRef.instance.init( this.model );
		filePopupRef.instance.fileToCustomerList = this.model.filesFromAuthor;
		filePopupRef.instance.isChat = false;
	}

	openAcceptCheck( file : FileModel2 ) : void {
		this.popupContainer.clear();

		const typePopupRef : ComponentRef<SetTypePopupComponent> = this.popupContainer.createComponent( SetTypePopupComponent );
		typePopupRef.instance.displayPopup = true;
		typePopupRef.instance.model.fileToCustomerId = file.id;
		typePopupRef.instance.file = file;
	}

	showPreview( file : FileModel2, fromAuthor : boolean ) : void {
		this.popupContainer.clear();

		const filePreviewPopup : ComponentRef<FilePreviewComponent> = this.popupContainer.createComponent( FilePreviewComponent );
		filePreviewPopup.instance.displayPopup = true;
		filePreviewPopup.instance.currentFileId = file.id;
		filePreviewPopup.instance.currentFileName = file.fileName;

		const fileIds : number[] = [];
		const fileNames : string[] = [];

		for( const orderFile of fromAuthor ? this.model.filesFromAuthor.files : this.model.filesToAuthor.files ) {
			fileIds.push( orderFile.id );
			fileNames.push( orderFile.fileName );
		}

		filePreviewPopup.instance.fileIds = fileIds;
		filePreviewPopup.instance.fileNames = fileNames;
	}

	declineTestedFile( file : FileModel2 ) : void {
		this.apiService.declineTestedFile( file.id ).subscribe( x => {
			if( x.status != ApiResponseStatus.Ok ) {
				return;
			}
			
			file.showAcceptPlagiarismCheck = false;
		} );
	}

	showRelated( orders : AuctionCardModel[] ) : void {
		if( orders.length === 0 )
			return;

		this.relatedOrders = orders;
	}

	scrollToRelated() : void {
		window.scrollTo( 0, document.body.scrollHeight );
	}

	nextRelated() : void {
		this.relatedOrders.push( this.relatedOrders.shift() );
	}

	prevRelated() : void {
		this.relatedOrders.unshift( this.relatedOrders.pop() );
	}
}
