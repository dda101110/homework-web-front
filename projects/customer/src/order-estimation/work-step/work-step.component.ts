import { Component, Input } from '@angular/core';
import { OrderEstimationService, WorkEstimationModel } from '../../api-service/api-service';
import { GlobalEventService, PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'work-step',
	templateUrl : './work-step.html',
	styleUrls : ['./work-step.component.less'],
	standalone : false
} )
export class WorkStepComponent {
	@Input() orderRingUpId : number;
	errorMessage : string = null;

	constructor( private apiService : OrderEstimationService,
		private eventService : GlobalEventService ) {}

	onSubmit( $event : PreventDoubleSubmitEvent, value : number ) : void {
		if( value == 0 ) {
			this.eventService.trigger( 'no-mark' );
			this.eventService.trigger( 'change-step' );
			return;
		}

		const model : WorkEstimationModel = new WorkEstimationModel();
		model.quality = value;
		model.orderRingUpId = this.orderRingUpId;
		model.isFromCustomerTelegramBot = false;

		this.apiService.estimateWork( model ).subscribe( x => {
			$event.enableSubmit();

			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
				setTimeout( () => {
					this.errorMessage = null;
				}, 5000 );
				return;
			}

			this.eventService.trigger( 'change-step' );
		} );
	}
}
