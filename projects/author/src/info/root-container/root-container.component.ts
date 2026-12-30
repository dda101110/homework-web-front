import { Component } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { InfoComponent } from '../root/info.component';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';

@Component( {
	selector : 'info',
	templateUrl : './root-container.html',
	standalone : false
} )

export class RootContainerComponent extends BasePageComponent {
	constructor() {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( InfoComponent )
		];

		this.blocksForMobile = [
			new ComponentData( InfoComponent )
		];
	}
}
