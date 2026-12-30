import { CommonModule } from '@angular/common';
import { Component, Input, NgModule } from '@angular/core';

@Component( {
	selector : 'warning-message',
	templateUrl : './warningmessage.html',
	styleUrls : ['./warningmessage.component.less'],
	standalone : false
} )
export class WarningMessageComponent {

	@Input() message : string = '';
	@Input() colorClass : string = '';
}

@NgModule( {
	imports : [CommonModule],
	exports : [WarningMessageComponent],
	declarations : [WarningMessageComponent]
} )

export class WarningMessageModule {
}
