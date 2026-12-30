import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-search',
	templateUrl : './search.html',
	standalone : false
} )
export class SvgSearch {
	@Input() greyColor : boolean;
}
