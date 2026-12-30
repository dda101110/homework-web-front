import { Component, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FifthStepComponent } from '../fifth-step/fifth-step.component';
import { FirstStepComponent } from '../first-step/first-step.component';
import { FourthStepComponent } from '../fourth-step/fourth-step.component';
import { SecondStepComponent } from '../second-step/second-step.component';
import { ClaimClientService } from '../services/claim-client-service';
import { SixthStepComponent } from '../sixth-step/sixth-step.component';
import { ThirdStepComponent } from '../third-step/third-step.component';
import { OrderDetailsService } from '../../api-service/api-service';
import { PreventDoubleSubmitEvent } from '../../../../homework-shared/src/public-api';

@Component( {
	selector : 'claim',
	templateUrl : './claim.html',
	styleUrls : ['./claim.component.less'],
	standalone : false
} )
export class ClaimComponent {
	stepNumber : number = 1;
	isDesktop : boolean;
	errorMessage : string;

	@ViewChild( 'firstStep' ) firstStep : FirstStepComponent;
	@ViewChild( 'secondStep' ) secondStep : SecondStepComponent;
	@ViewChild( 'thirdStep' ) thirdStep : ThirdStepComponent;
	@ViewChild( 'fourthStep' ) fourthStep : FourthStepComponent;
	@ViewChild( 'fifthStep' ) fifthStep : FifthStepComponent;
	@ViewChild( 'sixthStep' ) sixthStep : SixthStepComponent;

	constructor( private service : ClaimClientService,
		private orderService : OrderDetailsService,
		private route : ActivatedRoute ) {
	}

	ngOnInit() : void {
		this.route.params.subscribe( x => {
			const order : number = x['id'];

			this.service.setOrderId( order );

			this.orderService.canClaim( order ).subscribe();
		} );

		this.service.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );

		this.service.subjectErrorMessage.subscribe( x => {
			this.errorMessage = x;

			setTimeout( () => {
				this.errorMessage = null;
			}, 5000 );
		} );

		this.service.subjectStepNumber.subscribe( x => {
			this.stepNumber = x;
		} );

		this.service.changeStep( 1 );
	}

	forward( $event : PreventDoubleSubmitEvent ) : void {
		this.changeStep( $event, this.stepNumber + 1 );
	}

	back() : void {
		this.changeStep( new PreventDoubleSubmitEvent(), this.stepNumber - 1 );
	}

	private changeStep( $event : PreventDoubleSubmitEvent, step : number ) : void {
		switch( this.stepNumber )
		{
			case 1:
				this.firstStep.submit();
				break;
			case 2:
				if( step > this.stepNumber )
					this.secondStep.submit();
				else
					this.secondStep.clear();
				break;
			case 3:
				if( step > this.stepNumber )
					this.thirdStep.submit();
				else
					this.thirdStep.clear();
				break;
			case 4:
				if( step > this.stepNumber )
					this.fourthStep.submit();
				else
					this.fourthStep.clear();
				break;
			case 5:
				if( step > this.stepNumber ) {
					this.fifthStep.submit( $event );
					return;
				}
				else
					this.fifthStep.clear();
				break;
		}

		this.service.changeStep( step );
		$event.enableSubmit();
	}

	close() : void {
		this.sixthStep.close();
	}
}
