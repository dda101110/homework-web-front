import { Component } from '@angular/core';
import { MobileSliderComponent } from '../../banners/mobile-slider/mobile-slider.component';
import { ProfileComponent } from '../root/profile.component';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';


@Component( {
	templateUrl : './root-container.html',
	styleUrls : [ './root-container.less',
		'../../components/tabs/tabs.less' ],
	standalone : false
} )
export class ProfilePage extends BasePageComponent {
	name = 'Создать заказ';

	faqComponent : ProfileComponent;
	currentTab;
	constructor() {
		super();

		this.blocksForMobile = [ new ComponentData( MobileSliderComponent ), new ComponentData( ProfileComponent ) ];
		this.leftColumnBlocksForDesktop = [new ComponentData( ProfileComponent )];
	}
}
