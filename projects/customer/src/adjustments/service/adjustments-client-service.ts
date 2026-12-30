import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class AdjustmentsClientService {
	private stepNumber : number = 1;
	subjectStepNumber = new BehaviorSubject( 1 );

	private errorMessage : string = null;
	subjectErrorMessage = new BehaviorSubject( null );

	orderId : number = 0;

	private _disableAdjustments : boolean;
	subjectDisableAdjustments = new BehaviorSubject( null );

	changeStep( val : number ) : void {
		this.updateError( null );

		this.stepNumber = val;
		this.subjectStepNumber.next( this.stepNumber );
	}

	updateError( val : string ) : void {
		this.errorMessage = val;
		this.subjectErrorMessage.next( this.errorMessage );
	}

	disableAdjustments() : void {
		this._disableAdjustments = true;
		this.subjectDisableAdjustments.next( this._disableAdjustments );
	}
}
