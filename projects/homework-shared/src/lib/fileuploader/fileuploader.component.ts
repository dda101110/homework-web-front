import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, NgModule, OnInit, Output, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { FileModel, FilesService } from '../api-service/shared-api-service';
import { GlobalEventService } from '../core/services/global-event.service';
import { FileUploaderStateModule } from '../file-uploader-state/file-uploader-state.component';
import { FileUploaderStateService } from '../file-uploader-state/file-uploader-state-service';
import { UploaderError } from '../file-uploader-state/uploader-error.model';
import { SvgSharedModule } from '../svg/svg-shared.module';

@Component( {
	selector : 'fileuploader',
	templateUrl : './fileuploader.html',
	styleUrls : ['./fileuploader.less'],
	providers : [FileUploaderStateService],
	standalone : false
} )

export class Fileuploader implements OnInit {
	@Input() multiple = false;
	@Input() parentFormGroup : UntypedFormGroup;
	@Input() nameTemplate = 'tempFiles';
	@Input() maxFileSize = 1024 * 1024 * 10;
	@Input() allowedTypes = 'doc,docx,pdf,png,jpg,jpeg,xls,xlsx,zip,rar,7z,pptx,ppt,pptm';
	@Input() title = '';
	@Input() subTitle = '';
	@Input() inputId = '';
	@Input() styleClass = '';
	@Input() disabled : boolean = false;
	@Input() hideButton : boolean = false;

	@Input() stateType : number = 0;

	@ViewChild( 'attachments' ) attachments : ElementRef;

	uploadedFiles : FileModel[] = [];
	private nextFormControlIndex = 0;
	private allowedTypesArray : string[] = [];
	@Output() fileRemoved : EventEmitter<string> = new EventEmitter();

	constructor( private filesService : FilesService,
		public stateService : FileUploaderStateService,
		private eventService : GlobalEventService ) {
	}

	ngOnInit() : void {
		if( !this.allowedTypes )
			return;

		this.allowedTypesArray = this.allowedTypes.toLowerCase().split( ',' );

		this.stateService.updateStateType( this.stateType );

		this.stateService.subjectUploadedFiles.subscribe( x => {
			this.uploadedFiles = x;
		} );

		this.stateService.subjectFileIndexToRemove.subscribe( x => {
			if( x < 0 )
				return;

			this.removeFile( x );
		} );
	}

	onFileChange( event : Event ) : void {
		this.uploadFiles( ( event.target as HTMLInputElement ).files || ( event.srcElement as HTMLInputElement ).files );
	}

	uploadFiles( files : FileList ) : void {
		for( const file of files as unknown as File[] )
		{
			const currentFile : FileModel = new FileModel();
			currentFile.name = file.name;
			currentFile.size = file.size;

			if( file.size > this.maxFileSize )
			{
				this.addError( `Файл "${ file.name }" слишком большой. Максимальный размер файла: ${ this.stateService.getFileSize( this.maxFileSize ) }`, currentFile );
				continue;
			}

			if( this.allowedTypesArray.length &&
				this.allowedTypesArray.indexOf( file.name.toLowerCase().split( '.' ).pop() ) < 0 ) {
				this.addError(
					`Файл ${file.name} имеет недопустимый формат. Разрешено загружать файлы следующих типов: ${this.allowedTypesArray.join( ', ' )}`, currentFile );
				continue;
			}

			const reader : FileReader = new FileReader();
			reader.onloadend = () => {
				const data : string | ArrayBuffer = reader.result;
				currentFile.data = data.toString().replace( 'data:', '' ).replace( /^.+,/, '' );

				this.addUploadedFile( currentFile );

				this.filesService.uploadFile( currentFile )
					.subscribe( x => {
						currentFile.tempId = x.tempId;
						this.updateTempId( currentFile, x.tempId );
						if( this.parentFormGroup ) {
							this.parentFormGroup.addControl( this.getFormControlName(), new UntypedFormControl( x.tempId ) );
						}

						this.eventService.trigger( 'file-upload-completed', [ this.inputId, currentFile.tempId ] );
					} );
			};
			reader.readAsDataURL( file );
		}
		this.eventService.trigger( 'file-begin-upload', [this.inputId] );
	}

	getErrors( file : FileModel ) : UploaderError[] {
		return this.stateService.subjectErrors.getValue().filter( item => item.file == file );
	}

	private getFormControlName( index ?: number ) : string {
		const indexVal : number = index == undefined ? this.getIndex() : index;
		return this.multiple ? this.nameTemplate + '[' + indexVal + ']' : this.nameTemplate;
	}

	private getIndex() : number {
		return this.nextFormControlIndex++;
	}

	removeFile( fileIndex : number ) : void {
		const errors : UploaderError[] = this.getErrors( this.uploadedFiles[ fileIndex ] );
		if( errors.length > 0 ) {
			errors.forEach( ( error ) => {
				this.stateService.removeError( error );
			} );
			this.removeUploadedFile( fileIndex );
			return;
		}

		const isLastFileRemoved : boolean = this.uploadedFiles.length === 1;
		this.removeUploadedFile( fileIndex );
		this.parentFormGroup.removeControl( this.getFormControlName( fileIndex ) );
		this.nextFormControlIndex--;

		if( isLastFileRemoved )
		{
			this.eventService.trigger( 'last-uploaded-file-removed', this.inputId );
			return;
		}
	}

	reset() : void {
		this.updateUploadedFiles( [] );
		this.stateService.updateErrors( [] );
		this.nextFormControlIndex = 0;
		this.attachments.nativeElement.value = '';

		let controlNameIndex : number = 0;

		while( this.parentFormGroup.contains( this.getFormControlName( controlNameIndex ) ) ) {
			this.parentFormGroup.removeControl( this.getFormControlName( controlNameIndex++ ) );
		}
	}

	private addError( errorMessage : string, file : FileModel ) : void {
		this.addUploadedFile( file );
		const error : UploaderError = new UploaderError( errorMessage, file );
		this.stateService.pushError( error );
		setTimeout( () => {
			this.stateService.removeError( error );
			this.updateUploadedFiles( this.uploadedFiles.filter( obj => { return obj !== file; } ) );
		}, 5000 );
	}

	private updateUploadedFiles( files : FileModel[] ) : void {
		this.uploadedFiles = files;
		this.stateService.updateUploadedFiles( this.uploadedFiles );
		this.attachments.nativeElement.value = '';
	}

	private addUploadedFile( file : FileModel ) : void {
		this.uploadedFiles.push( file );
		this.stateService.updateUploadedFiles( this.uploadedFiles );
	}

	private updateTempId( file : FileModel, tempId : string ) : void {
		this.uploadedFiles[this.uploadedFiles.indexOf( file )].tempId = tempId;
		this.stateService.updateUploadedFiles( this.uploadedFiles );
	}

	private removeUploadedFile( index : number ) : void {
		this.fileRemoved.emit( this.uploadedFiles[ index ].tempId );
		this.uploadedFiles.splice( index, 1 );
		this.stateService.updateUploadedFiles( this.uploadedFiles );
	}
}

@NgModule( {
	imports : [ SvgSharedModule, CommonModule, FileUploaderStateModule ],
	exports : [Fileuploader],
	declarations : [Fileuploader]
} )

export class FileuploaderModule {
}
