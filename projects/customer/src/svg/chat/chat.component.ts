import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-chat',
	templateUrl : './chat.html',
	styleUrls : ['./chat.component.less'],
	standalone : false
} )

export class SvgChat {
	@Input() existsNewMessages : boolean;
}
