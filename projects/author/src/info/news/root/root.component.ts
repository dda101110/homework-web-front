import { Component } from '@angular/core';
import { BasePageComponent } from '../../../core/content/page-template/base-page.component';
import { NewsListComponent } from '../news-list/news-list.component';
import { SearchComponent } from '../search/search.component';
import { ComponentData } from '../../../../../homework-shared/src/lib/core/component-data.model';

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
			new ComponentData( NewsListComponent )
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( SearchComponent )
		];

		this.blocksForMobile = [
			new ComponentData( NewsListComponent )
		];
	}
}