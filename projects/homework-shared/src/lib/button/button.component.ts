import { CommonModule } from '@angular/common';
import { Component, Input, NgModule } from '@angular/core';

@Component( {
	selector : 'custom-button',
	template : `<button [attr.disabled]="this.disabled === true ? 'disabled' : null" [attr.type]="type" [ngClass]="{'center-text-alignment':centerTextAlignment, 'fill-container':fillContainer}" (click)="onClick()" class="button {{colorClass}} {{sizeClass}} {{additionalClasses}}" [style.backgroundColor]="buttonColorStyle">
					  @if (withCrossBefore) {
					    <span class="cross-before"></span>
					  }
					  @if (text) {
					    <span class="text">{{text}}</span>
					  }
					  @if (withCrossAfter) {
					    <span class="cross-after"></span>
					  }
					  @if (textAfter) {
					    <span class="text-after">{{textAfter}}</span>
					  }
					</button>`,
	styleUrls : ['./button.component.less'],
	standalone : false
} )

export class ButtonComponent {

	@Input() type : string = 'button';

	@Input() text : string = '';

	@Input() disabled : boolean = false;

	@Input() colorClass : string = '';

	@Input() buttonColorStyle : string = '';

	@Input() sizeClass : string = 'normal';

	@Input() withCrossBefore : boolean;

	@Input() withCrossAfter : boolean;

	@Input() centerTextAlignment : boolean;

	@Input() fillContainer : boolean;

	@Input() additionalClasses : string = '';

	@Input() textAfter : string = '';

	onClick() : void {

		if( this.disabled == true ) {
			return;
		}
	}
}

@NgModule( {
	imports : [CommonModule],
	exports : [ButtonComponent],
	declarations : [ButtonComponent]
} )

export class ButtonModule {
}
