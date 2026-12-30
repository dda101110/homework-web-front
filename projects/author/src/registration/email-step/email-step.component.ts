import { Component, Input } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { GlobalEventService, PreventDoubleSubmitEvent } from 'homework-shared';
import { EmailNextStepResult, EmailStepPostModel, RegistrationService } from '../../api-service/api-service';
import { AppCacheService } from '../../app/services/app-cache-service';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component( {
	selector : 'app-email-step',
	templateUrl : './email-step.component.html',
	styleUrls : [
		'../../shared/input.less',
		'./email-step.component.less'
	],
	standalone : false
} )
export class EmailStepComponent {

	homeworkUrl : string;
	errorMessage : string;
	needPassword : boolean = false;
	
	_privatePolicyAccepted : boolean;
	get privatePolicyAccepted() : boolean {
		return this._privatePolicyAccepted;
	}
	@Input() set privatePolicyAccepted( value : boolean ) {
		this._privatePolicyAccepted = value;
		this.updateAcceptErrors();
	}	

	_offerAccepted : boolean;
	get offerAccepted() : boolean {
		return this._offerAccepted;
	}
	@Input() set offerAccepted( value : boolean ) {
		this._offerAccepted = value;
		this.updateAcceptErrors();
	}

	_rulesAccepted : boolean;
	get rulesAccepted() : boolean {
		return this._rulesAccepted;
	}
	@Input() set rulesAccepted( value : boolean ) {
		this._rulesAccepted = value;
		this.updateAcceptErrors();
	}

	acceptErrors : boolean = false;

	form : FormGroup = new FormGroup( {
		email : new FormControl( '', [Validators.required] ),
		password : new FormControl( '' )
	} );

	constructor( private eventService : GlobalEventService,
		private apiService : RegistrationService,
		private appCahe : AppCacheService,
		private authService : AuthService,
		private router : Router ) {
		this.eventService.trigger( 'hide-menu' );

		this.appCahe.homeworkUrl.subscribe( x => {
			this.homeworkUrl = x;
		} );
	}

	ngOnInit() : void {
		this.apiService.getEmailStep().subscribe( x => {
			this.form.patchValue(
				{
					email : x.value.email
				}
			);
		} );
	}

	checkAcceptErrors() : void {
		this.acceptErrors = !this.offerAccepted || !this.rulesAccepted || !this.privatePolicyAccepted;
	}

	updateAcceptErrors() : void {
		if( this.acceptErrors )
			this.checkAcceptErrors();
	}

	forward( $event : PreventDoubleSubmitEvent ) : void {
		this.checkAcceptErrors();

		if( this.acceptErrors ) {
			$event.enableSubmit();
			return;
		}

		const formValues : EmailStepPostModel = this.form.getRawValue();
		this.apiService.saveEmail( formValues ).subscribe( x => {
			$event.enableSubmit();
			
			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
				return;
			}

			if( x.value == EmailNextStepResult.NeedPassword )
				this.needPassword = true;
			else if( x.value == EmailNextStepResult.Person )
			{
				this.authService.clear();
				this.router.navigateByUrl( 'registration/person' );
			}
		} );
	}
}
