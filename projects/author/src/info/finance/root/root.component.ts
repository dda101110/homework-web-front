import { Component } from '@angular/core';
import { BasePageComponent } from '../../../core/content/page-template/base-page.component';
import { PayoutsComponent } from '../payouts/payouts.component';
import { ComponentData } from '../../../../../homework-shared/src/lib/core/component-data.model';
import { TimeTableComponent } from '../time-table/time-table.component';
import { BillsComponent } from '../bills/bills.component';
import { FinanceService } from '../../../api-service/api-service';

@Component( {
	selector : 'app-root',
	templateUrl : './root.component.html',
	styleUrls : ['./root.component.less'],
	standalone : false
} )
export class RootComponent extends BasePageComponent {
	canShowBills : boolean = false;

	constructor( private apiService : FinanceService ) {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( PayoutsComponent ),
			new ComponentData( BillsComponent ),
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( TimeTableComponent )
		];

		this.blocksForMobile = [
			new ComponentData( PayoutsComponent ),
			new ComponentData( BillsComponent ),
			new ComponentData( TimeTableComponent )
		];

		this.apiService.canShowBills().subscribe( x => {
			this.canShowBills = x.value;
		} );
	}
}