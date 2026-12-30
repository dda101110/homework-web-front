import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-phone',
	templateUrl : './phone.svg',
	standalone : false
} )
export class SvgPhone {
	@Input() color : string = '#2C42B0';
}
