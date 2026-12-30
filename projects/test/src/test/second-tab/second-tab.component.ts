import { Component } from '@angular/core';
import { ComponentData } from '../../../../customer/src/core/content/component-data.model';
import { BasePageComponent } from '../../../../customer/src/core/content/page-template/base-page.component';
import { ButtonsTestBlockComponent } from '../buttons-test-block/buttons-test-block.component';
import { FormTestBlockComponent } from '../form-test-block/form-test-block.component';
import { PopupTestBlockComponent } from '../popup-test-block/popup-test-block.component';
import { SliderTestBlockComponent } from '../slider-test-block/slider-test-block.component';

@Component( {
	selector : 'second-tab-content',
	templateUrl : './second-tab.html'
} )

export class SecondTabComponent extends BasePageComponent {
	constructor() {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( FormTestBlockComponent ),
			new ComponentData( ButtonsTestBlockComponent )
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( ButtonsTestBlockComponent ),
			new ComponentData( FormTestBlockComponent )
		];

		this.blocksForMobile = [
			new ComponentData( ButtonsTestBlockComponent ),
			new ComponentData( PopupTestBlockComponent ),
			new ComponentData( SliderTestBlockComponent ),
			new ComponentData( FormTestBlockComponent )
		];
	}
}
