import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-arrow',
	templateUrl : './arrow.html',
	styleUrls : ['./arrow.component.less'],
	standalone : false
} )

export class SvgArrow {
	@Input() colorClass : string = '#090909';
	@Input() rotate : string = '';
}
