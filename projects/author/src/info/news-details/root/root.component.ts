import { Component } from '@angular/core';
import { BasePageComponent } from '../../../core/content/page-template/base-page.component';

import { ComponentData } from '../../../../../homework-shared/src/lib/core/component-data.model';
import { OtherNewsComponent } from '../other-news/other-news.component';
import { CommentsComponent } from '../comments/comments.component';
import { NewsDetailsComponent } from '../news-details/news-details.component';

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
			new ComponentData( NewsDetailsComponent ),
			new ComponentData( CommentsComponent ),
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( OtherNewsComponent )
		];

		this.blocksForMobile = [
			new ComponentData( NewsDetailsComponent ),
			new ComponentData( CommentsComponent ),
			new ComponentData( OtherNewsComponent )
		];
	}
}