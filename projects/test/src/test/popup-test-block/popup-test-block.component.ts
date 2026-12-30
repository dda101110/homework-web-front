import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';

@Component( {
	selector : 'popup-test-block',
	templateUrl : './popup-test-block.html',
} )

export class PopupTestBlockComponent implements OnInit {

	@Input() displayPopup : boolean;

	constructor( private ref : ChangeDetectorRef ) { }

	showPopup() : void {
		this.displayPopup = true;
	}

	ngOnInit() : void {
		this.displayPopup = false;
	}
}
