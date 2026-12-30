import { Component, Input } from '@angular/core';
import { GlobalEventService } from 'homework-shared';

@Component( {
	selector : 'app-amount-popup',
	templateUrl : './amount-popup.component.html',
	styleUrls : ['./amount-popup.component.less'],
	standalone : false
} )
export class AmountPopupComponent {

	@Input() displayPopup : boolean = false;

	amount : number;
	maxAmount : number;
	value : number = 0;

	constructor( private eventService : GlobalEventService ) {
	}

	accept() : void {
		this.eventService.trigger( 'selectAmount', this.value );	
	}

	onValueChange( e : Event ) : void {
		const input : HTMLInputElement = e.target as HTMLInputElement;
		let v : number = input.valueAsNumber;

		if( !v ) v = 1;
		if( v > this.maxAmount ) v = this.maxAmount;
		if( v < 1 ) v = 1;

		this.value = v;
		input.value = String( v );
	}
}
