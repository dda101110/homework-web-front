import { Component, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';
import { PartnershipService, StatisticsModel, StatisticsOverviewModel } from '../../api-service/api-service';
import { FilterVisibilityService } from 'homework-shared';
import { PayoutPopupComponent } from '../payout-popup/payout-popup.component';

@Component( {
	selector : 'statistics',
	templateUrl : './statistics.html',
	styleUrls : ['./statistics.component.less'],
	standalone : false
} )
export class StatisticsComponent {
	visible : boolean = true;

	overview : StatisticsOverviewModel = new StatisticsOverviewModel();
	statistics : StatisticsModel[] = [];
	loading : boolean = true;
	page : number = 0;
	moreAvailable : boolean = true;

	@ViewChild( 'payoutPopupContainer', { read : ViewContainerRef } )
	private viewRef : ViewContainerRef;
	private componentRef : ComponentRef<PayoutPopupComponent>;

	constructor( private service : PartnershipService,
		protected filter : FilterVisibilityService ) {
	}

	ngOnInit() : void {
		this.service.overviewModel().subscribe( x => this.overview = x );
		this.service.getStatistics( this.page ).subscribe( x => this.updateRows( x ) );
	}

	loadMore() : void {
		if( this.loading )
			return;
		
		this.loading = true;
		this.service.getStatistics( this.page ).subscribe( x => this.updateRows( x ) );
	}

	private updateRows( rows : StatisticsModel[] ) : void {
		rows.forEach( y => {
			this.statistics.push( y );
		} );

		if( rows.length < 5 )
		{
			this.moreAvailable = false;
		}
		else
		{
			this.page = this.page + 1;
		}

		this.loading = false;
	}

	showPayoutPopup() : void {
		this.viewRef.clear();
		this.componentRef = this.viewRef.createComponent( PayoutPopupComponent );
		this.componentRef.instance.displayPopup = true;
	}
}
