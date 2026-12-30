import { Component, Input } from '@angular/core';
import { EventTypeEnum } from '../models/event-type.enum';

@Component( {
	selector : 'dashboard-content',
	templateUrl : './dashboard-content.html',
	styleUrls : ['./dashboard-content.component.less'],
	standalone : false
} )

export class DashboardContentComponent {
	eventTypeEnum = EventTypeEnum;
	@Input() type : EventTypeEnum;
	@Input() eventContent : string[];
	@Input() numericParams : number[];
}