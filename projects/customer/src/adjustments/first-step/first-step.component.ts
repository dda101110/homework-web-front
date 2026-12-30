import { Component } from '@angular/core';
import { AdjustmentsClientService } from '../service/adjustments-client-service';

@Component( {
	selector : 'first-step',
	templateUrl : './first-step.html',
	styleUrls : ['./first-step.component.less'],
	standalone : false
} )
export class FirstStepComponent {
	constructor( private service : AdjustmentsClientService ) {
	}

	yes() : void {
		this.service.changeStep( 3 );
	}

	no() : void {
		this.service.changeStep( 2 );
	}
}
