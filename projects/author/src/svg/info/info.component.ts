import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-info',
	templateUrl : './info.html',
	standalone : false
} )
export class SvgInfo {
	@Input() color : string = '6F767E';
}
