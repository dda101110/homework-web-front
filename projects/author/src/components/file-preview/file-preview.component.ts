import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { Component, Input, LOCALE_ID, NgModule } from '@angular/core';
import { OrderDetailsService } from '../../api-service/api-service';
import { FileOperations } from '../../core/services/file-operations';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SvgModule } from '../../svg/svg.module';

@Component( {
	selector : 'app-file-preview',
	templateUrl : './file-preview.component.html',
	styleUrls : ['./file-preview.component.less'],
	standalone : false
} )
export class FilePreviewComponent {
	@Input() displayPopup : boolean = true;
	@Input() currentFileId : number;
	@Input() currentFileName : string;
	pdfUrl : SafeResourceUrl;
	@Input() fileIds : number[] = [];
	@Input() fileNames : string[] = [];
	@Input() loading : boolean = false;

	constructor( private apiService : OrderDetailsService,
		private domSanitizer : DomSanitizer ) {
	}

	getPreviewUrl() : SafeResourceUrl {
		return this.domSanitizer.bypassSecurityTrustResourceUrl( 'api/get-order-file-by-id?isAttachment=false&fileId=' + this.currentFileId );
	}

	isImage( fileName : string ) : boolean {
		return fileName
			&& fileName.match( /\.(jpg|jpeg|png|gif)$/i ) !== null;
	}

	isPdf( fileName : string ) : boolean {
		return fileName
			&& fileName.match( /\.(pdf)$/i ) !== null;
	}

	ngOnInit() : void {
		if( !this.isImage( this.currentFileName ) && !this.isPdf( this.currentFileName ) ) {
			this.download();
			this.displayPopup = false;
			return;
		}
		
		this.pdfUrl = this.getPreviewUrl();

		const correctFileNames : string[] = [];
		const correctFileIds : number[] = [];

		for( let i : number = 0; i < this.fileNames.length; i++ )
		{
			const fileName : string = this.fileNames[ i ];

			if( !this.isImage( fileName ) && !this.isPdf( fileName ) ) {
				continue;
			}

			correctFileNames.push( fileName );
			correctFileIds.push( this.fileIds[ i ] );
		}

		this.fileIds = correctFileIds;
		this.fileNames = correctFileNames;

		this.showLoading();
	}

	download() : void {
		this.apiService.getOrderFile( this.currentFileId ).subscribe(
			FileOperations.download
		);
	}

	previous() : void {
		let currentIndex : number = this.getCurentIndex();
		currentIndex = ( currentIndex - 1 + this.fileIds.length ) % this.fileIds.length;
		this.setFileId( currentIndex );
		this.showLoading();
	}

	next() : void {
		let currentIndex : number = this.getCurentIndex();
		currentIndex = ( currentIndex + 1 ) % this.fileIds.length;
		this.setFileId( currentIndex );
		this.showLoading();
	}

	getCurentIndex() : number {
		return this.fileIds.indexOf( this.currentFileId );
	}

	setFileId( fileIndex : number ) : void {
		this.currentFileId = this.fileIds[ fileIndex ];
		this.currentFileName = this.fileNames[ fileIndex ];
		this.pdfUrl = this.getPreviewUrl();
	}

	showLoading() : void {
		this.loading = true;
		setTimeout( () => {
			this.loading = false;
		}, 350 );
	}

	close( $event : MouseEvent ) : void {
		if( $event.target != $event.currentTarget ) {
			return;
		}

		this.displayPopup = false;
	}
}
@NgModule( {
	imports : [
		CommonModule, SvgModule
	],
	exports : [FilePreviewComponent],
	declarations : [FilePreviewComponent],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		OrderDetailsService
	]
} )

export class FilePreviewModule {
}
