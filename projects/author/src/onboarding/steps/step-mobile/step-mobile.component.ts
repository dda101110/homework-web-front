import { Component, Input } from '@angular/core';

@Component( {
	selector : 'step-mobile',
	templateUrl : './step-mobile.component.html',
	styleUrls : ['./step-mobile.component.less'],
	standalone : false
} )
export class StepMobileComponent {
	@Input() step : number = 0;

	stepClass() : string {
		return 'step' + this.step;
	}
}
