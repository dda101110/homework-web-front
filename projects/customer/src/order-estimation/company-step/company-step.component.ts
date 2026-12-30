import { Component, Input } from '@angular/core';
import { OrderEstimationService, RecommendedByModel } from '../../api-service/api-service';
import { GlobalEventService } from 'homework-shared';
import { PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'company-step',
	templateUrl : './company-step.html',
	styleUrls : ['./company-step.component.less'],
	standalone : false
} )
export class CompanyStepComponent {

	@Input() orderRingUpId : number;

	constructor( private apiService : OrderEstimationService,
		private eventService : GlobalEventService ) { }

	onSubmit( $event : PreventDoubleSubmitEvent, value : number ) : void {
		const model : RecommendedByModel = new RecommendedByModel();
		model.orderRingUpId = this.orderRingUpId;
		model.recommendedBy = value;

		this.apiService.saveRecommendedBy( model ).subscribe( () => {
			$event.enableSubmit();
			this.eventService.trigger( 'change-step' );
		} );
	}

}
