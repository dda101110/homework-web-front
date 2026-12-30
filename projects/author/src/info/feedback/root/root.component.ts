import { Component } from '@angular/core';
import { BasePageComponent } from '../../../core/content/page-template/base-page.component';
import { ComponentData } from 'projects/homework-shared/src/lib/core/component-data.model';
import { FeedbackListComponent } from '../feedback-list/feedback-list.component';
import { RatingComponent } from '../rating/rating.component';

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
			new ComponentData( FeedbackListComponent )
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( RatingComponent )
		];

		this.blocksForMobile = [
			new ComponentData( RatingComponent ),
			new ComponentData( FeedbackListComponent ),
		];
	}
}