import { Component, Input } from '@angular/core';

@Component( {
	selector : 'svg-order-dashboard',
	templateUrl : './order-dashboard.html',
	standalone : false
} )
export class SvgOrderDashboard {
	@Input() color : string = '6F767E';
}
