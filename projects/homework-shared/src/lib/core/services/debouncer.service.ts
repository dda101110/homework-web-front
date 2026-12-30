import { Injectable } from '@angular/core';

@Injectable( {
	providedIn : 'root'
} )
export class DebouncerService<T> {
	private timeout : number;
	private params : T[] = [];
	private callback : ( x : T[] ) => void;
	private timerId : NodeJS.Timeout;

	run() : void {
		clearTimeout( this.timerId );
		this.runCallback();
	}

	start( callback : ( x : T[] ) => void, time : number ) : void {
		if( this.timeout )
			return;

		this.params = [];
		this.callback = callback;
		this.timeout = time;
		clearTimeout( this.timerId );
		this.timerId = setTimeout( () => {
			this.runCallback();
		}, this.timeout );
	}

	private runCallback() : void {
		const nowParams : T[] = this.getParams();
		this.timeout = null;
		if( nowParams.length == 0 ) {
			return;
		}
		this.callback( nowParams );
	}

	append( item : T ) : void {
		const exist : number = this.params.indexOf( item );

		if( !this.timeout )
			return;

		if( exist >= 0 )
			return;

		this.params.push( item );
	}

	private getParams() : T[] {
		return this.params;
	}
}