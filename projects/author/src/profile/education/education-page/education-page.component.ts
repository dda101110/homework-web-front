import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AutocompleteEvent, Fileuploader, GlobalEventService, LinkSelectItem, PreventDoubleSubmitEvent, Subscriber } from 'homework-shared';
import { AddAuthorEducationModel, ApiResponseStatus, AuthorEducationsRootModel, AutocompleteService, CourseNumber, EducationLevel, ProfileEducationService } from '../../../api-service/api-service';

@Component( {
	selector : 'app-education-page',
	templateUrl : './education-page.component.html',
	styleUrls : [
		'../../../shared/input.less',
		'./education-page.component.less'
	],
	standalone : false
} )
export class EducationPageComponent {
	@ViewChild( 'files' ) files : Fileuploader;
	@ViewChild( 'university' ) universityInput : ElementRef;
	@Input() implemented : boolean = false;

	fileUploadCompletedSubscription : Subscriber;
	isShowForm : boolean = false;

	form : FormGroup = new FormGroup( {
		universityName : new FormControl( '', Validators.required ),
		courseNumber : new FormControl(),
		level : new FormControl()
	} );

	model : AuthorEducationsRootModel = new AuthorEducationsRootModel();

	levelOptions : { label : string, value : string }[] = [];
	courseNumberOptions : { label : string, value : string }[] = [];
	levelValueString : string;
	levelValue : EducationLevel;
	EducationLevel = EducationLevel;
	CourseNumber = CourseNumber;

	fileTempArray : number[] = [];
	fileIdCash = {};
	errorMessage : string = null;

	constructor( private apiService : ProfileEducationService,
		private autocompleteService : AutocompleteService,
		private eventService : GlobalEventService,
	) {

	}

	ngOnInit() : void {
		this.getEducations();

		this.levelOptions = [
			{ label : 'Студент', value : '1' },
			{ label : 'Бакалавр / Специалист / Магистр', value : '2' },
			{ label : 'Аспирант / Соискатель', value : '3' },
			{ label : 'Кандидат наук / Доцент', value : '4' },
			{ label : 'Доктор наук / Профессор', value : '5' },
		];

		this.courseNumberOptions = [
			{ label : 'I', value : '1' },
			{ label : 'II', value : '2' },
			{ label : 'III', value : '3' },
			{ label : 'IV', value : '4' },
			{ label : 'V', value : '5' },
			{ label : 'VI', value : '6' },
			{ label : 'VII', value : '7' },
			{ label : 'Не выбрано', value : '9' }
		];

		this.changeEducationLevel( EducationLevel.Bachelor );
	}

	ngAfterViewInit() : void {
		this.uploadFile();
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.fileUploadCompletedSubscription );
	}

	getEducations() : void {
		this.apiService.getEducation().subscribe( x => {
			this.model = x.value;
			if( this.model.educations?.length == 0 ) {
				this.isShowForm = true;
			}
		} );
	}

	uploadFile() : void {
		this.fileUploadCompletedSubscription = this.eventService.subscribe( 'file-upload-completed', x => {
			if( x[0] !== 'education-info-file-uploader' )
				return;

			const fileTempId : string = x[ 1 ];

			this.apiService.addAuthorEducationDocuments( fileTempId ).subscribe( y => {
				if( y.status != ApiResponseStatus.Ok )
					return;

				this.fileIdCash[ fileTempId ] = y.value;
				
				this.eventService.trigger( 'education-documents-uploaded' );
			} );
		} );
	}

	fileRemoved( fileTempId : string ) : void {
		if( Object.prototype.hasOwnProperty.call( this.fileIdCash, fileTempId )
			&& this.fileIdCash[ fileTempId ] != null ) {
			this.eventService.trigger( 'education-documents-deleted', this.fileIdCash[ fileTempId ] );
		}
	}

	getLevelStr( num : number ) : string {
		return this.levelOptions.find( x => x.value == num.toString() )?.label;
	}

	getCourseStr( num : number ) : string {
		return this.courseNumberOptions.find( x => x.value == num.toString() )?.label;
	}

	autoComplete( $event : AutocompleteEvent ) : void {
		this.autocompleteService.university( $event.term ).subscribe(
			x => {
				const items : LinkSelectItem[] = [];

				for( const workSubject of x.value.items ) {
					items.push( new LinkSelectItem(
						workSubject.value,
						workSubject.id ) );
				}

				$event.control.updateValues( items );
			} );
	}

	save( $event : PreventDoubleSubmitEvent = null ) : void {

		if( $event )
			$event.enableSubmit();

		if( this.form.valid )
		{
			const formValues : AddAuthorEducationModel = this.form.getRawValue();
			formValues.universityName = this.universityInput.nativeElement.value;

			this.apiService.addAuthorEducation( formValues ).subscribe( x => {
				if( x.errorMessage ) {
					this.errorMessage = x.errorMessage;
				}
				if( $event )
				{
					$event.enableSubmit();
					this.form.reset();
					this.changeEducationLevel( EducationLevel.Student );
					this.isShowForm = false;
					this.getEducations();
				}		
			} );
		}
	}

	changeEducationLevel( value : EducationLevel ) : void {
		this.levelValue = value;
		this.levelValueString = value.toString();
		
		this.form.patchValue(
			{
				'level' : value.toString()
			} );
	}
}
