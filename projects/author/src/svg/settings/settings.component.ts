import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-settings',
	templateUrl : './settings.html',
	standalone : false
} )
export class SvgSettings {
	@Input() color : string = '6F767E';
}
