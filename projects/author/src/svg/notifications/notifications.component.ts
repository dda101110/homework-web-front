import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-notifications',
	templateUrl : './notifications.html',
	standalone : false
} )
export class SvgNotifications {
	@Input() color : string = '6F767E';
}
