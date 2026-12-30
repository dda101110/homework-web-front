import { animate, state, style, transition, trigger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component, Input, NgModule } from '@angular/core';

@Component( {
	selector : 'collapser',
	templateUrl : './collapser.html',
	styleUrls : ['./collapser.component.less'],
	animations : [
		trigger( 'authoHeight', [
			state( 'closed', style( {
				height : 0,
				opacity : 0,
				'padding-bottom' : 0
			} ) ),
			state( 'open', style( {
				height : '*',
				opacity : 1,
				'padding-bottom' : 15
			} ) ),
			transition( 'open => closed', animate( '200ms ease-in' ) ),
			transition( 'closed => open', animate( '200ms ease-out' ) )
		] ),
	],
	standalone : false
} )
export class CollapserComponent {

	@Input() hidden : boolean = true;

	toggle() : void {
		this.hidden = !this.hidden;
	}
}

@NgModule( {
	imports : [CommonModule],
	exports : [CollapserComponent],
	declarations : [CollapserComponent]
} )

export class CollapserModule {
}
