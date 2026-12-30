import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { CheckboxSliderModule } from '../checkboxslider/checkboxslider';

@Component( {
	selector : 'checkbox-collapser',
	templateUrl : './checkboxcollapser.html',
	styleUrls : ['./checkboxcollapser.component.less'],
	standalone : false
} )
export class CheckboxCollapserComponent {

	hidden : boolean = true;
	show : boolean = false;
	telegramTimeout : NodeJS.Timeout;

	toggle() : void {
		this.hidden = !this.hidden;
	}

	toggleContent( $event : PointerEvent ) : void {
		this.show = !this.show;
		this.telegramTimeout = this.run( $event, this.show, this.telegramTimeout );
	}

	run( $event : PointerEvent, value : boolean, timer : NodeJS.Timeout ) : NodeJS.Timeout {
		const container : HTMLElement = ( $event.target as HTMLElement ).closest( '.control-container' );

		if( !value )
			container.classList.add( 'overflow-hidden' );

		if( timer != null ) {
			clearTimeout( timer );
		}

		const timerId : NodeJS.Timeout = setTimeout( () => {
			if( value )
				container.classList.remove( 'overflow-hidden' );
		}, 1000 );

		return timerId;
	}
}

@NgModule( {
	imports : [ CommonModule, CheckboxSliderModule ],
	exports : [CheckboxCollapserComponent],
	declarations : [CheckboxCollapserComponent]
} )

export class CheckboxCollapserModule {
}
