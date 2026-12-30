import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderDetailsClientService } from '../services/order-details.service';

@Component( {
	selector : 'app-order-details',
	templateUrl : './order-details.component.html',
	standalone : false
} )
export class OrderDetailsComponent {
	
	constructor( private route : ActivatedRoute,
		private service : OrderDetailsClientService
	) {

		const id : number = +this.route.snapshot.paramMap.get( 'id' );

		if( !Number.isSafeInteger( id ) )
		{
			return;
		}

		this.service.init( id );
	}
}
