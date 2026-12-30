import { Component } from '@angular/core';
import { AppCacheService } from '../../services/app-cache-service';

@Component( {
	selector : 'forbidden',
	templateUrl : './forbidden.html',
	standalone : false
} )
export class ForbiddenComponent {
	isForbiddenForOrder : boolean = false;
	constructor(
		private appCahe : AppCacheService
	) {
		this.appCahe.isForbiddenForOrder.subscribe( x => {
			this.isForbiddenForOrder = x;
		} );
	}
}
