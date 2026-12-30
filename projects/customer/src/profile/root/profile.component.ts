import { Component, ComponentRef, ElementRef, OnDestroy, ViewChild, ViewContainerRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AutocompleteModel, AutocompleteService, ChangeNotificationSettingModel, ConfirmEmailInfo, FinanceRowModel, NotificationType, PartnershipService, PersonalInfoModel, ProfileService } from '../../api-service/api-service';
import { FilterVisibilityService, LinkSelectItem, PreventDoubleSubmitEvent, Subscriber } from 'homework-shared';
import { PhoneCountryComponent } from 'homework-shared';
import { SystemMessage } from '../../core/models/system-message.model';
import { GlobalEventService } from 'homework-shared';
import { HttpQueryService } from 'homework-shared';
import { ChangePasswordPopupComponent } from '../change-password-popup/change-password-popup.component';
import { OneSignalService } from '../../shared-services/one-signal-service';
import { ActivatedRoute } from '@angular/router';
import { ChangeEmailPopupComponent } from '../change-email-popup/change-email-popup.component';
import { AutocompleteEvent } from '../../../../homework-shared/src/public-api';
import { AppCacheService } from '../../app/services/app-cache-service';
import { PayoutPopupComponent } from '../../partnership/payout-popup/payout-popup.component';

@Component( {
	selector : 'profile',
	templateUrl : './profile.html',
	styleUrls : [ './profile.component.less',
		'../../components/inputstyle/textinput/textinput.less' ],
	standalone : false
} )
export class ProfileComponent implements OnDestroy {
	disableEmail : boolean = false;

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
		cityName : new FormControl()
	} );
	
	courseValue : string;

	getPersonFullName() : string {
		const nameParts : string[] = [];
		const firstName : string = this.form.controls.firstName.value;
		const lastName : string = this.form.controls.lastName.value;
		const middleName : string = this.form.controls.middleName.value;

		if( firstName )
			nameParts.push( firstName );

		if( lastName )
			nameParts.push( lastName );

		if( middleName )
			nameParts.push( middleName );

		return nameParts.join( ' ' );
	}

	courseItems : { label : string, value : string }[] = [
		{ label : 'I', value : '1' },
		{ label : 'II', value : '2' },
		{ label : 'III', value : '3' },
		{ label : 'IV', value : '4' },
		{ label : 'V', value : '5' },
		{ label : 'VI', value : '6' },
		{ label : 'VII', value : '7' },
		{ label : 'Аспирантура', value : '8' },
		{ label : 'Не выбрано', value : '9' }
	];

	@ViewChild( 'phone' ) phoneComponent : PhoneCountryComponent;
	@ViewChild( 'telegram' ) telegramComponent : PhoneCountryComponent;
	@ViewChild( 'university' ) subjectInput : ElementRef;
	@ViewChild( 'facultyName' ) facultyInput : ElementRef;
	@ViewChild( 'city' ) cityInput : ElementRef;

	@ViewChild( 'payoutPopupContainer', { read : ViewContainerRef } ) payoutContainer;

	financeRows : FinanceRowModel[] = [];
	financeRowsTotalCount : number;

	componentRef : ComponentRef<ChangePasswordPopupComponent>;
	changeEmailComponentRef : ComponentRef<ChangeEmailPopupComponent>;
	payoutComponentRef : ComponentRef<PayoutPopupComponent>;

	canLoadMoreRows : boolean = true;

	sendEmailNews : boolean;
	sendEmailOrderNews : boolean;
	sendSmsOrderNews : boolean;
	sendSmsNews : boolean;
	callsEnabled : boolean;
	socialNetworkMessagingEnabled : boolean;
	pushEnabled : boolean;

	profileImagePath;
	errorMessage : string = null;
	imageErrorMessage : string = null;
	imageUrlTemplate : string = null;
	signoutUrl : string = null;
	systemMessageShowSubscription : Subscriber;
	rewardAmount : string = '0';
	
	constructor( private apiService : ProfileService,
		private autocompleteService : AutocompleteService,
		private queryService : HttpQueryService,
		private eventService : GlobalEventService,
		private oneSignalService : OneSignalService,
		private filter : FilterVisibilityService,
		private route : ActivatedRoute,
		private appCache : AppCacheService,
		private partnershipService : PartnershipService, ) {
		
		this.systemMessageShowSubscription = this.eventService.subscribe( 'system-message-show', message => {
			const systemMessage : SystemMessage = ( message as unknown as SystemMessage );
			this.showImageError( systemMessage.text );
		} );

		this.oneSignalService.isEnabledSubject.subscribe( x => {
			this.pushEnabled = x;
		} );

		this.appCache.signOutUrl.subscribe( x =>{
			this.signoutUrl = x;
		} );
	}

	isHidden( id : string ) : boolean {
		return this.filter.isHidden( id );
	}

	ngOnInit() : void {
		const code : string = this.route.snapshot.queryParamMap.get( 'code' );

		this.apiService.getProfile( code ).subscribe( x => {
			this.form.patchValue( x );
			this.courseValue = x.courseNumber.toString();
			this.sendEmailNews = x.inNewsList;
			this.sendSmsNews = x.inNewsListSms;
			this.sendEmailOrderNews = x.inNoteOrderList;
			this.sendSmsOrderNews = x.inNoteOrderListSms;
			this.callsEnabled = x.callsEnabled;
			this.socialNetworkMessagingEnabled = x.socialNetworkMessagingEnabled;
			this.disableEmail = x.disableEmailChanging;

			if( x.confirmEmailInfo ) {
				this.showChangeEmailPopup( x.confirmEmailInfo );
			}

			if( x.disableEmailChanging ) {
				this.form.controls.email.disable();
			}
			
			for( const item of x.financeRows ) {
				this.financeRows.push( item );
			}

			this.financeRowsTotalCount = x.financeRowsTotalCount;
			this.updateLoadMoreButton();

			this.imageUrlTemplate = x.imageUrlTemplate;

			if( x.photoId ) {
				this.setProfileImage( x.photoId );
			}

			this.form.valueChanges.subscribe( () => this.valueChanged() );
			this.phoneComponent.inputViewChild.onComplete.subscribe( () => this.valueChanged() );
		} );

		this.partnershipService.overviewModel().subscribe( x =>{
			this.rewardAmount = x.rewardAmount;
		} );
	}

	formChanged = false;

	valueChanged() : void {
		this.formChanged = true;
		if( !this.form.valid )
			this.form.markAllAsTouched();
	}

	isFormValid() : boolean {
		if( this.form.valid )
			return true;

		for( const name in this.form.controls ) {
			if( this.form.controls[ name ].invalid ) {
				if( name != 'phone' ) {
					return false;
				}
			}
		}

		return ( this.phoneComponent
			&& ( this.form.controls.phone.value
				|| this.phoneComponent.inputViewChild.focus )
		);
	}

	updateNotificationSettings( type : number, send : boolean ) : void {
		const model : ChangeNotificationSettingModel = new ChangeNotificationSettingModel();
		model.type = type;
		model.value = send;
		this.apiService.updateNotificationSetting( model ).subscribe();
	}

	toggleSendEmailNews() : void {
		this.sendEmailNews = !this.sendEmailNews;
		this.updateNotificationSettings( NotificationType.EmailNews, this.sendEmailNews );
	}

	toggleSendEmailOrderNews() : void {
		this.sendEmailOrderNews = !this.sendEmailOrderNews;
		this.updateNotificationSettings( NotificationType.EmailOrderNews, this.sendEmailOrderNews );
	}

	toggleSendSmsOrderNews() : void {
		this.sendSmsOrderNews = !this.sendSmsOrderNews;
		this.updateNotificationSettings( NotificationType.SmsOrderNews, this.sendSmsOrderNews );
	}
	
	toggleSendSmsNews() : void {
		this.sendSmsNews = !this.sendSmsNews;
		this.updateNotificationSettings( NotificationType.SmsNews, this.sendSmsNews );
	}

	toggleCallsEnabled() : void {
		this.callsEnabled = !this.callsEnabled;
		this.updateNotificationSettings( NotificationType.Calls, this.callsEnabled );
	}

	togglesocialNetworkMessaging() : void {
		this.socialNetworkMessagingEnabled = !this.socialNetworkMessagingEnabled;
		this.updateNotificationSettings( NotificationType.SocialNetworkMessaging, this.socialNetworkMessagingEnabled );
	}

	togglePushNotification() : void {
		if( this.pushEnabled )
			this.oneSignalService.unsubscribe();
		else
			this.oneSignalService.subscribe();
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		this.form.patchValue(
			{
				universityName : this.subjectInput.nativeElement.value,
				facultyName : this.facultyInput.nativeElement.value,
				cityName : this.cityInput.nativeElement.value
			}
		);

		if( !this.form.valid ) {
			this.form.markAllAsTouched();
			return;
		}

		const formValues : PersonalInfoModel = this.form.getRawValue();
		
		this.apiService.savePersonalInfo( formValues ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.showError( x.errorMessage );
				return;
			}

			this.formChanged = false;
		} );
	}

	loadFinance() : void {
		this.apiService.getFinance( this.financeRows.length ).subscribe( x => {
			for( const item of x ) {
				this.financeRows.push( item );
			}

			if( x.length < 5 )
				this.canLoadMoreRows = false;
		} );
	}

	showPayoutPopup() : void {
		this.payoutContainer.clear();
		this.payoutComponentRef = this.payoutContainer.createComponent( PayoutPopupComponent );
		this.payoutComponentRef.instance.displayPopup = true;
	}

	updateLoadMoreButton() : void {
		this.canLoadMoreRows = this.financeRows.length < this.financeRowsTotalCount;
	}

	@ViewChild( 'editOrderPopupContainer', { read : ViewContainerRef } ) container;
	@ViewChild( 'changeEmailPopupContainer', { read : ViewContainerRef } ) changeEmailContainer;

	editPassword() : void {
		this.container.clear();

		this.componentRef = this.container.createComponent( ChangePasswordPopupComponent );
		this.componentRef.instance.displayPopup = true;
	}

	showChangeEmailPopup( confirmEmailInfo : ConfirmEmailInfo ) : void {
		this.changeEmailContainer.clear();

		this.changeEmailComponentRef = this.changeEmailContainer.createComponent( ChangeEmailPopupComponent );
		this.changeEmailComponentRef.instance.confirmEmailInfo = confirmEmailInfo;
		this.changeEmailComponentRef.instance.displayPopup = true;
	}

	updateAutocompleteValues( $event : AutocompleteEvent ) {
		return ( model : AutocompleteModel ) => {
			const items : LinkSelectItem[] = [];

			for( const item of model.items as LinkSelectItem[] )
			{
				items.push( item );
			}

			$event.control.updateValues( items );
		};
	}

	autoCompleteUniversity( $event : AutocompleteEvent ) : void {
		this.autocompleteService.universities( $event.term ).subscribe(
			this.updateAutocompleteValues( $event ) );
	}

	autoCompleteFacultyName( $event : AutocompleteEvent ) : void {
		this.autocompleteService.faculties( $event.term ).subscribe(
			this.updateAutocompleteValues( $event ) );
	}

	autoCompleteCity( $event : AutocompleteEvent ) : void {
		this.autocompleteService.cities( $event.term ).subscribe(
			this.updateAutocompleteValues( $event ) );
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

	telegramFocusOut() : void {
		if( this.form.controls.telegram.value
			&& this.form.controls.telegram.value.length > 0
			&& this.form.controls.telegram.value.length < 7 ) {
			this.form.controls.telegram.setErrors( { 'incorrect' : true } );
		}
		else if( this.form.controls.telegram.valid ) {
			this.form.controls.telegram.setErrors( null );
		}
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

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.systemMessageShowSubscription );
	}

}
