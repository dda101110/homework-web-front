import { Component, ComponentRef, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { ExamOnlineService, OrderCardModel } from '../../api-service/api-service';
import { OrderCardComponent } from '../../orders/order-card/order-card.component';
import { FilterVisibilityService } from 'homework-shared';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';

@Component( {
	selector : 'orders',
	templateUrl : './orders.html',
	styleUrls : ['./orders.component.less'],
	standalone : false
} )
export class OrdersComponent implements OnInit {
	orderModels : OrderCardModel[]=[];
	@ViewChild( 'orders', { read : ViewContainerRef } ) orderContainer : ViewContainerRef;

	constructor( private apiService : ExamOnlineService,
		protected filter : FilterVisibilityService ) {
	}

	ngOnInit() : void {
		this.apiService.getExamOnlineOrders().subscribe( x => {
			this.showOrders( x.orders );
		} );
	}

	showOrders( orders : OrderCardModel[] ) : void {
		this.orderModels = orders;
		const ordersCards : ComponentData[] = this.createOrdersCards();

		this.orderContainer.clear();

		ordersCards.forEach( ( value ) => {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const componentRef : ComponentRef<any> = this.orderContainer.createComponent( value.ComponentType );
			componentRef.instance.Model = value.Model;
			componentRef.changeDetectorRef.detectChanges();
		} );
	}

	createOrdersCards() : ComponentData[] {
		const orderCards : ComponentData[] = [];
		this.orderModels.forEach( x => {
			orderCards.push( new ComponentData( OrderCardComponent, x ) );
		} );
		return orderCards;
	}

}
