import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ClaimClientService } from '../services/claim-client-service';

@Component( {
	selector : 'sixth-step',
	templateUrl : './sixth-step.html',
	styleUrls : ['./sixth-step.component.less'],
	standalone : false
} )
export class SixthStepComponent {
	constructor( private service : ClaimClientService, private router : Router ) {
	}

	close() : void {
		this.router.navigate( [ 'orders', this.service.model.orderId ] );
	}
}
