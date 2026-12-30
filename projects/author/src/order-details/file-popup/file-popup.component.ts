import { Component, Input } from '@angular/core';
import { Fileuploader, GlobalEventService, PreventDoubleSubmitEvent } from 'homework-shared';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FilesListModel, FileToCustomerType, OrderDetailsModel, OrderDetailsService, SendMessageModel, TempFileModel, UploadFileModel, UploadFilesModel } from '../../api-service/api-service';
import { FileUploaderStateService } from '../../../../homework-shared/src/lib/file-uploader-state/file-uploader-state-service';
import { FileModel } from '../../../../homework-shared/src/lib/api-service/shared-api-service';
import { UploaderError } from '../../../../homework-shared/src/lib/file-uploader-state/uploader-error.model';
import { MessageViewModel, OrderDetailsClientService } from '../services/order-details.service';
import { SignalrService } from '../services/signalR.service';

class FileTypeModel extends FileModel {
	type : string;
	originalFile : FileModel;
}

@Component( {
	selector : 'file-popup',
	templateUrl : './file-popup.html',
	styleUrls : [
		'../../shared/input.less',
		'./file-popup.component.less'
	],
	standalone : false
} )
export class FilePopupComponent {
	FileToCustomerType = FileToCustomerType; 
	@Input() displayPopup : boolean = true;
	@Input() isChat : boolean;
	orderId : number;
	fileToCustomerList : FilesListModel;
	fileUploader : Fileuploader;
	service : FileUploaderStateService;
	errorMessage : string;
	
	form : FormGroup = new FormGroup( {
		date : new FormControl( '', [Validators.required] ),
		time : new FormControl( '', [Validators.required] ),
		text : new FormControl( '', [Validators.required] )
	} );

	options : { label : string, value : string }[] = [];
	uploadedFiles : FileTypeModel[] = [];
	constructor(
		private apiService : OrderDetailsService,
		private orderDetailsClientService : OrderDetailsClientService,
		private signalrService : SignalrService,
		private eventService : GlobalEventService,
	) {
		this.options = [
			{ label : 'Выполненная работа', value : FileToCustomerType.CompletedWork.toString() },
			{ label : 'Часть работы', value : FileToCustomerType.WorkPart.toString() },
			{ label : 'План', value : FileToCustomerType.Plan.toString() },
			{ label : 'На проверку оригинальности', value : FileToCustomerType.ToOriginalityTest.toString() }
		];
	}

	init( model : OrderDetailsModel ) : void {
		this.orderId = model.id;
		if( model.expertise ) {
			this.options.push( { label : 'Экспертиза', value : FileToCustomerType.Expertise.toString() } );
		}
		if( model.isOriginalityImprovementAvailable ) {
			this.options.push( { label : 'На повышение оригинальности', value : FileToCustomerType.ToOriginalityImprovement.toString() } );
		}
		this.service = this.fileUploader.stateService;
		this.service.subjectUploadedFiles.subscribe( x => {
			const files : FileTypeModel[] = this.uploadedFiles;
			this.uploadedFiles = [];
			for( const uploadedFile of x ) {
				const prevState : FileTypeModel = files.filter( y => y.name === uploadedFile.name )[0];

				const uploadedFileType : FileTypeModel = new FileTypeModel();
				uploadedFileType.name = uploadedFile.name;
				uploadedFileType.tempId = uploadedFile.tempId;
				uploadedFileType.size = uploadedFile.size;
				uploadedFileType.type = prevState?.type ?? '1';
				uploadedFileType.originalFile = uploadedFile;
				this.uploadedFiles.push( uploadedFileType );
			}
		} );
	}

	getErrors( file : FileModel ) : UploaderError[] {
		return this.service.getErrors( file );
	}

	private getFileSize( size : number ) : string {
		return this.service.getFileSize( size );
	}

	removeFile( fileIndex : number ) : void {
		this.service.updateFileIndexToRemove( fileIndex );
	}	

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {

		if( this.isChat )
		{
			const model : SendMessageModel = new SendMessageModel();
			model.tempFiles = [];
			model.orderId = this.orderId;
	
			for( const file of this.uploadedFiles )
			{
				const modelFile : TempFileModel = new TempFileModel();
				modelFile.tempId = file.tempId;
				modelFile.hidden = false;
				modelFile.isDownloadable = true;
				modelFile.type = +file.type;
				
				model.tempFiles.push( modelFile );
			}

			if( model.tempFiles.length == 0 ) {
				this.errorMessage = 'нет файлов для отправки';
				$event.enableSubmit();
				return;
			}

			this.orderDetailsClientService.sendMessage( model ).subscribe( x => {
				$event.enableSubmit();
				if( x.errorMessage ) {
					this.errorMessage = x.errorMessage;
				}
				else
				{
					this.orderDetailsClientService.addMessage( new MessageViewModel( x.value ) );
					this.signalrService.sendMessageInvoke( x.value.id );
					this.eventService.trigger( 'update-order-files' );
					this.closePopup();
				}
			} );
		}
		else {
			const model : UploadFilesModel = new UploadFilesModel();
			model.orderId = this.orderId;
			model.attachedFiles = [];
	
			for( const uploadedFile of this.uploadedFiles ) {
				const file : UploadFileModel = new UploadFileModel();
				file.tempFileId = uploadedFile.tempId;
				if( !file.tempFileId ) {
					this.errorMessage = 'не все файлы загружены';
					$event.enableSubmit();
					return;
				}
				file.type = +uploadedFile.type;
				model.attachedFiles.push( file );
			}
	
			if( model.attachedFiles.length == 0 ) {
				this.errorMessage = 'нет файлов для отправки';
				$event.enableSubmit();
				return;
			}

			this.apiService.saveFiles( model ).subscribe( x => {
				$event.enableSubmit();
	
				for( const fileToCustomer of x.value ) {
					this.fileToCustomerList.files.push( fileToCustomer );
				}
				this.orderDetailsClientService.updateOrderDetails();
				this.closePopup();
			}, error => {
				this.errorMessage = JSON.parse( error.response ).ErrorMessage;
				$event.enableSubmit();
			} );
		}
	}

	onCancel( $event : PreventDoubleSubmitEvent ) : void {
		$event.enableSubmit();
		this.closePopup();
	}

	closePopup() : void {
		this.fileUploader.reset();
		this.displayPopup = false;
	}
}
