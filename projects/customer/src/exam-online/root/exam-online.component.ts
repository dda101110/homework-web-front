import { Component, HostListener } from '@angular/core';
import { FilterVisibilityService } from 'homework-shared';

@Component( {
	selector : 'exam-online',
	templateUrl : './exam-online.html',
	styleUrls : ['./exam-online.component.less'],
	standalone : false
} )
export class ExamOnlineComponent {

	imageHeight;

	constructor( protected filter : FilterVisibilityService ) {
	}

	@HostListener( 'window:resize' )
	onResize() : void {
		let height : number = ( document.body.clientWidth - 44 ) * 0.44;

		if( height > 320 )
			height = 320;

		this.imageHeight = height + 'px';
	}
}
