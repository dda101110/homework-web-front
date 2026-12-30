import { Component } from '@angular/core';
import { ApiResponseStatus, ConfirmPreAssignModel, DashboardService, OrdersService, WarningModel, WarningTypeEnum, } from '../../api-service/api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'warning-block',
	templateUrl : './warning.html',
	styleUrls : ['./warning.component.less'],
	standalone : false
} )

export class WarningComponent {
	warningTypeEnum = WarningTypeEnum;
	notifications : WarningModel[];
	
	constructor( private apiService : DashboardService,
		private ordersService : OrdersService ) 
	{
		this.getWarnings();
	}

	confirmJob( $event : PreventDoubleSubmitEvent, orderAuthorId : number ) : void {
		this.ordersService.confirmJob( orderAuthorId ).subscribe( x => {
			$event.enableSubmit();
			if( x.status != ApiResponseStatus.Ok ) {
				return;
			}
			
			this.getWarnings();
		} );
	}

	confirmPreAssign( $event : PreventDoubleSubmitEvent, preAssignId : number ) : void {
		const model : ConfirmPreAssignModel = new ConfirmPreAssignModel();
		model.preAssignId = preAssignId;
		model.confirm = true;
		this.ordersService.confirmPreAssign( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.status != ApiResponseStatus.Ok ) {
				return;
			}
			
			this.getWarnings();
		} );
	}

	getWarnings() : void {
		this.apiService.getWarning().subscribe( x => {
			this.notifications = x.value;
		} );
	}
}