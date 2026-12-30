import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-copy-button',
	templateUrl : './copy-button.html',
	styleUrls : ['./copy-button.component.less'],
	standalone : false
} )
export class SvgCopyButton {
	@Input() greyColor : boolean;
}
