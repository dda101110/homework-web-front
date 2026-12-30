import { Component } from '@angular/core';
import { ClaimClientService } from '../services/claim-client-service';

@Component( {
	selector : 'warning',
	templateUrl : './warning.html',
	styleUrls : ['./warning.component.less'],
	standalone : false
} )
export class WarningComponent {
	isFirstStep : boolean = true;
	orderId : number = 0;

	constructor( private service : ClaimClientService ) {
	}

	ngOnInit() : void {
		this.service.subjectStepNumber.subscribe( x => {
			this.isFirstStep = x == 1;
		} );

		this.service.subjectOrderId.subscribe( x => {
			this.orderId = x;
		} );
	}
}
