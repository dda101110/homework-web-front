import { Injectable } from '@angular/core';
import { ApiResponseStatus, AuthorStatus, RootService } from '../../api-service/api-service';
import { AppCacheService } from './app-cache-service';

@Injectable( {
	providedIn : 'root'
} )
export class TimeZoneService {
	constructor( private apiService : RootService,
		private appCache : AppCacheService ) {
	}

	update() : void {
		this.appCache.status.subscribe( x => {
			const userActive : boolean = x != null && x != undefined && x !== AuthorStatus.EnteredEmail;

			if( !userActive )
			{
				localStorage.setItem( 'TimeZoneSet', null );
				return;
			}

			if( localStorage.getItem( 'TimeZoneSet' ) === 'true' )
				return;

			this.apiService.updateTimeZone( ( new Date().getTimezoneOffset() / 60 ) * -1 ).subscribe( y => {
				if( y.status != ApiResponseStatus.Ok )
					return;

				localStorage.setItem( 'TimeZoneSet', 'true' );
			} );
		} );
	}
}