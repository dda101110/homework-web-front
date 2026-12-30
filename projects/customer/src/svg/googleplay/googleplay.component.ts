import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-googleplay',
	templateUrl : './googleplay.html',
	styleUrls : ['./googleplay.component.less'],
	standalone : false
} )

export class SvgGooglePlay {
	@Input() inverseColors : boolean;
}
