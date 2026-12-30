import { Injectable } from '@angular/core';
import { AuthorStatus, LastVisitService } from '../../api-service/api-service';
import { AppCacheService } from './app-cache-service';

@Injectable( {
	providedIn : 'root'
} )
export class VisitTrackingService {
	userActive : boolean = false;

	constructor( private apiService : LastVisitService,
		private appCache : AppCacheService ) {
		this.appCache.status.subscribe( x => {
			this.userActive = x != null && x != undefined && x !== AuthorStatus.EnteredEmail;
		} );
	}

	initTracking() : void {
		setInterval( () => {
			if( !this.userActive )
				return;

			this.apiService.updateLastVisit().subscribe();
		}, 60000 );
	}
}