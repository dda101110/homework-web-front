import { Component } from '@angular/core';

@Component( {
	selector : 'svg-hwlogo',
	templateUrl : './hwlogo.html',
	styleUrls : ['./hwlogo.component.less'],
	standalone : false
} )
export class SvgHwLogo {
	isDisserMeDomain : boolean;
	isAuthorAccount : boolean;

	constructor() {
		this.isDisserMeDomain = window.location.host.includes( 'disser' );

		const pathSegments : string[] = window.location.pathname.split( '/' ).filter( segment => segment );
		this.isAuthorAccount = pathSegments[0] === 'author';
	}
}
