import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-auction',
	templateUrl : './auction.html',
	standalone : false
} )
export class SvgAuction {
	@Input() color : string = '6F767E';
}
