import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-faq',
	templateUrl : './faq.html',
	standalone : false
} )
export class SvgFaq {
	@Input() color : string = '6F767E';
}
