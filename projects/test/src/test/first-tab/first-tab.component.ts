import { Component } from '@angular/core';
import { ComponentData } from '../../../../customer/src/core/content/component-data.model';
import { BasePageComponent } from '../../../../customer/src/core/content/page-template/base-page.component';
import { ButtonsTestBlockComponent } from '../buttons-test-block/buttons-test-block.component';
import { FormTestBlockComponent } from '../form-test-block/form-test-block.component';
import { PopupTestBlockComponent } from '../popup-test-block/popup-test-block.component';
import { SliderTestBlockComponent } from '../slider-test-block/slider-test-block.component';

@Component( {
	selector : 'first-tab-content',
	templateUrl : './first-tab.html'
} )
export class FirstTabComponent extends BasePageComponent {
	constructor() {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( FormTestBlockComponent ),
			new ComponentData( ButtonsTestBlockComponent ),
			new ComponentData( PopupTestBlockComponent ),
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( PopupTestBlockComponent ),
			new ComponentData( ButtonsTestBlockComponent )
		];

		this.blocksForMobile = [
			new ComponentData( FormTestBlockComponent ),
			new ComponentData( SliderTestBlockComponent ),
			new ComponentData( ButtonsTestBlockComponent ),
			new ComponentData( PopupTestBlockComponent )
		];
	}
}
