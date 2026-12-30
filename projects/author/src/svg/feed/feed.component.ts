import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-feed',
	templateUrl : './feed.html',
	standalone : false
} )
export class SvgFeed {
	@Input() color : string = '6F767E';
}
