import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-cash',
	templateUrl : './cash.html',
	standalone : false
} )
export class SvgCash {
	@Input() color : string = '6F767E';
}
