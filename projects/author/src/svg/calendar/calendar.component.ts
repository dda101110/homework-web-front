import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-calendar',
	templateUrl : './calendar.html',
	standalone : false
} )

export class SvgCalendar {
	@Input() color : string = '6F767E';
}
