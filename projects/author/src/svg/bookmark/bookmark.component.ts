import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-bookmark',
	templateUrl : './bookmark.html',
	standalone : false
} )
export class SvgBookmark {
	@Input() color : string;
}