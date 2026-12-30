import { Component } from '@angular/core';
import { OnBoardingService } from '../service/onboarding.service';

@Component( {
	selector : 'finish',
	templateUrl : './finish.component.html',
	styleUrls : ['./finish.component.less'],
	standalone : false
} )
export class FinishComponent {

	constructor( private onboardingService : OnBoardingService ) { }

	checkDemoInline() : void {
		this.onboardingService.updateDemoInline();
	}
}
