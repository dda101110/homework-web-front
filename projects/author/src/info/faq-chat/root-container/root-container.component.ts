import { Component } from '@angular/core';
import { BasePageComponent } from '../../../core/content/page-template/base-page.component';
import { ComponentData } from '../../../../../homework-shared/src/lib/core/component-data.model';
import { ChatComponent } from '../chat/chat.component';

@Component( {
	templateUrl : './root-container.html',
	styleUrls : ['./root-container.less'],
	standalone : false
} )
export class FaqChatPage extends BasePageComponent {
	constructor() {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( ChatComponent )
		];

		this.blocksForMobile = [
			new ComponentData( ChatComponent )
		];
	}
}
