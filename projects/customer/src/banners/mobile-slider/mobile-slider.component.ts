import { Component, Input, OnInit } from '@angular/core';
import { BannerModel } from '../../api-service/api-service';
import { PageBannerService } from '../services/page-banner-service';

@Component( {
	selector : 'mobile-slider',
	templateUrl : './mobile-slider.html',
	styleUrls : ['./mobile-slider.component.less'],
	standalone : false
} )
export class MobileSliderComponent implements OnInit {
	@Input() public banners : BannerModel[];
	@Input() public loadBanner : boolean = true;

	constructor( private bannersService : PageBannerService ) {	
	}

	ngOnInit() : void {
		if( this.loadBanner )
		{
			this.bannersService.banners.subscribe( x => {
				this.banners = x.banners;
			} );
		}
	}
}
