import { Component } from '@angular/core';
import { AdjustmentsClientService } from '../service/adjustments-client-service';

@Component( {
	selector : 'third-step',
	templateUrl : './third-step.html',
	styleUrls : ['./third-step.component.less'],
	standalone : false
} )
export class ThirdStepComponent {
	constructor( private service : AdjustmentsClientService ) {
	}

	yes() : void {
		this.service.changeStep( 5 );
	}

	no() : void {
		this.service.changeStep( 4 );
	}
}
