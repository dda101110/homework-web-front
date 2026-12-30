import { Component } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentData } from 'projects/homework-shared/src/lib/core/component-data.model';
import { OrderInfoComponent } from '../order-info/order-info.component';
import { OrderContentComponent } from '../order-content/order-content.component';
import { ManagerComponent } from '../manager/manager.component';
import { OrderDetailsClientService } from '../services/order-details.service';

@Component( {
	selector : 'order-main-area',
	templateUrl : './main-area.component.html',
	styleUrls : ['./main-area.component.less'],
	standalone : false
} )

export class MainAreaComponment extends BasePageComponent {
	orderNumber! : number;
	constructor( private route : ActivatedRoute,
		private router : Router,
		private clientService : OrderDetailsClientService ) {
		super();

		const orderId : number = +this.route.snapshot.paramMap.get( 'id' );

		if( !Number.isSafeInteger( orderId ) )
		{
			this.router.navigateByUrl( '/' );
			return;
		}

		this.clientService.getOrderDetails( orderId );

		this.clientService.subjectOrderModel.subscribe( x => {
			this.orderNumber = x.mainInfo.number;
		} );

		this.leftColumnBlocksForDesktop = [
			new ComponentData( OrderContentComponent )
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( ManagerComponent ),
			new ComponentData( OrderInfoComponent )
		];

		this.blocksForMobile = [
			new ComponentData( OrderContentComponent ),
			new ComponentData( OrderInfoComponent )
		];
	}
}
