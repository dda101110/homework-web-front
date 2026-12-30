import { CommonModule } from '@angular/common';
import { Component, NgModule, Input } from '@angular/core';

@Component( {
    selector: 'inputValidationError',
    template: `
	<div [ngClass]="styleClass" class="inputInvalidLabel">
		<div class="inputInvalidMark"></div>
		<span class="error-text">
			<ng-content></ng-content>
		</span>
	</div>`,
    styleUrls: ['./inputinvalid.less'],
    standalone: false
} )

export class InputErrorComponent {
	@Input() styleClass = '';
}


@NgModule( {
	imports: [ CommonModule ],
	exports: [ InputErrorComponent ],
	declarations: [ InputErrorComponent ]
} )
export class InputErrorModule { }
