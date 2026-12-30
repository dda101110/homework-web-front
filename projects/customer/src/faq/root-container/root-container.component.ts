import { Component } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { FaqComponent } from '../root/faq.component';
import { MobileSliderComponent } from '../../banners/mobile-slider/mobile-slider.component';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';


@Component( {
	templateUrl : './root-container.html',
	styleUrls : [ './root-container.less',
		'../../components/tabs/tabs.less' ],
	standalone : false
} )
export class FaqPage extends BasePageComponent {
	name = 'Создать заказ';
	faqComponent : FaqComponent;
	
	constructor() {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( FaqComponent ),
		];

		this.blocksForMobile = [
			new ComponentData( FaqComponent ),
			new ComponentData( MobileSliderComponent )
		];
	}
}
