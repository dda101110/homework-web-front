import { Component } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { StepsComponent } from '../steps/steps.component';
import { OnboardingPageComponent } from '../onboarding-page/onboarding-page.component';
import { ComponentData } from 'projects/homework-shared/src/lib/core/component-data.model';

@Component( {
	selector : 'app-onboarding',
	templateUrl : './root.component.html',
	styleUrls : ['./root.component.less'],
	standalone : false
} )
export class OnboardingComponent extends BasePageComponent {

	constructor() {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( OnboardingPageComponent )
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( StepsComponent ),
		];

		this.blocksForMobile = [
			new ComponentData( StepsComponent ),
			new ComponentData( OnboardingPageComponent ),
		];
	}

}
