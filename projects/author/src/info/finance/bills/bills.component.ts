import { Component } from '@angular/core';
import { AuthorFileVerificationStatus, BillModel, BillPostModel, FinanceService } from '../../../api-service/api-service';
import { FilterVisibilityService, GlobalEventService, Subscriber } from 'homework-shared';
import { PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'app-bills',
	templateUrl : './bills.component.html',
	styleUrls : ['./bills.component.less'],
	standalone : false
} )
export class BillsComponent {
	bills : BillModel[] = [];
	loadAll : boolean = false;
	fileUploadedSubscription : Subscriber;
	loaded : boolean = false;
	AuthorFileVerificationStatus : typeof AuthorFileVerificationStatus = AuthorFileVerificationStatus;
	constructor(
		private apiService : FinanceService,
		private eventService : GlobalEventService,
		private filter : FilterVisibilityService ) {

		this.filter.subscribeForHashChanges( tabId => {
			if( tabId == 'bills' ) {
				if( this.loaded )
					return;
				this.updateBills( null );
				this.loaded = true;
			}
		} );

		this.fileUploadedSubscription = this.eventService.subscribe( 'file-upload-completed', x => {
			const model : BillPostModel = new BillPostModel();
			model.authorReceiptsDataId = x[ 0 ];
			model.fileId = x[ 1 ];
			this.apiService.uploadBill( model ).subscribe( y => {
				if( y.errorMessage ) {
					return;
				}

				for( const bill of this.bills ) {
					if( bill.id == x[ 0 ] ) {
						bill.status = 0;
					}
				}
			} );
		} );
	}

	updateBills( $event : PreventDoubleSubmitEvent ) : void {
		this.apiService.getBills( this.bills.length ).subscribe( x => {
			if( $event )
				$event.enableSubmit();

			if( x.value.length < 10 )
				this.loadAll = true;

			this.bills = this.bills.concat( x.value );
		} );
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		this.updateBills( $event );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.fileUploadedSubscription );
	}
}
