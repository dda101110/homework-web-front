import { Component } from '@angular/core';
import { FinanceService, StatisticsModel, StatisticPenalty } from '../../../api-service/api-service';
import { StringHelper } from '../shared/stringHelper';

@Component( {
	selector : 'app-time-table',
	templateUrl : './time-table.component.html',
	styleUrls : ['./time-table.component.less'],
	standalone : false
} )
export class TimeTableComponent {
	model : StatisticsModel;
	constructor(
		private apiService : FinanceService ) {
	}

	ngOnInit() : void {
		this.apiService.getStatistics().subscribe( x => {
			this.model = x.value;
		} );
	}

	getPenaltiesWithoutPayoutsDescription( penalty : StatisticPenalty ) : string {
		return StringHelper.getPenaltiesWithoutPayoutsDescription(
			penalty.description,
			penalty.orderId,
			penalty.orderNumber,
			penalty.orderNumberWithOffice
		);		
	}
}
