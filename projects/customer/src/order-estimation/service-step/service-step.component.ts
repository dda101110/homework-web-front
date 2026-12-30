import { Component, Input } from '@angular/core';
import { OrderEstimationService, ServiceQualityModel } from '../../api-service/api-service';
import { GlobalEventService } from 'homework-shared';
import { PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'service-step',
	templateUrl : './service-step.html',
	standalone : false
} )
export class ServiceStepComponent {
	@Input() orderRingUpId : number;

	constructor( private apiService : OrderEstimationService,
		private eventService : GlobalEventService ) { }

	onSubmit( $event : PreventDoubleSubmitEvent, value : number ) : void {
		const model : ServiceQualityModel = new ServiceQualityModel();
		model.orderRingUpId = this.orderRingUpId;
		model.serviceQuality = value;

		this.apiService.estimateServiceQuality( model ).subscribe( () => {
			$event.enableSubmit();
			this.eventService.trigger( 'set-recommendation', value > 3 );
			this.eventService.trigger( 'change-step' );
		} );
	}

}
