import { Component } from '@angular/core';
import { FinanceService, PayoutModel, StatisticsSumModel } from '../../../api-service/api-service';
import { FilterVisibilityService, PreventDoubleSubmitEvent } from 'homework-shared';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { StringHelper } from '../shared/stringHelper';

@Component( {
	selector : 'app-payouts',
	templateUrl : './payouts.component.html',
	styleUrls : ['./payouts.component.less'],
	standalone : false
} )
export class PayoutsComponent {

	rows : PayoutModel[] = [];

	dateChanged = new Subject<string>();

	private _startDate : Date = null;
	get startDate() : Date {
		return this._startDate;
	}
	set startDate( value : Date ) {
		if( this._startDate == value ) {
			return;
		}

		this._startDate = value;
		this.dateChanged.next();
	}

	private _endDate : Date = null;	
	get endDate() : Date {
		return this._endDate;
	}
	set endDate( value : Date ) {		
		if( this._endDate == value ) {
			return;
		}

		this._endDate = value;
		this.dateChanged.next();
	}
	processed : boolean = false;
	total : StatisticsSumModel;
	loadAll : boolean = false;
	lastLoadedTabId : string = 'empty';
	form : FormGroup = new FormGroup( {
		startDate : new FormControl( '', [Validators.required] ),
		endDate : new FormControl( '', [Validators.required] )
	} );
	constructor(
		private apiService : FinanceService,
		private filter : FilterVisibilityService ) {	

		this.dateChanged.pipe(
			debounceTime( 500 ) )
			.subscribe( () => {
				this.clearAndUpdate();
			} );

		this.filter.subscribeForHashChanges( tabId => {
			if( this.lastLoadedTabId == tabId )
				return;

			if( tabId == 'processed-payouts' ) {
				this.processed = true;
				this.clearAndUpdate();
			}
			else if( tabId == 'planned-payouts' || !tabId ) {
				this.processed = false;
				this.clearAndUpdate();
			}
			
		} );
	}

	updateTotal() : void {
		this.apiService.getStatisticsSum( this.processed, this.startDate, this.endDate ).subscribe( x => {
			this.total = x.value;
		} );
	}

	updateFinance() : void {
		let skipPayoutCount : number = 0;
		let skipPenaltyCount : number = 0;

		for( const row of this.rows ) {
			if( row.amount < 0 ) {
				++skipPenaltyCount;
			}
			else {
				++skipPayoutCount;
			}
		}

		this.apiService.getFinance( skipPayoutCount, skipPenaltyCount, this.processed, this.startDate, this.endDate ).subscribe( x => {
			if( x.value.length < 10 )
				this.loadAll = true;

			this.rows = this.rows.concat( x.value );
		} );
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		$event.enableSubmit();
		this.updateFinance();
	}

	clearAndUpdate() : void {
		this.rows = [];
		this.total = null;
		this.lastLoadedTabId = this.filter.hash;
		this.updateTotal();
		this.updateFinance();
		this.loadAll = false;
	}

	getPenaltiesDescription( payout : PayoutModel ) : string {
		return StringHelper.getPenaltiesWithoutPayoutsDescription(
			payout.description,
			payout.orderId,
			payout.orderNumber,
			payout.orderNumberWithOffice
		);
	}
}
