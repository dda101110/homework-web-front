import { Component, OnInit, inject } from '@angular/core';
import { AdditionalSaleItemModel, BonusModel, PayOrderModel, PayOrderModelPost, PaymentService, PaymentTypeModelEnum } from '../../api-service/api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';
import { YMService } from '@mrr_97/yandex-metrika';
import { ApiResponseStatus } from '../../../../author/src/api-service/api-service';
import { OrderDetailsClientService } from '../../order-details/services/order-details.service';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';

@Component( {
	selector : 'app-additional-services-popup',
	templateUrl : './additional-services-popup.component.html',
	styleUrls : ['./additional-services-popup.component.less'],
	standalone : false
} )
export class AdditionalServicesPopupComponent implements OnInit {
	metrica = inject( YMService );
	displayPopup : boolean = false;
	orderId : number;
	additionalItems : AdditionalSaleItemModel[] = [];
	Model : PayOrderModel;

	paymentMethodStep : boolean = false;
	useAccountAmount : boolean = false;
	useAdditionalServices : boolean = false;
	useBonusCoupon : boolean = false;
	accountAmount : number;
	bonusAmount : number = 0;
	selectedBonus : BonusModel;
	errorMessage : string = null;
	isPrepayment : boolean = false;
	discount : number;
	showPrepayment : boolean = true;

	loading : boolean = true;

	constructor( private paymentService : PaymentService,
		private orderService : OrderDetailsClientService,
		private isDesktopService : IsDesktopService )
	{

	}

	ngOnInit() : void {
		if( this.Model.paymentTypeSelected )
		{
			this.pay( null );
			return;
		}

		if( this.paymentMethodStep )
		{
			this.loading = false;
			return;
		}

		this.paymentService.getAdditionalModel( this.orderId ).subscribe( x => {
			if( x == null || x.length == 0 )
			{
				this.paymentMethodStep = true;
			}
			else {
				this.additionalItems = x;
			}

			this.loading = false;
		} );
	}

	accept( isAccept : boolean ) : void {
		this.useAdditionalServices = isAccept;
		this.paymentMethodStep = true;
	}

	checkAdditional( additionalSaleId : number ) : void
	{
		const element : AdditionalSaleItemModel = this.additionalItems.filter( x => x.additionalSaleId == additionalSaleId )[0];
		element.isChecked = !element.isChecked;
	}

	submit( $event : PreventDoubleSubmitEvent, paymentType : PaymentTypeModelEnum ) : void {
		this.pay( paymentType );
	}

	pay( paymentType ?: PaymentTypeModelEnum ) : void {
		const model : PayOrderModelPost = new PayOrderModelPost();
		model.orderId = this.orderId;
		model.additionalServices = [];
		if( this.useAccountAmount ) {
			model.accountAmount = this.accountAmount;
		}
		if( this.useBonusCoupon ) {
			model.bonusCouponId = this.selectedBonus.id;
			this.bonusAmount = this.selectedBonus.amount;
		}
		if( this.useAdditionalServices ) {
			model.additionalServices = this.additionalItems.filter( x => x.isChecked || x.alreadyInOrder ).map( x => x.additionalSaleId );
		}
		
		model.isPrepay = this.isPrepayment;
		model.paymentType = paymentType;

		const shouldPreloadNewWindow : boolean = false;
		let newWindow : Window = null;
		if( shouldPreloadNewWindow ) {
			newWindow = window.open();
		}

		this.paymentService.pay( model ).subscribe( x => {
			if( x.errorMessage )
			{
				this.showError( x.errorMessage );
				return;
			}

			this.metrica.execute( 'reachGoal', 'pay' );

			const prepayArray : AdditionalSaleItemModel[] = this.additionalItems.filter( x => x.isChecked );
			let debt : number = model.isPrepay ? this.Model.debtToMinPrepayment : this.Model.debt;
			if( prepayArray.length != 0 && !model.isPrepay )
			{
				debt += prepayArray.map( x => x.price ).reduce( ( a, b ) => ( a + b ) );
			} 
			const amount : number = debt - model.accountAmount - this.bonusAmount;

			window.dataLayer.push( {
				'ecommerce' : {
					'currencyCode' : 'RUB',

					'purchase' : {
						'products' : [
							{
								'id' : this.orderId,
								'category' : this.Model.workType,
								'coupon' : this.Model.promocodeId,
								'brand' : this.Model.adId,
								'price' : amount
							}
						]
					}
				}
			} );

			this.loading = false;
			this.displayPopup = false;

			if( window._tmr ) {
				window._tmr.push( { id : '3388528', type : 'reachGoal', goal : 'payorder' } );
			}

			if( shouldPreloadNewWindow ) {
				newWindow.location.href = x.url;
				return;
			}

			window.location.href = x.url;

			this.orderService.queryNewChatMessages();
			this.orderService.queryPaymentInfo( this.orderId );
		} );
	}

	isSafari() : boolean {
		const userAgentString : string = window.navigator.userAgent;
		const chromeAgent : boolean = userAgentString.includes( 'Chrome' );
		const safariAgent : boolean = userAgentString.includes( 'Safari' );
		return safariAgent && !chromeAgent;
	}

	isFireFox() : boolean {
		return window.navigator.userAgent.toLowerCase().includes( 'firefox' );
	}

	showError( errorMessage : string ) : void {
		this.errorMessage = errorMessage;
		setTimeout( () => {
			this.errorMessage = null;
		}, 5000 );
	}

	cancelSale( item : AdditionalSaleItemModel ) : void {
		this.paymentService.cancelAdditional( item.additionalSaleId, this.orderId ).subscribe( x => {
			if( x.status !== ApiResponseStatus.Ok )
				return;

			if( this.isDesktopService.subjectIsDesktop.value )
				this.orderService.queryNewChatMessages();

			this.orderService.queryPaymentInfo( this.orderId );
			this.additionalItems.filter( x => x.additionalSaleId == item.additionalSaleId )[0].alreadyInOrder = false;
		} );
	}
}
