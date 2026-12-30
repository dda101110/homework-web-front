import { Component } from '@angular/core';
import { MobileSliderComponent } from '../../banners/mobile-slider/mobile-slider.component';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { FaqComponent } from '../faq/faq.component';
import { PromocodeComponent } from '../promocode/promocode.component';
import { StatisticsComponent } from '../statistics/statistics.component';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';

@Component( {
	selector : 'partnership',
	templateUrl : './partnership.html',
	styleUrls : [ './partnership.component.less',
		'../../components/tabs/tabs.less' ],
	standalone : false
} )
export class PartnershipComponent extends BasePageComponent {
	constructor() {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( FaqComponent ),
			new ComponentData( StatisticsComponent )
		];

		this.topRightColumnBlocksForDesktop = [
			new ComponentData( PromocodeComponent )
		];

		this.blocksForMobile = [
			new ComponentData( PromocodeComponent ),
			new ComponentData( FaqComponent ),
			new ComponentData( MobileSliderComponent ),
			new ComponentData( StatisticsComponent )
		];
	}
}
