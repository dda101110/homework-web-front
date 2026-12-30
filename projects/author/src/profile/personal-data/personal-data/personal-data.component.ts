import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { GlobalEventService, HttpQueryService, PreventDoubleSubmitEvent, Subscriber } from 'homework-shared';
import { SystemMessage } from '../../../../../customer/src/core/models/system-message.model';
import { ProfileModel, ProfileService } from '../../../api-service/api-service';
import { formatDate } from '@angular/common';

class PhoneModel {
	id : number;
	phoneValue : string;
	saved : boolean = false;
}

@Component( {
	selector : 'app-personal-data',
	templateUrl : './personal-data.component.html',
	styleUrls : [
		'../../../shared/input.less',
		'./personal-data.component.less'
	],
	standalone : false
} )
export class PersonalDataComponent {
	newPhones : PhoneModel[] = [];

	form : FormGroup = new FormGroup( {
		firstName : new FormControl(),
		lastName : new FormControl(),
		middleName : new FormControl(),
		email : new FormControl( '', [Validators.email] ),
		personCityName : new FormControl(),
		universityName : new FormControl(),
		facultyName : new FormControl(),
		specialty : new FormControl(),
		courseNumber : new FormControl(),
		phone : new FormControl(),
		telegram : new FormControl( '', [
			Validators.pattern( '^[A-Za-z@][A-Za-z0-9_]{0,20}$' ),
		] ), 
		cityName : new FormControl(),
		birthDate : new FormControl( '', [Validators.required] )
	} );

	profileImagePath;
	errorMessage : string = null;
	imageErrorMessage : string = null;
	imageUrlTemplate : string = null;
	systemMessageShowSubscription : Subscriber;
	model : ProfileModel = new ProfileModel();
	birthDateValue : string;
	constructor( private apiService : ProfileService,
		private queryService : HttpQueryService,
		private eventService : GlobalEventService ) {
		this.systemMessageShowSubscription = this.eventService.subscribe( 'system-message-show', message => {
			const systemMessage : SystemMessage = ( message as unknown as SystemMessage );
			this.showImageError( systemMessage.text );
		} );
	}	

	ngOnInit() : void {
		this.apiService.getProfile().subscribe( x => {
			this.form.patchValue( x );
			this.model = x.value;
			this.birthDateValue = this.model.birthDate ? formatDate( this.model.birthDate, 'dd.MM.yyyy', 'en_US' ) : null;
			
			this.imageUrlTemplate = x.value.imageUrlTemplate;

			if( x.value.photoId ) {
				this.setProfileImage( x.value.photoId );
			}
		} );
	}
	
	uploadAvatarImage( files : FileList ) : void {
		const fileToUpload : File = files.item( 0 );
		this.queryService.sendFile( './api/upload-avatar-image', fileToUpload, null, false ).subscribe( photoId => {
			if( photoId == -1 )
				return;

			this.setProfileImage( photoId );
			this.eventService.trigger( 'new-photo', photoId );
		} );
	}

	setProfileImage( photoId : number ) : void {
		this.profileImagePath = this.imageUrlTemplate.replace( '/0/', `/${ photoId }/` );
	}

	showError( errorMessage : string ) : void {
		this.errorMessage = errorMessage;
		setTimeout( () => {
			this.errorMessage = null;
		}, 5000 );
	}

	showImageError( errorMessage : string ) : void {
		this.imageErrorMessage = errorMessage;
		setTimeout( () => {
			this.imageErrorMessage = null;
		}, 5000 );
	}

	addNewPhone() : void {
		this.newPhones.push( new PhoneModel() );
	}

	saveNewPhone( $event : PreventDoubleSubmitEvent, phoneIndex : number ) : void {
		const phoneValue : string = this.newPhones[ phoneIndex ].phoneValue;

		if( !phoneValue ) {
			$event.enableSubmit();
			return;
		}

		this.apiService.addPhone( phoneValue ).subscribe( x => {
			$event.enableSubmit();
			this.newPhones[ phoneIndex ].id = x.value.id;
			this.newPhones[ phoneIndex ].saved = true;
		} );
	}

	deleteNewPhone( deleteIndex : number ) : void {

		this.apiService.deleteContact( this.newPhones[ deleteIndex ].id ).subscribe();

		this.newPhones.splice( deleteIndex, 1 );
	}

	phoneChanged( value : string, i : number ) : void {
		this.newPhones[ i ].phoneValue = value;
	}

	openTg() : void {
		window.open( this.model.telegramLink, '_blank' );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.systemMessageShowSubscription );
	}	
}