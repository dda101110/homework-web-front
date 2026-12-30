import { Component } from '@angular/core';

@Component( {
	selector : 'sixth-step',
	templateUrl : './sixth-step.html',
	styleUrls : ['./sixth-step.component.less'],
	standalone : false
} )
export class SixthStepComponent {
	close() : void {
		window.location.reload();
	}
}
