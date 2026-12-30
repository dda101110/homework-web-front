import { CommonModule } from '@angular/common';
import { Component, NgModule, OnInit } from '@angular/core';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { FileModel } from '../api-service/shared-api-service';
import { FileUploaderStateService, StateTypeEnum } from './file-uploader-state-service';
import { UploaderError } from './uploader-error.model';
import { SvgSharedModule } from '../svg/svg-shared.module';

@Component( {
	selector : 'file-uploader-state',
	templateUrl : './file-uploader-state.html',
	styleUrls : ['./file-uploader-state.component.less'],
	animations : [
		trigger( 'showFileAndErrorRow', [
			state( 'in', style( { height : '*', 'padding-top' : '*', 'padding-bottom' : '*', 'margin-top' : '*', 'margin-bottom' : '*' } ) ),
			transition( '* => void', [
				style( { height : '*', 'padding-top' : '*', 'padding-bottom' : '*', 'margin-top' : '*', 'margin-bottom' : '*' } ),
				animate( '.5s ease', style( { height : '0', 'padding-top' : '0', 'padding-bottom' : '0', 'margin-top' : '0', 'margin-bottom' : '0' } ) )
			] ),
			transition( 'void => *', [
				style( { height : '0', 'padding-top' : '0', 'padding-bottom' : '0', 'margin-top' : '0', 'margin-bottom' : '0' } ),
				animate( '.5s ease', style( { height : '*', 'padding-top' : '*', 'padding-bottom' : '*', 'margin-top' : '*', 'margin-bottom' : '*' } ) )
			] )
		] )
	],
	standalone : false
} )
export class FileUploaderStateComponent implements OnInit {
	public animationInitialized = false;
	uploadedFiles : FileModel[] = [];
	type : StateTypeEnum = 0;

	constructor( private service : FileUploaderStateService ) {
		
	}

	ngOnInit() : void {
		this.service.subjectUploadedFiles.subscribe( x => {
			this.uploadedFiles = x;
		} );

		this.service.subjectStateType.subscribe( x => {
			this.type = x;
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
}
@NgModule( {
	imports : [ CommonModule, SvgSharedModule ],
	exports : [FileUploaderStateComponent],
	declarations : [FileUploaderStateComponent],
	providers : [
		FileUploaderStateService
	]
} )
export class FileUploaderStateModule {
}