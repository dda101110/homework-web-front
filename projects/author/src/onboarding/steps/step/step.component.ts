import { Component, Input } from '@angular/core';
import { IconType } from '../../models/icon-type.enum';

@Component( {
	selector : 'step',
	templateUrl : './step.component.html',
	styleUrls : ['./step.component.less'],
	standalone : false
} )
export class StepComponent {
	@Input() public title : string;
	@Input() public text : string;
	@Input() public done : boolean;
	@Input() public minutes : string;
	@Input() public icon : IconType;

	IconType = IconType;

	checkIcon( icon : string ) : boolean {
		return this.icon == icon;
	}
}
