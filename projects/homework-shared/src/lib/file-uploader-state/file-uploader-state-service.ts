import { Injectable } from '@angular/core';
import { FileModel } from '../api-service/shared-api-service';
import { BehaviorSubject, ReplaySubject } from 'rxjs';
import { UploaderError } from './uploader-error.model';

@Injectable()
export class FileUploaderStateService {
	subjectUploadedFiles : ReplaySubject<FileModel[]> = new ReplaySubject();
	subjectErrors : BehaviorSubject<UploaderError[]> = new BehaviorSubject( [] );
	subjectFileIndexToRemove : ReplaySubject<number> = new ReplaySubject();
	subjectStateType : ReplaySubject<StateTypeEnum> = new ReplaySubject();

	updateUploadedFiles( files : FileModel[] ) : void {
		this.subjectUploadedFiles.next( files );
	}

	updateFileIndexToRemove( index : number ) : void {
		this.subjectFileIndexToRemove.next( index );
	}

	updateErrors( val : UploaderError[] ) : void {
		this.subjectErrors.next( val );
	}

	getErrors( file : FileModel ) : UploaderError[] {
		return this.subjectErrors.getValue().filter( item => item.file == file );
	}

	removeError( error : UploaderError ) : void {
		const errors : UploaderError[] = this.subjectErrors.getValue();
		errors.splice( errors.indexOf( error ), 1 );

		this.updateErrors( errors );
	}

	pushError( error : UploaderError ) : void {
		const errors : UploaderError[] = this.subjectErrors.getValue();
		errors.push( error );

		this.updateErrors( errors );
	}

	getFileSize( size : number ) : string {
		const sizeKB : number = size / 1024;

		if( sizeKB > 1024 )
		{
			const sizeMB : number = sizeKB / 1024;

			return sizeMB.toFixed( 0 ) + ' MB';
		}

		return sizeKB.toFixed( 0 ) + ' KB';
	}

	updateStateType( type : number ) : void {
		this.subjectStateType.next( type );
	}
}

export enum StateTypeEnum {
	default = 0,
	chat = 1,
	orderinfo = 2
}