import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-profile',
	templateUrl : './profile.html',
	standalone : false
} )
export class SvgProfile {
	@Input() color : string = '6F767E';
}
