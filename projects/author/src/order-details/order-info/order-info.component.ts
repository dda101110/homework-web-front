import { Component, ComponentRef, ElementRef, ViewChild, ViewContainerRef } from '@angular/core';
import { OrderDetailsClientService } from '../services/order-details.service';
import { ApiResponseStatus, ApproveBidByOneClickBlockModel, ConfirmJobState, ConfirmPreAssignModel, OrderDetailsModel, OrderDetailsService, OrdersService } from '../../api-service/api-service';
import { GlobalEventService, PreventDoubleSubmitEvent } from 'homework-shared';
import { OrderChatComponent } from '../order-chat/order-chat.component';
import { UrlService } from '../../core/services/url-service';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { Subscription } from 'rxjs';

@Component( {
	selector : 'app-order-info',
	templateUrl : './order-info.component.html',
	styleUrls : [ './order-info.component.less',
		'../../shared/input.less' ],
	standalone : false
} )
export class OrderInfoComponent {
	model : OrderDetailsModel;
	errorMessage : string;
	loading : boolean = false;
	ConfirmType : typeof ConfirmJobState = ConfirmJobState;
	@ViewChild( 'chatMessagePopupContainer', { read : ViewContainerRef } ) chatMessagePopupContainer;
	@ViewChild( 'buttons', { read : ElementRef } ) buttons : ElementRef;
	minutes : number;
	seconds : number;
	pageBottomMargin : number;
	isDesktopSubscription : Subscription;
	constructor(
		private clientService : OrderDetailsClientService,
		private apiService : OrdersService,
		private apiDetailsService : OrderDetailsService,
		private urlService : UrlService,
		private eventService : GlobalEventService,
		private isDesktopService : IsDesktopService ) {
		this.clientService.subjectOrderModel.subscribe( x => {
			this.model = x;
			this.updateBottomMargin();
		} );

		setInterval( () => {
			this.timer();
		}, 1000 );
	}

	timer() : void {
		if( !this.model
			|| !this.model.unapprovedBid )
			return;

		const now : Date = new Date();
		const utcNow : number = now.getTime() + ( now.getTimezoneOffset() * 60000 );
		const hwTimezoneNow : Date = new Date( utcNow + ( 3600000 * 3 ) );
		
		const timeSpan : number = this.model.unapprovedBid.timeTill.getTime() - hwTimezoneNow.getTime();

		if( timeSpan <= 0 ) {
			this.model.unapprovedBid = null;
			this.clientService.updateOrderDetails();
			return;
		}
		
		this.minutes = Math.floor( timeSpan / ( 1000 * 60 ) );
		this.seconds = Math.floor( timeSpan / 1000 ) - ( this.minutes * 60 );
	}

	updateBottomMargin() : void {
		setTimeout( () => {
			if( this.buttons ) {
				this.pageBottomMargin = this.buttons.nativeElement.offsetHeight;
			}
		}, 0 );
	}

	ngAfterViewInit() : void {
		this.isDesktopSubscription = this.isDesktopService.subjectIsDesktop.subscribe( x => {
			if( !x ) {
				this.updateBottomMargin();
			}
		} );

		if( this.urlService.hasQueryParam( 'openChat' ) ) {
			this.openChat();
		}
	}

	confirmJob( $event : PreventDoubleSubmitEvent ) : void {
		this.apiService.confirmJob( this.model.orderAuthorId ).subscribe( x => {
			$event.enableSubmit();
			if( x.status != ApiResponseStatus.Ok ) {
				return;
			}

			this.model.confirmJobModel = null;
			this.clientService.updateOrderDetails();
		} );
	}

	confirmPreAssign( $event : PreventDoubleSubmitEvent, confirm : boolean ) : void {
		const model : ConfirmPreAssignModel = new ConfirmPreAssignModel();
		model.preAssignId = this.model.preAssignId;
		model.confirm = confirm;
		this.apiService.confirmPreAssign( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.status != ApiResponseStatus.Ok ) {
				return;
			}
			this.model.preAssignId = null;
			this.clientService.updateOrderDetails();
		} );
	}

	approveBidByOneClick( $event : PreventDoubleSubmitEvent ) : void {
		const model : ApproveBidByOneClickBlockModel = new ApproveBidByOneClickBlockModel();
		model.auctionBidId = this.model.unapprovedBid.id;
		this.apiDetailsService.approveBidByOneClick( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.status != ApiResponseStatus.Ok ) {
				this.errorMessage = x.errorMessage;
				return;
			}
			this.model.unapprovedBid = null;
			this.clientService.updateOrderDetails();
			this.clientService.updateRelatedOrders();
		} );
	}

	formatPrice( price : number ) : string {
		return new Intl.NumberFormat( 'fr-FR' ).format( price );
	}
		
	openChat() : void {
		this.chatMessagePopupContainer.clear();

		const chatRef : ComponentRef<OrderChatComponent> = this.chatMessagePopupContainer.createComponent( OrderChatComponent );
		chatRef.instance.displayPopup = true;
	}

	openFilePopup() : void {
		this.eventService.trigger( 'open-send-files-popup' );
	}

	bidChanged() : void {
		this.clientService.updateOrderDetails();
	}

	ngOnDestroy() : void {
		this.isDesktopSubscription.unsubscribe();
	}
}
