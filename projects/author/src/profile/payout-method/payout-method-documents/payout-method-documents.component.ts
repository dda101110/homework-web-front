import { Component } from '@angular/core';
import { PayoutTypeModel, ProfilePayoutService } from '../../../api-service/api-service';
import { GlobalEventService, Subscriber } from 'homework-shared';
import { environment } from 'projects/author/src/environments/environment';

@Component( {
	selector : 'app-payout-method-documents',
	templateUrl : './payout-method-documents.component.html',
	styleUrls : [
		'./payout-method-documents.component.less'
	],
	standalone : false
} )
export class PayoutMethodDocumentsComponent {

	payoutTypeModel : PayoutTypeModel = null;
	checkPayoutModelCompletedSubscription : Subscriber;
	
	constructor( private apiService : ProfilePayoutService,
		private eventService : GlobalEventService
	) {

	}

	ngAfterViewInit() : void {
		this.checkPayoutModelCompletedSubscription = this.eventService.subscribe( 'check-payout-model-completed', x => {
			this.payoutTypeModel = x as PayoutTypeModel;
		} );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.checkPayoutModelCompletedSubscription );
	}

	downloadInstruction() : void {
		window.location.href = environment.apiRoot + '/api/get-author-se';
	}

	downloadContract() : void {
		window.location.href = environment.apiRoot + '/api/se-contract';
	}
}
