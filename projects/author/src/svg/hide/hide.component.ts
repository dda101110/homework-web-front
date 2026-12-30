import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-hide',
	templateUrl : './hide.html',
	standalone : false
} )
export class SvgHide {
	@Input() color : string;
}