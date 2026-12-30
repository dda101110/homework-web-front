import { Component } from '@angular/core';
import { MobileSliderComponent } from '../../banners/mobile-slider/mobile-slider.component';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { OrderChatComponent } from '../order-chat/order-chat.component';
import { OrderInfoComponent } from '../order-info/order-info.component';
import { OrderDetailsClientService } from '../services/order-details.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';
import { AppCacheService } from '../../app/services/app-cache-service';
import { YourApplicationHeaderComponent } from '../your-application-header/your-application-header.component';

@Component( {
	selector : 'order-main-area',
	templateUrl : './main-area.html',
	styleUrls : ['./main-area.component.less'],
	standalone : false
} )
export class MainAreaComponment extends BasePageComponent {
	isIosMobileApp : boolean;

	constructor( private service : OrderDetailsClientService,
		private route : ActivatedRoute,
		private router : Router,
		private appCache : AppCacheService ) {			
		super();

		const orderId : number = +this.route.snapshot.paramMap.get( 'id' );

		if( !Number.isSafeInteger( orderId ) )
		{
			this.router.navigateByUrl( '/' );
			return;
		}

		this.appCache.isIosMobileApp.subscribe( x => this.isIosMobileApp = x );

		this.leftColumnBlocksForDesktop = [
			new ComponentData( OrderChatComponent )
		];

		this.topRightColumnBlocksForDesktop = [
			new ComponentData( OrderInfoComponent )
		];

		this.blocksForMobile = [
			new ComponentData( OrderInfoComponent ),
		];

		if( this.isIosMobileApp )
		{
			this.blocksForMobile.unshift( new ComponentData( YourApplicationHeaderComponent ) );
		}
		else {
			this.blocksForMobile.push( new ComponentData( MobileSliderComponent ) );
		}
	}
}
