import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { BannerPage } from '../../api-service/api-service';
import { PageBannerService } from '../../banners/services/page-banner-service';
import { CustomPage } from '../../core/custom-page.component';
import { OrderDetailsClientService } from '../services/order-details.service';

@Component( {
	selector : 'order-details',
	templateUrl : './order-details.html',
	standalone : false
} )

export class OrderDetailsComponent extends CustomPage {
	title = 'Заказ';

	private routeSub : Subscription;

	constructor( titleService : Title,
		private route : ActivatedRoute,
		private service : OrderDetailsClientService,
		private bannerService : PageBannerService
	) {
		super( titleService );

		const id : number = +this.route.snapshot.paramMap.get( 'id' );

		if( !Number.isSafeInteger( id ) )
		{
			return;
		}

		this.service.QueryOrderDetails( id );
		this.service.setOrderId( id );
		this.service.queryPaymentInfo( id );

		this.bannerService.page = BannerPage.Order;
		this.bannerService.dataId = id.toString();
	}
}
