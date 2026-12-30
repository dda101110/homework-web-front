import { Component, Input } from '@angular/core';
import { ManagerQualityModel, OrderEstimationService } from '../../api-service/api-service';
import { GlobalEventService } from 'homework-shared';
import { PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'employees-step',
	templateUrl : './employees-step.html',
	standalone : false
} )
export class EmployeesStepComponent {
	@Input() orderRingUpId : number;

	constructor( private apiService : OrderEstimationService,
		private eventService : GlobalEventService ) { }

	onSubmit( $event : PreventDoubleSubmitEvent, value : number ) : void {
		const model : ManagerQualityModel = new ManagerQualityModel();
		model.orderRingUpId = this.orderRingUpId;
		model.quality = value;		

		this.apiService.estimateManagerQuality( model ).subscribe( () => {
			$event.enableSubmit();
			this.eventService.trigger( 'change-step' );
		} );
	}
}
