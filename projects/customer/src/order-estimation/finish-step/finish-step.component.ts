import { Component, Input } from '@angular/core';
import { OrderEstimationService } from '../../api-service/api-service';
import { GlobalEventService } from 'homework-shared';

@Component( {
	selector : 'finish-step',
	templateUrl : './finish-step.html',
	styleUrls : ['./finish-step.component.less'],
	standalone : false
} )
export class FinishStepComponent {
	mode = 1;
	@Input() willRecommend : boolean = false;
	@Input() hasMark : boolean = true;

	constructor( private apiService : OrderEstimationService,
		private eventService : GlobalEventService ) {
	}

	onSubmit() : void {
		this.eventService.trigger( 'estimate-popup-close', this.hasMark );
	}
}
