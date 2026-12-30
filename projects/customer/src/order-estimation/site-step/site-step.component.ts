import { Component, Input } from '@angular/core';
import { OrderEstimationService, SiteQualityModel } from '../../api-service/api-service';
import { GlobalEventService } from 'homework-shared';
import { PreventDoubleSubmitEvent } from '../../../../homework-shared/src/public-api';

@Component( {
	selector : 'site-step',
	templateUrl : './site-step.html',
	standalone : false
} )
export class SiteStepComponent {
	@Input() orderRingUpId : number;

	constructor( private apiService : OrderEstimationService,
		private eventService : GlobalEventService ) { }

	onSubmit( $event : PreventDoubleSubmitEvent, value : number ) : void {
		const model : SiteQualityModel = new SiteQualityModel();
		model.orderRingUpId = this.orderRingUpId;
		model.siteQuality = value;

		this.apiService.estimateSiteQuality( model ).subscribe( () => {
			$event.enableSubmit();
			this.eventService.trigger( 'change-step', 4 );
		} );
	}
}
