import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, NgModule, Output } from '@angular/core';

@Component( {
	selector : 'disappearing-message',
	templateUrl : './disappearing-message.component.html',
	styleUrls : ['./disappearing-message.component.less'],
	standalone : false
} )
export class DisappearingMessageComponent {
	_message : string;
	@Input() type : string;
	@Input() timeout : number = 5000;

	get message() : string {
		return this._message;
	}
	@Input() set message( message : string ) {
		this._message = message;
		this.messageChange.emit( this._message );
		setTimeout( () => {
			this._message = null;
			this.messageChange.emit( this._message );
		}, this.timeout );
	}

	@Output() messageChange : EventEmitter<string> = new EventEmitter<string>();
}
@NgModule( {
	imports : [CommonModule],
	exports : [DisappearingMessageComponent],
	declarations : [DisappearingMessageComponent]
} )
export class DisappearingMessageComponentModule { }