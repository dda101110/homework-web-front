import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-info',
	templateUrl : './info.html',
	standalone : false
} )
export class SvgInfoLogo { 
	@Input() color : string = '90909';
}
