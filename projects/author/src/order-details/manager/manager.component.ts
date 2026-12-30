import { Component, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';
import { OrderReminderPopupComponent } from '../order-reminder-popup/order-reminder-popup.component';
import { OrderDetailsClientService } from '../services/order-details.service';
import { OrderDetailsModel } from '../../api-service/api-service';

@Component( {
	selector : 'manager',
	templateUrl : './manager.component.html',
	styleUrls : ['./manager.component.less'],
	standalone : false
} )
export class ManagerComponent {
	model : OrderDetailsModel;
	constructor(
		private clientService : OrderDetailsClientService ) {
		this.clientService.subjectOrderModel.subscribe( x => {
			this.model = x;
		} );
	}

	@ViewChild( 'popupContainer', { read : ViewContainerRef } ) popupContainer;
	openPopup() : void {
		this.popupContainer.clear();

		const paymentComponentRef : ComponentRef<OrderReminderPopupComponent> = this.popupContainer.createComponent( OrderReminderPopupComponent );
		paymentComponentRef.instance.orderAuthorId = this.model.orderAuthorId;
	}
}
