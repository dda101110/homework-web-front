import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { BannerPage, BannersModel, BannersService } from '../../api-service/api-service';

@Injectable()
export class PageBannerService {
	page : BannerPage = BannerPage.Other;
	dataId : string = null;
	
	banners = new ReplaySubject<BannersModel>( 1 );

	constructor( private bannerService : BannersService ) {
	}

	updateBanners() : void {
		this.bannerService.getBanners( this.page, this.dataId ).subscribe( banners => {
			this.banners.next( banners );
		} );
	}
}
