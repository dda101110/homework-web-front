import { Component } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { BonusesComponent } from '../bonuses/bonuses.component';
import { ServicesComponent } from '../services/services.component';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';

@Component( {
	selector : 'app-root',
	templateUrl : './root.component.html',
	styleUrls : ['./root.component.less'],
	standalone : false
} )
export class RootComponent extends BasePageComponent {
	constructor() {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( BonusesComponent ),
			new ComponentData( ServicesComponent )
		];

		this.blocksForMobile = [
			new ComponentData( BonusesComponent ),
			new ComponentData( ServicesComponent )
		];
	}
}
