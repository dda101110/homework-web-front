import { Component, Input } from '@angular/core';

@Component( {
	selector : 'homework-popup',
	templateUrl : './homework-popup.html',
	styleUrls : ['./homework-popup.component.less'],
	standalone : false
} )
export class HomeworkPopupComponent {
	@Input() displayPopup : boolean = false;

	close() : void {
		this.displayPopup = false;
	}
}
