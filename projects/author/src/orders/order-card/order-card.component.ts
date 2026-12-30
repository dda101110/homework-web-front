import { Component, Input } from '@angular/core';
import { ConfirmJobState, ConfirmPreAssignModel, OrderCardModel, OrdersService } from '../../api-service/api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';
import { ApiResponseStatus } from '../../../../customer/src/api-service/api-service';
import { environment } from '../../environments/environment';
import { animate, state, style, transition, trigger } from '@angular/animations';

@Component( {
	selector : 'order-card',
	templateUrl : './order-card.html',
	styleUrls : ['./order-card.component.less'],
	animations : [
		trigger( 'inOutAnimation', [
			state( 'in', style( { opacity : 1 } ) ),
			transition( ':enter', [ style( { opacity : '0' } ), animate( '.5s ease-out', style( { opacity : '1' } ) ) ] ),
			transition( ':leave', [ style( { opacity : '1' } ), animate( '.5s ease-out', style( { opacity : '0' } ) ) ] ),
		] ),
	],
	standalone : false
} )
export class OrderCardComponent {
	@Input() Model : OrderCardModel;
	ConfirmType : typeof ConfirmJobState = ConfirmJobState;
	constructor( private apiService : OrdersService ) { }	

	openOrder( orderId : number ) : void {
		window.open( environment.apiRoot + '/orders/' + orderId, '_blank' );
	}

	openChat( orderId : number ) : void {
		window.open( environment.apiRoot + '/orders/' + orderId + '?openChat=true', '_blank' );
	}

	confirmJob( $event : PreventDoubleSubmitEvent ) : void {
		this.apiService.confirmJob( this.Model.orderAuthorId ).subscribe( x => {
			$event.enableSubmit();
			if( x.status != ApiResponseStatus.Ok ) {
				return;
			}

			if( this.Model.confirmJobModel.confirmJobState == ConfirmJobState.Start ) {
				this.openOrder( this.Model.id );
				return;
			}

			this.Model.confirmJobModel = null;
		} );
	}

	confirmPreAssign( $event : PreventDoubleSubmitEvent, confirm : boolean ) : void {
		const model : ConfirmPreAssignModel = new ConfirmPreAssignModel();
		model.preAssignId = this.Model.preAssignId;
		model.confirm = confirm;
		this.apiService.confirmPreAssign( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.status != ApiResponseStatus.Ok ) {
				return;
			}
			this.Model.preAssignId = null;
		} );
	}

	formatPrice( price : number ) : string {
		return new Intl.NumberFormat( 'fr-FR' ).format( price );
	}
}
