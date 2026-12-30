import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ApiResponseStatus, ClaimModel, ClaimService } from '../../api-service/api-service';
import { PreventDoubleSubmitEvent } from '../../../../homework-shared/src/public-api';

@Injectable()
export class ClaimClientService {
	private isDesktop : boolean = false;
	subjectIsDesktop = new BehaviorSubject( false );

	subjectOrderId = new BehaviorSubject( 0 );

	private stepNumber : number = 1;
	subjectStepNumber = new BehaviorSubject( 1 );

	private errorMessage : string = null;
	subjectErrorMessage = new BehaviorSubject( null );

	model : ClaimModel = new ClaimModel();

	constructor(
		private apiService : ClaimService,
		private router : Router
	) {
	}

	setOrderId( id : number ) : void {
		this.model.orderId = id;

		this.subjectOrderId.next( this.model.orderId );
	}

	setIsDesktop( val : boolean ) : void {
		this.isDesktop = val;
		this.subjectIsDesktop.next( this.isDesktop );
	}

	changeStep( step : number ) : void {
		if( step < 1 || step > 6 )
			return;

		if( this.errorMessage && step > this.stepNumber )
			return;
		
		if( this.model.accordinglyOriginalityRequirements && step == 2 )
		{
			this.changeStep( step > this.stepNumber ? step + 1 : step - 1 );
			return;
		}

		if( this.model.accordinglyTypographyRequirements && step == 3 )
		{
			this.changeStep( step > this.stepNumber ? step + 1 : step - 1 );
			return;
		}

		if( this.model.accordinglyOrderContentRequirements && step == 4 )
		{
			this.changeStep( step > this.stepNumber ? step + 1 : step - 1 );
			return;
		}

		this.stepNumber = step;
		this.subjectStepNumber.next( this.stepNumber );
	}

	compileForm( $event : PreventDoubleSubmitEvent ) : void {
		this.apiService.claimForm( this.model ).subscribe( x => {
			$event.enableSubmit();
			if( x.status == ApiResponseStatus.Ok )
				this.changeStep( 6 );
			else
			{
				this.updateError( x.errorMessage );
			}
		} );
	}

	updateError( val : string ) : void {
		this.errorMessage = val;
		this.subjectErrorMessage.next( this.errorMessage );
	}
}
