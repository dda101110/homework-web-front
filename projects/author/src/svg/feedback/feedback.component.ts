import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-feedback',
	templateUrl : './feedback.html',
	standalone : false
} )
export class SvgFeedback {
	@Input() color : string = '6F767E';
}
