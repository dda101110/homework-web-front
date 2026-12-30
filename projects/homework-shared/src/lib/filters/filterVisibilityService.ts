import { EventEmitter, Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Injectable()
export class FilterVisibilityService {
	hash : string;
	hashes : string[] = [];
	hashChange : EventEmitter<string> = new EventEmitter();

	constructor( private route : ActivatedRoute ) {
		this.route.fragment.subscribe( ( hash : string ) => {
			this.hash = hash;
			this.hashChange.emit( this.hash );
		} );
	}

	isHidden( id : string ) : boolean {
		if( this.hash && this.hashes.indexOf( this.hash ) < 0 )
			return false;

		return this.hash && this.hash != id;
	}

	subscribeForHashChanges( callback : ( value : string ) => void ) : void {
		callback( this.hash );
		this.hashChange.subscribe( callback );
	}
}
