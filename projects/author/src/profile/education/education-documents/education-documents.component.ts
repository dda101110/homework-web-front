import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { AuthorEducationDocumentsRootModel, ProfileEducationService } from '../../../api-service/api-service';
import { Fileuploader, GlobalEventService, Subscriber } from 'homework-shared';

@Component( {
	selector : 'app-education-documents',
	templateUrl : './education-documents.component.html',
	styleUrls : [
		'./education-documents.component.less'
	],
	standalone : false
} )
export class EducationDocumentsComponent implements OnInit, OnDestroy {

	@ViewChild( 'files' ) files : Fileuploader;

	sendFileForm : FormGroup = new FormGroup( {
	} );
	model : AuthorEducationDocumentsRootModel = new AuthorEducationDocumentsRootModel();
	fileUploadCompletedSubscription : Subscriber;
	fileDeletedSubscription : Subscriber;

	constructor( private apiService : ProfileEducationService,
		private eventService : GlobalEventService,
	) {
		this.fileUploadCompletedSubscription = this.eventService.subscribe( 'education-documents-uploaded', () => {
			this.getDocuments();
		} );

		this.fileDeletedSubscription = this.eventService.subscribe( 'education-documents-deleted', x => {
			this.deleteFile( +x );
		} );
		
	}

	ngOnInit() : void {
		this.getDocuments();
	}

	getDocuments() : void {
		this.apiService.getEducationDocuments().subscribe( x => {
			this.model = x.value;
		} );
	}

	deleteFile( id : number ) : void {
		this.apiService.removeAuthorEducationDocuments( id ).subscribe( () => {
			this.model.educationDocuments = this.model.educationDocuments.filter( x => x.id != id );
		} );
	}

	convertStatusToString( status : number ) : string {
		switch( status ) {
			case 0 :
				return 'scaning';
			case 1 :
				return 'approved';
			case 2 :
				return 'declined';
		}
	}

	convertStatusToRuString( status : number ) : string {
		switch( status ) {
			case 0 :
				return 'Проверяется';
			case 1 :
				return 'Одобрен';
			case 2 :
				return 'Отклонён';
		}
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.fileUploadCompletedSubscription );
		this.eventService.unsubscribe( this.fileDeletedSubscription );
	}
}
