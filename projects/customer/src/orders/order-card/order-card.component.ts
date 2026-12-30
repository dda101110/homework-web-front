import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { OrderCardModel, PaymentService } from '../../api-service/api-service';
import { AppCacheService } from '../../app/services/app-cache-service';

@Component( {
	selector : 'order-card',
	templateUrl : './order-card.html',
	styleUrls : ['./order-card.component.less'],
	standalone : false
} )
export class OrderCardComponent {
	
	@Input() Model : OrderCardModel;

	isIosMobileApp : boolean;

	constructor( private paymentService : PaymentService,
		private appCache : AppCacheService,
		private router : Router ) {
		this.appCache.isIosMobileApp.subscribe( x => this.isIosMobileApp = x );
	}

	getCurrentPaymentAmount() : string {
		if( this.Model.paidTotal >= this.Model.debtToMinPrepayment )
			return this.Model.debt.toString();

		return this.Model.debtToMinPrepayment.toString();
	}

	getMessagesCountDescription() : number {
		const rest : number = this.Model.newMessagesCount % 100;
		if( ( rest > 4 && rest <= 20 ) || rest % 10 > 4 || rest == 0 || rest % 10 == 0 )
			return this.Model.newMessagesCount;

		if( rest % 10 == 1 )
			return this.Model.newMessagesCount;

		return this.Model.newMessagesCount;
	}

	openOrder( orderId : number ) : void {
		this.router.navigate( ['orders/' + orderId] );
	}

	openChat( orderId : number ) : void {
		this.router.navigate( ['chat/' + orderId] );
	}
}
