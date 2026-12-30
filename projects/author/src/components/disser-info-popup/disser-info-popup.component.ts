import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { Component, Input, LOCALE_ID, NgModule } from '@angular/core';
import { ButtonModule, PopupModule, PreventDoubleSubmitEvent, PreventDoubleSubmitModule } from 'homework-shared';

@Component( {
	selector : 'disser-info-popup',
	templateUrl : './disser-info-popup.component.html',
	styleUrl : './disser-info-popup.component.less',
	standalone : false
} )
export class DisserInfoPopupComponent {

	@Input() displayPopup : boolean = true;
	@Input() url : string = '';

	constructor() { }

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		$event.enableSubmit();
		this.displayPopup = false;

		window.open( this.url, '_blank' );
	}

}

@NgModule( {
	imports : [
		CommonModule,
		ButtonModule,
		PreventDoubleSubmitModule,
		PopupModule,
	],
	exports : [DisserInfoPopupComponent],
	declarations : [DisserInfoPopupComponent],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy }
	]
} )
export class DisserInfoPopupModule {
}