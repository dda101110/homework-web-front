import { Component, Input, HostListener, Output, EventEmitter, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component( {
	selector : 'ls-option',
	template : '<ng-content></ng-content>',
	standalone : false
} )
export class LsOptionComponent {
	_active = false;
	@Output() onActiveChange = new EventEmitter<boolean>();
	@Input()
	set active( o : boolean ) {
		this._active = o;
		this.onActiveChange.emit( o );
	}
	get active() : boolean {
		return this._active;
	}
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	@HostListener( 'click' ) onClick : ( htmlElem : HTMLElement, mouseEvent : MouseEvent ) => any;
}

@NgModule( {
	imports : [CommonModule],
	exports : [LsOptionComponent],
	declarations : [LsOptionComponent]
} )
export class LsOptionModule { }
