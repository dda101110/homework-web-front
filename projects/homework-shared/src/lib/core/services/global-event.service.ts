import { Injectable } from '@angular/core';

export class GlobalEvent<T>
{
	constructor( public name : string, public eventObj : T ) {
	}
}

export class Subscriber {
	constructor( public name : string, public callback : <T>( event : T ) => void ) {
	}
}

@Injectable( {
	providedIn : 'root',
} )
export class GlobalEventService {
	private subscribers : Subscriber[];

	constructor() {
		this.subscribers = [];
	}

	public trigger<T>( name : string, eventObj ?: T ) : void {
		this.notify( new GlobalEvent( name, eventObj ) );
	}

	public subscribe( name : string, callback : <T>( eventObj : T ) => void ) : Subscriber {
		const subscriber : Subscriber = new Subscriber( name, callback );
		this.subscribers.push( subscriber );
		return subscriber;
	}

	public unsubscribe( subscriber : Subscriber ) : void {
		if( !subscriber )
			return;

		const removeValFromIndex : number = this.subscribers.indexOf( subscriber );
		this.subscribers.splice( removeValFromIndex, 1 );
	}

	private notify<T>( event : GlobalEvent<T> ) : void {
		for( let i : number = 0; i < this.subscribers.length; i++ ) {
			if( this.subscribers[ i ].name === event.name ) {
				this.subscribers[ i ].callback( event.eventObj );
			}
		}
	}
}
