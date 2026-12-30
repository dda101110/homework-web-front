import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdjustmentsClientService } from '../service/adjustments-client-service';

@Component( {
	selector : 'adjustments',
	templateUrl : './adjustments.html',
	styleUrls : ['./adjustments.component.less'],
	standalone : false
} )
export class AdjustmentsComponent {
	stepNumber : number = 1;
	displayPopup : boolean = true;
	headerTitle : string = 'Вопрос менеджеру';
	errorMessage : string;

	constructor( private service : AdjustmentsClientService,
		private route : ActivatedRoute ) {
	}

	ngOnInit() : void {
		this.service.subjectStepNumber.subscribe( x => {
			this.stepNumber = x;

			if( x == 6 )
				return;

			this.headerTitle = x < 3 ? 'Вопрос менеджеру' : 'Замечания по заказу?';
		} );

		this.service.updateError( null );

		this.route.params.subscribe( x => {
			const order : number = x['id'];

			this.service.orderId = order;
		} );

		this.service.subjectErrorMessage.subscribe( x => {
			this.errorMessage = x;

			setTimeout( () => {
				this.errorMessage = null;
			}, 5000 );
		} );
	}

	moveToAdjustments() : void {
		this.service.changeStep( 3 );
	}

	disableAdjustments() : void {
		this.service.changeStep( 2 );
		this.service.disableAdjustments();
	}
}
