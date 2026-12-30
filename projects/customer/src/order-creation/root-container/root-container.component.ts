import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BannerPage } from '../../api-service/api-service';
import { MobileSliderComponent } from '../../banners/mobile-slider/mobile-slider.component';
import { PageBannerService } from '../../banners/services/page-banner-service';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { OrderCreationComponent } from '../root/order-creation.component';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';
import { AppCacheService } from '../../app/services/app-cache-service';

@Component( {
	templateUrl : './root-container.html',
	styleUrls : ['./root-container.less'],
	standalone : false
} )
export class OrderCreationPage extends BasePageComponent {
	name = 'Создать заказ';

	isIosMobileApp : boolean = false;

	constructor( private route : ActivatedRoute,
		private bannerService : PageBannerService,
		private appCache : AppCacheService ) {
		super();

		this.appCache.isIosMobileApp.subscribe( x => this.isIosMobileApp = x );

		this.leftColumnBlocksForDesktop = [
			new ComponentData( OrderCreationComponent )
		];

		this.blocksForMobile = [
			new ComponentData( OrderCreationComponent )
		];

		if( this.isIosMobileApp ) {
			this.blocksForMobile.push( new ComponentData( MobileSliderComponent ) );
		}

		const orderId : string = this.route.snapshot.paramMap.get( 'id' );

		if( orderId && !this.isIosMobileApp ) {
			this.bannerService.page = BannerPage.UpdateOrder;
			this.bannerService.dataId = orderId;
		}
	}
}
