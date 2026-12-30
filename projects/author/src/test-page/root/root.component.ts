import { Component } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';
import { LeftComponent } from '../left/left.component';
import { RightComponent } from '../right/right.component';

@Component( {
	selector : 'test-root',
	templateUrl : './root.html'
} )

export class RootComponent extends BasePageComponent {
	constructor() {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( LeftComponent )
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( RightComponent )
		];

		this.blocksForMobile = [
			new ComponentData( LeftComponent ),
			new ComponentData( RightComponent )
		];
	}
}
