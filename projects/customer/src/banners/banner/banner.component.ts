import { Component, Input } from '@angular/core';
import { BannerModel } from '../../api-service/api-service';
import { BannerPlace } from './BannerPlace.enum';

@Component( {
	selector : 'banner',
	templateUrl : './banner.html',
	styleUrls : ['./banner.component.less'],
	standalone : false
} )
export class BannerComponent {

	@Input() BannerPlace : BannerPlace = BannerPlace.RightColumnDesktop;

	@Input() ButtonSize : string = 'big';

	@Input() Model : BannerModel;

	get RootCss() : string {

		if( this.BannerPlace == BannerPlace.MobileSlider )
			return 'mobile-slider';

		if( this.BannerPlace == BannerPlace.InfiniteSlider )
			return 'infinite-slider';
	}
}
